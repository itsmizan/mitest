/* miAuto front-end behaviour. Plain JS, no build step. */
(function () {
  'use strict';

  var MiAuto = window.MiAuto;
  if (!MiAuto) return;

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  function toast(message) {
    var el = $('#toast');
    if (!el) return;
    el.textContent = message;
    el.classList.add('show');
    window.clearTimeout(toast._timer);
    toast._timer = window.setTimeout(function () { el.classList.remove('show'); }, 2600);
  }

  function formatDate(iso) {
    var d = new Date(iso);
    if (isNaN(d.getTime())) return String(iso);
    return d.toLocaleString(undefined, { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
  }

  function formatBytes(bytes) {
    var n = Number(bytes) || 0;
    if (n < 1024) return n + ' B';
    if (n < 1024 * 1024) return (n / 1024).toFixed(1) + ' KB';
    return (n / (1024 * 1024)).toFixed(2) + ' MB';
  }

  /* theme */

  function initTheme() {
    var btn = $('#theme-toggle');
    if (!btn) return;
    function sync() {
      var dark = document.documentElement.getAttribute('data-theme') === 'dark';
      btn.textContent = dark ? 'Light' : 'Dark';
      btn.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
    }
    btn.addEventListener('click', function () {
      var root = document.documentElement;
      var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      if (next === 'dark') root.setAttribute('data-theme', 'dark');
      else root.removeAttribute('data-theme');
      try { window.localStorage.setItem('miauto-theme', next); } catch (e) {}
      sync();
    });
    sync();
  }

  /* navigation */

  function initNav() {
    var header = $('#site-header');
    var toggle = $('#nav-toggle');
    if (!header || !toggle) return;
    function close() {
      if (!header.classList.contains('nav-open')) return;
      header.classList.remove('nav-open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Open navigation menu');
      toggle.textContent = 'Menu';
    }
    function open() {
      header.classList.add('nav-open');
      toggle.setAttribute('aria-expanded', 'true');
      toggle.setAttribute('aria-label', 'Close navigation menu');
      toggle.textContent = 'Close';
      var firstLink = $('#nav-links a');
      if (firstLink) firstLink.focus();
    }
    toggle.addEventListener('click', function () {
      if (header.classList.contains('nav-open')) close();
      else open();
    });
    $all('#nav-links a').forEach(function (a) { a.addEventListener('click', close); });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && header.classList.contains('nav-open')) {
        close();
        toggle.focus();
      }
    });
    window.addEventListener('resize', function () { if (window.innerWidth > 860) close(); });
  }

  /* session-aware nav */

  function refreshAuthUI() {
    var user = MiAuto.currentUser();
    document.body.classList.toggle('is-logged-in', !!user);
    $all('[data-user-name]').forEach(function (el) { el.textContent = user ? user.name : 'there'; });
    $all('[data-user-firstname]').forEach(function (el) { el.textContent = user ? String(user.name).split(' ')[0] : 'there'; });
    $all('.js-logout').forEach(function (logout) {
      if (logout.dataset.bound) return;
      logout.dataset.bound = '1';
      logout.addEventListener('click', function () {
        MiAuto.logout().then(function () {
          toast('You have been logged out.');
          window.setTimeout(function () { window.location.href = '/'; }, 300);
        });
      });
    });
  }

  /* shared form validation helpers */

  function setFieldError(wrap, input, message) {
    if (wrap) {
      wrap.classList.toggle('invalid', !!message);
      var err = wrap.querySelector('.error-msg');
      if (err) err.textContent = message || '';
    }
    if (input) input.setAttribute('aria-invalid', message ? 'true' : 'false');
  }

  function validateFieldWrap(input, check) {
    if (!input) return true;
    var wrap = input.closest('.field');
    var msg = check(String(input.value || ''));
    setFieldError(wrap, input, msg);
    return !msg;
  }

  function setFormError(el, message) {
    if (!el) return;
    el.textContent = message || '';
    el.classList.toggle('show', !!message);
  }

  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  var PHONE_RE = /^[0-9+\-\s()]{7,20}$/;

  /* templates library */

  function initTemplates() {
    var grid = $('#templates-grid');
    if (!grid) return;
    var cards = $all('.template-card', grid);
    var search = $('#tpl-search');
    var category = $('#tpl-category');
    var sort = $('#tpl-sort');
    var empty = $('#tpl-empty');
    var count = $('#tpl-count');
    var loading = $('#tpl-loading');
    var error = $('#tpl-error');
    var retry = $('#tpl-retry');

    function apply() {
      var q = String(search.value || '').trim().toLowerCase();
      var cat = category.value;
      var visible = 0;
      cards.forEach(function (card) {
        var matchSearch = !q || card.dataset.search.indexOf(q) !== -1;
        var matchCategory = !cat || card.dataset.category === cat;
        var show = matchSearch && matchCategory;
        card.hidden = !show;
        if (show) visible++;
      });

      var mode = sort.value;
      var sorted = cards.slice().sort(function (a, b) {
        if (mode === 'price-asc') return Number(a.dataset.price) - Number(b.dataset.price);
        if (mode === 'price-desc') return Number(b.dataset.price) - Number(a.dataset.price);
        if (mode === 'name') return a.dataset.name.localeCompare(b.dataset.name);
        return Number(b.dataset.popularity) - Number(a.dataset.popularity);
      });
      sorted.forEach(function (card) { grid.appendChild(card); });

      if (empty) empty.hidden = visible !== 0;
      if (count) count.textContent = 'Showing ' + visible + ' of ' + cards.length + ' automations';
    }

    function load() {
      if (loading) loading.hidden = false;
      if (error) error.hidden = true;
      if (empty) empty.hidden = true;
      grid.hidden = true;
      window.setTimeout(function () {
        try {
          apply();
          if (loading) loading.hidden = true;
          grid.hidden = false;
        } catch (err) {
          if (loading) loading.hidden = true;
          grid.hidden = true;
          if (empty) empty.hidden = true;
          if (error) error.hidden = false;
        }
      }, 420);
    }

    search.addEventListener('input', apply);
    category.addEventListener('change', apply);
    sort.addEventListener('change', apply);

    var reset = $('#tpl-reset');
    if (reset) {
      reset.addEventListener('click', function () {
        search.value = '';
        category.value = '';
        sort.value = 'popular';
        apply();
        search.focus();
      });
    }
    if (retry) retry.addEventListener('click', load);
    load();
  }

  /* template detail */

  function initTemplateDetail() {
    var banner = $('#ref-banner');
    if (!banner) return;
    var ref = new URLSearchParams(window.location.search).get('ref');
    if (ref) {
      banner.innerHTML = 'Referred by: <strong>' + ref + '</strong>';
      banner.hidden = false;
    }
  }

  /* request flow */

  function initRequestPage() {
    var form = $('#request-form');
    if (!form) return;

    var fields = {
      name: $('#req-name'),
      business: $('#req-business'),
      email: $('#req-email'),
      phone: $('#req-phone'),
      template: $('#req-template'),
      details: $('#req-details'),
      startDate: $('#req-start')
    };

    var templateFromUrl = new URLSearchParams(window.location.search).get('template');
    if (!templateFromUrl && MiAuto.currentUser()) {
      templateFromUrl = MiAuto.getSettings().defaultTemplate || '';
    }
    if (templateFromUrl && fields.template) {
      var exists = Array.prototype.some.call(fields.template.options, function (o) { return o.value === templateFromUrl; });
      if (exists) fields.template.value = templateFromUrl;
    }

    if (fields.startDate) {
      var today = new Date();
      var y = today.getFullYear();
      var m = String(today.getMonth() + 1).padStart(2, '0');
      var d = String(today.getDate()).padStart(2, '0');
      fields.startDate.min = y + '-' + m + '-' + d;
    }

    var rules = {
      name: function (v) { return v.trim().length >= 2 ? '' : 'Please enter your full name.'; },
      business: function (v) { return v.trim().length >= 2 ? '' : 'Please enter your business name.'; },
      email: function (v) { return EMAIL_RE.test(v.trim()) ? '' : 'Please enter a valid email address.'; },
      phone: function (v) { return PHONE_RE.test(v.trim()) ? '' : 'Please enter a valid phone number (7-20 digits).'; },
      template: function (v) { return v ? '' : 'Please choose an automation.'; },
      details: function (v) { return v.trim().length >= 10 ? '' : 'Please describe what you want to automate (at least 10 characters).'; },
      startDate: function (v) {
        if (!v) return 'Please choose a preferred start date.';
        var chosen = new Date(v + 'T00:00:00');
        var now = new Date();
        now.setHours(0, 0, 0, 0);
        return chosen >= now ? '' : 'Please choose today or a future date.';
      }
    };

    Object.keys(fields).forEach(function (key) {
      var input = fields[key];
      if (!input) return;
      var alwaysCheck = input.tagName === 'SELECT' || input.type === 'date';
      function revalidate() {
        if (alwaysCheck || input.getAttribute('aria-invalid') === 'true') {
          validateFieldWrap(input, rules[key]);
        }
      }
      input.addEventListener('input', revalidate);
      input.addEventListener('change', function () {
        if (alwaysCheck) validateFieldWrap(input, rules[key]);
      });
      input.addEventListener('blur', revalidate);
    });

    var submit = $('#request-submit');
    var formError = $('#request-form-error');

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      setFormError(formError, '');

      var firstInvalid = null;
      Object.keys(fields).forEach(function (key) {
        var input = fields[key];
        if (!input) return;
        var ok = validateFieldWrap(input, rules[key]);
        if (!ok && !firstInvalid) firstInvalid = input;
      });
      if (firstInvalid) {
        firstInvalid.focus();
        setFormError(formError, 'Please fix the highlighted fields and try again.');
        return;
      }

      var payload = {
        name: fields.name.value.trim(),
        business: fields.business.value.trim(),
        email: fields.email.value.trim(),
        phone: fields.phone.value.trim(),
        template: fields.template.value,
        details: fields.details.value.trim(),
        startDate: fields.startDate.value
      };

      var original = submit.textContent;
      submit.disabled = true;
      submit.innerHTML = '<span class="spinner" aria-hidden="true"></span> Submitting request…';

      MiAuto.createRequest(payload).then(function () {
        var wrap = $('#request-form-wrap');
        var success = $('#request-success');
        if (wrap) wrap.hidden = true;
        if (success) success.classList.add('show');

        var nameEl = $('#request-success-name');
        if (nameEl) nameEl.innerHTML = payload.name;

        var chosen = fields.template.options[fields.template.selectedIndex];
        var tplEl = $('#request-success-template');
        if (tplEl) tplEl.textContent = chosen ? chosen.textContent : 'automation';

        form.reset();
        toast('Request received. We will be in touch.');
      }).catch(function (err) {
        setFormError(formError, (err && err.message) || 'Something went wrong. Please try again.');
      }).finally(function () {
        submit.disabled = false;
        submit.textContent = original;
      });
    });
  }

  /* auth pages */

  function initSignupPage() {
    var form = $('#signup-form');
    if (!form) return;
    var fields = {
      name: $('#signup-name'),
      business: $('#signup-business'),
      email: $('#signup-email'),
      password: $('#signup-password'),
      confirm: $('#signup-confirm')
    };
    var rules = {
      name: function (v) { return v.trim().length >= 2 ? '' : 'Please enter your full name.'; },
      business: function (v) { return v.trim().length >= 2 ? '' : 'Please enter your business name.'; },
      email: function (v) { return EMAIL_RE.test(v.trim()) ? '' : 'Please enter a valid email address.'; },
      password: function (v) { return v.length >= 6 ? '' : 'Password must be at least 6 characters.'; },
      confirm: function (v) { return v.length > 0 && v === fields.password.value ? '' : 'Passwords do not match.'; }
    };
    var submit = $('#signup-submit');
    var errorBox = $('#signup-error');

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      setFormError(errorBox, '');
      var firstInvalid = null;
      Object.keys(fields).forEach(function (key) {
        var ok = validateFieldWrap(fields[key], rules[key]);
        if (!ok && !firstInvalid) firstInvalid = fields[key];
      });
      if (firstInvalid) { firstInvalid.focus(); return; }

      var original = submit.textContent;
      submit.disabled = true;
      submit.textContent = 'Creating account…';

      MiAuto.signup({
        name: fields.name.value,
        business: fields.business.value,
        email: fields.email.value,
        password: fields.password.value
      }).then(function (user) {
        toast('Welcome, ' + user.name.split(' ')[0] + '!');
        window.setTimeout(function () { window.location.href = '/dashboard'; }, 300);
      }).catch(function (err) {
        setFormError(errorBox, (err && err.message) || 'Could not create your account.');
        submit.disabled = false;
        submit.textContent = original;
      });
    });
  }

  function initLoginPage() {
    var form = $('#login-form');
    if (!form) return;
    var email = $('#login-email');
    var password = $('#login-password');
    var submit = $('#login-submit');
    var errorBox = $('#login-error');

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      setFormError(errorBox, '');
      var okEmail = validateFieldWrap(email, function (v) { return EMAIL_RE.test(v.trim()) ? '' : 'Please enter your email address.'; });
      var okPass = validateFieldWrap(password, function (v) { return v ? '' : 'Please enter your password.'; });
      if (!okEmail || !okPass) { (okEmail ? password : email).focus(); return; }

      var original = submit.textContent;
      submit.disabled = true;
      submit.textContent = 'Logging in…';

      MiAuto.login({ email: email.value, password: password.value }).then(function () {
        var next = new URLSearchParams(window.location.search).get('next');
        if (!next || next.charAt(0) !== '/') next = '/dashboard';
        window.location.href = next;
      }).catch(function (err) {
        setFormError(errorBox, (err && err.message) || 'Could not log you in.');
        submit.disabled = false;
        submit.textContent = original;
      });
    });
  }

  /* dashboard */

  function initDashboard() {
    var app = $('#dash-app');
    var locked = $('#dash-locked');
    if (!app) return;

    var user = MiAuto.currentUser();
    var actions = $('#dash-actions');
    if (!user) {
      if (locked) locked.hidden = false;
      if (actions) actions.hidden = true;
      app.hidden = true;
      return;
    }
    if (locked) locked.hidden = true;
    if (actions) actions.hidden = false;
    app.hidden = false;

    var runs = [];
    var requests = [];
    var currentPage = 1;
    var pageSize = 8;

    function renderStats() {
      var total = runs.length;
      var success = runs.filter(function (r) { return r.status === 'success'; }).length;
      var rate = total ? Math.round((success / total) * 100) : 0;
      var active = requests.filter(function (r) { return r.status === 'active'; }).length;
      var pending = requests.filter(function (r) { return r.status === 'pending'; }).length;
      $('#stat-total').textContent = String(total);
      $('#stat-success').textContent = total ? rate + '%' : 'No runs';
      $('#stat-active').textContent = String(active);
      $('#stat-requests').textContent = String(pending);
    }

    function renderChart() {
      var wrap = $('#chart-bars');
      var loading = $('#chart-loading');
      var error = $('#chart-error');
      var empty = $('#chart-empty');
      if (loading) loading.hidden = true;
      if (error) error.hidden = true;
      if (!wrap) return;
      wrap.innerHTML = '';
      if (!runs.length) {
        wrap.hidden = true;
        if (empty) empty.hidden = false;
        return;
      }
      if (empty) empty.hidden = true;
      wrap.hidden = false;

      var days = [];
      var now = new Date();
      now.setHours(0, 0, 0, 0);
      for (var i = 13; i >= 0; i--) {
        var d = new Date(now.getTime());
        d.setDate(now.getDate() - i);
        days.push(d);
      }
      var counts = days.map(function (day) {
        var next = new Date(day.getTime() + 24 * 3600 * 1000);
        return runs.filter(function (r) {
          var t = new Date(r.startedAt);
          return t >= day && t < next;
        }).length;
      });
      var max = Math.max.apply(null, counts.concat([1]));
      var summary = days.map(function (day, idx) {
        return day.toLocaleDateString(undefined, { month: 'short', day: 'numeric' }) + ': ' + counts[idx];
      }).join(', ');
      wrap.setAttribute('aria-label', 'Sample runs per day over the last 14 days. ' + summary + '.');

      days.forEach(function (day, idx) {
        var col = document.createElement('div');
        col.className = 'chart-col';
        var bar = document.createElement('div');
        bar.className = 'chart-bar';
        bar.style.height = Math.max(5, Math.round((counts[idx] / max) * 88)) + '%';
        bar.title = day.toLocaleDateString(undefined, { month: 'short', day: 'numeric' }) + ': ' + counts[idx] + ' runs';
        var label = document.createElement('span');
        label.className = 'chart-label';
        label.textContent = String(day.getDate());
        col.appendChild(bar);
        col.appendChild(label);
        wrap.appendChild(col);
      });
    }

    function renderRunsPage() {
      var loading = $('#runs-loading');
      var error = $('#runs-error');
      var wrap = $('#runs-table-wrap');
      var empty = $('#runs-empty');
      var pagination = $('#runs-pagination');
      var body = $('#runs-body');
      if (loading) loading.hidden = true;
      if (error) error.hidden = true;

      if (!runs.length) {
        if (wrap) wrap.hidden = true;
        if (pagination) pagination.hidden = true;
        if (empty) empty.hidden = false;
        return;
      }
      if (empty) empty.hidden = true;
      if (wrap) wrap.hidden = false;
      if (pagination) pagination.hidden = false;

      var totalPages = Math.max(1, Math.ceil(runs.length / pageSize));
      if (currentPage > totalPages) currentPage = totalPages;
      if (currentPage < 1) currentPage = 1;
      var slice = runs.slice((currentPage - 1) * pageSize, currentPage * pageSize);

      body.innerHTML = slice.map(function (r) {
        return '<tr>' +
          '<td><strong>' + r.template + '</strong></td>' +
          '<td>' + r.trigger + '</td>' +
          '<td><span class="status status-' + r.status + '">' + r.status + '</span></td>' +
          '<td class="mono">' + (r.duration || 'Not finished') + '</td>' +
          '<td class="mono">' + formatDate(r.startedAt) + '</td>' +
          '</tr>';
      }).join('');

      $('#runs-page-info').textContent = 'Page ' + currentPage + ' of ' + totalPages + ' · ' + runs.length + ' runs';
      $('#runs-prev').disabled = currentPage <= 1;
      $('#runs-next').disabled = currentPage >= totalPages;
    }

    function renderRequests() {
      var loading = $('#requests-loading');
      var error = $('#requests-error');
      var list = $('#requests-list');
      var empty = $('#requests-empty');
      if (loading) loading.hidden = true;
      if (error) error.hidden = true;

      if (!requests.length) {
        if (list) list.hidden = true;
        if (empty) empty.hidden = false;
        return;
      }
      if (empty) empty.hidden = true;
      if (list) list.hidden = false;

      list.innerHTML = requests.map(function (r) {
        return '<div class="request-item">' +
          '<div class="request-item-top">' +
          '<strong>' + r.name + ' · ' + r.business + '</strong>' +
          '<span class="status status-' + r.status + '">' + r.status + '</span>' +
          '</div>' +
          '<p>' + r.details + '</p>' +
          '<span class="request-meta">Start date: ' + r.startDate + ' · Ref: ' + r.id + '</span>' +
          '</div>';
      }).join('');
    }

    function renderFiles() {
      var files = MiAuto.listFiles();
      var list = $('#file-list');
      var empty = $('#file-empty');
      if (!list) return;
      list.innerHTML = '';
      if (!files.length) {
        if (empty) empty.hidden = false;
        return;
      }
      if (empty) empty.hidden = true;
      files.forEach(function (f) {
        var li = document.createElement('li');
        var name = document.createElement('span');
        name.textContent = f.name;
        var size = document.createElement('span');
        size.textContent = formatBytes(f.size);
        li.appendChild(name);
        li.appendChild(size);
        list.appendChild(li);
      });
    }

    function refreshRunsView() {
      renderStats();
      renderChart();
      renderRunsPage();
    }

    $('#runs-prev').addEventListener('click', function () {
      if (currentPage > 1) { currentPage--; renderRunsPage(); }
    });
    $('#runs-next').addEventListener('click', function () {
      var totalPages = Math.max(1, Math.ceil(runs.length / pageSize));
      if (currentPage < totalPages) { currentPage++; renderRunsPage(); }
    });

    var webhookBtn = $('#test-webhook-btn');
    if (webhookBtn) {
      webhookBtn.addEventListener('click', function () {
        var original = webhookBtn.textContent;
        webhookBtn.disabled = true;
        webhookBtn.textContent = 'Sending webhook…';
        MiAuto.triggerWebhook('whatsapp-auto-reply').then(function () {
          return MiAuto.listRuns();
        }).then(function (fresh) {
          runs = fresh;
          currentPage = 1;
          refreshRunsView();
          toast('Webhook received. A new fake run was added.');
        }).catch(function () {
          toast('Could not send the webhook. Try again.');
        }).finally(function () {
          webhookBtn.disabled = false;
          webhookBtn.textContent = original;
        });
      });
    }

    var fileInput = $('#sample-file');
    if (fileInput) {
      fileInput.addEventListener('change', function () {
        var picked = Array.prototype.slice.call(fileInput.files || []);
        if (!picked.length) return;
        picked.forEach(function (f) {
          MiAuto.addFile({ name: f.name, size: f.size, type: f.type });
        });
        renderFiles();
        fileInput.value = '';
        toast(picked.length + (picked.length === 1 ? ' sample file' : ' sample files') + ' saved to this demo.');
      });
    }

    function loadRuns() {
      var loading = $('#runs-loading');
      var error = $('#runs-error');
      var table = $('#runs-table-wrap');
      var empty = $('#runs-empty');
      var pagination = $('#runs-pagination');
      var chartLoading = $('#chart-loading');
      var chartError = $('#chart-error');
      var chartBars = $('#chart-bars');
      var chartEmpty = $('#chart-empty');
      if (loading) loading.hidden = false;
      if (error) error.hidden = true;
      if (table) table.hidden = true;
      if (empty) empty.hidden = true;
      if (pagination) pagination.hidden = true;
      if (chartLoading) chartLoading.hidden = false;
      if (chartError) chartError.hidden = true;
      if (chartBars) chartBars.hidden = true;
      if (chartEmpty) chartEmpty.hidden = true;
      return MiAuto.listRuns().then(function (loadedRuns) {
        runs = loadedRuns;
        currentPage = 1;
        refreshRunsView();
      }).catch(function () {
        if (loading) loading.hidden = true;
        if (error) error.hidden = false;
        if (chartLoading) chartLoading.hidden = true;
        if (chartError) chartError.hidden = false;
        var totalEl = $('#stat-total');
        var successEl = $('#stat-success');
        if (totalEl) totalEl.textContent = 'N/A';
        if (successEl) successEl.textContent = 'N/A';
      });
    }

    function loadRequests() {
      var loading = $('#requests-loading');
      var error = $('#requests-error');
      var list = $('#requests-list');
      var empty = $('#requests-empty');
      if (loading) loading.hidden = false;
      if (error) error.hidden = true;
      if (list) list.hidden = true;
      if (empty) empty.hidden = true;
      return MiAuto.listRequests().then(function (mine) {
        requests = mine;
        renderRequests();
        renderStats();
      }).catch(function () {
        if (loading) loading.hidden = true;
        if (error) error.hidden = false;
        if (list) list.hidden = true;
        if (empty) empty.hidden = true;
        var activeEl = $('#stat-active');
        var pendingEl = $('#stat-requests');
        if (activeEl) activeEl.textContent = 'N/A';
        if (pendingEl) pendingEl.textContent = 'N/A';
      });
    }

    var runsRetry = $('#runs-retry');
    if (runsRetry) runsRetry.addEventListener('click', loadRuns);
    var chartRetry = $('#chart-retry');
    if (chartRetry) chartRetry.addEventListener('click', loadRuns);
    var requestsRetry = $('#requests-retry');
    if (requestsRetry) requestsRetry.addEventListener('click', loadRequests);

    loadRuns();
    loadRequests();
    renderFiles();
  }

  /* API keys page */

  function initApiKeysPage() {
    var app = $('#keys-app');
    var locked = $('#keys-locked');
    if (!app) return;

    var user = MiAuto.currentUser();
    if (!user) {
      if (locked) locked.hidden = false;
      app.hidden = true;
      return;
    }
    if (locked) locked.hidden = true;
    app.hidden = false;

    var valueEl = $('#api-key-value');

    function paint() {
      if (valueEl) valueEl.textContent = MiAuto.getApiKey();
    }
    paint();

    var copyBtn = $('#copy-key-btn');
    if (copyBtn) {
      copyBtn.addEventListener('click', function () {
        var key = MiAuto.getApiKey();
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(key).then(function () {
            toast('API key copied to clipboard.');
          }).catch(function () {
            toast('Could not copy automatically. Select the key and copy it.');
          });
        } else {
          toast('Clipboard not available. Select the key and copy it.');
        }
      });
    }

    var regenBtn = $('#regen-key-btn');
    if (regenBtn) {
      regenBtn.addEventListener('click', function () {
        if (!window.confirm('Regenerate the key? The old fake key stops working immediately.')) return;
        var fresh = MiAuto.regenerateKey();
        if (valueEl) valueEl.textContent = fresh;
        toast('New fake API key generated.');
      });
    }
  }

  /* settings page */

  function initSettingsPage() {
    var app = $('#settings-app');
    var locked = $('#settings-locked');
    if (!app) return;

    var user = MiAuto.currentUser();
    if (!user) {
      if (locked) locked.hidden = false;
      app.hidden = true;
      return;
    }
    if (locked) locked.hidden = true;
    app.hidden = false;

    var form = $('#settings-form');
    var business = $('#set-business');
    var notify = $('#set-notify');
    var timezone = $('#set-timezone');
    var template = $('#set-template');
    var email = $('#set-email');
    var errorBox = $('#settings-error');
    var submit = $('#settings-submit');

    var settings = MiAuto.getSettings();
    if (business) business.value = settings.businessName || '';
    if (notify) notify.checked = !!settings.notifyEmail;
    if (timezone) timezone.value = settings.timezone || 'Asia/Kuala_Lumpur';
    if (template) template.value = settings.defaultTemplate || '';
    if (email) email.value = user.email;

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      setFormError(errorBox, '');
      var okBusiness = validateFieldWrap(business, function (v) {
        return v.trim().length >= 2 ? '' : 'Please enter your business name.';
      });
      if (!okBusiness) { business.focus(); return; }

      submit.disabled = true;
      submit.textContent = 'Saving…';
      MiAuto.saveSettings({
        businessName: business.value.trim(),
        notifyEmail: notify.checked,
        timezone: timezone.value,
        defaultTemplate: template.value
      }).then(function () {
        toast('Settings saved.');
      }).catch(function () {
        setFormError(errorBox, 'Could not save settings. Please try again.');
      }).finally(function () {
        submit.disabled = false;
        submit.textContent = 'Save settings';
      });
    });

    var clearBtn = $('#clear-data-btn');
    if (clearBtn) {
      clearBtn.addEventListener('click', function () {
        if (!window.confirm('Clear all local demo data (accounts, runs, requests, settings) and reset the demo?')) return;
        MiAuto.clearLocalData().then(function () {
          toast('Local demo data cleared.');
          window.setTimeout(function () { window.location.href = '/'; }, 400);
        });
      });
    }
  }

  /* contact page */

  function initContactPage() {
    var form = $('#contact-form');
    if (!form) return;
    var fields = {
      name: $('#contact-name'),
      email: $('#contact-email'),
      phone: $('#contact-phone'),
      message: $('#contact-message')
    };
    var rules = {
      name: function (v) { return v.trim().length >= 2 ? '' : 'Please enter your name.'; },
      email: function (v) { return EMAIL_RE.test(v.trim()) ? '' : 'Please enter a valid email address.'; },
      phone: function (v) { return !v.trim() || PHONE_RE.test(v.trim()) ? '' : 'Please enter a valid phone number.'; },
      message: function (v) { return v.trim().length >= 10 ? '' : 'Please write a message of at least 10 characters.'; }
    };
    var submit = $('#contact-submit');
    var errorBox = $('#contact-error');

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      setFormError(errorBox, '');
      var firstInvalid = null;
      Object.keys(fields).forEach(function (key) {
        var ok = validateFieldWrap(fields[key], rules[key]);
        if (!ok && !firstInvalid) firstInvalid = fields[key];
      });
      if (firstInvalid) { firstInvalid.focus(); return; }

      var payload = {
        name: fields.name.value.trim(),
        email: fields.email.value.trim(),
        phone: fields.phone.value.trim(),
        message: fields.message.value.trim()
      };

      var original = submit.textContent;
      submit.disabled = true;
      submit.textContent = 'Sending…';

      MiAuto.sendContact(payload).then(function () {
        var wrap = $('#contact-form-wrap');
        var success = $('#contact-success');
        if (wrap) wrap.hidden = true;
        if (success) success.classList.add('show');
        var nameEl = $('#contact-success-name');
        if (nameEl) nameEl.innerHTML = payload.name;
        form.reset();
        toast('Message sent. We usually reply within one working day.');
      }).catch(function (err) {
        setFormError(errorBox, (err && err.message) || 'Could not send your message. Please try again.');
      }).finally(function () {
        submit.disabled = false;
        submit.textContent = original;
      });
    });
  }

  /* boot */

  function init() {
    initTheme();
    initNav();
    refreshAuthUI();

    var page = document.body.dataset.page || '';
    if (page === 'templates') initTemplates();
    else if (page === 'template-detail') initTemplateDetail();
    else if (page === 'request') initRequestPage();
    else if (page === 'signup') initSignupPage();
    else if (page === 'login') initLoginPage();
    else if (page === 'dashboard') initDashboard();
    else if (page === 'api-keys') initApiKeysPage();
    else if (page === 'settings') initSettingsPage();
    else if (page === 'contact') initContactPage();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
