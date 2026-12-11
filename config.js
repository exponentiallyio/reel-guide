// ---- Settings for both pages. Change these, nothing else. ----
window.REEL_CONFIG = {
  API_BASE: 'https://amplifier.so',                     // e.g. 'https://example.com' (no trailing slash). Empty = review mode: no requests, no gate.
  RESOURCE: 'reel-guide-v1',
  VERSION: '1',
  CONSENT_VERSION: '2026-12-10',
};
// ----------------------------------------------------------------

// Shared helpers. Nothing personal is ever put in a URL; only the ?s= source tag is carried between pages.
(function () {
  const C = window.REEL_CONFIG;
  const KEY = C.RESOURCE + ':signup';
  const raw = new URLSearchParams(location.search).get('s');
  const source = raw && /^[A-Za-z0-9-]{1,40}$/.test(raw) ? raw : '';
  window.REEL = {
    source,
    withSource: path => path + (source ? '?s=' + source : ''),
    api: path => C.API_BASE.replace(/\/+$/, '') + path,
    // The sign-up record holds only a token and a time, never the email.
    saveSignup(token) { try { localStorage.setItem(KEY, JSON.stringify({ token, at: new Date().toISOString() })); return true; } catch (e) { return false; } },
    // Returns the record, null when there is none, or undefined when storage cannot be read (private modes): then do not gate.
    readSignup() { try { const v = localStorage.getItem(KEY); return v ? JSON.parse(v) : null; } catch (e) { return undefined; } },
    async post(path, body) {
      const res = await fetch(this.api(path), { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
      let data = null; try { data = await res.json(); } catch (e) {}
      return { ok: res.ok && !!data && data.ok === true, data };
    },
  };
})();
