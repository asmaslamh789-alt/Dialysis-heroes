/* ==========================================================================
   DIALYSIS HEROES — Our Heroes Directory Controller
   ========================================================================== */
(function (window) {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    window.DH.ui.initShell('heroes');

    var searchInput = document.getElementById('heroes-search');
    var ageFilter = document.getElementById('heroes-age-filter');
    var resetBtn = document.getElementById('heroes-reset-filter');
    var grid = document.getElementById('heroes-grid');
    var countBar = document.getElementById('heroes-count-bar');
    var art = window.DH.art;
    var esc = window.DH.ui.escapeHtml;

    function render() {
      var state = window.DH.store.load();
      var q = (searchInput.value || '').trim().toLowerCase();
      var ageVal = ageFilter.value;

      var list = state.heroes
        .map(window.DH.store.getPublicHeroView)
        .filter(Boolean)
        .filter(function (h) {
          var matchesSearch = !q ||
            h.displayName.toLowerCase().indexOf(q) !== -1 ||
            h.heroTitle.toLowerCase().indexOf(q) !== -1;
          var matchesAge = ageVal === 'all' || (h.ageGroup && h.ageGroup === ageVal);
          return matchesSearch && matchesAge;
        });

      countBar.textContent = 'يعرض حاليًا ' + list.length + ' بطلًا';

      if (!list.length) {
        grid.innerHTML = '<div class="card" style="grid-column:1/-1;text-align:center;padding:2rem;">' +
          '<strong>لم يتم العثور على أبطال مطابقين لخيارات البحث الحالية.</strong>' +
          '<p style="margin:0;color:var(--ink-secondary);">جرب مسح نص البحث أو اختيار جميع الأعمار.</p>' +
          '</div>';
        return;
      }

      grid.innerHTML = list.map(function (h) {
        var avatarHtml = h.photoDataUrl
          ? '<img src="' + esc(h.photoDataUrl) + '" alt="' + esc(h.displayName) + '">'
          : art.getHeroAvatarSvg(h.avatarId);

        var ageBadge = h.age
          ? '<span class="badge">' + esc(h.age) + ' سنوات</span>'
          : '<span class="badge">العمر محفوظ للخصوصية</span>';

        return '<article class="hero-card">' +
          '<div class="hero-card-top">' +
          '  <div class="hero-avatar">' + avatarHtml + '</div>' +
          '  <div>' +
          '    <h2 class="hero-card-name">' + esc(h.displayName) + '</h2>' +
          '    <div class="hero-card-meta">' +
          '      <span class="badge badge--gold">' + esc(h.heroTitle) + '</span>' +
                 ageBadge +
          '    </div>' +
          '  </div>' +
          '</div>' +
          '<blockquote class="hero-card-quote">"' + esc(h.motto) + '"</blockquote>' +
          '<div class="hero-card-footer">' +
          '  <span class="badge badge--teal tabular">' + art.icon('star') + '<span>' + esc(h.stars) + ' نجمة • ' + esc(h.achievements.length) + ' إنجازات</span></span>' +
          '  <a class="btn btn-primary btn-sm" href="hero.html?id=' + encodeURIComponent(h.id) + '">اكتشف قصة البطل</a>' +
          '</div>' +
          '</article>';
      }).join('');
    }

    searchInput.addEventListener('input', render);
    ageFilter.addEventListener('change', render);
    resetBtn.addEventListener('click', function () {
      searchInput.value = '';
      ageFilter.value = 'all';
      render();
    });

    render();
  });
})(window);
