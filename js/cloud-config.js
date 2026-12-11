/**
 * EduStudio 10 — Cloud Sync Configuration
 */
(function () {
  'use strict';

  try { localStorage.removeItem('edustudio_cloud_cfg'); } catch (e) {}

  window.EDUSTUDIO_CLOUD_CONFIG = {
    supabaseUrl: 'https://alfudbcptdonpkamdqgu.supabase.co',
    supabaseAnonKey: 'sb_publishable_uKK35ed0lhyMyQkqCm-9ZA_iotnRWgz'
  };

  function isSecretSupabaseKey(key) {
    const k = String(key || '').trim();
    if (!k) return false;
    if (k.startsWith('sb_secret_')) return true;
    const parts = k.split('.');
    if (parts.length === 3) {
      try {
        const b64 = parts[1].replace(/-/g, '+').replace(/_/g, '/');
        const payload = JSON.parse(atob(b64));
        if (payload && payload.role === 'service_role') return true;
      } catch (e) {}
    }
    return false;
  }

  function sanitizeConfig(rawUrl, rawKey) {
    const url = String(rawUrl || '').trim().replace(/\/+$/, '');
    const key = String(rawKey || '').trim();
    if (!url || !key) return { valid: false, reason: 'missing', url: '', key: '' };
    if (!/^https:\/\/[a-z0-9.-]+\.[a-z]{2,}$/i.test(url)) {
      return { valid: false, reason: 'invalid_url', url, key };
    }
    if (isSecretSupabaseKey(key)) {
      return { valid: false, reason: 'forbidden_secret_key', url, key: '' };
    }
    return { valid: true, url, key, reason: '' };
  }

  window.EDUSTUDIO_CLOUD_HELPER = {
    getEffectiveConfig: function () {
      const base = window.EDUSTUDIO_CLOUD_CONFIG || {};
      const url = (base.supabaseUrl || '').trim();
      const key = (base.supabaseAnonKey || '').trim();
      const checked = sanitizeConfig(url, key);
      checked.source = 'file';
      return checked;
    },
    sanitizeConfig
  };
})();
