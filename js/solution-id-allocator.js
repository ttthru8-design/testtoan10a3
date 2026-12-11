/**
 * EduStudio 10 — Centralized 6-Digit Numeric Question ID Allocator
 * Strictly enforces 100000-999999, collision checking, non-reuse of retired IDs, and immutability.
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory(require('crypto'));
  } else {
    root.EduIdAllocator = factory(null);
  }
})(typeof window !== 'undefined' ? window : globalThis, function (nodeCrypto) {
  'use strict';

  const ID_REGEX = /^[1-9][0-9]{5}$/;
  const MAX_ALLOC_ATTEMPTS = 50000;

  function isValidPublicId(val) {
    return typeof val === 'string' && ID_REGEX.test(val);
  }

  function normalizePublicId(val) {
    const s = String(val == null ? '' : val).trim();
    return ID_REGEX.test(s) ? s : '';
  }

  function secureSixDigitCandidate() {
    if (nodeCrypto && typeof nodeCrypto.randomInt === 'function') {
      return String(nodeCrypto.randomInt(100000, 1000000));
    }
    const g = typeof globalThis !== 'undefined' ? globalThis : {};
    if (g.crypto && typeof g.crypto.getRandomValues === 'function') {
      const buf = new Uint32Array(1);
      const limit = Math.floor(0x100000000 / 900000) * 900000;
      do {
        g.crypto.getRandomValues(buf);
      } while (buf[0] >= limit);
      return String(100000 + (buf[0] % 900000));
    }
    throw new Error('CSPRNG unavailable: refusing insecure Math.random() ID allocation');
  }

  function createRegistry(initial) {
    const src = (initial && typeof initial === 'object') ? initial : {};
    const reg = {
      schemaVersion: 1,
      idFormat: '6-digit-numeric-100000-999999',
      usedIds: {},
      keyToId: {},
      replacements: [],
      updatedAt: src.updatedAt || null
    };

    if (src.usedIds && typeof src.usedIds === 'object') {
      Object.keys(src.usedIds).forEach((pid) => {
        if (!ID_REGEX.test(pid)) {
          throw new Error(`Invalid ID in registry usedIds: ${pid}`);
        }
        reg.usedIds[pid] = Object.assign({}, src.usedIds[pid]);
      });
    }

    if (src.keyToId && typeof src.keyToId === 'object') {
      Object.keys(src.keyToId).forEach((key) => {
        const pid = String(src.keyToId[key]);
        if (!ID_REGEX.test(pid)) {
          throw new Error(`Invalid ID mapped for key ${key}: ${pid}`);
        }
        reg.keyToId[key] = pid;
        if (!reg.usedIds[pid]) {
          reg.usedIds[pid] = {
            sourceKey: key,
            status: 'active',
            version: 1,
            allocatedAt: new Date().toISOString()
          };
        }
      });
    }

    if (Array.isArray(src.replacements)) {
      reg.replacements = src.replacements.slice();
    }
    return reg;
  }

  function ensureRegisteredExisting(reg, sourceKey, existingId) {
    const clean = normalizePublicId(existingId);
    if (!clean) return null;
    const mapped = reg.keyToId[sourceKey];
    if (mapped) {
      if (mapped !== clean) {
        throw new Error(`ID immutability violation for ${sourceKey}: registry has ${mapped}, data has ${clean}`);
      }
      return mapped;
    }
    const existingEntry = reg.usedIds[clean];
    if (existingEntry) {
      if (existingEntry.sourceKey !== sourceKey || existingEntry.status !== 'active') {
        throw new Error(`Collision: ID ${clean} already claimed by ${existingEntry.sourceKey} (${existingEntry.status})`);
      }
      reg.keyToId[sourceKey] = clean;
      return clean;
    }
    reg.usedIds[clean] = {
      sourceKey,
      status: 'active',
      version: 1,
      allocatedAt: new Date().toISOString()
    };
    reg.keyToId[sourceKey] = clean;
    return clean;
  }

  function allocateFreshId(reg, sourceKey, opts) {
    const now = (opts && opts.now) || new Date().toISOString();
    const version = (opts && Number(opts.version)) || 1;
    for (let attempt = 0; attempt < MAX_ALLOC_ATTEMPTS; attempt++) {
      const candidate = secureSixDigitCandidate();
      if (!Object.prototype.hasOwnProperty.call(reg.usedIds, candidate)) {
        reg.usedIds[candidate] = {
          sourceKey,
          status: 'active',
          version,
          allocatedAt: now
        };
        reg.keyToId[sourceKey] = candidate;
        reg.updatedAt = now;
        return candidate;
      }
    }
    throw new Error(`Failed to allocate collision-free 6-digit ID after ${MAX_ALLOC_ATTEMPTS} attempts`);
  }

  function allocateForQuestion(reg, sourceKey, existingId, opts) {
    if (!sourceKey || typeof sourceKey !== 'string') {
      throw new Error('sourceKey is required for ID allocation');
    }
    const replace = Boolean(opts && opts.replace);

    if (!replace && reg.keyToId[sourceKey]) {
      const current = reg.keyToId[sourceKey];
      if (existingId && String(existingId) !== current) {
        throw new Error(`Immutability check failed for ${sourceKey}: cannot change ${current} to ${existingId}`);
      }
      return { id: current, allocated: false };
    }

    if (!replace && existingId) {
      const kept = ensureRegisteredExisting(reg, sourceKey, existingId);
      if (kept) return { id: kept, allocated: false };
    }

    if (replace && reg.keyToId[sourceKey]) {
      const oldId = reg.keyToId[sourceKey];
      const oldMeta = reg.usedIds[oldId];
      if (oldMeta) {
        oldMeta.status = 'replaced';
        oldMeta.retiredAt = (opts && opts.now) || new Date().toISOString();
      }
      const nextVersion = oldMeta ? Number(oldMeta.version || 1) + 1 : 2;
      const newId = allocateFreshId(reg, sourceKey, { now: opts && opts.now, version: nextVersion });
      if (oldMeta) oldMeta.replacedBy = newId;
      reg.replacements.push({
        sourceKey,
        oldId,
        newId,
        reason: (opts && opts.reason) || 'question_replaced',
        at: (opts && opts.now) || new Date().toISOString()
      });
      return { id: newId, allocated: true, replacedId: oldId };
    }

    const fresh = allocateFreshId(reg, sourceKey, opts);
    return { id: fresh, allocated: true };
  }

  function retireId(reg, publicId, reason) {
    const clean = normalizePublicId(publicId);
    if (!clean || !reg.usedIds[clean]) {
      throw new Error(`Cannot retire unknown ID: ${publicId}`);
    }
    const entry = reg.usedIds[clean];
    entry.status = 'retired';
    entry.retiredReason = reason || 'archived';
    entry.retiredAt = new Date().toISOString();
    if (reg.keyToId[entry.sourceKey] === clean) {
      delete reg.keyToId[entry.sourceKey];
    }
    reg.updatedAt = entry.retiredAt;
    return true;
  }

  function verifyIntegrity(reg, questionRecords) {
    const errors = [];
    const seenIds = new Set();
    const seenKeys = new Set();
    for (const rec of questionRecords) {
      const id = rec.libraryId;
      if (!isValidPublicId(id)) {
        errors.push(`Invalid 6-digit ID at ${rec.sourceKey}: ${JSON.stringify(id)}`);
        continue;
      }
      if (seenIds.has(id)) {
        errors.push(`Duplicate public ID ${id} at ${rec.sourceKey}`);
      }
      seenIds.add(id);
      if (seenKeys.has(rec.sourceKey)) {
        errors.push(`Duplicate sourceKey ${rec.sourceKey}`);
      }
      seenKeys.add(rec.sourceKey);
      if (!reg.usedIds[id] || reg.usedIds[id].status !== 'active' || reg.usedIds[id].sourceKey !== rec.sourceKey) {
        errors.push(`Registry mismatch for ${rec.sourceKey} -> ${id}`);
      }
    }
    return { ok: errors.length === 0, count: questionRecords.length, uniqueIds: seenIds.size, errors };
  }

  return {
    ID_REGEX,
    isValidPublicId,
    normalizePublicId,
    createRegistry,
    allocateForQuestion,
    retireId,
    verifyIntegrity
  };
});
