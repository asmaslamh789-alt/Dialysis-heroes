/* ==========================================================================
   DIALYSIS HEROES — Digital Hero Certificate Studio Controller
   ========================================================================== */
(function (window) {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    window.DH.ui.initShell('certificates');

    var state = window.DH.store.load();
    var art = window.DH.art;
    var esc = window.DH.ui.escapeHtml;

    var childInput = document.getElementById('cert-child-name');
    var typeSelect = document.getElementById('cert-type');
    var titleSelect = document.getElementById('cert-hero-title');
    var reasonInput = document.getElementById('cert-reason');
    var templateSelect = document.getElementById('cert-template');
    var dateInput = document.getElementById('cert-date');
    var serialInput = document.getElementById('cert-serial');
    var sigInput = document.getElementById('cert-signature');
    var certForm = document.getElementById('cert-form');

    var previewSheet = document.getElementById('cert-preview-sheet');
    var prevType = document.getElementById('prev-cert-type');
    var prevName = document.getElementById('prev-child-name');
    var prevTitle = document.getElementById('prev-hero-title');
    var prevReason = document.getElementById('prev-reason');
    var prevDate = document.getElementById('prev-date');
    var prevSerial = document.getElementById('prev-serial');
    var prevSig = document.getElementById('prev-signature');
    var prevShield = document.getElementById('prev-cert-shield');

    var downloadBtn = document.getElementById('cert-download-pdf');
    var printBtn = document.getElementById('cert-print-btn');
    var shareBtn = document.getElementById('cert-share-btn');
    var recentList = document.getElementById('certs-recent-list');
    var totalBadge = document.getElementById('certs-total-badge');

    window.DH.constants.CERTIFICATE_TYPES.forEach(function (t) {
      var opt = document.createElement('option');
      opt.value = t;
      opt.textContent = t;
      typeSelect.appendChild(opt);
    });

    window.DH.constants.HERO_TITLES.forEach(function (t) {
      var opt = document.createElement('option');
      opt.value = t;
      opt.textContent = t;
      titleSelect.appendChild(opt);
    });

    prevShield.innerHTML = art.getBadgeSvg('hope-star');

    // Check URL shared certificate parameters
    var params = new URLSearchParams(window.location.search);
    dateInput.value = params.get('date') || new Date().toISOString().slice(0, 10);
    serialInput.value = params.get('serial') || window.DH.store.makeCertSerial();
    sigInput.value = params.get('sig') || state.settings.defaultSignature || 'فريق مشروع DIALYSIS HEROES';
    if (params.get('name')) childInput.value = params.get('name');
    if (params.get('type')) typeSelect.value = params.get('type');
    if (params.get('title')) titleSelect.value = params.get('title');
    if (params.get('reason')) reasonInput.value = params.get('reason');
    if (params.get('tpl')) templateSelect.value = params.get('tpl');

    if (!state.settings.allowCertSharing && shareBtn) {
      shareBtn.style.display = 'none';
    }

    function getFormCertData() {
      return {
        childName: (childInput.value || '').trim() || 'بطل الأمل',
        certType: typeSelect.value,
        heroTitle: titleSelect.value,
        reason: (reasonInput.value || '').trim(),
        template: templateSelect.value,
        issueDate: dateInput.value,
        serial: serialInput.value,
        signature: (sigInput.value || '').trim() || 'فريق مشروع DIALYSIS HEROES'
      };
    }

    function updatePreview() {
      var data = getFormCertData();
      previewSheet.setAttribute('data-template', data.template);
      prevType.textContent = data.certType;
      prevName.textContent = data.childName;
      prevTitle.textContent = 'اللقب البطولي: ' + data.heroTitle;
      prevReason.textContent = data.reason;
      prevDate.textContent = data.issueDate;
      prevSerial.textContent = data.serial;
      prevSig.textContent = data.signature;
    }

    [childInput, typeSelect, titleSelect, reasonInput, templateSelect, dateInput, sigInput].forEach(function (el) {
      el.addEventListener('input', updatePreview);
      el.addEventListener('change', updatePreview);
    });

    function renderRecentCerts() {
      var fresh = window.DH.store.load();
      totalBadge.textContent = fresh.certificates.length + ' شهادة مسجلة';
      var list = fresh.certificates.slice(-4).reverse();
      recentList.innerHTML = list.map(function (c) {
        return '<div style="border:1px solid var(--rule-hairline);border-radius:var(--radius-sm);padding:0.85rem;display:grid;gap:0.4rem;">' +
          '<div style="display:flex;justify-content:space-between;gap:0.5rem;">' +
          '  <strong>' + esc(c.childName) + '</strong>' +
          '  <span class="badge badge--gold tabular">' + esc(c.serial) + '</span>' +
          '</div>' +
          '<span style="font-size:0.84rem;color:var(--brand-blue);font-weight:600;">' + esc(c.certType) + ' — ' + esc(c.heroTitle) + '</span>' +
          '<div style="display:flex;gap:0.5rem;margin-top:0.25rem;">' +
          '  <button type="button" class="btn btn-outline btn-sm load-cert-btn" data-id="' + esc(c.id) + '">معاينة في المحرر</button>' +
          '</div>' +
          '</div>';
      }).join('');

      recentList.querySelectorAll('.load-cert-btn').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var id = btn.getAttribute('data-id');
          var found = window.DH.store.load().certificates.find(function (x) { return x.id === id; });
          if (!found) return;
          childInput.value = found.childName;
          typeSelect.value = found.certType;
          titleSelect.value = found.heroTitle;
          reasonInput.value = found.reason;
          templateSelect.value = found.template || 'royal-teal';
          dateInput.value = found.issueDate;
          serialInput.value = found.serial;
          sigInput.value = found.signature;
          updatePreview();
          window.scrollTo({ top: 0, behavior: 'smooth' });
        });
      });
    }

    certForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var data = getFormCertData();
      var current = window.DH.store.load();
      var existing = current.certificates.find(function (c) { return c.serial === data.serial; });
      if (!existing) {
        current.certificates.push(Object.assign({ id: window.DH.store.makeId('cert') }, data));
        window.DH.store.save(current);
        window.DH.ui.showToast('تم إصدار الشهادة وتسجيلها برقم ' + data.serial, 'success');
      } else {
        Object.assign(existing, data);
        window.DH.store.save(current);
        window.DH.ui.showToast('تم تحديث بيانات الشهادة الحالية.', 'success');
      }
      renderRecentCerts();
      serialInput.value = window.DH.store.makeCertSerial();
    });

    downloadBtn.addEventListener('click', function () {
      var data = getFormCertData();
      window.DH.ui.showToast('جاري تجهيز ملف PDF بحجم A4...');
      window.DH.pdf.downloadCertificatePdf(data).then(function () {
        window.DH.ui.showToast('تم تحميل الشهادة بصيغة PDF بنجاح!', 'success');
      });
    });

    printBtn.addEventListener('click', function () {
      var data = getFormCertData();
      window.DH.pdf.renderCertificateCanvas(data).then(function (canvas) {
        var imgUrl = canvas.toDataURL('image/png');
        window.DH.pdf.printHtmlInStage(
          '<div style="width:100%;height:100%;display:grid;place-items:center;"><img src="' + imgUrl + '" style="width:100%;height:auto;max-height:100vh;" alt="شهادة البطل"></div>',
          'A4 landscape'
        );
      });
    });

    shareBtn.addEventListener('click', function () {
      var data = getFormCertData();
      var shareUrl = new URL(window.location.href.split('?')[0]);
      shareUrl.searchParams.set('name', data.childName);
      shareUrl.searchParams.set('type', data.certType);
      shareUrl.searchParams.set('title', data.heroTitle);
      shareUrl.searchParams.set('reason', data.reason);
      shareUrl.searchParams.set('tpl', data.template);
      shareUrl.searchParams.set('date', data.issueDate);
      shareUrl.searchParams.set('serial', data.serial);
      shareUrl.searchParams.set('sig', data.signature);

      var textLink = shareUrl.toString();
      if (navigator.share) {
        navigator.share({
          title: data.certType + ' — ' + data.childName,
          text: 'شهادة تقدير للبطل ' + data.childName + ' من مشروع DIALYSIS HEROES',
          url: textLink
        }).catch(function () {});
      } else if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(textLink).then(function () {
          window.DH.ui.showToast('تم نسخ رابط مشاركة الشهادة الإلكترونية!', 'success');
        });
      } else {
        window.prompt('انسخ رابط مشاركة الشهادة:', textLink);
      }
    });

    updatePreview();
    renderRecentCerts();
  });
})(window);
