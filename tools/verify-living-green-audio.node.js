#!/usr/bin/env node
/**
 * Verify that every question, answer, chunk, word, IPA phrase, and test clip
 * for Speaking - Living Green has a downloadable MP3 file (> 0 bytes, > 0s duration).
 *
 * Usage:
 *   node tools/verify-living-green-audio.node.js
 *   node tools/verify-living-green-audio.node.js --url https://testtoan10a3.pages.dev
 */
'use strict';

const fs = require('node:fs');
const path = require('node:path');
const http = require('node:http');
const { execFileSync } = require('node:child_process');

const ROOT = path.resolve(__dirname, '..');
const topics = require(path.join(ROOT, 'data', 'speaking_topics.js'));
const engine = require(path.join(ROOT, 'js', 'speaking-engine.js'));
const manifestPath = path.join(ROOT, 'audio', 'living-green', 'manifest.json');

if (!fs.existsSync(manifestPath)) {
  console.error('MISSING manifest.json at', manifestPath);
  process.exit(1);
}
const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
const topic = topics.topics.find((t) => t.id === 'living-green');
if (!topic) {
  console.error('Topic living-green not found in data/speaking_topics.js');
  process.exit(1);
}

function normKey(s) {
  return String(s || '').trim().toLowerCase().replace(/\u2019/g, "'").replace(/\s+/g, ' ');
}

function ffprobeDuration(filePath) {
  const out = execFileSync(
    'ffprobe',
    ['-v', 'error', '-show_entries', 'format=duration', '-of', 'default=noprint_wrappers=1:nokey=1', filePath],
    { encoding: 'utf8' }
  ).trim();
  const num = Number(out);
  return Number.isFinite(num) ? num : 0;
}

function startStaticServer() {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const rel = decodeURIComponent((req.url || '/').split('?')[0]).replace(/^\/+/, '');
      const fp = path.join(ROOT, rel);
      if (!fp.startsWith(ROOT) || !fs.existsSync(fp) || fs.statSync(fp).isDirectory()) {
        res.writeHead(404);
        res.end('Not found');
        return;
      }
      const ext = path.extname(fp).toLowerCase();
      res.writeHead(200, {
        'Content-Type': ext === '.mp3' ? 'audio/mpeg' : 'application/octet-stream',
        'Content-Length': fs.statSync(fp).size
      });
      fs.createReadStream(fp).pipe(res);
    });
    server.listen(0, '127.0.0.1', () => resolve(server));
  });
}

async function main() {
  const urlArgIdx = process.argv.indexOf('--url');
  const remoteBase = urlArgIdx >= 0 ? process.argv[urlArgIdx + 1].replace(/\/+$/, '') : null;

  const expected = new Map(); // src -> label
  const errors = [];

  if (!manifest.testAudio || !manifest.testAudio.src) {
    errors.push('Missing manifest.testAudio');
  } else {
    expected.set(manifest.testAudio.src, 'testAudio');
  }

  for (const it of topic.items) {
    const m = manifest.items && manifest.items[it.id];
    if (!m) {
      errors.push(`Missing manifest item for ${it.id}`);
      continue;
    }
    if (!m.question || !m.question.src) errors.push(`Missing question audio for ${it.id}`);
    else expected.set(m.question.src, `${it.id}:question`);

    if (!m.answer || !m.answer.src) errors.push(`Missing answer audio for ${it.id}`);
    else {
      expected.set(m.answer.src, `${it.id}:answer`);
      const tChunks = m.answer.chunks || [];
      if (tChunks.length !== it.chunks.length) {
        errors.push(`Chunk timing count mismatch for ${it.id}: got ${tChunks.length}, expected ${it.chunks.length}`);
      } else {
        for (let i = 0; i < tChunks.length; i++) {
          if (!(tChunks[i].end > tChunks[i].start)) {
            errors.push(`Invalid chunk timing for ${it.id} c${i + 1}: ${JSON.stringify(tChunks[i])}`);
          }
        }
      }
    }

    if (!Array.isArray(m.chunks) || m.chunks.length !== it.chunks.length) {
      errors.push(`Chunk audio count mismatch for ${it.id}`);
    } else {
      for (let i = 0; i < it.chunks.length; i++) {
        if (!m.chunks[i] || !m.chunks[i].src) errors.push(`Missing chunk audio ${it.id} c${i + 1}`);
        else expected.set(m.chunks[i].src, `${it.id}:chunk${i + 1}`);
      }
    }

    const allWordTokens = [
      ...engine.tokenizeDisplay(it.question).map((t) => t.clean),
      ...engine.tokenizeDisplay(it.answer).map((t) => t.clean),
      ...it.chunks.flatMap((c) => engine.tokenizeDisplay(c).map((t) => t.clean)),
      ...(it.ipa || []).map((x) => x.word)
    ];
    for (const w of allWordTokens) {
      const k = normKey(w);
      if (!k) continue;
      const entry = manifest.words && manifest.words[k];
      if (!entry || !entry.src) errors.push(`Missing word audio for "${k}" (from ${it.id})`);
      else expected.set(entry.src, `word:${k}`);
    }
  }

  let server = null;
  let base = remoteBase;
  if (!base) {
    server = await startStaticServer();
    base = `http://127.0.0.1:${server.address().port}`;
  }

  let checked = 0;
  let totalBytes = 0;
  let totalDur = 0;
  const entries = [...expected.entries()];

  try {
    for (const [src, label] of entries) {
      const localPath = path.join(ROOT, src);
      if (!remoteBase) {
        if (!fs.existsSync(localPath)) {
          errors.push(`File missing on disk: ${src} (${label})`);
          continue;
        }
        const stat = fs.statSync(localPath);
        if (stat.size <= 0) {
          errors.push(`File empty (0 bytes): ${src} (${label})`);
          continue;
        }
        const dur = ffprobeDuration(localPath);
        if (!(dur > 0)) {
          errors.push(`Invalid duration (${dur}s): ${src} (${label})`);
          continue;
        }
        totalDur += dur;
      }

      const res = await fetch(`${base}/${src}`);
      if (!res.ok) {
        errors.push(`HTTP ${res.status} for ${base}/${src} (${label})`);
        continue;
      }
      const buf = Buffer.from(await res.arrayBuffer());
      const ctype = res.headers.get('content-type') || '';
      if (buf.length <= 0) {
        errors.push(`Empty HTTP response for ${src} (${label})`);
        continue;
      }
      if (!/audio\/(mpeg|mp3)/i.test(ctype)) {
        errors.push(`Unexpected Content-Type "${ctype}" for ${src} (${label})`);
        continue;
      }
      // Basic MP3 header sanity check (ID3 tag or MPEG sync frame 0xFF 0xE0)
      const isId3 = buf[0] === 0x49 && buf[1] === 0x44 && buf[2] === 0x33;
      const isSync = buf[0] === 0xff && (buf[1] & 0xe0) === 0xe0;
      if (!isId3 && !isSync) {
        errors.push(`File does not start with valid MP3 header: ${src} (${label})`);
        continue;
      }
      totalBytes += buf.length;
      checked++;
    }
  } finally {
    if (server) server.close();
  }

  console.log(
    JSON.stringify(
      {
        ok: errors.length === 0,
        base,
        expectedCount: entries.length,
        verifiedCount: checked,
        totalKB: Number((totalBytes / 1024).toFixed(1)),
        totalDurationSec: remoteBase ? null : Number(totalDur.toFixed(2)),
        errors
      },
      null,
      2
    )
  );
  if (errors.length > 0) process.exit(1);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
