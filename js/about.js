/* ==========================================================================
   DIALYSIS HEROES — About Us Page Controller
   ========================================================================== */
(function (window) {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    window.DH.ui.initShell('about');

    var state = window.DH.store.load();
    var esc = window.DH.ui.escapeHtml;

    document.getElementById('about-idea-text').textContent = state.settings.aboutIdea;
    document.getElementById('about-mission-text').textContent = state.settings.aboutMission;
    document.getElementById('about-box-role-text').textContent = state.settings.aboutBoxRole;

    var teamGrid = document.getElementById('about-team-grid');
    teamGrid.innerHTML = (state.settings.teamMembers || []).map(function (tm) {
      return '<article class="card">' +
        '<div style="display:flex;align-items:center;justify-content:space-between;gap:0.5rem;">' +
        '  <span class="badge badge--teal">فريق المشروع</span>' +
           (tm.isPlaceholder ? '<span class="badge badge--gold">قابل للتعديل من الإدارة</span>' : '') +
        '</div>' +
        '<h3 style="margin:0;font-size:1.1rem;">' + esc(tm.name) + '</h3>' +
        '<p style="margin:0;font-size:0.9rem;color:var(--ink-secondary);">' + esc(tm.role) + '</p>' +
        '</article>';
    }).join('');

    var eventsGrid = document.getElementById('about-events-grid');
    var approvedEvents = state.gallery.filter(function (g) { return g.approved !== false; });
    eventsGrid.innerHTML = approvedEvents.map(function (ev) {
      return '<article class="card">' +
        '<div style="display:flex;justify-content:space-between;gap:0.5rem;">' +
        '  <span class="badge badge--gold">' + esc(ev.category) + '</span>' +
        '  <span class="badge tabular">' + esc(ev.date) + '</span>' +
        '</div>' +
        '<h4 style="margin:0;font-size:1.05rem;">' + esc(ev.title) + '</h4>' +
        '<p style="margin:0;font-size:0.88rem;color:var(--ink-secondary);">' + esc(ev.caption) + '</p>' +
        '</article>';
    }).join('');
  });
})(window);
