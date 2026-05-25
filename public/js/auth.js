/* ============================================
   AUTH — Client-side logic for login/signup/dashboard
   ============================================ */

(function () {
  'use strict';

  function showError(msg) {
    var el = document.getElementById('auth-error');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('visible');
  }

  function hideError() {
    var el = document.getElementById('auth-error');
    if (!el) return;
    el.classList.remove('visible');
  }

  function setLoading(btn, loading) {
    if (!btn) return;
    btn.disabled = loading;
    btn.textContent = loading ? 'Please wait...' : btn.dataset.label;
  }

  // --- Login Form ---
  var loginForm = document.getElementById('login-form');
  if (loginForm) {
    var loginBtn = document.getElementById('submit-btn');
    loginBtn.dataset.label = loginBtn.textContent;

    loginForm.addEventListener('submit', function (e) {
      e.preventDefault();
      hideError();
      setLoading(loginBtn, true);

      var email = document.getElementById('email').value.trim();
      var password = document.getElementById('password').value;

      fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email, password: password }),
      })
        .then(function (res) { return res.json().then(function (data) { return { ok: res.ok, data: data }; }); })
        .then(function (result) {
          if (!result.ok) {
            showError(result.data.error || 'Login failed.');
            setLoading(loginBtn, false);
            return;
          }
          window.location.href = '/dashboard.html';
        })
        .catch(function () {
          showError('Network error. Please try again.');
          setLoading(loginBtn, false);
        });
    });
  }

  // --- Signup Form ---
  var signupForm = document.getElementById('signup-form');
  if (signupForm) {
    var signupBtn = document.getElementById('submit-btn');
    signupBtn.dataset.label = signupBtn.textContent;

    signupForm.addEventListener('submit', function (e) {
      e.preventDefault();
      hideError();
      setLoading(signupBtn, true);

      var name = document.getElementById('name').value.trim();
      var email = document.getElementById('email').value.trim();
      var password = document.getElementById('password').value;

      fetch('/api/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: name, email: email, password: password }),
      })
        .then(function (res) { return res.json().then(function (data) { return { ok: res.ok, data: data }; }); })
        .then(function (result) {
          if (!result.ok) {
            showError(result.data.error || 'Signup failed.');
            setLoading(signupBtn, false);
            return;
          }
          window.location.href = '/dashboard.html';
        })
        .catch(function () {
          showError('Network error. Please try again.');
          setLoading(signupBtn, false);
        });
    });
  }

  // --- Dashboard ---
  var dashPage = document.querySelector('.dash-page');
  if (dashPage) {
    fetch('/api/auth/me')
      .then(function (res) {
        if (!res.ok) {
          window.location.href = '/login.html';
          throw new Error('not authenticated');
        }
        return res.json();
      })
      .then(function (data) {
        var user = data.user;

        var nameEl = document.getElementById('dash-name');
        var emailEl = document.getElementById('dash-email');
        var avatarEl = document.getElementById('dash-avatar');
        var welcomeEl = document.getElementById('welcome-heading');
        var badgeEl = document.getElementById('provider-badge');

        if (nameEl) nameEl.textContent = user.name;
        if (emailEl) emailEl.textContent = user.email;
        if (welcomeEl) welcomeEl.textContent = 'Welcome, ' + user.name.split(' ')[0] + '!';

        if (avatarEl) {
          if (user.avatar) {
            avatarEl.innerHTML = '<img src="' + user.avatar + '" alt="avatar" />';
          } else {
            var initials = user.name.split(' ').map(function (w) { return w[0]; }).join('').toUpperCase().slice(0, 2);
            avatarEl.textContent = initials;
          }
        }

        if (badgeEl) {
          var providerLabels = { local: 'Email', google: 'Google', github: 'GitHub' };
          badgeEl.textContent = 'Signed in with ' + (providerLabels[user.provider] || user.provider);
          badgeEl.classList.add(user.provider);
        }
      })
      .catch(function () {});

    var logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn) {
      logoutBtn.addEventListener('click', function () {
        fetch('/api/auth/logout', { method: 'POST' })
          .then(function () { window.location.href = '/login.html'; })
          .catch(function () { window.location.href = '/login.html'; });
      });
    }
  }

  // --- Show OAuth error from URL params ---
  var params = new URLSearchParams(window.location.search);
  var errParam = params.get('error');
  if (errParam) {
    var msgs = {
      google_failed: 'Google sign-in failed. Please try again.',
      github_failed: 'GitHub sign-in failed. Please try again.',
    };
    showError(msgs[errParam] || 'Authentication failed. Please try again.');
  }
})();
