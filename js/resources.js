/* ==========================================================================
   DIALYSIS HEROES — Printable Educational Resources Library Controller
   ========================================================================== */
(function (window) {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    window.DH.ui.initShell('resources');

    var art = window.DH.art;
    var esc = window.DH.ui.escapeHtml;

    var searchInput = document.getElementById('res-search');
    var catSelect = document.getElementById('res-cat-filter');
    var ageSelect = document.getElementById('res-age-filter');
    var countLabel = document.getElementById('res-count-label');
    var grid = document.getElementById('resources-grid');

    var modal = document.getElementById('res-preview-modal');
    var modalClose = document.getElementById('res-modal-close');
    var modalCat = document.getElementById('res-modal-cat');
    var modalTitle = document.getElementById('res-modal-title');
    var modalCanvasWrap = document.getElementById('res-modal-canvas-wrap');
    var modalDlBtn = document.getElementById('res-modal-dl-btn');
    var modalPrintBtn = document.getElementById('res-modal-print-btn');

    var activeResource = null;

    window.DH.constants.RESOURCE_CATEGORIES.forEach(function (c) {
      var opt = document.createElement('option');
      opt.value = c;
      opt.textContent = c;
      catSelect.appendChild(opt);
    });

    function incrementResourceMetric(id, field) {
      var state = window.DH.store.load();
      var item = state.resources.find(function (r) { return r.id === id; });
      if (item) {
        item[field] = (item[field] || 0) + 1;
        window.DH.store.save(state);
      }
      return item;
    }

    function openPreviewModal(res) {
      activeResource = res;
      incrementResourceMetric(res.id, 'views');
      modalCat.textContent = res.category;
      modalTitle.textContent = res.title;
      modalCanvasWrap.innerHTML = '<p style="margin:2rem 0;color:var(--ink-secondary);">جاري تجهيز معاينة صفحة A4...</p>';
      modal.classList.add('is-open');

      if (res.uploadedPdfDataUrl) {
        modalCanvasWrap.innerHTML = '<embed src="' + res.uploadedPdfDataUrl + '" type="application/pdf" style="width:100%;height:520px;border:0;">';
      } else {
        window.DH.pdf.renderResourceCanvas(res).then(function (canvas) {
          canvas.style.width = '100%';
          canvas.style.maxWidth = '520px';
          canvas.style.height = 'auto';
          canvas.style.border = '1px solid var(--rule-hairline)';
          modalCanvasWrap.innerHTML = '';
          modalCanvasWrap.appendChild(canvas);
        });
      }
      render();
    }

    function handleDownload(res) {
      var updated = incrementResourceMetric(res.id, 'downloads') || res;
      window.DH.ui.showToast('جاري تجهيز وتحميل ملف PDF...');
      window.DH.pdf.downloadResourcePdf(updated).then(function () {
        window.DH.ui.showToast('تم تحميل "' + updated.title + '" بصيغة PDF.', 'success');
        render();
      });
    }

    function handlePrint(res) {
      if (res.uploadedPdfDataUrl) {
        window.open(res.uploadedPdfDataUrl, '_blank');
        return;
      }
      window.DH.pdf.renderResourceCanvas(res).then(function (canvas) {
        var imgUrl = canvas.toDataURL('image/png');
        window.DH.pdf.printHtmlInStage(
          '<div style="width:100%;text-align:center;"><img src="' + imgUrl + '" style="max-width:100%;max-height:100vh;" alt="' + esc(res.title) + '"></div>',
          'A4 portrait'
        );
      });
    }

    function render() {
      var state = window.DH.store.load();
      var q = (searchInput.value || '').trim().toLowerCase();
      var cat = catSelect.value;
      var age = ageSelect.value;

      var list = state.resources.filter(function (r) {
        var matchQ = !q ||
          r.title.toLowerCase().indexOf(q) !== -1 ||
          r.description.toLowerCase().indexOf(q) !== -1 ||
          r.category.toLowerCase().indexOf(q) !== -1;
        var matchCat = cat === 'all' || r.category === cat;
        var matchAge = age === 'all' || r.ageGroup === 'all' || r.ageGroup === age;
        return matchQ && matchCat && matchAge;
      });

      countLabel.textContent = 'الموارد المتاحة حاليًا: ' + list.length + ' مورد قابل للعرض والتحميل';

      if (!list.length) {
        grid.innerHTML = '<div class="card" style="grid-column:1/-1;text-align:center;"><strong>لا توجد موارد مطابقة لخيارات البحث.</strong></div>';
        return;
      }

      grid.innerHTML = list.map(function (r) {
        return '<article class="card">' +
          '<div style="border:1px solid var(--rule-hairline);border-radius:var(--radius-sm);overflow:hidden;">' +
            art.getResourcePreviewSvg(r.previewType) +
          '</div>' +
          '<div style="display:flex;flex-wrap:wrap;gap:0.35rem;">' +
          '  <span class="badge badge--teal">' + esc(r.category) + '</span>' +
          '  <span class="badge badge--gold">' + esc(r.ageLabel || 'جميع الأعمار') + '</span>' +
          '</div>' +
          '<h2 style="margin:0;font-size:1.1rem;">' + esc(r.title) + '</h2>' +
          '<p style="margin:0;font-size:0.9rem;color:var(--ink-secondary);flex-grow:1;">' + esc(r.description) + '</p>' +
          '<div style="display:flex;justify-content:space-between;font-size:0.78rem;color:var(--ink-muted);border-top:1px solid var(--rule-hairline);padding-top:0.55rem;">' +
          '  <span>' + esc(r.fileType || 'PDF — A4') + '</span>' +
          '  <span class="tabular">تحميل: ' + esc(r.downloads || 0) + ' • عرض: ' + esc(r.views || 0) + '</span>' +
          '</div>' +
          '<div style="display:flex;flex-wrap:wrap;gap:0.45rem;">' +
          '  <button type="button" class="btn btn-outline btn-sm res-view-btn" data-id="' + esc(r.id) + '">' + art.icon('eye') + '<span>عرض المورد</span></button>' +
          '  <button type="button" class="btn btn-primary btn-sm res-dl-btn" data-id="' + esc(r.id) + '">' + art.icon('download') + '<span>تحميل PDF</span></button>' +
          '  <button type="button" class="btn btn-ghost btn-sm res-print-btn" data-id="' + esc(r.id) + '">' + art.icon('printer') + '<span>طباعة</span></button>' +
          '</div>' +
          '</article>';
      }).join('');

      grid.querySelectorAll('.res-view-btn').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var found = window.DH.store.load().resources.find(function (x) { return x.id === btn.getAttribute('data-id'); });
          if (found) openPreviewModal(found);
        });
      });

      grid.querySelectorAll('.res-dl-btn').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var found = window.DH.store.load().resources.find(function (x) { return x.id === btn.getAttribute('data-id'); });
          if (found) handleDownload(found);
        });
      });

      grid.querySelectorAll('.res-print-btn').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var found = window.DH.store.load().resources.find(function (x) { return x.id === btn.getAttribute('data-id'); });
          if (found) handlePrint(found);
        });
      });
    }

    modalClose.addEventListener('click', function () { modal.classList.remove('is-open'); });
    modal.addEventListener('click', function (e) {
      if (e.target === modal) modal.classList.remove('is-open');
    });
    modalDlBtn.addEventListener('click', function () { if (activeResource) handleDownload(activeResource); });
    modalPrintBtn.addEventListener('click', function () { if (activeResource) handlePrint(activeResource); });

    searchInput.addEventListener('input', render);
    catSelect.addEventListener('change', render);
    ageSelect.addEventListener('change', render);

    render();
  });
})(window);
