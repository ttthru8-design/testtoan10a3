#!/usr/bin/env python3
"""
Generate American English MP3 audio files for Speaking - Living Green
using edge-tts (with exact WordBoundary timings for chunk highlighting).

Outputs to /audio/living-green/:
  - questions/<id>.mp3
  - answers/<id>.mp3
  - chunks/<id>-c<n>.mp3
  - words/<slug>.mp3
  - test-audio.mp3
  - manifest.json
  - manifest.js
"""

import asyncio
import json
import os
import re
import subprocess
import sys
from pathlib import Path

import edge_tts

VOICE = os.environ.get("SPEAKING_TTS_VOICE", "en-US-JennyNeural")
RATE = os.environ.get("SPEAKING_TTS_RATE", "+0%")
TEST_TEXT = "Hello! Your audio is working clearly. Let's practice Living Green!"

REPO_ROOT = Path(__file__).resolve().parent.parent
TOPICS_JS = REPO_ROOT / "data" / "speaking_topics.js"
ENGINE_JS = REPO_ROOT / "js" / "speaking-engine.js"
OUT_DIR = REPO_ROOT / "audio" / "living-green"


def load_speaking_data():
    """Read speaking_topics.js + tokenizeDisplay via Node so parsing matches runtime 100%."""
    node_code = r"""
const topics = require(process.argv[1]);
const eng = require(process.argv[2]);
const topic = topics.topics.find(t => t.id === 'living-green');
if (!topic) { console.error('Topic living-green not found'); process.exit(1); }

const items = topic.items.map(it => {
  const qTokens = eng.tokenizeDisplay(it.question).map(t => ({ raw: t.raw, clean: t.clean }));
  const aTokens = eng.tokenizeDisplay(it.answer).map(t => ({ raw: t.raw, clean: t.clean }));
  let cursor = 0;
  const chunkMeta = it.chunks.map((c, idx) => {
    const toks = eng.tokenizeDisplay(c);
    const startIdx = cursor;
    cursor += toks.length;
    return { index: idx, text: c, wordStart: startIdx, wordEnd: cursor - 1, wordCount: toks.length };
  });
  return {
    id: it.id,
    number: it.number,
    question: it.question,
    answer: it.answer,
    chunks: chunkMeta,
    ipaWords: (it.ipa || []).map(x => x.word),
    qWords: qTokens.map(t => t.clean),
    aWords: aTokens.map(t => t.clean),
    cWords: it.chunks.flatMap(c => eng.tokenizeDisplay(c).map(t => t.clean))
  };
});
console.log(JSON.stringify({ topicId: topic.id, items }));
"""
    proc = subprocess.run(
        ["node", "-e", node_code, str(TOPICS_JS), str(ENGINE_JS)],
        capture_output=True,
        text=True,
        encoding="utf-8",
        check=True,
    )
    return json.loads(proc.stdout)


def norm_key(text: str) -> str:
    return re.sub(r"\s+", " ", text.strip().lower().replace("\u2019", "'"))


def word_slug(key: str) -> str:
    # Keep apostrophe distinct from hyphen to avoid any collisions
    s = key.replace("'", "-ap-")
    s = re.sub(r"[^a-z0-9]+", "-", s.lower()).strip("-")
    return s or "word"


def probe_duration(path: Path) -> float:
    try:
        proc = subprocess.run(
            [
                "ffprobe",
                "-v",
                "error",
                "-show_entries",
                "format=duration",
                "-of",
                "default=noprint_wrappers=1:nokey=1",
                str(path),
            ],
            capture_output=True,
            text=True,
            check=True,
        )
        return round(float(proc.stdout.strip()), 3)
    except Exception:
        return 0.0


def strip_alpha(s: str) -> str:
    return re.sub(r"[^a-z0-9]+", "", s.lower())


