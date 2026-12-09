/* ==========================================================================
   DIALYSIS HEROES — Box of Hope & Wall of Hope Controller
   ========================================================================== */
(function (window) {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    window.DH.ui.initShell('hope-box');

    var art = window.DH.art;
    var esc = window.DH.ui.escapeHtml;
    var soundEnabled = true;
    var currentShownMsg = null;

    var boxHost = document.getElementById('hope-box-svg-host');
    var boxVisual = document.getElementById('hope-box-visual');
    var particlesHost = document.getElementById('hope-particles');
    var openBtn = document.getElementById('open-hope-box-btn');
    var newMsgBtn = document.getElementById('hope-new-msg-btn');
    var saveMsgBtn = document.getElementById('hope-save-msg-btn');
    var soundBtn = document.getElementById('hope-sound-toggle');
    var drawCatSelect = document.getElementById('hope-draw-category');
    var cardReveal = document.getElementById('hope-card-reveal');
    var msgCatEl = document.getElementById('hope-msg-category');
    var msgSenderEl = document.getElementById('hope-msg-sender');
    var msgTextEl = document.getElementById('hope-msg-text');

    var composerForm = document.getElementById('hope-composer-form');
    var msgTypeSelect = document.getElementById('msg-type-select');
    var msgTargetHero = document.getElementById('msg-target-hero');
    var wallFilterSelect = document.getElementById('wall-filter-category');
    var wallGrid = document.getElementById('wall-messages-grid');
    var savedListEl = document.getElementById('saved-msgs-list');
    var savedCountEl = document.getElementById('saved-msgs-count');

    if (boxHost) boxHost.innerHTML = art.getBoxOfHopeSvg();

    // Populate categories
    window.DH.constants.MESSAGE_CATEGORIES.forEach(function (cat) {
      [drawCatSelect, msgTypeSelect, wallFilterSelect].forEach(function (sel) {
        if (!sel) return;
        var opt = document.createElement('option');
        opt.value = cat;
        opt.textContent = cat;
        sel.appendChild(opt);
      });
    });

    // Populate target heroes with encouragement enabled
    var initialState = window.DH.store.load();
    initialState.heroes
      .map(window.DH.store.getPublicHeroView)
      .filter(function (h) { return h && h.allowEncouragement; })
      .forEach(function (h) {
        var opt = document.createElement('option');
        opt.value = h.id;
        opt.textContent = h.displayName + ' (' + h.heroTitle + ')';
        msgTargetHero.appendChild(opt);
      });

    function spawnParticles() {
      if (!particlesHost) return;
      particlesHost.innerHTML = '';
      var shapes = [
        { svg: art.icon('star'), color: '#E9A825' },
        { svg: art.icon('heart'), color: '#EE5D6C' },
        { svg: art.icon('sparkles'), color: '#0A9396' }
      ];
      for (var i = 0; i < 12; i++) {
        var item = shapes[i % shapes.length];
        var span = document.createElement('span');
        span.className = 'hope-particle';
        span.style.left = (20 + Math.random() * 60) + '%';
        span.style.color = item.color;
        span.style.setProperty('--dx', Math.round((Math.random() - 0.5) * 90) + 'px');
        span.style.animationDelay = (i * 45) + 'ms';
        span.innerHTML = item.svg;
        particlesHost.appendChild(span);
      }
    }

    function openBoxAndDraw() {
      var state = window.DH.store.load();
      var selectedCat = drawCatSelect.value;
      var pool = state.hopeMessages.filter(function (m) {
        return m.approved === true && (selectedCat === 'all' || m.category === selectedCat);
      });

      if (!pool.length) {
        window.DH.ui.showToast('لا توجد رسائل معتمدة في هذا التصنيف حاليًا.', 'error');
        return;
      }

      // Avoid immediate repeat when multiple messages exist
      var candidates = pool;
      if (pool.length > 1 && currentShownMsg) {
        candidates = pool.filter(function (m) { return m.id !== currentShownMsg.id; });
      }
      var chosen = candidates[Math.floor(Math.random() * candidates.length)];
      currentShownMsg = chosen;

      boxVisual.classList.remove('is-open');
      cardReveal.classList.remove('is-animating');
      void boxVisual.offsetWidth; // Reflow to replay animation cleanly
      spawnParticles();
      boxVisual.classList.add('is-open');
      cardReveal.classList.add('is-animating');

      if (soundEnabled) {
        window.DH.ui.playHopeChime();
      }

      msgCatEl.textContent = chosen.category;
      msgSenderEl.textContent = chosen.anonymous ? 'من صديق محب للخير' : chosen.sender;
      msgTextEl.textContent = '«' + chosen.text + '»';
    }

    openBtn.addEventListener('click', openBoxAndDraw);
    newMsgBtn.addEventListener('click', openBoxAndDraw);

    soundBtn.addEventListener('click', function () {
      soundEnabled = !soundEnabled;
      soundBtn.setAttribute('aria-pressed', soundEnabled ? 'true' : 'false');
      soundBtn.textContent = soundEnabled ? 'الصوت الهادئ: مفعل' : 'الصوت الهادئ: متوقف';
    });

    saveMsgBtn.addEventListener('click', function () {
      if (!currentShownMsg) {
        window.DH.ui.showToast('افتح صندوق الأمل أولًا لاختيار رسالة وحفظها.', 'error');
        return;
      }
      var state = window.DH.store.load();
      if (state.savedMessageIds.indexOf(currentShownMsg.id) === -1) {
        state.savedMessageIds.push(currentShownMsg.id);
        window.DH.store.save(state);
        renderSavedMessages();
        window.DH.ui.showToast('تم حفظ الرسالة في قائمة "رسائلي المحفوظة".', 'success');
      } else {
        window.DH.ui.showToast('هذه الرسالة محفوظة بالفعل في قائمتك.');
      }
    });

    function renderSavedMessages() {
      var state = window.DH.store.load();
      var saved = state.savedMessageIds
        .map(function (id) { return state.hopeMessages.find(function (m) { return m.id === id; }); })
        .filter(Boolean);

      savedCountEl.textContent = saved.length + ' محفوظة';
      if (!saved.length) {
        savedListEl.innerHTML = '<div class="notice-bar"><span>اضغط على "افتح صندوق الأمل" ثم اختر "احتفظ برسالتي" لحفظ رسائلك المفضلة هنا.</span></div>';
        return;
      }

      savedListEl.innerHTML = saved.map(function (m) {
        return '<div class="wall-card wall-card--gold">' +
          '<p style="margin:0;font-weight:600;">"' + esc(m.text) + '"</p>' +
          '<div style="display:flex;align-items:center;justify-content:space-between;gap:0.5rem;">' +
          '  <span style="font-size:0.8rem;color:var(--ink-secondary);">' + esc(m.category) + '</span>' +
          '  <button type="button" class="btn btn-ghost btn-sm remove-saved-btn" data-id="' + esc(m.id) + '">إزالة</button>' +
          '</div>' +
          '</div>';
      }).join('');

      savedListEl.querySelectorAll('.remove-saved-btn').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var id = btn.getAttribute('data-id');
          var s = window.DH.store.load();
          s.savedMessageIds = s.savedMessageIds.filter(function (x) { return x !== id; });
          window.DH.store.save(s);
          renderSavedMessages();
        });
      });
    }

    function renderWallOfHope() {
      var state = window.DH.store.load();
      var filterCat = wallFilterSelect.value;
      var heroNames = {};
      state.heroes.forEach(function (h) {
        var pub = window.DH.store.getPublicHeroView(h);
        if (pub) heroNames[pub.id] = pub.displayName;
      });

      var approved = state.hopeMessages
        .filter(function (m) {
          return m.approved === true && (filterCat === 'all' || m.category === filterCat);
        })
        .sort(function (a, b) {
          if (Boolean(b.pinned) !== Boolean(a.pinned)) return b.pinned ? 1 : -1;
          return (b.createdAt || '').localeCompare(a.createdAt || '');
        });

      if (!approved.length) {
        wallGrid.innerHTML = '<div class="card" style="grid-column:1/-1;"><p style="margin:0;">لا توجد رسائل معتمدة في هذا التصنيف حاليًا.</p></div>';
        return;
      }

      wallGrid.innerHTML = approved.map(function (m) {
        var styleClass = m.cardStyle && m.cardStyle !== 'white' ? ' wall-card--' + m.cardStyle : '';
        var isDark = m.cardStyle === 'navy';
        var targetLabel = m.targetHeroId && heroNames[m.targetHeroId]
          ? 'موجهة إلى: ' + heroNames[m.targetHeroId]
          : 'رسالة عامة لصندوق الأمل';
        return '<article class="wall-card' + styleClass + '">' +
          '<div style="display:flex;align-items:center;justify-content:space-between;gap:0.4rem;flex-wrap:wrap;">' +
          '  <span class="badge ' + (isDark ? 'badge--gold' : 'badge--teal') + '">' + esc(m.category) + '</span>' +
             (m.pinned ? '<span class="badge badge--gold">رسالة مثبتة</span>' : '') +
          '</div>' +
          '<p style="margin:0;font-size:1.03rem;font-weight:600;line-height:1.6;">«' + esc(m.text) + '»</p>' +
          '<div style="display:flex;justify-content:space-between;gap:0.5rem;flex-wrap:wrap;font-size:0.78rem;opacity:0.86;padding-top:0.5rem;border-top:1px solid rgba(128,128,128,0.22);">' +
          '  <span>' + (m.anonymous ? 'مرسل: دون اسم' : 'مرسل: ' + esc(m.sender)) + '</span>' +
          '  <span>' + esc(targetLabel) + '</span>' +
          '</div>' +
          '</article>';
      }).join('');
    }

    composerForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var text = (document.getElementById('msg-body-input').value || '').trim();
      var sender = (document.getElementById('msg-sender-input').value || '').trim();
      var anon = document.getElementById('msg-anon-check').checked;
      var category = msgTypeSelect.value;
      var targetHeroId = msgTargetHero.value || null;
      var cardStyle = document.getElementById('msg-card-style').value;

      if (!text) return;

      var state = window.DH.store.load();
      state.hopeMessages.push({
        id: window.DH.store.makeId('msg'),
        text: text,
        category: category,
        sender: anon ? 'مجهول' : (sender || 'مشارك داعم'),
        anonymous: anon || !sender,
        cardStyle: cardStyle,
        targetHeroId: targetHeroId,
        approved: false, // Pending admin moderation
        pinned: false,
        createdAt: new Date().toISOString().slice(0, 10)
      });
      window.DH.store.save(state);
      composerForm.reset();
      window.DH.ui.showToast('وصلت رسالتك إلى صندوق المراجعة! ستظهر في جدار الأمل بعد موافقة الإدارة.', 'success');
    });

    wallFilterSelect.addEventListener('change', renderWallOfHope);

    renderSavedMessages();
    renderWallOfHope();
  });
})(window);
