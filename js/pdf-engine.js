/* ==========================================================================
   DIALYSIS HEROES — Pure-JS Binary PDF 1.4 Generator & A4 Canvas Renderers
   Produces real, printable A4 Landscape Certificates & A4 Portrait Worksheets
   with crisp Arabic typography, vector illustrations, and embedded logo crest.
   ========================================================================== */
(function (window) {
  'use strict';

  function loadImage(src) {
    return new Promise(function (resolve) {
      if (!src) {
        resolve(null);
        return;
      }
      var img = new Image();
      img.onload = function () { resolve(img); };
      img.onerror = function () { resolve(null); };
      img.src = src;
    });
  }

  function dataUrlToUint8Array(dataUrl) {
    var base64 = dataUrl.split(',')[1];
    var binary = window.atob(base64);
    var len = binary.length;
    var bytes = new Uint8Array(len);
    for (var i = 0; i < len; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    return bytes;
  }

  function pad10(n) {
    var s = String(n);
    while (s.length < 10) s = '0' + s;
    return s;
  }

  function buildPdfFromCanvas(canvas, orientation) {
    var jpegDataUrl = canvas.toDataURL('image/jpeg', 0.92);
    var jpegBytes = dataUrlToUint8Array(jpegDataUrl);
    var isLandscape = orientation === 'landscape';
    var pageW = isLandscape ? 841.89 : 595.28;
    var pageH = isLandscape ? 595.28 : 841.89;

    var encoder = new TextEncoder();
    var parts = [];
    var totalLength = 0;
    var offsets = [0];

    function pushBytes(arr) {
      parts.push(arr);
      totalLength += arr.length;
    }

    function pushStr(str) {
      pushBytes(encoder.encode(str));
    }

    pushStr('%PDF-1.4\n%\xFF\xFF\xFF\xFF\n');

    offsets[1] = totalLength;
    pushStr('1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n');

    offsets[2] = totalLength;
    pushStr('2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n');

    offsets[3] = totalLength;
    pushStr(
      '3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ' +
      pageW + ' ' + pageH +
      '] /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>\nendobj\n'
    );

    offsets[4] = totalLength;
    pushStr(
      '4 0 obj\n<< /Type /XObject /Subtype /Image /Width ' + canvas.width +
      ' /Height ' + canvas.height +
      ' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ' +
      jpegBytes.length + ' >>\nstream\n'
    );
    pushBytes(jpegBytes);
    pushStr('\nendstream\nendobj\n');

    var contentStream = 'q\n' + pageW + ' 0 0 ' + pageH + ' 0 0 cm\n/Im0 Do\nQ\n';
    offsets[5] = totalLength;
    pushStr('5 0 obj\n<< /Length ' + contentStream.length + ' >>\nstream\n' + contentStream + 'endstream\nendobj\n');

    var xrefOffset = totalLength;
    pushStr('xref\n0 6\n0000000000 65535 f \n');
    for (var i = 1; i <= 5; i++) {
      pushStr(pad10(offsets[i]) + ' 00000 n \n');
    }
    pushStr('trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n' + xrefOffset + '\n%%EOF\n');

    var out = new Uint8Array(totalLength);
    var pos = 0;
    for (var p = 0; p < parts.length; p++) {
      out.set(parts[p], pos);
      pos += parts[p].length;
    }
    return new Blob([out], { type: 'application/pdf' });
  }

  function triggerDownloadBlob(blob, filename) {
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    setTimeout(function () {
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }, 300);
  }

  function triggerDownloadDataUrl(dataUrl, filename) {
    var a = document.createElement('a');
    a.href = dataUrl;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    setTimeout(function () {
      document.body.removeChild(a);
    }, 200);
  }

  function drawStar(ctx, cx, cy, outerR, innerR, color, strokeColor) {
    ctx.save();
    ctx.beginPath();
    for (var i = 0; i < 10; i++) {
      var r = i % 2 === 0 ? outerR : innerR;
      var angle = -Math.PI / 2 + (i * Math.PI) / 5;
      var x = cx + Math.cos(angle) * r;
      var y = cy + Math.sin(angle) * r;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
    if (color) {
      ctx.fillStyle = color;
      ctx.fill();
    }
    if (strokeColor) {
      ctx.strokeStyle = strokeColor;
      ctx.lineWidth = 3;
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawShield(ctx, cx, cy, size, fill, stroke) {
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(cx, cy - size * 0.6);
    ctx.lineTo(cx + size * 0.55, cy - size * 0.35);
    ctx.lineTo(cx + size * 0.55, cy + size * 0.05);
    ctx.quadraticCurveTo(cx + size * 0.45, cy + size * 0.48, cx, cy + size * 0.68);
    ctx.quadraticCurveTo(cx - size * 0.45, cy + size * 0.48, cx - size * 0.55, cy + size * 0.05);
    ctx.lineTo(cx - size * 0.55, cy - size * 0.35);
    ctx.closePath();
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill();
    }
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = 3.5;
      ctx.stroke();
    }
    ctx.restore();
  }

  function wrapCanvasText(ctx, text, x, y, maxWidth, lineHeight) {
    var words = String(text || '').split(/\s+/);
    var line = '';
    var currentY = y;
    for (var n = 0; n < words.length; n++) {
      var testLine = line ? line + ' ' + words[n] : words[n];
      var metrics = ctx.measureText(testLine);
      if (metrics.width > maxWidth && n > 0) {
        ctx.fillText(line, x, currentY);
        line = words[n];
        currentY += lineHeight;
      } else {
        line = testLine;
      }
    }
    if (line) {
      ctx.fillText(line, x, currentY);
      currentY += lineHeight;
    }
    return currentY;
  }

  function waitFonts() {
    if (document.fonts && document.fonts.ready) {
      return document.fonts.ready.catch(function () { return null; });
    }
    return Promise.resolve();
  }

  async function renderCertificateCanvas(cert) {
    await waitFonts();
    var logoImg = await loadImage(window.DH_LOGO_DATA_URL || 'assets/logo.jpg');
    var canvas = document.createElement('canvas');
    // High-DPI A4 Landscape (~150 DPI)
    canvas.width = 1754;
    canvas.height = 1240;
    var ctx = canvas.getContext('2d');
    var fontStack = '"IBM Plex Sans Arabic", "Segoe UI", Tahoma, sans-serif';

    var palettes = {
      'royal-teal': { bg: '#FFFFFF', outer: '#005F73', inner: '#E9A825', accent: '#0A9396' },
      'swiss-star': { bg: '#FFFFFF', outer: '#0B2536', inner: '#E9A825', accent: '#005F73' },
      'turquoise-hope': { bg: '#F4FBFC', outer: '#0A9396', inner: '#E9A825', accent: '#005F73' },
      'hero-shield': { bg: '#FFFFFF', outer: '#D99616', inner: '#005F73', accent: '#0A9396' }
    };
    var pal = palettes[cert.template] || palettes['royal-teal'];

    ctx.fillStyle = pal.bg;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Outer and inner Swiss double frame
    ctx.strokeStyle = pal.outer;
    ctx.lineWidth = 8;
    ctx.strokeRect(44, 44, canvas.width - 88, canvas.height - 88);

    ctx.strokeStyle = pal.inner;
    ctx.lineWidth = 3;
    ctx.strokeRect(62, 62, canvas.width - 124, canvas.height - 124);

    // Corner decorative stars
    drawStar(ctx, 108, 108, 16, 7, '#E9A825');
    drawStar(ctx, canvas.width - 108, 108, 16, 7, '#E9A825');
    drawStar(ctx, 108, canvas.height - 108, 16, 7, '#E9A825');
    drawStar(ctx, canvas.width - 108, canvas.height - 108, 16, 7, '#E9A825');

    // Logo crest on top right (RTL visual lead)
    if (logoImg) {
      ctx.save();
      ctx.beginPath();
      ctx.arc(canvas.width - 195, 200, 96, 0, Math.PI * 2);
      ctx.clip();
      ctx.drawImage(logoImg, canvas.width - 291, 104, 192, 192);
      ctx.restore();
      ctx.strokeStyle = pal.accent;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(canvas.width - 195, 200, 96, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Shield emblem on top left
    drawShield(ctx, 195, 200, 82, '#EEF7F8', pal.outer);
    drawStar(ctx, 195, 195, 28, 12, '#E9A825');

    // Titles
    ctx.direction = 'ltr';
    ctx.textAlign = 'center';
    ctx.fillStyle = pal.accent;
    ctx.font = '700 24px ' + fontStack;
    ctx.fillText('DIGITAL HERO CERTIFICATE', canvas.width / 2, 148);

    ctx.direction = 'rtl';
    ctx.fillStyle = pal.outer;
    ctx.font = '700 60px ' + fontStack;
    ctx.fillText(cert.certType || 'شهادة بطل الأمل', canvas.width / 2, 232);

    // Subtle divider line
    ctx.strokeStyle = '#D7E2E6';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(420, 282);
    ctx.lineTo(canvas.width - 420, 282);
    ctx.stroke();

    // Presentation line
    ctx.fillStyle = '#345060';
    ctx.font = '500 30px ' + fontStack;
    ctx.fillText('يُمنح هذا التكريم بكل فخر وتقدير إلى البطل', canvas.width / 2, 370);

    // Recipient name
    ctx.fillStyle = '#0B2536';
    ctx.font = '700 72px ' + fontStack;
    ctx.fillText(cert.childName || 'بطل الأمل', canvas.width / 2, 475);

    // Gold underline under name
    ctx.strokeStyle = '#E9A825';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(canvas.width / 2 - 310, 505);
    ctx.lineTo(canvas.width / 2 + 310, 505);
    ctx.stroke();

    // Hero title pill
    var pillW = 420;
    var pillH = 68;
    var pillX = (canvas.width - pillW) / 2;
    var pillY = 548;
    ctx.fillStyle = '#FFF9EB';
    ctx.strokeStyle = '#E9A825';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.roundRect(pillX, pillY, pillW, pillH, 34);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#0B2536';
    ctx.font = '700 32px ' + fontStack;
    ctx.fillText('اللقب البطولي: ' + (cert.heroTitle || 'بطل الأمل'), canvas.width / 2, pillY + 45);

    // Reason paragraph
    ctx.fillStyle = '#345060';
    ctx.font = '500 30px ' + fontStack;
    wrapCanvasText(
      ctx,
      cert.reason || 'تقديرًا لشجاعته وإرادته وروحه الإيجابية المُلهمة داخل مشروع DIALYSIS HEROES.',
      canvas.width / 2,
      698,
      1180,
      50
    );

    // Footer Metadata (Date, Center Seal, Signature, Serial)
    ctx.strokeStyle = '#D7E2E6';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(140, 960);
    ctx.lineTo(canvas.width - 140, 960);
    ctx.stroke();

    ctx.textAlign = 'center';
    ctx.fillStyle = '#587280';
    ctx.font = '600 22px ' + fontStack;
    ctx.fillText('تاريخ الإصدار', 340, 1015);
    ctx.fillStyle = '#0B2536';
    ctx.font = '700 26px ' + fontStack;
    ctx.fillText(cert.issueDate || '', 340, 1060);

    // Center gold seal
    drawStar(ctx, canvas.width / 2, 1045, 52, 24, '#E9A825', '#005F73');
    ctx.fillStyle = '#0B2536';
    ctx.font = '700 18px ' + fontStack;
    ctx.fillText('أمل وشجاعة', canvas.width / 2, 1130);

    // Signature
    ctx.fillStyle = '#587280';
    ctx.font = '600 22px ' + fontStack;
    ctx.fillText('توقيع فريق المشروع', canvas.width - 340, 1015);
    ctx.fillStyle = '#005F73';
    ctx.font = '700 26px ' + fontStack;
    ctx.fillText(cert.signature || 'فريق مشروع DIALYSIS HEROES', canvas.width - 340, 1060);

    // Serial bottom strip
    ctx.direction = 'ltr';
    ctx.fillStyle = '#587280';
    ctx.font = '600 19px ' + fontStack;
    ctx.fillText('SERIAL: ' + (cert.serial || 'DH-2026-0001') + '   •   CARE • SUPPORT • HOPE', canvas.width / 2, 1152);

    return canvas;
  }

  async function downloadCertificatePdf(cert) {
    var canvas = await renderCertificateCanvas(cert);
    var pdfBlob = buildPdfFromCanvas(canvas, 'landscape');
    var safeName = (cert.serial || 'certificate').replace(/[^a-zA-Z0-9_-]/g, '_');
    triggerDownloadBlob(pdfBlob, 'Dialysis-Hero-' + safeName + '.pdf');
  }

  async function renderResourceCanvas(res) {
    await waitFonts();
    var logoImg = await loadImage(window.DH_LOGO_DATA_URL || 'assets/logo.jpg');
    var canvas = document.createElement('canvas');
    // High-DPI A4 Portrait (~150 DPI)
    canvas.width = 1240;
    canvas.height = 1754;
    var ctx = canvas.getContext('2d');
    var fontStack = '"IBM Plex Sans Arabic", "Segoe UI", Tahoma, sans-serif';

    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Frame
    ctx.strokeStyle = '#005F73';
    ctx.lineWidth = 5;
    ctx.strokeRect(42, 42, canvas.width - 84, canvas.height - 84);

    // Header band
    ctx.fillStyle = '#EEF7F8';
    ctx.fillRect(45, 45, canvas.width - 90, 195);
    ctx.strokeStyle = '#D7E2E6';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(45, 240);
    ctx.lineTo(canvas.width - 45, 240);
    ctx.stroke();

    if (logoImg) {
      ctx.save();
      ctx.beginPath();
      ctx.arc(canvas.width - 135, 142, 62, 0, Math.PI * 2);
      ctx.clip();
      ctx.drawImage(logoImg, canvas.width - 197, 80, 124, 124);
      ctx.restore();
    }

    ctx.direction = 'rtl';
    ctx.textAlign = 'right';
    ctx.fillStyle = '#0A9396';
    ctx.font = '700 22px ' + fontStack;
    ctx.fillText(res.category + '  •  الفئة المناسبة: ' + (res.ageLabel || 'جميع الأعمار'), canvas.width - 230, 108);

    ctx.fillStyle = '#0B2536';
    ctx.font = '700 38px ' + fontStack;
    wrapCanvasText(ctx, res.title, canvas.width - 230, 165, 860, 48);

    // Intro description
    ctx.fillStyle = '#345060';
    ctx.font = '500 25px ' + fontStack;
    var nextY = wrapCanvasText(ctx, res.description, canvas.width - 90, 305, 1060, 40);

    var boxTop = Math.max(nextY + 25, 390);
    var boxW = canvas.width - 170;
    var boxH = 1090;

    // Draw interactive printable body tailored to previewType
    if (res.previewType === 'coloring') {
      ctx.strokeStyle = '#0B2536';
      ctx.lineWidth = 4;
      ctx.strokeRect(85, boxTop, boxW, boxH);
      // Giant coloring shield & star outlines
      drawShield(ctx, canvas.width / 2, boxTop + 420, 380, null, '#0B2536');
      drawStar(ctx, canvas.width / 2, boxTop + 390, 150, 68, null, '#0B2536');
      // Corner outline circles & stars
      drawStar(ctx, 250, boxTop + 170, 55, 25, null, '#0B2536');
      drawStar(ctx, canvas.width - 250, boxTop + 170, 55, 25, null, '#0B2536');
      ctx.beginPath(); ctx.arc(250, boxTop + 740, 65, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.arc(canvas.width - 250, boxTop + 740, 65, 0, Math.PI * 2); ctx.stroke();
      ctx.textAlign = 'center';
      ctx.fillStyle = '#0B2536';
      ctx.font = '700 32px ' + fontStack;
      ctx.fillText('اسمي البطل: ......................................................', canvas.width / 2, boxTop + 960);
    } else if (res.previewType === 'cards') {
      var sections = (res.sections && res.sections.length) ? res.sections : ['بطل الأمل', 'ابتسامة مشرقة', 'قلب شجاع', 'نجم الإنجاز'];
      var cardW = (boxW - 40) / 2;
      var cardH = 480;
      for (var c = 0; c < 4; c++) {
        var col = c % 2;
        var row = Math.floor(c / 2);
        var cx = 85 + col * (cardW + 40);
        var cy = boxTop + row * (cardH + 40);
        ctx.save();
        ctx.setLineDash([12, 8]);
        ctx.strokeStyle = '#005F73';
        ctx.lineWidth = 3;
        ctx.strokeRect(cx, cy, cardW, cardH);
        ctx.restore();
        drawStar(ctx, cx + cardW / 2, cy + 120, 44, 20, '#E9A825');
        ctx.textAlign = 'center';
        ctx.fillStyle = '#0B2536';
        ctx.font = '700 30px ' + fontStack;
        wrapCanvasText(ctx, sections[c % sections.length], cx + cardW / 2, cy + 250, cardW - 60, 46);
        ctx.fillStyle = '#0A9396';
        ctx.font = '600 20px ' + fontStack;
        ctx.fillText('DIALYSIS HEROES • بطاقة قابلة للقص', cx + cardW / 2, cy + 430);
      }
    } else if (res.previewType === 'maze') {
      ctx.strokeStyle = '#0B2536';
      ctx.lineWidth = 8;
      var mx = 140, my = boxTop + 70, mw = 960, mh = 680;
      ctx.strokeRect(mx, my, mw, mh);
      // Clear entrance & exit
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(mx - 6, my + 20, 14, 95);
      ctx.fillRect(mx + mw - 8, my + mh - 115, 14, 95);
      // Maze walls
      ctx.beginPath();
      ctx.moveTo(mx, my + 170); ctx.lineTo(mx + 620, my + 170);
      ctx.moveTo(mx + 340, my); ctx.lineTo(mx + 340, my + 110);
      ctx.moveTo(mx + 740, my + 90); ctx.lineTo(mx + 740, my + 480);
      ctx.moveTo(mx + 180, my + 320); ctx.lineTo(mx + 740, my + 320);
      ctx.moveTo(mx + 180, my + 320); ctx.lineTo(mx + 180, my + 550);
      ctx.moveTo(mx + 180, my + 550); ctx.lineTo(mx + 820, my + 550);
      ctx.moveTo(mx + 460, my + 420); ctx.lineTo(mx + 460, my + mh);
      ctx.stroke();
      drawStar(ctx, mx + 70, my + 75, 32, 15, '#E9A825');
      drawShield(ctx, mx + mw - 70, my + mh - 70, 56, '#0A9396', '#005F73');
      ctx.textAlign = 'center';
      ctx.fillStyle = '#005F73';
      ctx.font = '700 28px ' + fontStack;
      ctx.fillText('ابدأ من النجمة الذهبية ثم صل إلى درع الأمل!', canvas.width / 2, my + mh + 90);
    } else if (res.previewType === 'bingo') {
      var gridItems = [
        'ابتسمتُ اليوم', 'شربتُ الماء حسب الإرشاد', 'رسمتُ نجمة',
        'قلتُ كلمة لطيفة', 'أكملتُ ورقة نشاط', 'قرأتُ رسالة أمل',
        'شكرتُ أسرتي', 'لعبتُ لعبة هادئة', 'احتفلتُ بإنجازي'
      ];
      var cell = 280;
      var gx = (canvas.width - cell * 3) / 2;
      var gy = boxTop + 50;
      for (var idx = 0; idx < 9; idx++) {
        var bc = idx % 3;
        var br = Math.floor(idx / 3);
        var bx = gx + bc * cell;
        var by = gy + br * cell;
        ctx.fillStyle = idx === 4 ? '#FFF9EB' : '#F7F7F8';
        ctx.fillRect(bx, by, cell, cell);
        ctx.strokeStyle = '#005F73';
        ctx.lineWidth = 4;
        ctx.strokeRect(bx, by, cell, cell);
        drawStar(ctx, bx + cell / 2, by + 85, 28, 13, idx === 4 ? '#E9A825' : '#0A9396');
        ctx.textAlign = 'center';
        ctx.fillStyle = '#0B2536';
        ctx.font = '700 26px ' + fontStack;
        wrapCanvasText(ctx, gridItems[idx], bx + cell / 2, by + 165, cell - 40, 38);
      }
    } else if (res.previewType === 'letter' || res.previewType === 'activity' || res.previewType === 'hero-id') {
      ctx.fillStyle = '#F7F7F8';
      ctx.fillRect(85, boxTop, boxW, boxH);
      ctx.strokeStyle = '#B6CBD3';
      ctx.lineWidth = 3;
      ctx.strokeRect(85, boxTop, boxW, boxH);
      var secList = res.sections || [];
      var cursorY = boxTop + 85;
      ctx.textAlign = 'right';
      for (var s = 0; s < secList.length; s++) {
        ctx.fillStyle = '#005F73';
        ctx.font = '700 30px ' + fontStack;
        ctx.fillText(secList[s], canvas.width - 130, cursorY);
        cursorY += 55;
        for (var l = 0; l < 3; l++) {
          ctx.strokeStyle = '#B6CBD3';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(130, cursorY + 25);
          ctx.lineTo(canvas.width - 130, cursorY + 25);
          ctx.stroke();
          cursorY += 68;
        }
        cursorY += 35;
      }
    } else {
      // Health, Kidney, Group structured infographic blocks
      var blocks = res.sections || [];
      var blockY = boxTop + 20;
      for (var b = 0; b < blocks.length; b++) {
        ctx.fillStyle = b % 2 === 0 ? '#EEF7F8' : '#FFF9EB';
        ctx.fillRect(85, blockY, boxW, 210);
        ctx.strokeStyle = b % 2 === 0 ? '#0A9396' : '#E9A825';
        ctx.lineWidth = 3;
        ctx.strokeRect(85, blockY, boxW, 210);
        drawStar(ctx, canvas.width - 145, blockY + 105, 30, 14, b % 2 === 0 ? '#005F73' : '#E9A825');
        ctx.textAlign = 'right';
        ctx.fillStyle = '#0B2536';
        ctx.font = '700 28px ' + fontStack;
        wrapCanvasText(ctx, blocks[b], canvas.width - 205, blockY + 85, boxW - 160, 44);
        blockY += 245;
      }
      if (res.previewType === 'kidney') {
        ctx.fillStyle = '#FFFFFF';
        ctx.strokeStyle = '#D7E2E6';
        ctx.lineWidth = 2;
        ctx.fillRect(85, blockY, boxW, 230);
        ctx.strokeRect(85, blockY, boxW, 230);
        ctx.textAlign = 'center';
        ctx.fillStyle = '#005F73';
        ctx.font = '700 26px ' + fontStack;
        ctx.fillText('ملاحظة: هذا المورد تثقيفي مبسّط للأطفال ولا يُغني عن إرشادات الطبيب المختص.', canvas.width / 2, blockY + 125);
      }
    }

    // Footer
    ctx.strokeStyle = '#D7E2E6';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(85, 1595);
    ctx.lineTo(canvas.width - 85, 1595);
    ctx.stroke();

    ctx.textAlign = 'center';
    ctx.fillStyle = '#587280';
    ctx.font = '600 22px ' + fontStack;
    ctx.fillText('DIALYSIS HEROES – أبطال الغسيل الكلوي  •  CARE • SUPPORT • HOPE', canvas.width / 2, 1650);

    return canvas;
  }

  async function downloadResourcePdf(res) {
    if (res.uploadedPdfDataUrl) {
      var safeTitle = (res.id || 'resource').replace(/[^a-zA-Z0-9_-]/g, '_');
      triggerDownloadDataUrl(res.uploadedPdfDataUrl, 'Dialysis-Hero-' + safeTitle + '.pdf');
      return;
    }
    var canvas = await renderResourceCanvas(res);
    var pdfBlob = buildPdfFromCanvas(canvas, 'portrait');
    var safeId = (res.id || 'resource').replace(/[^a-zA-Z0-9_-]/g, '_');
    triggerDownloadBlob(pdfBlob, 'Dialysis-Hero-' + safeId + '.pdf');
  }

  function printHtmlInStage(htmlContent, pageSizeCss) {
    var stage = document.getElementById('print-stage');
    if (!stage) {
      stage = document.createElement('div');
      stage.id = 'print-stage';
      document.body.appendChild(stage);
    }
    var styleTag = document.getElementById('dh-dynamic-print-page');
    if (!styleTag) {
      styleTag = document.createElement('style');
      styleTag.id = 'dh-dynamic-print-page';
      document.head.appendChild(styleTag);
    }
    styleTag.textContent = '@page { size: ' + (pageSizeCss || 'A4 portrait') + '; margin: 8mm; }';
    stage.innerHTML = htmlContent;
    window.print();
  }

  window.DH = window.DH || {};
  window.DH.pdf = {
    buildPdfFromCanvas: buildPdfFromCanvas,
    renderCertificateCanvas: renderCertificateCanvas,
    downloadCertificatePdf: downloadCertificatePdf,
    renderResourceCanvas: renderResourceCanvas,
    downloadResourcePdf: downloadResourcePdf,
    printHtmlInStage: printHtmlInStage
  };
})(window);
