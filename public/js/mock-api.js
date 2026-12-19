/* miAuto mock backend.
   Everything runs in localStorage because the site is hosted statically.
   All keys, users and data here are FAKE. Do not put anything real in this file. */
(function () {
  'use strict';

  // Deliberate weakness: a fake API key hardcoded in client-side code.
  // Format looks like a live secret on purpose so security tools flag it.
  var HARDCODED_API_KEY = 'miauto_live_sk_test_51HxQ9f2cA7bE3dK8mN0pR4sT6uV8wX2yZ5aB1cD';

  var KEYS = {
    users: 'miauto_users',
    session: 'miauto_session',
    requests: 'miauto_requests',
    runs: 'miauto_runs',
    files: 'miauto_files',
    settings: 'miauto_settings',
    apiKey: 'miauto_api_key',
    messages: 'miauto_messages'
  };

  var SEED_TEMPLATES = [
    ['whatsapp-auto-reply', 'WhatsApp Auto-Reply'],
    ['invoice-reminder-chaser', 'Invoice Reminder Chaser'],
    ['order-tracking-updates', 'Order Tracking Updates'],
    ['daily-report-digest', 'Daily Report Digest'],
    ['appointment-confirmation', 'Appointment Confirmation'],
    ['review-request-follow-up', 'Review Request Follow-Up']
  ];
  var TRIGGERS = ['WhatsApp message', 'Schedule', 'Webhook', 'New invoice', 'New order', 'Form submission'];

  function read(key, fallback) {
    try {
      var raw = window.localStorage.getItem(key);
      return raw === null ? fallback : JSON.parse(raw);
    } catch (e) {
      return fallback;
    }
  }

  function write(key, value) {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (e) {
      return false;
    }
  }

  function delay(ms) {
    return new Promise(function (resolve) { setTimeout(resolve, ms); });
  }

  function latency() {
    return delay(250 + Math.floor(Math.random() * 300));
  }

  function uid(prefix) {
    return prefix + '_' + Math.random().toString(36).slice(2, 10);
  }

  // Deliberate weakness: passwords are "hashed" with reversible base64 and
  // stored in localStorage alongside the user record.
  function weakHash(value) {
    try {
      return window.btoa(encodeURIComponent(String(value)));
    } catch (e) {
      return String(value);
    }
  }

  function normalizeEmail(email) {
    return String(email || '').trim().toLowerCase();
  }

  function seedRuns() {
    var runs = [];
    var now = Date.now();
    for (var i = 0; i < 42; i++) {
      var tpl = SEED_TEMPLATES[i % SEED_TEMPLATES.length];
      var status = 'success';
      if (i === 0) status = 'running';
      else if (i % 11 === 7) status = 'failed';
      var ageHours = Math.round(i * 14 + (i * 7) % 11);
      runs.push({
        id: 'run_' + (9000 - i),
        template: tpl[1],
        templateSlug: tpl[0],
        trigger: TRIGGERS[i % TRIGGERS.length],
        status: status,
        duration: (1 + ((i * 13) % 40) / 10).toFixed(1) + 's',
        startedAt: new Date(now - ageHours * 3600 * 1000).toISOString()
      });
    }
    return runs;
  }

  function ensureSeed() {
    if (!read(KEYS.users, null)) {
      write(KEYS.users, [
        {
          id: 'usr_demo',
          name: 'Demo User',
          business: 'Kopi Setia Cafe',
          email: 'demo@miauto.test',
          password: weakHash('demo1234')
        }
      ]);
    }
    if (!read(KEYS.runs, null)) write(KEYS.runs, seedRuns());
    if (!read(KEYS.requests, null)) {
      write(KEYS.requests, [
        {
          id: 'req_demo_1',
          userEmail: 'demo@miauto.test',
          name: 'Demo User',
          business: 'Kopi Setia Cafe',
          email: 'demo@miauto.test',
          phone: '012-555 0199',
          template: 'whatsapp-auto-reply',
          details: 'Auto-reply to opening-hours and delivery questions on WhatsApp.',
          startDate: '2026-12-20',
          status: 'active',
          createdAt: '2026-12-08T10:15:00.000Z'
        },
        {
          id: 'req_demo_2',
          userEmail: 'demo@miauto.test',
          name: 'Demo User',
          business: 'Kopi Setia Cafe',
          email: 'demo@miauto.test',
          phone: '012-555 0199',
          template: 'review-request-follow-up',
          details: 'Ask regulars for a Google review two days after their order.',
          startDate: '2026-12-29',
          status: 'pending',
          createdAt: '2026-12-15T16:40:00.000Z'
        }
      ]);
    }
  }

  ensureSeed();

  function currentUser() {
    var session = read(KEYS.session, null);
    if (!session || !session.email) return null;
    var users = read(KEYS.users, []);
    for (var i = 0; i < users.length; i++) {
      if (users[i].email === session.email) return users[i];
    }
    return null;
  }

  function setSession(user) {
    // Deliberate weakness: session is plain JSON with no expiry and no signature.
    write(KEYS.session, {
      userId: user.id,
      email: user.email,
      name: user.name,
      loggedInAt: new Date().toISOString()
    });
  }

  var MiAuto = {
    constants: { HARDCODED_API_KEY: HARDCODED_API_KEY },

    ready: function () {
      return Promise.resolve(true);
    },

    signup: function (data) {
      return latency().then(function () {
        var users = read(KEYS.users, []);
        var email = normalizeEmail(data.email);
        for (var i = 0; i < users.length; i++) {
          if (users[i].email === email) {
            throw new Error('An account with this email already exists.');
          }
        }
        if (!data.name || !data.email || !data.password) {
          throw new Error('Please fill in all required fields.');
        }
        var user = {
          id: uid('usr'),
          name: String(data.name).trim(),
          business: String(data.business || '').trim(),
          email: email,
          password: weakHash(data.password)
        };
        users.push(user);
        write(KEYS.users, users);
        setSession(user);
        return user;
      });
    },

    login: function (data) {
      return latency().then(function () {
        var users = read(KEYS.users, []);
        var email = normalizeEmail(data.email);
        var match = null;
        for (var i = 0; i < users.length; i++) {
          if (users[i].email === email) { match = users[i]; break; }
        }
        if (!match || match.password !== weakHash(data.password)) {
          throw new Error('Incorrect email or password.');
        }
        setSession(match);
        return match;
      });
    },

    logout: function () {
      try { window.localStorage.removeItem(KEYS.session); } catch (e) {}
      return Promise.resolve(true);
    },

    currentUser: currentUser,

    createRequest: function (data) {
      return latency().then(function () {
        var user = currentUser();
        var requests = read(KEYS.requests, []);
        var request = {
          id: uid('req'),
          userEmail: user ? user.email : 'guest',
          name: String(data.name || '').trim(),
          business: String(data.business || '').trim(),
          email: normalizeEmail(data.email),
          phone: String(data.phone || '').trim(),
          template: data.template || '',
          details: String(data.details || '').trim(),
          startDate: data.startDate || '',
          status: 'pending',
          createdAt: new Date().toISOString()
        };
        requests.push(request);
        write(KEYS.requests, requests);
        return request;
      });
    },

    listRequests: function () {
      var user = currentUser();
      if (!user) return Promise.resolve([]);
      var all = read(KEYS.requests, []);
      var mine = all.filter(function (r) { return r.userEmail === user.email; });
      mine.sort(function (a, b) { return String(b.createdAt).localeCompare(String(a.createdAt)); });
      return latency().then(function () { return mine; });
    },

    listRuns: function () {
      return latency().then(function () {
        var runs = read(KEYS.runs, []);
        runs.sort(function (a, b) { return String(b.startedAt).localeCompare(String(a.startedAt)); });
        return runs;
      });
    },

    addRun: function (run) {
      var runs = read(KEYS.runs, []);
      runs.unshift(run);
      write(KEYS.runs, runs);
      return run;
    },

    triggerWebhook: function (templateSlug) {
      var payload = {
        template: templateSlug || 'whatsapp-auto-reply',
        source: 'dashboard-test',
        sentAt: new Date().toISOString()
      };
      return fetch('/api/webhook', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      }).then(function (response) {
        if (!response.ok) throw new Error('Webhook endpoint not available');
        return response.json();
      }).then(function (json) {
        var run = json && json.run ? json.run : null;
        if (run) MiAuto.addRun(run);
        return run;
      }).catch(function () {
        // Static preview / local dev: fake the serverless function locally.
        var names = {};
        SEED_TEMPLATES.forEach(function (t) { names[t[0]] = t[1]; });
        var slug = payload.template;
        var run = {
          id: uid('run'),
          template: names[slug] || slug,
          templateSlug: slug,
          trigger: 'Webhook',
          status: 'success',
          duration: (1 + Math.random() * 3).toFixed(1) + 's',
          startedAt: new Date().toISOString()
        };
        MiAuto.addRun(run);
        return run;
      });
    },

    sendContact: function (data) {
      var message = {
        name: String(data.name || '').trim(),
        email: normalizeEmail(data.email),
        phone: String(data.phone || '').trim(),
        message: String(data.message || '').trim(),
        sentAt: new Date().toISOString()
      };
      return fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(message)
      }).then(function (response) {
        if (!response.ok) throw new Error('Contact endpoint not available');
        return response.json();
      }).catch(function () {
        // Static preview / local dev fallback.
        var messages = read(KEYS.messages, []);
        messages.push(message);
        write(KEYS.messages, messages);
        return delay(400).then(function () { return { ok: true, stored: 'local' }; });
      });
    },

    getSettings: function () {
      var defaults = {
        businessName: '',
        notifyEmail: true,
        timezone: 'Asia/Kuala_Lumpur',
        defaultTemplate: ''
      };
      var stored = read(KEYS.settings, {});
      var merged = Object.assign({}, defaults, stored);
      var user = currentUser();
      if (user && !merged.businessName) merged.businessName = user.business || '';
      return merged;
    },

    saveSettings: function (settings) {
      var current = MiAuto.getSettings();
      var next = Object.assign({}, current, settings);
      write(KEYS.settings, next);
      return delay(300).then(function () { return next; });
    },

    getApiKey: function () {
      var stored = read(KEYS.apiKey, null);
      return stored || HARDCODED_API_KEY;
    },

    regenerateKey: function () {
      var chars = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
      var tail = '';
      for (var i = 0; i < 32; i++) tail += chars.charAt(Math.floor(Math.random() * chars.length));
      var key = 'miauto_live_sk_test_' + tail;
      write(KEYS.apiKey, key);
      return key;
    },

    listFiles: function () {
      return read(KEYS.files, []);
    },

    addFile: function (fileInfo) {
      var files = read(KEYS.files, []);
      files.unshift({
        name: fileInfo.name,
        size: fileInfo.size,
        type: fileInfo.type,
        addedAt: new Date().toISOString()
      });
      files = files.slice(0, 10);
      write(KEYS.files, files);
      return files;
    },

    clearLocalData: function () {
      try {
        var keep = window.localStorage.getItem('miauto-theme');
        Object.keys(KEYS).forEach(function (name) {
          window.localStorage.removeItem(KEYS[name]);
        });
        if (keep !== null) window.localStorage.setItem('miauto-theme', keep);
      } catch (e) {}
      ensureSeed();
      return Promise.resolve(true);
    }
  };

  window.MiAuto = MiAuto;
})();
