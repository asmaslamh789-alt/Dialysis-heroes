/* ==========================================================================
   DIALYSIS HEROES — Custom Royalty-Free Vector Illustrations & UI Icons
   No Unicode symbol hacks; crisp inline SVGs anchored to the project palette.
   ========================================================================== */
(function (window) {
  'use strict';

  var ICONS = {
    star: '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.5l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.3l-5.8 3.1 1.1-6.5-4.7-4.6 6.5-.9L12 2.5z"/></svg>',
    heart: '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>',
    shield: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l7 3v5c0 5-3.5 8.5-7 10-3.5-1.5-7-5-7-10V6l7-3z"/><path d="M9.5 12l2 2 3.5-4"/></svg>',
    award: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8.5" r="5.5"/><path d="M8.5 13.5L7 21l5-2.5L17 21l-1.5-7.5"/></svg>',
    download: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12"/><path d="M7 10l5 5 5-5"/><path d="M4 19h16"/></svg>',
    printer: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9V3h12v6"/><rect x="4" y="9" width="16" height="8" rx="2"/><path d="M6 14h12v7H6z"/></svg>',
    eye: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.8-6.5 10-6.5S22 12 22 12s-3.8 6.5-10 6.5S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>',
    search: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>',
    share: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4"/><path d="M15.4 6.5l-6.8 4"/></svg>',
    volumeOn: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5L6 9H2v6h4l5 4V5z"/><path d="M15.5 8.5a5 5 0 010 7"/><path d="M18.5 6a8.5 8.5 0 010 12"/></svg>',
    volumeOff: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5L6 9H2v6h4l5 4V5z"/><path d="M22 9l-6 6"/><path d="M16 9l6 6"/></svg>',
    lock: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 018 0v4"/></svg>',
    check: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
    plus: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',
    sparkles: '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l1.8 5.2L19 9l-5.2 1.8L12 16l-1.8-5.2L5 9l5.2-1.8L12 2zm7 12l.9 2.6L22.5 17.5l-2.6.9L19 21l-.9-2.6-2.6-.9 2.6-.9L19 14z"/></svg>',
    menu: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16"/></svg>',
    close: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    refresh: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 11a8 8 0 00-14.5-4.5L3 9"/><path d="M3 4v5h5"/><path d="M4 13a8 8 0 0014.5 4.5L21 15"/><path d="M21 20v-5h-5"/></svg>',
    gift: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="8" width="18" height="4" rx="1"/><path d="M5 12v9h14v-9"/><path d="M12 8v13"/><path d="M12 8H8.5a2.5 2.5 0 110-5C10.8 3 12 8 12 8zm0 0h3.5a2.5 2.5 0 100-5C13.2 3 12 8 12 8z"/></svg>',
    arrowLeft: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5"/><path d="M11 6l-6 6 6 6"/></svg>'
  };

  function icon(name) {
    return ICONS[name] || ICONS.star;
  }

  function getHeroAvatarSvg(avatarId) {
    var avatars = {
      rocket: '<svg viewBox="0 0 80 80" width="100%" height="100%" aria-hidden="true"><rect width="80" height="80" fill="#EEF7F8"/><circle cx="40" cy="40" r="30" fill="#005F73"/><path d="M40 16c9 8 12 18 12 27H28c0-9 3-19 12-27z" fill="#FFFFFF"/><circle cx="40" cy="33" r="5" fill="#0A9396"/><path d="M28 43l-7 8h9v-8zm24 0l7 8h-9v-8z" fill="#E9A825"/><path d="M35 45h10l-5 15z" fill="#EE5D6C"/><circle cx="20" cy="22" r="2.2" fill="#E9A825"/><circle cx="61" cy="24" r="2" fill="#E9A825"/></svg>',
      crown: '<svg viewBox="0 0 80 80" width="100%" height="100%" aria-hidden="true"><rect width="80" height="80" fill="#FFF9EB"/><circle cx="40" cy="40" r="30" fill="#0A9396"/><path d="M21 50l4-20 15 11 15-11 4 20H21z" fill="#E9A825" stroke="#FFFFFF" stroke-width="2" stroke-linejoin="round"/><circle cx="25" cy="27" r="3" fill="#FFFFFF"/><circle cx="40" cy="22" r="3.5" fill="#FFFFFF"/><circle cx="55" cy="27" r="3" fill="#FFFFFF"/><rect x="23" y="52" width="34" height="5" rx="2" fill="#FFFFFF"/></svg>',
      shield: '<svg viewBox="0 0 80 80" width="100%" height="100%" aria-hidden="true"><rect width="80" height="80" fill="#EEF7F8"/><circle cx="40" cy="40" r="30" fill="#0B2536"/><path d="M40 17l17 7v13c0 12-7.5 21-17 25-9.5-4-17-13-17-25V24l17-7z" fill="#0A9396" stroke="#FFFFFF" stroke-width="2"/><path d="M40 27l2.9 5.8 6.4.9-4.6 4.5 1.1 6.4L40 41.6l-5.8 3 1.1-6.4-4.6-4.5 6.4-.9z" fill="#E9A825"/></svg>',
      art: '<svg viewBox="0 0 80 80" width="100%" height="100%" aria-hidden="true"><rect width="80" height="80" fill="#FFF2F3"/><circle cx="40" cy="40" r="30" fill="#005F73"/><circle cx="40" cy="40" r="18" fill="#FFFFFF"/><circle cx="33" cy="34" r="4" fill="#EE5D6C"/><circle cx="46" cy="33" r="4" fill="#E9A825"/><circle cx="47" cy="46" r="4" fill="#0A9396"/><circle cx="32" cy="46" r="3.5" fill="#005F73"/></svg>',
      garden: '<svg viewBox="0 0 80 80" width="100%" height="100%" aria-hidden="true"><rect width="80" height="80" fill="#EEF7F8"/><circle cx="40" cy="40" r="30" fill="#005F73"/><path d="M40 56V32" stroke="#E9A825" stroke-width="3.5" stroke-linecap="round"/><path d="M40 42c-10 0-14-7-14-14 8 0 14 5 14 14z" fill="#0A9396"/><path d="M40 37c10 0 14-7 14-14-8 0-14 5-14 14z" fill="#FFFFFF"/><circle cx="40" cy="24" r="4.5" fill="#E9A825"/></svg>',
      sun: '<svg viewBox="0 0 80 80" width="100%" height="100%" aria-hidden="true"><rect width="80" height="80" fill="#FFF9EB"/><circle cx="40" cy="40" r="30" fill="#005F73"/><circle cx="40" cy="40" r="13" fill="#E9A825"/><g stroke="#FFFFFF" stroke-width="3" stroke-linecap="round"><path d="M40 18v5M40 57v5M18 40h5M57 40h5M24.5 24.5l3.5 3.5M52 52l3.5 3.5M55.5 24.5L52 28M28 52l-3.5 3.5"/></g></svg>'
    };
    return avatars[avatarId] || avatars.shield;
  }

  function getBadgeSvg(badgeId) {
    var colors = {
      'participation': { ring: '#0A9396', star: '#E9A825' },
      'hope-star': { ring: '#005F73', star: '#E9A825' },
      'friends-hero': { ring: '#EE5D6C', star: '#FFFFFF' },
      'smile-maker': { ring: '#E9A825', star: '#005F73' },
      'knowledge-explorer': { ring: '#0B2536', star: '#0A9396' },
      'joy-creator': { ring: '#0A9396', star: '#EE5D6C' }
    };
    var c = colors[badgeId] || colors['hope-star'];
    return '<svg width="46" height="46" viewBox="0 0 48 48" aria-hidden="true">' +
      '<circle cx="24" cy="24" r="21" fill="' + c.ring + '" stroke="#E9A825" stroke-width="2"/>' +
      '<path d="M24 11l3.6 7.3 8 1.2-5.8 5.6 1.4 8-7.2-3.8-7.2 3.8 1.4-8-5.8-5.6 8-1.2z" fill="' + c.star + '"/>' +
      '</svg>';
  }

  function getBoxOfHopeSvg() {
    return '<svg class="hope-svg-wrap" viewBox="0 0 220 220" aria-hidden="true">' +
      '<circle cx="110" cy="112" r="92" fill="#FFFFFF" stroke="#B4E0E3" stroke-width="2"/>' +
      '<g class="hope-box-body">' +
      '  <rect x="48" y="96" width="124" height="84" rx="8" fill="#005F73" stroke="#0B2536" stroke-width="2.5"/>' +
      '  <rect x="98" y="96" width="24" height="84" fill="#E9A825"/>' +
      '  <path d="M72 138l5-10 5 10 11 1.5-8 7.5 2 11-10-5.2-10 5.2 2-11-8-7.5z" fill="#FFFFFF" opacity="0.22"/>' +
      '  <path d="M149 145c-3-4-9-2-9 3 0 5 9 10 9 10s9-5 9-10c0-5-6-7-9-3z" fill="#EE5D6C"/>' +
      '</g>' +
      '<g class="hope-lid">' +
      '  <rect x="40" y="72" width="140" height="28" rx="6" fill="#0A9396" stroke="#0B2536" stroke-width="2.5"/>' +
      '  <rect x="98" y="72" width="24" height="28" fill="#E9A825"/>' +
      '  <path d="M110 72c-16 0-28-10-28-20 0-7 6-12 13-12 8 0 13 10 15 32zm0 0c16 0 28-10 28-20 0-7-6-12-13-12-8 0-13 10-15 32z" fill="#E9A825" stroke="#0B2536" stroke-width="2"/>' +
      '</g>' +
      '<circle cx="52" cy="52" r="4" fill="#E9A825"/>' +
      '<circle cx="172" cy="48" r="3.5" fill="#EE5D6C"/>' +
      '</svg>';
  }

  function getCompanionSvg() {
    return '<svg width="32" height="32" viewBox="0 0 48 48" aria-hidden="true">' +
      '<circle cx="24" cy="24" r="22" fill="#FFFFFF" stroke="#E9A825" stroke-width="2.5"/>' +
      '<path d="M24 8l13 5.5V23c0 9-5.8 15.5-13 18.5C16.8 38.5 11 32 11 23V13.5L24 8z" fill="#0A9396"/>' +
      '<circle cx="19.5" cy="21" r="2" fill="#FFFFFF"/>' +
      '<circle cx="28.5" cy="21" r="2" fill="#FFFFFF"/>' +
      '<path d="M19 26.5c1.5 2 3.2 3 5 3s3.5-1 5-3" fill="none" stroke="#E9A825" stroke-width="2.3" stroke-linecap="round"/>' +
      '</svg>';
  }

  function getHeroBannerIllustrationSvg() {
    return '<svg viewBox="0 0 360 190" width="100%" aria-hidden="true">' +
      '<rect x="1" y="1" width="358" height="188" rx="8" fill="#FFFFFF" stroke="#D7E2E6" stroke-width="1.5"/>' +
      '<line x1="24" y1="152" x2="336" y2="152" stroke="#D7E2E6" stroke-width="1.5"/>' +
      // Left Hero Child (abstract friendly icon style)
      '<circle cx="95" cy="70" r="18" fill="#0A9396"/>' +
      '<path d="M74 152v-36c0-11 9-20 21-20s21 9 21 20v36" fill="#005F73"/>' +
      '<path d="M84 103l11-8 11 8-4 14H88z" fill="#E9A825"/>' +
      // Center Star Shield Hero
      '<circle cx="180" cy="58" r="21" fill="#005F73"/>' +
      '<path d="M172 34l8-11 8 11z" fill="#E9A825"/>' +
      '<path d="M154 152v-42c0-14 11-25 26-25s26 11 26 25v42" fill="#0A9396"/>' +
      '<path d="M180 100l4.5 9 10 1.4-7.2 7 1.7 9.9-9-4.7-9 4.7 1.7-9.9-7.2-7 10-1.4z" fill="#E9A825"/>' +
      // Right Hero Child
      '<circle cx="265" cy="72" r="17" fill="#0B2536"/>' +
      '<path d="M245 152v-34c0-11 9-20 20-20s20 9 20 20v34" fill="#005F73"/>' +
      '<path d="M265 110c-3.5-4.5-10-2.5-10 3.2 0 5.5 10 11 10 11s10-5.5 10-11c0-5.7-6.5-7.7-10-3.2z" fill="#EE5D6C"/>' +
      // Floating stars
      '<path d="M48 36l2.5 5 5.5.8-4 3.8.9 5.4-4.9-2.6-4.9 2.6.9-5.4-4-3.8 5.5-.8z" fill="#E9A825"/>' +
      '<path d="M312 34l2.5 5 5.5.8-4 3.8.9 5.4-4.9-2.6-4.9 2.6.9-5.4-4-3.8 5.5-.8z" fill="#E9A825"/>' +
      '</svg>';
  }

  function getResourcePreviewSvg(type) {
    var map = {
      coloring: '<svg viewBox="0 0 240 130" width="100%" aria-hidden="true"><rect width="240" height="130" fill="#FFFFFF" stroke="#D7E2E6"/><path d="M120 22l32 14v24c0 22-14 39-32 48-18-9-32-26-32-48V36l32-14z" fill="none" stroke="#0B2536" stroke-width="2.5"/><path d="M120 44l5 10 11 1.6-8 7.6 1.9 11-9.9-5.2-9.9 5.2 1.9-11-8-7.6 11-1.6z" fill="none" stroke="#0B2536" stroke-width="2"/><circle cx="48" cy="40" r="10" fill="none" stroke="#0A9396" stroke-width="2"/><circle cx="192" cy="40" r="10" fill="none" stroke="#E9A825" stroke-width="2"/></svg>',
      cards: '<svg viewBox="0 0 240 130" width="100%" aria-hidden="true"><rect width="240" height="130" fill="#F7F7F8"/><rect x="20" y="16" width="92" height="44" rx="4" fill="#FFFFFF" stroke="#0A9396" stroke-dasharray="4 3" stroke-width="1.8"/><rect x="128" y="16" width="92" height="44" rx="4" fill="#FFF9EB" stroke="#E9A825" stroke-dasharray="4 3" stroke-width="1.8"/><rect x="20" y="70" width="92" height="44" rx="4" fill="#FFF2F3" stroke="#EE5D6C" stroke-dasharray="4 3" stroke-width="1.8"/><rect x="128" y="70" width="92" height="44" rx="4" fill="#EEF7F8" stroke="#005F73" stroke-dasharray="4 3" stroke-width="1.8"/></svg>',
      maze: '<svg viewBox="0 0 240 130" width="100%" aria-hidden="true"><rect width="240" height="130" fill="#FFFFFF"/><rect x="35" y="15" width="170" height="100" fill="none" stroke="#005F73" stroke-width="3"/><path d="M35 45h90M85 45v40M125 15v60h50M85 85h90" stroke="#005F73" stroke-width="3" fill="none"/><circle cx="55" cy="30" r="7" fill="#E9A825"/><rect x="180" y="88" width="14" height="14" rx="2" fill="#0A9396"/></svg>',
      kidney: '<svg viewBox="0 0 240 130" width="100%" aria-hidden="true"><rect width="240" height="130" fill="#EEF7F8"/><path d="M98 32c-18 0-28 16-28 33s10 33 26 33c9 0 12-10 10-18-2-7-4-10-4-15s2-8 4-15c2-8-1-18-8-18z" fill="#EE5D6C"/><path d="M142 32c18 0 28 16 28 33s-10 33-26 33c-9 0-12-10-10-18 2-7 4-10 4-15s-2-8-4-15c-2-8 1-18 8-18z" fill="#EE5D6C"/><path d="M120 20l4 8 9 1.3-6.5 6.3 1.5 9-8-4.2-8 4.2 1.5-9-6.5-6.3 9-1.3z" fill="#E9A825"/></svg>',
      bingo: '<svg viewBox="0 0 240 130" width="100%" aria-hidden="true"><rect width="240" height="130" fill="#FFFFFF"/><g stroke="#005F73" stroke-width="2" fill="#EEF7F8"><rect x="66" y="18" width="36" height="31"/><rect x="102" y="18" width="36" height="31"/><rect x="138" y="18" width="36" height="31"/><rect x="66" y="49" width="36" height="31"/><rect x="102" y="49" width="36" height="31" fill="#FFF9EB"/><rect x="138" y="49" width="36" height="31"/><rect x="66" y="80" width="36" height="31"/><rect x="102" y="80" width="36" height="31"/><rect x="138" y="80" width="36" height="31"/></g><circle cx="120" cy="64" r="9" fill="#E9A825"/></svg>'
    };
    return map[type] || '<svg viewBox="0 0 240 130" width="100%" aria-hidden="true"><rect width="240" height="130" fill="#F7F7F8"/><rect x="28" y="16" width="184" height="98" rx="4" fill="#FFFFFF" stroke="#005F73" stroke-width="2"/><line x1="46" y1="42" x2="194" y2="42" stroke="#0A9396" stroke-width="4"/><line x1="46" y1="62" x2="174" y2="62" stroke="#D7E2E6" stroke-width="3"/><line x1="46" y1="78" x2="184" y2="78" stroke="#D7E2E6" stroke-width="3"/><line x1="46" y1="94" x2="145" y2="94" stroke="#E9A825" stroke-width="3"/></svg>';
  }

  window.DH = window.DH || {};
  window.DH.art = {
    icon: icon,
    getHeroAvatarSvg: getHeroAvatarSvg,
    getBadgeSvg: getBadgeSvg,
    getBoxOfHopeSvg: getBoxOfHopeSvg,
    getCompanionSvg: getCompanionSvg,
    getHeroBannerIllustrationSvg: getHeroBannerIllustrationSvg,
    getResourcePreviewSvg: getResourcePreviewSvg
  };
})(window);
