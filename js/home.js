/* ==========================================================================
   DIALYSIS HEROES — Home Page Controller
   ========================================================================== */
(function (window) {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    window.DH.ui.initShell('home');

    var state = window.DH.store.load();
    var art = window.DH.art;
    var esc = window.DH.ui.escapeHtml;

    // 1. Dynamic Hero Copy from Settings
    var titleEl = document.getElementById('home-hero-title');
    var subEl = document.getElementById('home-hero-subtitle');
    if (titleEl && state.settings.heroTitle) titleEl.textContent = state.settings.heroTitle;
    if (subEl && state.settings.heroSubtitle) subEl.textContent = state.settings.heroSubtitle;

    var illEl = document.getElementById('home-hero-illustration');
    if (illEl) illEl.innerHTML = art.getHeroBannerIllustrationSvg();

    // 2. Live Project Statistics
    var stats = window.DH.store.getStats(state);
    var statsNoteEl = document.getElementById('home-stats-note');
    if (statsNoteEl) {
      statsNoteEl.textContent = stats.isCustom
        ? 'أرقام محدّثة ومُعتمدة من لوحة الإدارة.'
        : 'أرقام محسوبة مباشرة من السجلات النشطة حاليًا (تشمل بيانات العرض النموذجية حتى يتم تحديثها من الإدارة).';
    }

    var statsGrid = document.getElementById('home-stats-grid');
    if (statsGrid) {
      var cells = [
        { num: stats.heroesCount, label: 'الأبطال المشاركون', sub: 'ملفات أطفال بموافقة ولي الأمر' },
        { num: stats.messagesCount, label: 'رسائل الأمل المعتمدة', sub: 'كلمات تشجيع داخل صندوق وجدار الأمل' },
        { num: stats.certificatesCount, label: 'الشهادات الرقمية الصادرة', sub: 'شهادات تكريم جاهزة للطباعة A4' },
        { num: stats.resourcesCount, label: 'الموارد التعليمية المتاحة', sub: 'ملفات PDF مجانية للتلوين والأنشطة' }
      ];
      statsGrid.innerHTML = cells.map(function (c) {
        return '<div class="stat-cell">' +
          '<span class="stat-num tabular">' + esc(c.num) + '</span>' +
          '<span class="stat-label">' + esc(c.label) + '</span>' +
          '<span class="stat-sub">' + esc(c.sub) + '</span>' +
          '</div>';
      }).join('');
    }

    // 3. Latest Heroes (top 3 visible, privacy filtered)
    var latestHeroesEl = document.getElementById('home-latest-heroes');
    if (latestHeroesEl) {
      var publicHeroes = state.heroes
        .map(window.DH.store.getPublicHeroView)
        .filter(Boolean)
        .slice(0, 3);

      if (!publicHeroes.length) {
        latestHeroesEl.innerHTML = '<p style="color:var(--ink-muted);margin:0;">لا توجد ملفات أبطال معروضة حاليًا.</p>';
      } else {
        latestHeroesEl.innerHTML = publicHeroes.map(function (h) {
          var avatarHtml = h.photoDataUrl
            ? '<img src="' + esc(h.photoDataUrl) + '" alt="' + esc(h.displayName) + '">'
            : art.getHeroAvatarSvg(h.avatarId);
          return '<a href="hero.html?id=' + encodeURIComponent(h.id) + '" class="card card--interactive" style="padding:0.85rem;">' +
            '<div style="display:flex;align-items:center;gap:0.75rem;">' +
            '  <div class="hero-avatar" style="width:48px;height:48px;">' + avatarHtml + '</div>' +
            '  <div>' +
            '    <strong style="display:block;">' + esc(h.displayName) + '</strong>' +
            '    <span class="badge badge--gold" style="margin-top:0.2rem;">' + esc(h.heroTitle) + '</span>' +
            '  </div>' +
            '</div>' +
            '<p style="margin:0;font-size:0.85rem;color:var(--ink-secondary);">' + esc(h.motto) + '</p>' +
            '</a>';
        }).join('');
      }
    }

    // 4. Latest Approved Hope Messages (top 3)
    var latestMsgsEl = document.getElementById('home-latest-messages');
    if (latestMsgsEl) {
      var msgs = state.hopeMessages.filter(function (m) { return m.approved === true; }).slice(-3).reverse();
      latestMsgsEl.innerHTML = msgs.map(function (m) {
        return '<div class="wall-card" style="padding:0.9rem;">' +
          '<p style="margin:0;font-weight:600;font-size:0.92rem;">"' + esc(m.text) + '"</p>' +
          '<div style="display:flex;justify-content:space-between;gap:0.5rem;font-size:0.78rem;color:var(--ink-muted);">' +
          '  <span>' + esc(m.category) + '</span>' +
          '  <span>' + (m.anonymous ? 'مشارك محب للخير' : esc(m.sender)) + '</span>' +
          '</div>' +
          '</div>';
      }).join('');
    }

    // 5. Latest Educational Resources (top 3)
    var latestResEl = document.getElementById('home-latest-resources');
    if (latestResEl) {
      var resList = state.resources.slice(0, 3);
      latestResEl.innerHTML = resList.map(function (r) {
        return '<div style="border:1px solid var(--rule-hairline);border-radius:var(--radius-sm);padding:0.85rem;display:grid;gap:0.45rem;">' +
          '<span class="badge badge--teal" style="width:fit-content;">' + esc(r.category) + '</span>' +
          '<strong style="font-size:0.95rem;">' + esc(r.title) + '</strong>' +
          '<div style="display:flex;gap:0.5rem;margin-top:0.25rem;">' +
          '  <button type="button" class="btn btn-outline btn-sm home-dl-res" data-id="' + esc(r.id) + '">' + art.icon('download') + '<span>تحميل PDF</span></button>' +
          '  <a class="btn btn-ghost btn-sm" href="resources.html">تصفح</a>' +
          '</div>' +
          '</div>';
      }).join('');

      latestResEl.querySelectorAll('.home-dl-res').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var id = btn.getAttribute('data-id');
          var fresh = window.DH.store.load();
          var found = fresh.resources.find(function (item) { return item.id === id; });
          if (!found) return;
          found.downloads = (found.downloads || 0) + 1;
          window.DH.store.save(fresh);
          window.DH.pdf.downloadResourcePdf(found).then(function () {
            window.DH.ui.showToast('تم تجهيز وتحميل ملف PDF بنجاح', 'success');
          });
        });
      });
    }
  });
})(window);
