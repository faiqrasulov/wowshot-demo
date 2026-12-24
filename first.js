// The first screen stands on the page before the program has come (round 69): its words and, since the stylesheet alone says
// where things stand, the first product in its room. The same markup and classes as src/pages/SignIn.tsx and start/Stage.tsx,
// which draw over it. Not in development (no stylesheet yet), not for somebody who is signed in.
// src/test/first.test.ts keeps the words and the colours the same as the program's.
(function () {
  // the last one is said where no AI looks at the photo (the public page, index.html)
  var words = {
    az: ['Bir foto.', 'Bütün şəkillər.', 'Məhsulu çəkin, AI onu tanıyır. Marketpleys və Instagram üçün şəkilləri biz hazırlayaq.', 'Məhsulun fotosunu seçin', 'Fotonuz', 'Məhsulu telefonla çəkin. Marketpleys və Instagram üçün şəkilləri biz hazırlayaq.'],
    en: ['One photo.', 'Every picture.', 'Photograph it, AI names it. We make the pictures for marketplaces and Instagram.', 'Choose a product photo', 'Your photo', 'Photograph your product. We make the pictures for marketplaces and Instagram.'],
    ru: ['Одно фото.', 'Все карточки.', 'Снимите товар, ИИ узнает его. Сделаем карточки для маркетплейса и Instagram.', 'Выбрать фото товара', 'Ваше фото', 'Снимите товар на телефон. Карточки для маркетплейса и Instagram сделаем мы.'],
  };
  var lang = null;
  var inside = null;
  var kind = null;
  try {
    lang = localStorage.getItem('wowshot.lang');
    inside = localStorage.getItem('wowshot.in');
    kind = localStorage.getItem('ws.kind');
  } catch (e) {
    // a browser that keeps nothing
  }
  if (inside || !document.querySelector('link[rel="stylesheet"]') || !/\/(signin)?$/.test(location.pathname)) return;
  var w = words[lang] || words.az;
  var me = document.currentScript;
  var what = me && me.getAttribute('data-ai') === '0' ? w[5] : w[2];
  document.documentElement.lang = words[lang] ? lang : 'az';
  // somebody who said what he sells sees that product: the program knows which. For everybody else it is the coffee
  var pic = [];
  document.querySelectorAll('link[rel="first"]').forEach(function (l) {
    pic.push(l.href);
  });
  var known = !kind && pic.length === 5;
  var tone = '--st-field:#C8401F;--st-ink:#FFFFFF;--st-head:#FFFFFF;--st-button:#F2F2F0;--st-button-ink:#121110';
  var stage =
    '<div class="stage" aria-hidden="true"><div class="stage__room is-on" style="color:#C8401F;--g:0.85"><picture>' +
    '<source media="(min-width: 768px) and (orientation: landscape)" srcset="' + pic[1] + '"><img class="stage__place" src="' + pic[0] + '" alt=""></picture><div class="stage__haze"></div></div>' +
    '<div class="stage__strip"><div class="stage__page"><div class="stage__thing">' +
    '<span class="stage__card stage__card--ru"><img src="' + pic[4] + '" alt="" width="720" height="960"><b>Русский</b></span>' +
    '<span class="stage__card stage__card--az"><img src="' + pic[3] + '" alt="" width="720" height="960"><b>Azərbaycanca</b></span>' +
    '<span class="stage__print"><img src="' + pic[2] + '" alt="" width="900" height="1200"><b>' + w[4] + '</b></span>' +
    '<svg class="stage__arrow" viewBox="0 0 24 24"><path d="M4 12h15M13 6l6 6-6 6"/></svg></div></div></div></div>';
  document.getElementById('root').innerHTML =
    '<div class="start"><section class="start__stage"' + (known ? ' style="' + tone + '">' + stage : '>') + '<header class="start__bar"><span class="logo" role="img" aria-label="WowShot">' +
    '<svg class="logo__w" viewBox="0.6 3.2 30.8 26" fill="none" aria-hidden="true"><path d="M3.6 7.4 10 26.2 16 17.4 22 26.2 28.4 7.4" stroke="currentColor" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="16" cy="7.4" r="4.2"/></svg>' +
    '<span class="logo__word">owShot</span></span></header>' +
    '<div class="start__words"><h1 class="title"><span class="title__lead">' + w[0] + '</span> <span class="title__main">' + w[1] + '</span></h1>' +
    '<p class="start__what">' + what + '</p><span class="start__ai" style="visibility:hidden">AI</span></div>' +
    '<div class="start__act"><div class="start__press"><button type="button" class="btn btn--primary start__go"><span><b>' + w[3] + '</b><small class="start__sure" style="visibility:hidden">0</small></span></button></div></div></section></div>';
  // a tap from this time counts: SignIn.tsx opens the photos as soon as it is here
  document.querySelector('.start__go').addEventListener('click', function () {
    window.wsTap = true;
  });
})();
