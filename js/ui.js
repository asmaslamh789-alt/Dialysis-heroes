/* ==========================================================================
   DIALYSIS HEROES — Shared Shell (Header, Footer, Toast, Audio & Companion)
   ========================================================================== */
(function (window) {
  'use strict';

  var NAV_ITEMS = [
    { id: 'home', label: 'الرئيسية', href: 'index.html' },
    { id: 'heroes', label: 'أبطالنا', href: 'heroes.html' },
    { id: 'hope-box', label: 'صندوق الأمل', href: 'hope-box.html' },
    { id: 'certificates', label: 'الشهادات الرقمية', href: 'certificates.html' },
    { id: 'resources', label: 'الموارد التعليمية', href: 'resources.html' },
    { id: 'activities', label: 'الأنشطة التفاعلية', href: 'activities.html' },
    { id: 'about', label: 'عن المشروع', href: 'about.html' }
  ];

  var COMPANION_MESSAGES = [
    'مرحبًا يا بطل! وجودك هنا يصنع ابتسامة. هل جربت فتح صندوق الأمل اليوم؟',
    'تذكّر دائمًا: كل خطوة صغيرة تخطوها بشجاعة هي إنجاز كبير يستحق الاحتفال.',
    'يمكنك تصميم شهادة بطل الأمل باسمك وطباعتها أو حفظها بصيغة PDF مجانًا!',
    'في مكتبة الموارد التعليمية ستجد أوراق تلوين ومتاهات وبطاقات يمكنك طباعتها مع أسرتك.',
    'كلمة تشجيع صادقة منك في جدار الأمل قد تمنح طفلًا آخر يومًا مليئًا بالتفاؤل.'
  ];

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function showToast(message, type) {
    var container = document.getElementById('dh-toast-container');
    if (!container) {
      container = document.createElement('div');
      container.id = 'dh-toast-container';
      container.className = 'toast-container';
      container.setAttribute('aria-live', 'polite');
      document.body.appendChild(container);
    }
    var toast = document.createElement('div');
    toast.className = 'toast' + (type ? ' toast--' + type : '');
    toast.textContent = message;
    container.appendChild(toast);
    setTimeout(function () {
      if (toast.parentNode) toast.parentNode.removeChild(toast);
    }, 3600);
  }

  function playHopeChime() {
    try {
      var AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      var ctx = new AudioCtx();
      var notes = [523.25, 659.25, 783.99, 1046.5];
      var now = ctx.currentTime;
      notes.forEach(function (freq, idx) {
        var osc = ctx.createOscillator();
        var gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + idx * 0.11);
        gain.gain.setValueAtTime(0.001, now + idx * 0.11);
        gain.gain.exponentialRampToValueAtTime(0.07, now + idx * 0.11 + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.11 + 0.45);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + idx * 0.11);
        osc.stop(now + idx * 0.11 + 0.48);
      });
    } catch (e) {
      // Audio optional; ignore if blocked by autoplay policy
    }
  }

  function renderHeader(activePage) {
    var headerHost = document.getElementById('site-header-host');
    if (!headerHost) return;
    var art = window.DH.art;

    var linksHtml = NAV_ITEMS.map(function (item) {
      var cls = 'nav-link' + (item.id === activePage ? ' is-active' : '');
      return '<a class="' + cls + '" href="' + item.href + '">' + item.label + '</a>';
    }).join('');

    headerHost.innerHTML =
      '<a class="skip-link" href="#main-content">انتقل إلى المحتوى الرئيسي</a>' +
      '<div class="top-strip">' +
      '  <div class="container top-strip-inner">' +
      '    <span class="top-strip-motto">' +
             art.icon('sparkles') +
      '      <span>DIALYSIS HEROES — CARE • SUPPORT • HOPE</span>' +
      '    </span>' +
      '    <div class="top-strip-actions">' +
      '      <a class="top-strip-link" href="admin.html">' + art.icon('lock') + '<span>لوحة الإدارة</span></a>' +
      '    </div>' +
      '  </div>' +
      '</div>' +
      '<header class="site-header">' +
      '  <div class="container header-inner">' +
      '    <a class="brand-lockup" href="index.html">' +
      '      <span class="brand-logo-wrap"><img src="assets/logo.jpg" alt="شعار DIALYSIS HEROES"></span>' +
      '      <span class="brand-text">' +
      '        <span class="brand-title">DIALYSIS HEROES</span>' +
      '        <span class="brand-sub">أبطال الغسيل الكلوي</span>' +
      '      </span>' +
      '    </a>' +
      '    <nav class="main-nav" aria-label="التنقل الرئيسي">' + linksHtml + '</nav>' +
      '    <button type="button" class="nav-toggle" id="dh-nav-toggle" aria-label="فتح القائمة" aria-expanded="false">' +
             art.icon('menu') +
      '    </button>' +
      '  </div>' +
      '  <nav class="mobile-nav" id="dh-mobile-nav" aria-label="قائمة الهاتف">' + linksHtml +
      '    <a class="nav-link" href="admin.html">لوحة الإدارة</a>' +
      '  </nav>' +
      '</header>';

    var toggleBtn = document.getElementById('dh-nav-toggle');
    var mobileNav = document.getElementById('dh-mobile-nav');
    if (toggleBtn && mobileNav) {
      toggleBtn.addEventListener('click', function () {
        var open = mobileNav.classList.toggle('is-open');
        toggleBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
    }
  }

  function renderFooter() {
    var footerHost = document.getElementById('site-footer-host');
    if (!footerHost) return;
    footerHost.innerHTML =
      '<footer class="site-footer">' +
      '  <div class="container">' +
      '    <div class="footer-grid">' +
      '      <div>' +
      '        <div class="footer-brand">' +
      '          <span class="footer-logo-ring"><img src="assets/logo.jpg" alt="شعار أبطال الغسيل الكلوي"></span>' +
      '          <div>' +
      '            <strong>DIALYSIS HEROES</strong>' +
      '            <div style="font-size:0.82rem;color:#9CD6DB;">أبطال الغسيل الكلوي</div>' +
      '          </div>' +
      '        </div>' +
      '        <p class="footer-desc">EVERY CHILD IS A HERO. EVERY HERO DESERVES HOPE. مساحة إنسانية وتعليمية داعمة للأطفال وأسرهم، تلتزم بالخصوصية الكاملة وتحتفي بكل إنجاز.</p>' +
      '      </div>' +
      '      <div class="footer-col">' +
      '        <h3>أقسام الموقع</h3>' +
      '        <ul class="footer-links">' +
      '          <li><a href="index.html">الرئيسية</a></li>' +
      '          <li><a href="heroes.html">أبطالنا</a></li>' +
      '          <li><a href="hope-box.html">صندوق الأمل</a></li>' +
      '          <li><a href="certificates.html">الشهادات الرقمية</a></li>' +
      '        </ul>' +
      '      </div>' +
      '      <div class="footer-col">' +
      '        <h3>التعلم والتفاعل</h3>' +
      '        <ul class="footer-links">' +
      '          <li><a href="resources.html">الموارد التعليمية</a></li>' +
      '          <li><a href="activities.html">الأنشطة التفاعلية</a></li>' +
      '          <li><a href="about.html">عن المشروع</a></li>' +
      '          <li><a href="admin.html">لوحة الإدارة</a></li>' +
      '        </ul>' +
      '      </div>' +
      '      <div class="footer-col">' +
      '        <h3>ميثاق الخصوصية والأمان</h3>' +
      '        <p class="footer-desc">لا ينشر الموقع أي بيانات طبية شخصية أو صور أطفال دون موافقة صريحة من ولي الأمر، وتُراجع رسائل الدعم قبل نشرها.</p>' +
      '      </div>' +
      '    </div>' +
      '    <div class="footer-bottom">' +
      '      <span>DIALYSIS HEROES — CARE • SUPPORT • HOPE</span>' +
      '      <span>مصمم لدعم الأطفال وأسرهم بلغة الأمل والاحترام</span>' +
      '    </div>' +
      '  </div>' +
      '</footer>';
  }

  function renderHopeCompanion() {
    var art = window.DH.art;
    var root = document.createElement('div');
    root.className = 'companion-root';
    var msgIdx = Math.floor(Math.random() * COMPANION_MESSAGES.length);

    root.innerHTML =
      '<div class="companion-panel" id="dh-companion-panel" role="dialog" aria-label="رفيق الأمل الرقمي">' +
      '  <div class="companion-header">' +
      '    <div class="companion-title">' + art.getCompanionSvg() + '<span>رفيق الأمل</span></div>' +
      '    <button type="button" class="btn btn-ghost btn-sm" id="dh-companion-close" aria-label="إغلاق">' + art.icon('close') + '</button>' +
      '  </div>' +
      '  <div class="companion-msg" id="dh-companion-msg">' + escapeHtml(COMPANION_MESSAGES[msgIdx]) + '</div>' +
      '  <div style="display:flex;justify-content:flex-end;margin-bottom:0.65rem;">' +
      '    <button type="button" class="btn btn-outline btn-sm" id="dh-companion-next">' + art.icon('refresh') + '<span>رسالة تشجيع أخرى</span></button>' +
      '  </div>' +
      '  <div class="companion-nav-grid">' +
      '    <a class="companion-nav-link" href="hope-box.html">افتح صندوق الأمل</a>' +
      '    <a class="companion-nav-link" href="heroes.html">تعرّف على أبطالنا</a>' +
      '    <a class="companion-nav-link" href="certificates.html">أصدر شهادة بطل</a>' +
      '    <a class="companion-nav-link" href="resources.html">مطبوعات وتلوين</a>' +
      '  </div>' +
      '  <p class="companion-disclaimer">ملاحظة: رفيق الأمل يقدّم الدعم المعنوي والإرشاد لأقسام الموقع فقط، ولا يقدّم أي تشخيص أو نصيحة طبية.</p>' +
      '</div>' +
      '<button type="button" class="companion-btn" id="dh-companion-toggle" aria-expanded="false">' +
         art.getCompanionSvg() +
      '  <span>رفيق الأمل</span>' +
      '</button>';

    document.body.appendChild(root);

    var toggle = document.getElementById('dh-companion-toggle');
    var panel = document.getElementById('dh-companion-panel');
    var closeBtn = document.getElementById('dh-companion-close');
    var nextBtn = document.getElementById('dh-companion-next');
    var msgBox = document.getElementById('dh-companion-msg');

    toggle.addEventListener('click', function () {
      var open = panel.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    closeBtn.addEventListener('click', function () {
      panel.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
    });
    nextBtn.addEventListener('click', function () {
      msgIdx = (msgIdx + 1) % COMPANION_MESSAGES.length;
      msgBox.textContent = COMPANION_MESSAGES[msgIdx];
    });
  }

  function initShell(activePage) {
    renderHeader(activePage);
    renderFooter();
    renderHopeCompanion();
  }

  window.DH = window.DH || {};
  window.DH.ui = {
    initShell: initShell,
    escapeHtml: escapeHtml,
    showToast: showToast,
    playHopeChime: playHopeChime
  };
})(window);
