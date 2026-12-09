/* ==========================================================================
   DIALYSIS HEROES — Hero Detail Page Controller
   ========================================================================== */
(function (window) {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    window.DH.ui.initShell('heroes');

    var params = new URLSearchParams(window.location.search);
    var heroId = params.get('id');
    var state = window.DH.store.load();
    var art = window.DH.art;
    var esc = window.DH.ui.escapeHtml;

    var rawHero = state.heroes.find(function (h) { return h.id === heroId; });
    var hero = window.DH.store.getPublicHeroView(rawHero);

    var headerEl = document.getElementById('hero-detail-header');
    var bodyEl = document.getElementById('hero-detail-body');

    if (!hero) {
      headerEl.innerHTML = '<h1 class="page-title">ملف البطل غير متاح حاليًا</h1>';
      bodyEl.innerHTML = '<div class="card"><p style="margin:0;">قد يكون هذا الملف مخفيًا احترامًا للخصوصية أو غير موجود. يمكنك تصفح بقية أبطال المشروع.</p><a class="btn btn-primary" style="width:fit-content;" href="heroes.html">عرض جميع الأبطال</a></div>';
      return;
    }

    document.title = 'DIALYSIS HEROES – ' + hero.displayName;

    var avatarHtml = hero.photoDataUrl
      ? '<img src="' + esc(hero.photoDataUrl) + '" alt="' + esc(hero.displayName) + '">'
      : art.getHeroAvatarSvg(hero.avatarId);

    headerEl.innerHTML =
      '<div style="display:flex;flex-wrap:wrap;align-items:center;gap:1.5rem;">' +
      '  <div class="hero-avatar" style="width:96px;height:96px;border-width:3px;">' + avatarHtml + '</div>' +
      '  <div>' +
      '    <div style="display:flex;flex-wrap:wrap;gap:0.5rem;margin-bottom:0.45rem;">' +
      '      <span class="badge badge--gold">' + esc(hero.heroTitle) + '</span>' +
             (hero.age ? '<span class="badge badge--teal">' + esc(hero.age) + ' سنوات</span>' : '') +
      '      <span class="badge badge--teal tabular">' + art.icon('star') + '<span>' + esc(hero.stars) + ' نجمة رقمية</span></span>' +
      '    </div>' +
      '    <h1 class="page-title" style="margin-bottom:0.25rem;">' + esc(hero.displayName) + '</h1>' +
      '    <p class="page-lead">"' + esc(hero.motto) + '"</p>' +
      '  </div>' +
      '</div>';

    var badgesMap = {};
    state.badges.forEach(function (b) { badgesMap[b.id] = b; });

    var badgesHtml = hero.badges.map(function (bid) {
      var b = badgesMap[bid];
      if (!b) return '';
      return '<div style="display:flex;align-items:center;gap:0.75rem;padding:0.75rem;border:1px solid var(--rule-hairline);border-radius:var(--radius-sm);background:var(--bg-surface);">' +
        art.getBadgeSvg(b.id) +
        '<div><strong style="display:block;font-size:0.95rem;">' + esc(b.name) + '</strong><span style="font-size:0.8rem;color:var(--ink-secondary);">' + esc(b.desc) + '</span></div>' +
        '</div>';
    }).join('');

    var achievementsHtml = hero.achievements.map(function (item) {
      return '<li style="display:flex;align-items:center;gap:0.6rem;padding:0.55rem 0;border-bottom:1px solid var(--rule-hairline);">' +
        '<span style="color:var(--brand-gold-bright);">' + art.icon('check') + '</span>' +
        '<span>' + esc(item) + '</span>' +
        '</li>';
    }).join('');

    var heroMessages = state.hopeMessages.filter(function (m) {
      return m.approved === true && m.targetHeroId === hero.id;
    });

    var msgsHtml = heroMessages.length
      ? heroMessages.map(function (m) {
          return '<div class="wall-card wall-card--teal">' +
            '<p style="margin:0;font-weight:600;">"' + esc(m.text) + '"</p>' +
            '<div style="display:flex;justify-content:space-between;font-size:0.8rem;color:var(--ink-muted);">' +
            '  <span>' + (m.anonymous ? 'من صديق محب للخير' : esc(m.sender)) + '</span>' +
            '  <span>' + esc(m.createdAt) + '</span>' +
            '</div>' +
            '</div>';
        }).join('')
      : '<p style="margin:0;color:var(--ink-secondary);">لم تُربط رسائل مخصصة بهذا البطل بعد — يمكنك إرسال أول رسالة تشجيع له!</p>';

    var canSendEncouragement = state.settings.allowHeroEncouragement && hero.allowEncouragement;

    var formHtml = canSendEncouragement
      ? '<form id="hero-encourage-form" style="display:grid;gap:0.9rem;">' +
        '  <div class="form-group">' +
        '    <label class="form-label" for="enc-sender">اسمك أو صفتك (اختياري)</label>' +
        '    <input class="form-control" id="enc-sender" type="text" placeholder="مثال: صديق الأبطال أو اتركه فارغًا للإرسال دون اسم">' +
        '  </div>' +
        '  <div class="form-group">' +
        '    <label class="form-label" for="enc-text">رسالة التشجيع *</label>' +
        '    <textarea class="form-control" id="enc-text" required placeholder="اكتب كلمات صادقة وإيجابية للبطل..."></textarea>' +
        '  </div>' +
        '  <button type="submit" class="btn btn-primary">' + art.icon('heart') + '<span>إرسال رسالة تشجيع</span></button>' +
        '  <p style="margin:0;font-size:0.8rem;color:var(--ink-muted);">تصل الرسالة إلى قائمة المراجعة في لوحة الإدارة ولا تُنشر إلا بعد اعتمادها حفاظًا على أمان الأطفال.</p>' +
        '</form>'
      : '<div class="notice-bar"><span>ميزة إرسال الرسائل المباشرة لهذا الملف موقوفة حاليًا بناءً على تفضيل الإدارة أو ولي الأمر. يمكنك إرسال رسالة عامة عبر <a href="hope-box.html" style="text-decoration:underline;font-weight:700;">صندوق الأمل</a>.</span></div>';

    bodyEl.innerHTML =
      '<div class="grid-2" style="align-items:start;">' +
      '  <div style="display:grid;gap:1.5rem;">' +
      '    <article class="card">' +
      '      <h2 style="margin:0;font-size:1.3rem;">قصة رحلة البطل</h2>' +
      '      <p style="margin:0;color:var(--ink-secondary);">' + esc(hero.story) + '</p>' +
      '      <div class="notice-bar notice-bar--privacy" style="margin-top:0.5rem;"><span>لا تتضمن هذه الصفحة أي بيانات طبية خاصة التزامًا بميثاق حماية الطفل.</span></div>' +
      '    </article>' +
      '    <article class="card">' +
      '      <h2 style="margin:0;font-size:1.3rem;">الإنجازات والمشاركات</h2>' +
      '      <ul style="list-style:none;margin:0;padding:0;">' + achievementsHtml + '</ul>' +
      '    </article>' +
      '    <article class="card">' +
      '      <h2 style="margin:0;font-size:1.3rem;">شارات الإنجاز الرقمية</h2>' +
      '      <div style="display:grid;gap:0.75rem;">' + (badgesHtml || '<p style="margin:0;color:var(--ink-muted);">تُمنح الشارات من لوحة الإدارة عند إتمام الأنشطة.</p>') + '</div>' +
      '    </article>' +
      '  </div>' +
      '  <div style="display:grid;gap:1.5rem;">' +
      '    <article class="card">' +
      '      <h2 style="margin:0;font-size:1.3rem;">رسائل الدعم المعتمدة</h2>' +
      '      <div style="display:grid;gap:0.75rem;">' + msgsHtml + '</div>' +
      '    </article>' +
      '    <article class="card">' +
      '      <h2 style="margin:0;font-size:1.3rem;">أرسل رسالة تشجيع</h2>' +
             formHtml +
      '    </article>' +
      '  </div>' +
      '</div>';

    var form = document.getElementById('hero-encourage-form');
    if (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var text = (document.getElementById('enc-text').value || '').trim();
        var sender = (document.getElementById('enc-sender').value || '').trim();
        if (!text) return;
        var current = window.DH.store.load();
        current.hopeMessages.push({
          id: window.DH.store.makeId('msg'),
          text: text,
          category: 'رسائل تشجيع للأطفال',
          sender: sender || 'مشارك داعم',
          anonymous: !sender,
          cardStyle: 'teal',
          targetHeroId: hero.id,
          approved: false, // Moderation required before appearing publicly
          pinned: false,
          createdAt: new Date().toISOString().slice(0, 10)
        });
        window.DH.store.save(current);
        form.reset();
        window.DH.ui.showToast('تم إرسال رسالتك بنجاح! ستظهر بعد مراجعتها من الإدارة.', 'success');
      });
    }
  });
})(window);