def map_chunks_to_timings(chunks, word_boundaries, duration):
    """Map answer chunks to [start, end] seconds using edge-tts WordBoundary events."""
    wb_norm = [(strip_alpha(w["text"]), w["start"], w["end"]) for w in word_boundaries if strip_alpha(w["text"])]
    total_words = sum(c["wordCount"] for c in chunks) or 1

    if not wb_norm:
        # Proportional fallback
        out = []
        pos = 0
        for c in chunks:
            s = round(duration * (pos / total_words), 3)
            pos += c["wordCount"]
            e = round(duration * (pos / total_words), 3)
            out.append({
                "index": c["index"],
                "start": s,
                "end": max(s + 0.05, e),
                "wordStart": c["wordStart"],
                "wordEnd": c["wordEnd"],
                "exact": False,
            })
        return out

    # Flatten chunk words in order and match against concatenated WordBoundary stream
    cursor = 0
    matched_ranges = []
    ok_all = True
    for c in chunks:
        chunk_clean = strip_alpha(c["text"])
        if not chunk_clean:
            matched_ranges.append(None)
            continue
        start_t = None
        end_t = None
        acc = ""
        idx = cursor
        while idx < len(wb_norm) and len(acc) < len(chunk_clean):
            tok_txt, tok_s, tok_e = wb_norm[idx]
            if start_t is None:
                start_t = tok_s
            acc += tok_txt
            end_t = tok_e
            idx += 1
        if acc == chunk_clean and start_t is not None and end_t is not None:
            matched_ranges.append((start_t, end_t))
            cursor = idx
        else:
            ok_all = False
            matched_ranges.append(None)

    if ok_all and len(matched_ranges) == len(chunks):
        out = []
        for i, c in enumerate(chunks):
            s, e = matched_ranges[i]
            # Start first chunk at 0.0 so UI highlights immediately on playback
            if i == 0:
                s = 0.0
            elif matched_ranges[i - 1] is not None:
                # Bridge silence gap cleanly to midpoint/start of next chunk
                prev_e = matched_ranges[i - 1][1]
                s = round((prev_e + s) / 2.0, 3) if s > prev_e else round(s, 3)
            if i == len(chunks) - 1:
                e = round(max(e, duration), 3)
            else:
                next_s = matched_ranges[i + 1][0]
                e = round((e + next_s) / 2.0, 3) if next_s > e else round(e, 3)
            out.append({
                "index": c["index"],
                "start": round(s, 3),
                "end": round(max(s + 0.05, e), 3),
                "wordStart": c["wordStart"],
                "wordEnd": c["wordEnd"],
                "exact": True,
            })
        return out

    # Fallback if exact match failed on any chunk (use word counts proportionally)
    print(f"  [warn] Partial WordBoundary mismatch, using proportional fallback for chunks: {[c['text'] for c in chunks]}")
    out = []
    pos = 0
    for i, c in enumerate(chunks):
        s = round(duration * (pos / total_words), 3)
        pos += c["wordCount"]
        e = round(duration * (pos / total_words), 3)
        out.append({
            "index": c["index"],
            "start": s,
            "end": max(s + 0.05, e),
            "wordStart": c["wordStart"],
            "wordEnd": c["wordEnd"],
            "exact": False,
        })
    return out


async def synth_one(sem, text, out_path: Path, need_boundaries=False):
    async with sem:
        out_path.parent.mkdir(parents=True, exist_ok=True)
        last_err = None
        for attempt in range(1, 5):
            try:
                comm = edge_tts.Communicate(
                    text,
                    VOICE,
                    rate=RATE,
                    boundary="WordBoundary" if need_boundaries else "SentenceBoundary",
                )
                audio = bytearray()
                boundaries = []
                async for part in comm.stream():
                    ptype = part.get("type")
                    if ptype == "audio":
                        audio.extend(part["data"])
                    elif ptype == "WordBoundary" and need_boundaries:
                        start_s = part["offset"] / 1e7
                        dur_s = part["duration"] / 1e7
                        boundaries.append({
                            "text": part["text"],
                            "start": round(start_s, 3),
                            "end": round(start_s + dur_s, 3),
                        })
                if len(audio) < 512:
                    raise RuntimeError(f"Audio output too small ({len(audio)} bytes)")
                tmp = out_path.with_suffix(".mp3.tmp")
                tmp.write_bytes(audio)
                tmp.replace(out_path)
                return boundaries
            except Exception as e:
                last_err = e
                await asyncio.sleep(0.8 * attempt)
        raise RuntimeError(f"Failed to synthesize '{text}' -> {out_path}: {last_err}")


