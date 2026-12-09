/* ==========================================================================
   DIALYSIS HEROES — Interactive Activities, Flip Game, Challenges & Gallery
   ========================================================================== */
(function (window) {
  'use strict';

  var GAME_PROMPTS = [
    { kind: 'رسالة أمل', text: 'ابتسامتك اليوم هي أجمل وسام شجاعة ترتديه.' },
    { kind: 'تحدٍ إيجابي', text: 'اختر لونًا تحبه وارسم نجمة صغيرة على ورقة.' },
    { kind: 'رسالة أمل', text: 'كل خطوة تخطوها تستحق أن نصفّق لك عليها بفخر.' },
    { kind: 'تحدٍ إيجابي', text: 'أرسل كلمة "شكرًا" لشخص أسعدك اليوم.' },
    { kind: 'رسالة أمل', text: 'أنت أقوى مما تتخيل، وغدًا يحمل فرحًا جديدًا.' },
    { kind: 'تحدٍ إيجابي', text: 'اختر لقبًا بطوليًا تفتخر به واذكر سبب اختيارك.' },
    { kind: 'رسالة أمل', text: 'النجوم تلمع أكثر حين نجتمع لنشجع بعضنا.' },
    { kind: 'تحدٍ إيجابي', text: 'خذ نفسًا عميقًا وابتسم، ثم احكِ لأهلك عن حلم جميل.' },
    { kind: 'رسالة أمل', text: 'وجودك يصنع فرقًا حقيقيًا في حياة كل من يحبك.' },
    { kind: 'تحدٍ إيجابي', text: 'شارك رسالة مشجعة داخل صندوق الأمل لصديق آخر.' }
  ];

  document.addEventListener('DOMContentLoaded', function () {
    window.DH.ui.initShell('activities');

    var art = window.DH.art;
    var esc = window.DH.ui.escapeHtml;

    var starsBadge = document.getElementById('my-session-stars');
    var badgesGrid = document.getElementById('badges-catalog-grid');
    var flipGrid = document.getElementById('hope-flip-grid');
    var reshuffleBtn = document.getElementById('game-reshuffle-btn');
    var challengesGrid = document.getElementById('challenges-grid');
    var galleryGrid = document.getElementById('achievements-gallery-grid');
    var shareForm = document.getElementById('gallery-share-form');

    function updateEarnedStarsBanner() {
      var state = window.DH.store.load();
      var total = 0;
      state.challenges.forEach(function (ch) {
        if (state.completedChallengeIds.indexOf(ch.id) !== -1) {
          total += Number(ch.stars) || 1;
        }
      });
      starsBadge.textContent = 'نجوم التحديات المكتملة: ' + total + ' نجمة';
    }

    function renderBadges() {
      var state = window.DH.store.load();
      badgesGrid.innerHTML = state.badges.map(function (b) {
        return '<article class="card" style="flex-direction:row;align-items:center;">' +
          '<div style="flex-shrink:0;">' + art.getBadgeSvg(b.id) + '</div>' +
          '<div>' +
          '  <h3 style="margin:0 0 0.2rem;font-size:1.05rem;">' + esc(b.name) + '</h3>' +
          '  <p style="margin:0;font-size:0.86rem;color:var(--ink-secondary);">' + esc(b.desc) + '</p>' +
          '</div>' +
          '</article>';
      }).join('');
    }

    function renderFlipGame() {
      var state = window.DH.store.load();
      var approvedPool = state.hopeMessages
        .filter(function (m) { return m.approved === true; })
        .map(function (m) { return { kind: m.category, text: m.text }; });
      var combined = GAME_PROMPTS.concat(approvedPool);

      // Shuffle copy
      var shuffled = combined.slice().sort(function () { return Math.random() - 0.5; }).slice(0, 8);

      flipGrid.innerHTML = shuffled.map(function (card, idx) {
        return '<button type="button" class="flip-card" aria-label="افتح البطاقة رقم ' + (idx + 1) + '">' +
          '<div class="flip-card-inner">' +
          '  <div class="flip-face flip-front">' +
               art.icon('sparkles') +
          '    <strong style="font-size:1.1rem;">بطاقة أمل #' + (idx + 1) + '</strong>' +
          '    <span style="font-size:0.8rem;opacity:0.85;">اضغط للكشف عن الرسالة</span>' +
          '  </div>' +
          '  <div class="flip-face flip-back">' +
          '    <span class="badge badge--teal">' + esc(card.kind) + '</span>' +
          '    <p style="margin:0;font-size:0.9rem;font-weight:700;line-height:1.45;">«' + esc(card.text) + '»</p>' +
          '  </div>' +
          '</div>' +
          '</button>';
      }).join('');

      flipGrid.querySelectorAll('.flip-card').forEach(function (cardBtn) {
        cardBtn.addEventListener('click', function () {
          var flipped = cardBtn.classList.toggle('is-flipped');
          if (flipped) window.DH.ui.playHopeChime();
        });
      });
    }

    function renderChallenges() {
      var state = window.DH.store.load();
      challengesGrid.innerHTML = state.challenges.map(function (ch) {
        var done = state.completedChallengeIds.indexOf(ch.id) !== -1;
        return '<article class="card" style="' + (done ? 'border-color:var(--status-success);background:var(--status-success-bg);' : '') + '">' +
          '<div style="display:flex;align-items:center;justify-content:space-between;gap:0.5rem;">' +
          '  <span class="badge badge--gold tabular">' + art.icon('star') + '<span>+' + esc(ch.stars) + ' نجمة تشجيعية</span></span>' +
             (done ? '<span class="badge badge--success">أُنجز بنجاح</span>' : '') +
          '</div>' +
          '<h3 style="margin:0;font-size:1.12rem;">' + esc(ch.title) + '</h3>' +
          '<p style="margin:0;font-size:0.9rem;color:var(--ink-secondary);flex-grow:1;">' + esc(ch.desc) + '</p>' +
          '<button type="button" class="btn ' + (done ? 'btn-outline' : 'btn-primary') + ' btn-sm toggle-challenge-btn" data-id="' + esc(ch.id) + '">' +
            (done ? 'التحدي مكتمل — إلغاء التحديد' : 'أتممتُ هذا التحدي!') +
          '</button>' +
          '</article>';
      }).join('');

      challengesGrid.querySelectorAll('.toggle-challenge-btn').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var id = btn.getAttribute('data-id');
          var s = window.DH.store.load();
          var idx = s.completedChallengeIds.indexOf(id);
          if (idx === -1) {
            s.completedChallengeIds.push(id);
            window.DH.ui.playHopeChime();
            window.DH.ui.showToast('أحسنت يا بطل! تمت إضافة نجوم التشجيع لرصيدك.', 'success');
          } else {
            s.completedChallengeIds.splice(idx, 1);
          }
          window.DH.store.save(s);
          updateEarnedStarsBanner();
          renderChallenges();
        });
      });
    }

    function renderGallery() {
      var state = window.DH.store.load();
      var approvedGallery = state.gallery.filter(function (g) { return g.approved !== false; });
      var recentCerts = state.certificates.slice(-2).reverse();

      var itemsHtml = approvedGallery.map(function (g) {
        return '<article class="card">' +
          '<div style="display:flex;justify-content:space-between;gap:0.5rem;flex-wrap:wrap;">' +
          '  <span class="badge badge--teal">' + esc(g.category) + '</span>' +
          '  <span class="badge tabular">' + esc(g.date) + '</span>' +
          '</div>' +
          '<h3 style="margin:0;font-size:1.08rem;">' + esc(g.title) + '</h3>' +
          '<p style="margin:0;font-size:0.88rem;color:var(--ink-secondary);flex-grow:1;">' + esc(g.caption) + '</p>' +
          '<div style="font-size:0.82rem;font-weight:700;color:var(--brand-blue);">البطل: ' + esc(g.heroName) + '</div>' +
          '</article>';
      }).join('');

      var certCardsHtml = recentCerts.map(function (c) {
        return '<article class="card" style="background:var(--bg-gold-tint);border-color:#F0D28B;">' +
          '<span class="badge badge--gold" style="width:fit-content;">تكريم شهادة رقمية</span>' +
          '<h3 style="margin:0;font-size:1.08rem;">' + esc(c.certType) + ' — ' + esc(c.childName) + '</h3>' +
          '<p style="margin:0;font-size:0.88rem;color:var(--ink-secondary);">' + esc(c.reason) + '</p>' +
          '<a class="btn btn-outline btn-sm" href="certificates.html" style="width:fit-content;">عرض وتصميم الشهادات</a>' +
          '</article>';
      }).join('');

      galleryGrid.innerHTML = itemsHtml + certCardsHtml;
    }

    shareForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var heroName = (document.getElementById('gal-hero-name').value || '').trim();
      var title = (document.getElementById('gal-title').value || '').trim();
      if (!heroName || !title) return;
      var s = window.DH.store.load();
      s.gallery.push({
        id: window.DH.store.makeId('gal'),
        title: title,
        heroName: heroName,
        category: 'إنجاز مشارك',
        caption: 'تمت مشاركته داخل الموقع وبانتظار موافقة الإدارة للعرض الدائم.',
        approved: false,
        consentVerified: false,
        date: new Date().toISOString().slice(0, 10)
      });
      window.DH.store.save(s);
      shareForm.reset();
      window.DH.ui.showToast('وصل إنجازك للإدارة وسيُعرض في المعرض بعد المراجعة.', 'success');
    });

    reshuffleBtn.addEventListener('click', renderFlipGame);

    updateEarnedStarsBanner();
    renderBadges();
    renderFlipGame();
    renderChallenges();
    renderGallery();
  });
})(window);
