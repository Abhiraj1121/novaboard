/* Fills {{placeholders}}, builds the menu, and flags anything not yet filled in. No network requests, no tracking. */
(function () {
  var C = window.NB_LEGAL || {}, pages = [['index.html', 'Overview'], ['terms.html', 'Terms of Use'], ['privacy.html', 'Privacy'], ['services.html', 'Third-party services'], ['security.html', 'Security'], ['feedback.html', 'Feedback'], ['licenses.html', 'Licences']];
  var here = (location.pathname.split('/').pop() || 'index.html');
  var hd = document.createElement('header'); hd.className = 'top';
  hd.innerHTML = '<div class="in"><a class="brand" href="index.html"></a><nav aria-label="Legal pages"></nav></div>';
  hd.querySelector('.brand').textContent = C.product || 'NovaBoard';
  var nav = hd.querySelector('nav'); pages.forEach(function (p) { var a = document.createElement('a'); a.href = p[0]; a.textContent = p[1]; if (p[0] === here) a.setAttribute('aria-current', 'page'); nav.appendChild(a); });
  document.body.insertBefore(hd, document.body.firstChild);
  var open = 0;
  document.querySelectorAll('[data-cfg]').forEach(function (el) { var v = C[el.getAttribute('data-cfg')] || ''; el.textContent = v; if (/^\[.*\]$/.test(v) || !v) { el.classList.add('todo'); open++; } });
  document.querySelectorAll('a[data-mail]').forEach(function (a) { var v = C[a.getAttribute('data-mail')] || ''; a.textContent = v; if (/^\[.*\]$/.test(v) || !v) { a.classList.add('todo'); a.removeAttribute('href'); open++; } else a.href = 'mailto:' + v; });
  document.querySelectorAll('a[data-url]').forEach(function (a) { var v = C[a.getAttribute('data-url')] || ''; if (/^https?:\/\//.test(v)) { a.href = v; a.rel = 'noopener noreferrer'; a.target = '_blank'; } else { a.setAttribute('aria-disabled', 'true'); a.removeAttribute('href'); a.textContent = a.getAttribute('data-off') || 'Not available yet'; open++; } });
  document.querySelectorAll('[data-cfg-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });
  if (open) { var d = document.createElement('div'); d.id = 'draft'; d.setAttribute('role', 'note'); d.textContent = 'DRAFT: ' + open + ' detail(s) in highlighted [brackets] still need to be filled in legal/config.js, and these pages should be reviewed by a qualified lawyer before publishing.'; document.body.insertBefore(d, document.body.firstChild); }
  var f = document.querySelector('footer'); if (f && C.version) f.insertAdjacentHTML('beforeend', ' · Version ' + String(C.version).replace(/[<>&]/g, ''));
})();
