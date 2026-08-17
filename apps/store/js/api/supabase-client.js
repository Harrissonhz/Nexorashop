(function() {
  // ═══ CREDENCIALES DEL CLIENTE (Supabase) ═══
  // Reemplazar por las del proyecto Supabase de Nexorashop:
  //   Project Settings -> API -> Project URL y anon public key
  var URL = 'https://ohmrqqteuxoxyxuglohg.supabase.co';            // ej: https://xxxx.supabase.co
  var KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im9obXJxcXRldXhveHl4dWdsb2hnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODY5Mzk2NDIsImV4cCI6MjEwMjUxNTY0Mn0.PLSdwc3AM0t09xfoTEnFwSDZBoH70kCjzpsOTa9M-Bk';        // anon key (NO service_role)

  async function _supaFetch(path, opts) {
    var res = await fetch(URL + '/rest/v1/' + path, {
      method: opts.method || 'GET',
      headers: Object.assign({
        'apikey': KEY,
        'Authorization': 'Bearer ' + KEY,
        'Accept': 'application/json',
        'Content-Type': 'application/json'
      }, opts.headers || {}),
      body: opts.body
    });
    if (!res.ok) {
      var text = await res.text();
      throw new Error('Supabase ' + res.status + ': ' + text);
    }
    return res.json();
  }

  window.__supabase = {
    get supabaseUrl() { return URL; },
    get supabaseKey() { return KEY; },
    functionUrl: URL + '/functions/v1',
    get: function(path) {
      return _supaFetch(path, { method: 'GET' });
    },
    post: function(path, body) {
      return _supaFetch(path, {
        method: 'POST',
        headers: { 'Prefer': 'return=representation' },
        body: JSON.stringify(body)
      });
    },
    rpc: function(nombre, params) {
      return fetch(URL + '/rest/v1/rpc/' + nombre, {
        method: 'POST',
        headers: {
          'apikey': KEY,
          'Authorization': 'Bearer ' + KEY,
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(params || {})
      }).then(function(res) {
        if (!res.ok) {
          return res.text().then(function(text) {
            throw new Error('Supabase RPC ' + res.status + ': ' + text);
          });
        }
        return res.json();
      });
    }
  };
})();