async def main():
    data = load_speaking_data()
    OUT_DIR.mkdir(parents=True, exist_ok=True)

    # Collect unique words / IPA phrases preserving clean display text
    words_map = {}  # norm_key -> display text
    for it in data["items"]:
        for w in it["qWords"] + it["aWords"] + it["cWords"] + it["ipaWords"]:
            k = norm_key(w)
            if k and k not in words_map:
                words_map[k] = w.strip()

    # Check slug uniqueness
    slug_to_key = {}
    for k in sorted(words_map):
        sl = word_slug(k)
        if sl in slug_to_key:
            raise RuntimeError(f"Slug collision: {sl} for '{slug_to_key[sl]}' and '{k}'")
        slug_to_key[sl] = k

    sem = asyncio.Semaphore(5)
    jobs = []
    # 1. Test audio
    test_path = OUT_DIR / "test-audio.mp3"
    jobs.append(("test", "test", TEST_TEXT, test_path, False))

    # 2. Questions, answers (with WordBoundary), chunks
    for it in data["items"]:
        qid = it["id"]
        jobs.append(("question", qid, it["question"], OUT_DIR / "questions" / f"{qid}.mp3", False))
        jobs.append(("answer", qid, it["answer"], OUT_DIR / "answers" / f"{qid}.mp3", True))
        for ch in it["chunks"]:
            cid = f"{qid}-c{ch['index'] + 1}"
            jobs.append(("chunk", cid, ch["text"], OUT_DIR / "chunks" / f"{cid}.mp3", False))

    # 3. Words & IPA phrases
    for k in sorted(words_map):
        sl = word_slug(k)
        # Capitalize lone "i" properly for TTS clarity, leave others natural
        speak_text = "I" if k == "i" else words_map[k]
        jobs.append(("word", k, speak_text, OUT_DIR / "words" / f"{sl}.mp3", False))

    print(f"Generating {len(jobs)} MP3 files with voice={VOICE}, rate={RATE}...")

    results = {}

    async def run_job(kind, key, text, path, need_b):
        bounds = await synth_one(sem, text, path, need_boundaries=need_b)
        dur = probe_duration(path)
        if dur <= 0:
            raise RuntimeError(f"Generated MP3 has zero/invalid duration: {path}")
        results[(kind, key)] = {
            "path": f"audio/living-green/{path.relative_to(OUT_DIR).as_posix()}",
            "duration": dur,
            "size": path.stat().st_size,
            "boundaries": bounds,
        }

    done = 0
    batch_size = 15
    for i in range(0, len(jobs), batch_size):
        batch = jobs[i : i + batch_size]
        await asyncio.gather(*(run_job(*j) for j in batch))
        done += len(batch)
        print(f"  Progress: {done}/{len(jobs)}")

    # Build manifest
    manifest = {
        "version": 1,
        "topicId": "living-green",
        "voice": VOICE,
        "rate": RATE,
        "testAudio": {
            "src": results[("test", "test")]["path"],
            "duration": results[("test", "test")]["duration"],
            "text": TEST_TEXT,
        },
        "items": {},
        "words": {},
    }

    exact_chunks_total = 0
    all_chunks_total = 0
    for it in data["items"]:
        qid = it["id"]
        q_info = results[("question", qid)]
        a_info = results[("answer", qid)]
        chunk_timings = map_chunks_to_timings(it["chunks"], a_info["boundaries"], a_info["duration"])
        exact_chunks_total += sum(1 for c in chunk_timings if c["exact"])
        all_chunks_total += len(chunk_timings)

        chunk_entries = []
        for ch in it["chunks"]:
            cid = f"{qid}-c{ch['index'] + 1}"
            c_info = results[("chunk", cid)]
            chunk_entries.append({
                "src": c_info["path"],
                "duration": c_info["duration"],
                "text": ch["text"],
            })

        manifest["items"][qid] = {
            "question": {
                "src": q_info["path"],
                "duration": q_info["duration"],
            },
            "answer": {
                "src": a_info["path"],
                "duration": a_info["duration"],
                "chunks": chunk_timings,
            },
            "chunks": chunk_entries,
        }

    for k in sorted(words_map):
        w_info = results[("word", k)]
        manifest["words"][k] = {
            "src": w_info["path"],
            "duration": w_info["duration"],
        }

    manifest_json = OUT_DIR / "manifest.json"
    manifest_js = OUT_DIR / "manifest.js"
    payload = json.dumps(manifest, ensure_ascii=False, indent=2)
    manifest_json.write_text(payload + "\n", encoding="utf-8")
    manifest_js.write_text(
        "/* Auto-generated by tools/generate-living-green-audio.py — do not edit by hand */\n"
        "(function (root) {\n"
        "  'use strict';\n"
        "  var M = " + json.dumps(manifest, ensure_ascii=False) + ";\n"
        "  if (typeof module !== 'undefined' && module.exports) module.exports = M;\n"
        "  if (root) root.SpeakingAudioManifest = M;\n"
        "})(typeof window !== 'undefined' ? window : null);\n",
        encoding="utf-8",
    )

    total_bytes = sum(v["size"] for v in results.values())
    print(f"DONE! {len(results)} MP3 files, {total_bytes / 1024:.1f} KB total.")
    print(f"Exact WordBoundary chunk timings: {exact_chunks_total}/{all_chunks_total}")


if __name__ == "__main__":
    try:
        asyncio.run(main())
    except Exception as exc:
        print(f"ERROR: {exc}", file=sys.stderr)
        sys.exit(1)
