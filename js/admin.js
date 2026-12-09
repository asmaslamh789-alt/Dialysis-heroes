/* ==========================================================================
   DIALYSIS HEROES — Protected Admin Dashboard Controller
   ========================================================================== */
(function (window) {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    window.DH.ui.initShell('admin');

    var esc = window.DH.ui.escapeHtml;
    var art = window.DH.art;

    var loginView = document.getElementById('admin-login-view');
    var dashView = document.getElementById('admin-dashboard-view');
    var loginForm = document.getElementById('admin-login-form');
    var logoutBtn = document.getElementById('admin-logout-btn');
    var quickBadges = document.getElementById('admin-quick-badges');
    var tabContent = document.getElementById('admin-tab-content');
    var tabBtns = document.querySelectorAll('.tab-btn');
    var currentTab = 'overview';
    var editingHeroId = null;

    function syncAuthView() {
      var loggedIn = window.DH.store.isAdminLoggedIn();
      loginView.style.display = loggedIn ? 'none' : 'block';
      dashView.style.display = loggedIn ? 'block' : 'none';
      if (loggedIn) renderActiveTab();
    }

    loginForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var user = (document.getElementById('adm-user').value || '').trim();
      var pass = document.getElementById('adm-pass').value || '';
      var state = window.DH.store.load();
      if (user === 'admin' && pass === (state.settings.adminPassword || 'heroes2026')) {
        window.DH.store.setAdminLoggedIn(true);
        window.DH.ui.showToast('تم تسجيل الدخول إلى لوحة الإدارة بنجاح.', 'success');
        syncAuthView();
      } else {
        window.DH.ui.showToast('اسم المستخدم أو كلمة المرور غير صحيحة.', 'error');
      }
    });

    logoutBtn.addEventListener('click', function () {
      window.DH.store.setAdminLoggedIn(false);
      syncAuthView();
      window.DH.ui.showToast('تم تسجيل الخروج.');
    });

    tabBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        tabBtns.forEach(function (b) { b.classList.remove('is-active'); });
        btn.classList.add('is-active');
        currentTab = btn.getAttribute('data-tab');
        editingHeroId = null;
        renderActiveTab();
      });
    });

    function renderQuickBadges(state) {
      var pendingMsgs = state.hopeMessages.filter(function (m) { return !m.approved; }).length;
      var pendingGal = state.gallery.filter(function (g) { return !g.approved; }).length;
      var totalDownloads = state.resources.reduce(function (sum, r) { return sum + (Number(r.downloads) || 0); }, 0);
      var msgTabBtn = document.getElementById('tab-btn-messages');
      if (msgTabBtn) {
        msgTabBtn.textContent = pendingMsgs > 0 ? 'رسائل صندوق الأمل (' + pendingMsgs + ' للمراجعة)' : 'رسائل صندوق الأمل';
      }

      quickBadges.innerHTML =
        '<span class="badge badge--teal tabular">الأبطال: ' + state.heroes.length + '</span>' +
        '<span class="badge badge--gold tabular">رسائل قيد المراجعة: ' + pendingMsgs + '</span>' +
        '<span class="badge badge--teal tabular">الشهادات: ' + state.certificates.length + '</span>' +
        '<span class="badge badge--teal tabular">تنزيلات الموارد: ' + totalDownloads + '</span>' +
        (pendingGal > 0 ? '<span class="badge badge--coral tabular">مشاركات معرض للمراجعة: ' + pendingGal + '</span>' : '');
    }

    function renderOverviewTab(state) {
      var stats = window.DH.store.getStats(state);
      tabContent.innerHTML =
        '<div class="grid-2" style="align-items:start;">' +
        '  <article class="card">' +
        '    <h2 style="margin:0;font-size:1.25rem;">تحديث محتوى الصفحة الرئيسية والإحصائيات</h2>' +
        '    <form id="adm-home-form" style="display:grid;gap:0.85rem;">' +
        '      <div class="form-group">' +
        '        <label class="form-label" for="adm-hero-title">عنوان الـ Hero الرئيسي</label>' +
        '        <input class="form-control" id="adm-hero-title" value="' + esc(state.settings.heroTitle) + '">' +
        '      </div>' +
        '      <div class="form-group">' +
        '        <label class="form-label" for="adm-hero-sub">الوصف المختصر للمشروع</label>' +
        '        <textarea class="form-control" id="adm-hero-sub">' + esc(state.settings.heroSubtitle) + '</textarea>' +
        '      </div>' +
        '      <div class="form-group">' +
        '        <label class="form-label" for="adm-stats-mode">مصدر أرقام الإحصائيات</label>' +
        '        <select class="form-control" id="adm-stats-mode">' +
        '          <option value="auto"' + (state.settings.statsMode === 'auto' ? ' selected' : '') + '>احتساب تلقائي من السجلات الفعلية بالموقع</option>' +
        '          <option value="custom"' + (state.settings.statsMode === 'custom' ? ' selected' : '') + '>أرقام مخصصة مُدخلة من الإدارة</option>' +
        '        </select>' +
        '      </div>' +
        '      <div class="grid-2" style="gap:0.65rem;">' +
        '        <div class="form-group"><label class="form-label" for="adm-st-heroes">الأبطال (عند التخصيص)</label><input class="form-control tabular" id="adm-st-heroes" type="number" min="0" value="' + esc(stats.heroesCount) + '"></div>' +
        '        <div class="form-group"><label class="form-label" for="adm-st-msgs">رسائل الأمل</label><input class="form-control tabular" id="adm-st-msgs" type="number" min="0" value="' + esc(stats.messagesCount) + '"></div>' +
        '        <div class="form-group"><label class="form-label" for="adm-st-certs">الشهادات الصادرة</label><input class="form-control tabular" id="adm-st-certs" type="number" min="0" value="' + esc(stats.certificatesCount) + '"></div>' +
        '        <div class="form-group"><label class="form-label" for="adm-st-res">الموارد التعليمية</label><input class="form-control tabular" id="adm-st-res" type="number" min="0" value="' + esc(stats.resourcesCount) + '"></div>' +
        '      </div>' +
        '      <label style="display:flex;align-items:center;gap:0.5rem;"><input type="checkbox" id="adm-allow-enc"' + (state.settings.allowHeroEncouragement ? ' checked' : '') + '><span>تفعيل إرسال رسائل التشجيع المباشرة في صفحات الأبطال</span></label>' +
        '      <label style="display:flex;align-items:center;gap:0.5rem;"><input type="checkbox" id="adm-allow-share"' + (state.settings.allowCertSharing ? ' checked' : '') + '><span>تفعيل زر المشاركة الإلكترونية للشهادات</span></label>' +
        '      <button type="submit" class="btn btn-primary">حفظ إعدادات الرئيسية</button>' +
        '    </form>' +
        '  </article>' +
        '  <div style="display:grid;gap:1.25rem;">' +
        '    <article class="card">' +
        '      <h2 style="margin:0;font-size:1.25rem;">تحديث نصوص عن المشروع وكلمة المرور</h2>' +
        '      <form id="adm-about-form" style="display:grid;gap:0.85rem;">' +
        '        <div class="form-group"><label class="form-label" for="adm-about-idea">فكرة المشروع</label><textarea class="form-control" id="adm-about-idea">' + esc(state.settings.aboutIdea) + '</textarea></div>' +
        '        <div class="form-group"><label class="form-label" for="adm-about-mission">الرسالة الإنسانية والتعليمية</label><textarea class="form-control" id="adm-about-mission">' + esc(state.settings.aboutMission) + '</textarea></div>' +
        '        <div class="form-group"><label class="form-label" for="adm-new-pass">تغيير كلمة مرور الإدارة (اتركه كما هو للإبقاء)</label><input class="form-control" id="adm-new-pass" type="text" value="' + esc(state.settings.adminPassword) + '"></div>' +
        '        <button type="submit" class="btn btn-turquoise">حفظ بيانات المشروع</button>' +
        '      </form>' +
        '    </article>' +
        '    <article class="card">' +
        '      <h2 style="margin:0;font-size:1.2rem;">النسخ الاحتياطي وإدارة البيانات</h2>' +
        '      <p style="margin:0;font-size:0.86rem;color:var(--ink-secondary);">صدّر جميع البيانات كملف JSON أو استعدها أو أعد ضبط البيانات التجريبية.</p>' +
        '      <div style="display:flex;flex-wrap:wrap;gap:0.6rem;">' +
        '        <button type="button" class="btn btn-outline btn-sm" id="adm-export-json">تصدير نسخة JSON</button>' +
        '        <label class="btn btn-outline btn-sm" style="margin:0;">استيراد JSON<input type="file" id="adm-import-json" accept="application/json" style="display:none;"></label>' +
        '        <button type="button" class="btn btn-danger btn-sm" id="adm-reset-demo">إعادة ضبط البيانات النموذجية</button>' +
        '      </div>' +
        '    </article>' +
        '  </div>' +
        '</div>';

      document.getElementById('adm-home-form').addEventListener('submit', function (e) {
        e.preventDefault();
        var s = window.DH.store.load();
        s.settings.heroTitle = document.getElementById('adm-hero-title').value.trim();
        s.settings.heroSubtitle = document.getElementById('adm-hero-sub').value.trim();
        s.settings.statsMode = document.getElementById('adm-stats-mode').value;
        s.settings.customStats = {
          heroesCount: Number(document.getElementById('adm-st-heroes').value) || 0,
          messagesCount: Number(document.getElementById('adm-st-msgs').value) || 0,
          certificatesCount: Number(document.getElementById('adm-st-certs').value) || 0,
          resourcesCount: Number(document.getElementById('adm-st-res').value) || 0
        };
        s.settings.allowHeroEncouragement = document.getElementById('adm-allow-enc').checked;
        s.settings.allowCertSharing = document.getElementById('adm-allow-share').checked;
        window.DH.store.save(s);
        window.DH.ui.showToast('تم حفظ إعدادات الصفحة الرئيسية بنجاح.', 'success');
        renderActiveTab();
      });

      document.getElementById('adm-about-form').addEventListener('submit', function (e) {
        e.preventDefault();
        var s = window.DH.store.load();
        s.settings.aboutIdea = document.getElementById('adm-about-idea').value.trim();
        s.settings.aboutMission = document.getElementById('adm-about-mission').value.trim();
        var newPass = document.getElementById('adm-new-pass').value.trim();
        if (newPass) s.settings.adminPassword = newPass;
        window.DH.store.save(s);
        window.DH.ui.showToast('تم تحديث بيانات المشروع وكلمة المرور.', 'success');
      });

      document.getElementById('adm-export-json').addEventListener('click', function () {
        var s = window.DH.store.load();
        var blob = new Blob([JSON.stringify(s, null, 2)], { type: 'application/json' });
        var url = URL.createObjectURL(blob);
        var a = document.createElement('a');
        a.href = url;
        a.download = 'dialysis-heroes-backup.json';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
      });

      document.getElementById('adm-import-json').addEventListener('change', function (e) {
        var file = e.target.files[0];
        if (!file) return;
        var reader = new FileReader();
        reader.onload = function () {
          try {
            var parsed = JSON.parse(reader.result);
            window.DH.store.save(parsed);
            window.DH.ui.showToast('تم استيراد النسخة الاحتياطية بنجاح.', 'success');
            renderActiveTab();
          } catch (err) {
            window.DH.ui.showToast('ملف JSON غير صالح.', 'error');
          }
        };
        reader.readAsText(file);
      });

      document.getElementById('adm-reset-demo').addEventListener('click', function () {
        if (window.confirm('هل أنت متأكد من إعادة ضبط كافة البيانات إلى الوضع النموذجي الافتراضي؟')) {
          window.DH.store.resetDemo();
          window.DH.ui.showToast('تمت إعادة ضبط البيانات النموذجية.', 'success');
          renderActiveTab();
        }
      });
    }

    function renderHeroesTab(state) {
      var editing = editingHeroId ? state.heroes.find(function (h) { return h.id === editingHeroId; }) : null;
      var formHero = editing || {
        displayName: '',
        age: 9,
        ageGroup: '9-12',
        heroTitle: 'بطل الأمل',
        avatarId: 'shield',
        photoDataUrl: '',
        nameConsent: true,
        ageConsent: true,
        photoConsent: false,
        allowEncouragement: true,
        visible: true,
        stars: 5,
        badges: ['hope-star'],
        motto: '',
        story: '',
        achievements: []
      };

      var titleOptions = window.DH.constants.HERO_TITLES.map(function (t) {
        return '<option value="' + esc(t) + '"' + (formHero.heroTitle === t ? ' selected' : '') + '>' + esc(t) + '</option>';
      }).join('');

      var badgeChecks = state.badges.map(function (b) {
        var checked = (formHero.badges || []).indexOf(b.id) !== -1;
        return '<label style="display:inline-flex;align-items:center;gap:0.35rem;font-size:0.84rem;background:var(--bg-surface);padding:0.3rem 0.6rem;border:1px solid var(--rule-hairline);border-radius:var(--radius-sm);">' +
          '<input type="checkbox" class="adm-hero-badge-cb" value="' + esc(b.id) + '"' + (checked ? ' checked' : '') + '>' +
          '<span>' + esc(b.name) + '</span>' +
          '</label>';
      }).join('');

      var rowsHtml = state.heroes.map(function (h) {
        return '<tr>' +
          '<td><strong>' + esc(h.displayName) + '</strong><br><span style="font-size:0.78rem;color:var(--ink-muted);">' + esc(h.heroTitle) + '</span></td>' +
          '<td class="tabular">' + esc(h.stars) + ' نجمة</td>' +
          '<td>' +
            (h.visible !== false ? '<span class="badge badge--success">ظاهر</span>' : '<span class="badge badge--coral">مخفي</span>') + ' ' +
            (h.ageConsent ? '<span class="badge">عمر</span>' : '') + ' ' +
            (h.photoConsent ? '<span class="badge">صورة</span>' : '') +
          '</td>' +
          '<td>' +
            '<div style="display:flex;flex-wrap:wrap;gap:0.35rem;">' +
              '<button type="button" class="btn btn-gold btn-sm adm-hero-star" data-id="' + esc(h.id) + '">+1 نجمة</button>' +
              '<button type="button" class="btn btn-outline btn-sm adm-hero-edit" data-id="' + esc(h.id) + '">تعديل</button>' +
              '<button type="button" class="btn btn-ghost btn-sm adm-hero-toggle" data-id="' + esc(h.id) + '">' + (h.visible !== false ? 'إخفاء' : 'إظهار') + '</button>' +
              '<button type="button" class="btn btn-danger btn-sm adm-hero-del" data-id="' + esc(h.id) + '">حذف</button>' +
            '</div>' +
          '</td>' +
          '</tr>';
      }).join('');

      tabContent.innerHTML =
        '<div class="grid-2" style="align-items:start;">' +
        '  <article class="card">' +
        '    <h2 style="margin:0;font-size:1.25rem;">' + (editing ? 'تعديل بيانات البطل' : 'إضافة بطل جديد (مع ضوابط الخصوصية)') + '</h2>' +
        '    <form id="adm-hero-form" style="display:grid;gap:0.8rem;">' +
        '      <div class="grid-2" style="gap:0.75rem;">' +
        '        <div class="form-group"><label class="form-label" for="h-name">الاسم المعتمد للنشر *</label><input class="form-control" id="h-name" required value="' + esc(formHero.displayName) + '"></div>' +
        '        <div class="form-group"><label class="form-label" for="h-title">اللقب البطولي</label><select class="form-control" id="h-title">' + titleOptions + '</select></div>' +
        '      </div>' +
        '      <div class="grid-3" style="gap:0.75rem;">' +
        '        <div class="form-group"><label class="form-label" for="h-age">العمر</label><input class="form-control tabular" id="h-age" type="number" min="2" max="18" value="' + esc(formHero.age || 9) + '"></div>' +
        '        <div class="form-group"><label class="form-label" for="h-age-group">الفئة</label><select class="form-control" id="h-age-group"><option value="5-8"' + (formHero.ageGroup === '5-8' ? ' selected' : '') + '>5–8</option><option value="9-12"' + (formHero.ageGroup === '9-12' ? ' selected' : '') + '>9–12</option><option value="13-17"' + (formHero.ageGroup === '13-17' ? ' selected' : '') + '>13–17</option></select></div>' +
        '        <div class="form-group"><label class="form-label" for="h-stars">النجوم</label><input class="form-control tabular" id="h-stars" type="number" min="0" value="' + esc(formHero.stars || 0) + '"></div>' +
        '      </div>' +
        '      <div class="grid-2" style="gap:0.75rem;">' +
        '        <div class="form-group"><label class="form-label" for="h-avatar">أفاتار رمزي بديل</label><select class="form-control" id="h-avatar">' +
                   ['shield', 'rocket', 'crown', 'art', 'garden', 'sun'].map(function (av) {
                     return '<option value="' + av + '"' + (formHero.avatarId === av ? ' selected' : '') + '>' + av + '</option>';
                   }).join('') +
        '        </select></div>' +
        '        <div class="form-group"><label class="form-label" for="h-photo">صورة البطل (بموافقة ولي الأمر فقط)</label><input class="form-control" id="h-photo" type="file" accept="image/*"></div>' +
        '      </div>' +
        '      <div class="form-group"><label class="form-label" for="h-motto">رسالة تشجيعية قصيرة *</label><input class="form-control" id="h-motto" required value="' + esc(formHero.motto) + '"></div>' +
        '      <div class="form-group"><label class="form-label" for="h-story">قصة البطل (دون أي تفاصيل طبية خاصة) *</label><textarea class="form-control" id="h-story" required>' + esc(formHero.story) + '</textarea></div>' +
        '      <div class="form-group"><label class="form-label" for="h-ach">الإنجازات (كل إنجاز في سطر)</label><textarea class="form-control" id="h-ach">' + esc((formHero.achievements || []).join('\n')) + '</textarea></div>' +
        '      <div class="form-group"><span class="form-label">الشارات الممنوحة</span><div style="display:flex;flex-wrap:wrap;gap:0.4rem;">' + badgeChecks + '</div></div>' +
        '      <div style="display:grid;gap:0.4rem;background:var(--bg-surface);padding:0.75rem;border-radius:var(--radius-sm);border:1px solid var(--rule-hairline);">' +
        '        <strong style="font-size:0.86rem;">موافقات ولي الأمر والخصوصية:</strong>' +
        '        <label><input type="checkbox" id="h-c-name"' + (formHero.nameConsent ? ' checked' : '') + '> موافقة على عرض الاسم</label>' +
        '        <label><input type="checkbox" id="h-c-age"' + (formHero.ageConsent ? ' checked' : '') + '> موافقة على عرض العمر</label>' +
        '        <label><input type="checkbox" id="h-c-photo"' + (formHero.photoConsent ? ' checked' : '') + '> موافقة صريحة على عرض الصورة</label>' +
        '        <label><input type="checkbox" id="h-c-enc"' + (formHero.allowEncouragement ? ' checked' : '') + '> السماح بإرسال رسائل تشجيع لهذا البطل</label>' +
        '        <label><input type="checkbox" id="h-c-vis"' + (formHero.visible !== false ? ' checked' : '') + '> إظهار البطاقة للزوار</label>' +
        '      </div>' +
        '      <div style="display:flex;gap:0.5rem;">' +
        '        <button type="submit" class="btn btn-primary">' + (editing ? 'حفظ التعديلات' : 'إضافة البطل') + '</button>' +
                 (editing ? '<button type="button" class="btn btn-ghost" id="adm-hero-cancel">إلغاء</button>' : '') +
        '      </div>' +
        '    </form>' +
        '  </article>' +
        '  <div class="data-table-wrap">' +
        '    <table class="data-table">' +
        '      <thead><tr><th>البطل</th><th>النجوم</th><th>الحالة والخصوصية</th><th>إجراءات</th></tr></thead>' +
        '      <tbody>' + rowsHtml + '</tbody>' +
        '    </table>' +
        '  </div>' +
        '</div>';

      var uploadedPhotoDataUrl = formHero.photoDataUrl || '';
      var photoInput = document.getElementById('h-photo');
      if (photoInput) {
        photoInput.addEventListener('change', function (e) {
          var f = e.target.files[0];
          if (!f) return;
          var r = new FileReader();
          r.onload = function () { uploadedPhotoDataUrl = r.result; };
          r.readAsDataURL(f);
        });
      }

      document.getElementById('adm-hero-form').addEventListener('submit', function (e) {
        e.preventDefault();
        var s = window.DH.store.load();
        var selectedBadges = [];
        document.querySelectorAll('.adm-hero-badge-cb:checked').forEach(function (cb) { selectedBadges.push(cb.value); });
        var achLines = (document.getElementById('h-ach').value || '').split('\n').map(function (x) { return x.trim(); }).filter(Boolean);

        var payload = {
          id: editing ? editing.id : window.DH.store.makeId('hero'),
          displayName: document.getElementById('h-name').value.trim(),
          heroTitle: document.getElementById('h-title').value,
          age: Number(document.getElementById('h-age').value) || 9,
          ageGroup: document.getElementById('h-age-group').value,
          stars: Number(document.getElementById('h-stars').value) || 0,
          avatarId: document.getElementById('h-avatar').value,
          photoDataUrl: uploadedPhotoDataUrl,
          motto: document.getElementById('h-motto').value.trim(),
          story: document.getElementById('h-story').value.trim(),
          achievements: achLines,
          badges: selectedBadges,
          nameConsent: document.getElementById('h-c-name').checked,
          ageConsent: document.getElementById('h-c-age').checked,
          photoConsent: document.getElementById('h-c-photo').checked,
          allowEncouragement: document.getElementById('h-c-enc').checked,
          visible: document.getElementById('h-c-vis').checked,
          isSample: false,
          createdAt: editing ? editing.createdAt : new Date().toISOString().slice(0, 10)
        };

        if (editing) {
          var idx = s.heroes.findIndex(function (x) { return x.id === editing.id; });
          if (idx !== -1) s.heroes[idx] = payload;
        } else {
          s.heroes.unshift(payload);
        }
        window.DH.store.save(s);
        editingHeroId = null;
        window.DH.ui.showToast('تم حفظ بيانات البطل بنجاح.', 'success');
        renderActiveTab();
      });

      var cancelBtn = document.getElementById('adm-hero-cancel');
      if (cancelBtn) cancelBtn.addEventListener('click', function () { editingHeroId = null; renderActiveTab(); });

      tabContent.querySelectorAll('.adm-hero-star').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var s = window.DH.store.load();
          var h = s.heroes.find(function (x) { return x.id === btn.getAttribute('data-id'); });
          if (h) { h.stars = (Number(h.stars) || 0) + 1; window.DH.store.save(s); renderActiveTab(); }
        });
      });

      tabContent.querySelectorAll('.adm-hero-edit').forEach(function (btn) {
        btn.addEventListener('click', function () { editingHeroId = btn.getAttribute('data-id'); renderActiveTab(); });
      });

      tabContent.querySelectorAll('.adm-hero-toggle').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var s = window.DH.store.load();
          var h = s.heroes.find(function (x) { return x.id === btn.getAttribute('data-id'); });
          if (h) { h.visible = h.visible === false; window.DH.store.save(s); renderActiveTab(); }
        });
      });

      tabContent.querySelectorAll('.adm-hero-del').forEach(function (btn) {
        btn.addEventListener('click', function () {
          if (!window.confirm('حذف ملف هذا البطل؟')) return;
          var s = window.DH.store.load();
          s.heroes = s.heroes.filter(function (x) { return x.id !== btn.getAttribute('data-id'); });
          window.DH.store.save(s);
          renderActiveTab();
        });
      });
    }

    function renderMessagesTab(state) {
      var catOpts = window.DH.constants.MESSAGE_CATEGORIES.map(function (c) {
        return '<option value="' + esc(c) + '">' + esc(c) + '</option>';
      }).join('');

      var rows = state.hopeMessages.slice().reverse().map(function (m) {
        return '<tr>' +
          '<td>' +
            '<strong>' + esc(m.text) + '</strong>' +
            '<div style="font-size:0.78rem;color:var(--ink-muted);">' + esc(m.category) + ' • ' + (m.anonymous ? 'مجهول' : esc(m.sender)) + '</div>' +
          '</td>' +
          '<td>' +
            (m.approved ? '<span class="badge badge--success">معتمدة ومنشورة</span>' : '<span class="badge badge--gold">قيد المراجعة</span>') +
            (m.pinned ? ' <span class="badge badge--teal">مثبتة</span>' : '') +
          '</td>' +
          '<td>' +
            '<div style="display:flex;flex-wrap:wrap;gap:0.35rem;">' +
              '<button type="button" class="btn ' + (m.approved ? 'btn-ghost' : 'btn-primary') + ' btn-sm adm-msg-approve" data-id="' + esc(m.id) + '">' + (m.approved ? 'إلغاء النشر' : 'اعتماد ونشر') + '</button>' +
              '<button type="button" class="btn btn-outline btn-sm adm-msg-pin" data-id="' + esc(m.id) + '">' + (m.pinned ? 'إلغاء التثبيت' : 'تثبيت') + '</button>' +
              '<button type="button" class="btn btn-danger btn-sm adm-msg-del" data-id="' + esc(m.id) + '">حذف</button>' +
            '</div>' +
          '</td>' +
          '</tr>';
      }).join('');

      tabContent.innerHTML =
        '<div style="display:grid;gap:1.5rem;">' +
        '  <article class="card">' +
        '    <h2 style="margin:0;font-size:1.2rem;">إضافة رسالة معتمدة مباشرة إلى صندوق الأمل</h2>' +
        '    <form id="adm-msg-add-form" class="grid-3" style="align-items:end;">' +
        '      <div class="form-group"><label class="form-label" for="am-cat">التصنيف</label><select class="form-control" id="am-cat">' + catOpts + '</select></div>' +
        '      <div class="form-group"><label class="form-label" for="am-sender">المرسل</label><input class="form-control" id="am-sender" value="فريق DIALYSIS HEROES"></div>' +
        '      <div class="form-group"><label class="form-label" for="am-text">نص الرسالة *</label><input class="form-control" id="am-text" required placeholder="اكتب رسالة تشجيعية..."></div>' +
        '      <div class="form-group"><button type="submit" class="btn btn-primary">إضافة ونشر فورًا</button></div>' +
        '    </form>' +
        '  </article>' +
        '  <div class="data-table-wrap">' +
        '    <table class="data-table">' +
        '      <thead><tr><th>الرسالة</th><th>الحالة</th><th>إجراءات المراجعة</th></tr></thead>' +
        '      <tbody>' + rows + '</tbody>' +
        '    </table>' +
        '  </div>' +
        '</div>';

      document.getElementById('adm-msg-add-form').addEventListener('submit', function (e) {
        e.preventDefault();
        var s = window.DH.store.load();
        s.hopeMessages.push({
          id: window.DH.store.makeId('msg'),
          text: document.getElementById('am-text').value.trim(),
          category: document.getElementById('am-cat').value,
          sender: document.getElementById('am-sender').value.trim() || 'فريق المشروع',
          anonymous: false,
          cardStyle: 'gold',
          targetHeroId: null,
          approved: true,
          pinned: false,
          createdAt: new Date().toISOString().slice(0, 10)
        });
        window.DH.store.save(s);
        window.DH.ui.showToast('تمت إضافة الرسالة ونشرها بنجاح.', 'success');
        renderActiveTab();
      });

      tabContent.querySelectorAll('.adm-msg-approve').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var s = window.DH.store.load();
          var m = s.hopeMessages.find(function (x) { return x.id === btn.getAttribute('data-id'); });
          if (m) { m.approved = !m.approved; window.DH.store.save(s); renderActiveTab(); }
        });
      });

      tabContent.querySelectorAll('.adm-msg-pin').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var s = window.DH.store.load();
          var m = s.hopeMessages.find(function (x) { return x.id === btn.getAttribute('data-id'); });
          if (m) { m.pinned = !m.pinned; window.DH.store.save(s); renderActiveTab(); }
        });
      });

      tabContent.querySelectorAll('.adm-msg-del').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var s = window.DH.store.load();
          s.hopeMessages = s.hopeMessages.filter(function (x) { return x.id !== btn.getAttribute('data-id'); });
          window.DH.store.save(s);
          renderActiveTab();
        });
      });
    }

    function renderCertificatesTab(state) {
      var typeOpts = window.DH.constants.CERTIFICATE_TYPES.map(function (t) { return '<option value="' + esc(t) + '">' + esc(t) + '</option>'; }).join('');
      var titleOpts = window.DH.constants.HERO_TITLES.map(function (t) { return '<option value="' + esc(t) + '">' + esc(t) + '</option>'; }).join('');

      var rows = state.certificates.slice().reverse().map(function (c) {
        return '<tr>' +
          '<td class="tabular"><strong>' + esc(c.serial) + '</strong></td>' +
          '<td>' + esc(c.childName) + '<br><span style="font-size:0.78rem;color:var(--ink-muted);">' + esc(c.heroTitle) + '</span></td>' +
          '<td>' + esc(c.certType) + '</td>' +
          '<td class="tabular">' + esc(c.issueDate) + '</td>' +
          '<td>' +
            '<div style="display:flex;gap:0.35rem;">' +
              '<button type="button" class="btn btn-outline btn-sm adm-cert-dl" data-id="' + esc(c.id) + '">PDF</button>' +
              '<button type="button" class="btn btn-danger btn-sm adm-cert-del" data-id="' + esc(c.id) + '">حذف</button>' +
            '</div>' +
          '</td>' +
          '</tr>';
      }).join('');

      tabContent.innerHTML =
        '<div class="grid-2" style="align-items:start;">' +
        '  <article class="card">' +
        '    <h2 style="margin:0;font-size:1.2rem;">إصدار شهادة رقمية من الإدارة</h2>' +
        '    <form id="adm-cert-form" style="display:grid;gap:0.8rem;">' +
        '      <div class="form-group"><label class="form-label" for="ac-name">اسم الطفل *</label><input class="form-control" id="ac-name" required></div>' +
        '      <div class="grid-2" style="gap:0.75rem;">' +
        '        <div class="form-group"><label class="form-label" for="ac-type">نوع الشهادة</label><select class="form-control" id="ac-type">' + typeOpts + '</select></div>' +
        '        <div class="form-group"><label class="form-label" for="ac-title">اللقب</label><select class="form-control" id="ac-title">' + titleOpts + '</select></div>' +
        '      </div>' +
        '      <div class="form-group"><label class="form-label" for="ac-reason">سبب التكريم *</label><textarea class="form-control" id="ac-reason" required>تقديرًا لشجاعته وإرادته وروحه المشرقة.</textarea></div>' +
        '      <div class="form-group"><label class="form-label" for="ac-sig">التوقيع الافتراضي للمشروع</label><input class="form-control" id="ac-sig" value="' + esc(state.settings.defaultSignature) + '"></div>' +
        '      <button type="submit" class="btn btn-primary">إصدار وتحميل PDF</button>' +
        '    </form>' +
        '  </article>' +
        '  <div class="data-table-wrap">' +
        '    <table class="data-table">' +
        '      <thead><tr><th>الرقم</th><th>البطل</th><th>النوع</th><th>التاريخ</th><th>إجراء</th></tr></thead>' +
        '      <tbody>' + rows + '</tbody>' +
        '    </table>' +
        '  </div>' +
        '</div>';

      document.getElementById('adm-cert-form').addEventListener('submit', function (e) {
        e.preventDefault();
        var s = window.DH.store.load();
        var sig = document.getElementById('ac-sig').value.trim() || 'فريق مشروع DIALYSIS HEROES';
        s.settings.defaultSignature = sig;
        var cert = {
          id: window.DH.store.makeId('cert'),
          serial: window.DH.store.makeCertSerial(),
          childName: document.getElementById('ac-name').value.trim(),
          certType: document.getElementById('ac-type').value,
          heroTitle: document.getElementById('ac-title').value,
          reason: document.getElementById('ac-reason').value.trim(),
          template: 'royal-teal',
          issueDate: new Date().toISOString().slice(0, 10),
          signature: sig
        };
        s.certificates.push(cert);
        window.DH.store.save(s);
        window.DH.pdf.downloadCertificatePdf(cert);
        window.DH.ui.showToast('تم إصدار الشهادة رقم ' + cert.serial, 'success');
        renderActiveTab();
      });

      tabContent.querySelectorAll('.adm-cert-dl').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var c = window.DH.store.load().certificates.find(function (x) { return x.id === btn.getAttribute('data-id'); });
          if (c) window.DH.pdf.downloadCertificatePdf(c);
        });
      });

      tabContent.querySelectorAll('.adm-cert-del').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var s = window.DH.store.load();
          s.certificates = s.certificates.filter(function (x) { return x.id !== btn.getAttribute('data-id'); });
          window.DH.store.save(s);
          renderActiveTab();
        });
      });
    }

    function renderResourcesTab(state) {
      var catOpts = window.DH.constants.RESOURCE_CATEGORIES.map(function (c) { return '<option value="' + esc(c) + '">' + esc(c) + '</option>'; }).join('');
      var rows = state.resources.map(function (r) {
        return '<tr>' +
          '<td><strong>' + esc(r.title) + '</strong><br><span style="font-size:0.78rem;color:var(--ink-muted);">' + esc(r.category) + '</span></td>' +
          '<td class="tabular">' + esc(r.downloads || 0) + ' تحميل / ' + esc(r.views || 0) + ' عرض</td>' +
          '<td><button type="button" class="btn btn-danger btn-sm adm-res-del" data-id="' + esc(r.id) + '">حذف</button></td>' +
          '</tr>';
      }).join('');

      tabContent.innerHTML =
        '<div class="grid-2" style="align-items:start;">' +
        '  <article class="card">' +
        '    <h2 style="margin:0;font-size:1.2rem;">إضافة مورد تعليمي جديد / رفع ملف PDF</h2>' +
        '    <form id="adm-res-form" style="display:grid;gap:0.8rem;">' +
        '      <div class="form-group"><label class="form-label" for="ar-title">اسم المورد *</label><input class="form-control" id="ar-title" required></div>' +
        '      <div class="grid-2" style="gap:0.75rem;">' +
        '        <div class="form-group"><label class="form-label" for="ar-cat">التصنيف</label><select class="form-control" id="ar-cat">' + catOpts + '</select></div>' +
        '        <div class="form-group"><label class="form-label" for="ar-age">الفئة العمرية</label><select class="form-control" id="ar-age"><option value="all">جميع الأعمار</option><option value="5-8">5–8 سنوات</option><option value="9-12">9–12 سنة</option><option value="13-17">13–17 والأسر</option></select></div>' +
        '      </div>' +
        '      <div class="form-group"><label class="form-label" for="ar-desc">وصف مختصر *</label><textarea class="form-control" id="ar-desc" required></textarea></div>' +
        '      <div class="form-group"><label class="form-label" for="ar-type">نوع التخطيط التلقائي (إذا لم ترفع PDF)</label><select class="form-control" id="ar-type"><option value="activity">ورقة نشاط</option><option value="coloring">صفحة تلوين</option><option value="cards">بطاقات قص</option><option value="health">محتوى صحة عامة</option><option value="kidney">محتوى صحة الكلى</option><option value="maze">متاهة</option><option value="bingo">لعبة بينجو</option><option value="letter">ورقة كتابة</option></select></div>' +
        '      <div class="form-group"><label class="form-label" for="ar-pdf">رفع ملف PDF مخصص (اختياري)</label><input class="form-control" id="ar-pdf" type="file" accept="application/pdf"></div>' +
        '      <button type="submit" class="btn btn-primary">إضافة المورد للمكتبة</button>' +
        '    </form>' +
        '  </article>' +
        '  <div class="data-table-wrap">' +
        '    <table class="data-table">' +
        '      <thead><tr><th>المورد</th><th>النشاط</th><th>حذف</th></tr></thead>' +
        '      <tbody>' + rows + '</tbody>' +
        '    </table>' +
        '  </div>' +
        '</div>';

      var uploadedPdf = '';
      document.getElementById('ar-pdf').addEventListener('change', function (e) {
        var f = e.target.files[0];
        if (!f) return;
        var reader = new FileReader();
        reader.onload = function () { uploadedPdf = reader.result; };
        reader.readAsDataURL(f);
      });

      document.getElementById('adm-res-form').addEventListener('submit', function (e) {
        e.preventDefault();
        var s = window.DH.store.load();
        var ageGroup = document.getElementById('ar-age').value;
        var ageLabels = { 'all': 'جميع الأعمار', '5-8': '5–8 سنوات', '9-12': '9–12 سنة', '13-17': '13–17 والأسر' };
        s.resources.unshift({
          id: window.DH.store.makeId('res'),
          title: document.getElementById('ar-title').value.trim(),
          category: document.getElementById('ar-cat').value,
          ageGroup: ageGroup,
          ageLabel: ageLabels[ageGroup] || 'جميع الأعمار',
          description: document.getElementById('ar-desc').value.trim(),
          previewType: document.getElementById('ar-type').value,
          fileType: uploadedPdf ? 'PDF مرفوع' : 'PDF — A4',
          views: 0,
          downloads: 0,
          uploadedPdfDataUrl: uploadedPdf,
          createdAt: new Date().toISOString().slice(0, 10),
          sections: [document.getElementById('ar-desc').value.trim()]
        });
        window.DH.store.save(s);
        window.DH.ui.showToast('تمت إضافة المورد التعليمي بنجاح.', 'success');
        renderActiveTab();
      });

      tabContent.querySelectorAll('.adm-res-del').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var s = window.DH.store.load();
          s.resources = s.resources.filter(function (x) { return x.id !== btn.getAttribute('data-id'); });
          window.DH.store.save(s);
          renderActiveTab();
        });
      });
    }

    function renderActivitiesTab(state) {
      var challengeRows = state.challenges.map(function (c) {
        return '<tr><td><strong>' + esc(c.title) + '</strong><br><span style="font-size:0.78rem;color:var(--ink-muted);">' + esc(c.desc) + '</span></td>' +
          '<td class="tabular">+' + esc(c.stars) + '</td>' +
          '<td><button type="button" class="btn btn-danger btn-sm adm-ch-del" data-id="' + esc(c.id) + '">حذف</button></td></tr>';
      }).join('');

      var galleryRows = state.gallery.map(function (g) {
        return '<tr><td><strong>' + esc(g.title) + '</strong> — ' + esc(g.heroName) + '<br><span style="font-size:0.78rem;color:var(--ink-muted);">' + esc(g.caption) + '</span></td>' +
          '<td>' + (g.approved ? '<span class="badge badge--success">منشور</span>' : '<span class="badge badge--gold">مراجعة</span>') + '</td>' +
          '<td><div style="display:flex;gap:0.35rem;">' +
            '<button type="button" class="btn btn-primary btn-sm adm-gal-app" data-id="' + esc(g.id) + '">' + (g.approved ? 'إخفاء' : 'اعتماد') + '</button>' +
            '<button type="button" class="btn btn-danger btn-sm adm-gal-del" data-id="' + esc(g.id) + '">حذف</button>' +
          '</div></td></tr>';
      }).join('');

      tabContent.innerHTML =
        '<div class="grid-2" style="align-items:start;">' +
        '  <div style="display:grid;gap:1rem;">' +
        '    <article class="card">' +
        '      <h2 style="margin:0;font-size:1.2rem;">إضافة تحدٍ آمن للأطفال</h2>' +
        '      <form id="adm-ch-form" style="display:grid;gap:0.75rem;">' +
        '        <div class="form-group"><label class="form-label" for="ach-title">عنوان التحدي *</label><input class="form-control" id="ach-title" required></div>' +
        '        <div class="form-group"><label class="form-label" for="ach-desc">الوصف *</label><input class="form-control" id="ach-desc" required></div>' +
        '        <div class="form-group"><label class="form-label" for="ach-stars">عدد النجوم</label><input class="form-control tabular" id="ach-stars" type="number" min="1" max="5" value="2"></div>' +
        '        <button type="submit" class="btn btn-primary btn-sm">إضافة التحدي</button>' +
        '      </form>' +
        '    </article>' +
        '    <div class="data-table-wrap"><table class="data-table"><thead><tr><th>التحدي</th><th>النجوم</th><th>حذف</th></tr></thead><tbody>' + challengeRows + '</tbody></table></div>' +
        '  </div>' +
        '  <div style="display:grid;gap:1rem;">' +
        '    <article class="card">' +
        '      <h2 style="margin:0;font-size:1.2rem;">إدارة معرض الإنجازات والفعاليات</h2>' +
        '      <form id="adm-gal-form" style="display:grid;gap:0.75rem;">' +
        '        <div class="form-group"><label class="form-label" for="ag-title">عنوان الفعالية / الإنجاز *</label><input class="form-control" id="ag-title" required></div>' +
        '        <div class="form-group"><label class="form-label" for="ag-hero">اسم البطل / الجهة المشاركة *</label><input class="form-control" id="ag-hero" required></div>' +
        '        <div class="form-group"><label class="form-label" for="ag-cap">وصف موجز *</label><input class="form-control" id="ag-cap" required></div>' +
        '        <button type="submit" class="btn btn-turquoise btn-sm">إضافة ونشر بالمعرض</button>' +
        '      </form>' +
        '    </article>' +
        '    <div class="data-table-wrap"><table class="data-table"><thead><tr><th>العنصر</th><th>الحالة</th><th>إجراء</th></tr></thead><tbody>' + galleryRows + '</tbody></table></div>' +
        '  </div>' +
        '</div>';

      document.getElementById('adm-ch-form').addEventListener('submit', function (e) {
        e.preventDefault();
        var s = window.DH.store.load();
        s.challenges.push({
          id: window.DH.store.makeId('ch'),
          title: document.getElementById('ach-title').value.trim(),
          desc: document.getElementById('ach-desc').value.trim(),
          stars: Number(document.getElementById('ach-stars').value) || 1
        });
        window.DH.store.save(s);
        renderActiveTab();
      });

      document.getElementById('adm-gal-form').addEventListener('submit', function (e) {
        e.preventDefault();
        var s = window.DH.store.load();
        s.gallery.unshift({
          id: window.DH.store.makeId('gal'),
          title: document.getElementById('ag-title').value.trim(),
          heroName: document.getElementById('ag-hero').value.trim(),
          category: 'فعاليات المشروع',
          caption: document.getElementById('ag-cap').value.trim(),
          approved: true,
          consentVerified: true,
          date: new Date().toISOString().slice(0, 10)
        });
        window.DH.store.save(s);
        renderActiveTab();
      });

      tabContent.querySelectorAll('.adm-ch-del').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var s = window.DH.store.load();
          s.challenges = s.challenges.filter(function (x) { return x.id !== btn.getAttribute('data-id'); });
          window.DH.store.save(s);
          renderActiveTab();
        });
      });

      tabContent.querySelectorAll('.adm-gal-app').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var s = window.DH.store.load();
          var g = s.gallery.find(function (x) { return x.id === btn.getAttribute('data-id'); });
          if (g) { g.approved = !g.approved; window.DH.store.save(s); renderActiveTab(); }
        });
      });

      tabContent.querySelectorAll('.adm-gal-del').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var s = window.DH.store.load();
          s.gallery = s.gallery.filter(function (x) { return x.id !== btn.getAttribute('data-id'); });
          window.DH.store.save(s);
          renderActiveTab();
        });
      });
    }

    function renderActiveTab() {
      var state = window.DH.store.load();
      renderQuickBadges(state);
      if (currentTab === 'overview') renderOverviewTab(state);
      else if (currentTab === 'heroes') renderHeroesTab(state);
      else if (currentTab === 'messages') renderMessagesTab(state);
      else if (currentTab === 'certificates') renderCertificatesTab(state);
      else if (currentTab === 'resources') renderResourcesTab(state);
      else if (currentTab === 'activities') renderActivitiesTab(state);
    }

    syncAuthView();
  });
})(window);
