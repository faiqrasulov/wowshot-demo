// The first screen's words stand on the page before the program has come (round 69): the same markup and classes as
// src/pages/SignIn.tsx, which draws over them. Not in development (no stylesheet yet), not for somebody who is signed in.
// src/test/first.test.ts keeps the words the same as the dictionaries'.
(function () {
  var words = {
    az: ['Bir foto.', 'Tam qalereya.', 'Onlayn satıcılar üçün: telefonla çəkilmiş bir foto ağ fonda əsas fotoya və AZ/RU yazılı slaydlara çevrilir.', 'Məhsulun fotosunu seç'],
    en: ['One photo.', 'The whole gallery.', 'For online sellers: one phone photo turns into a main photo on white and slides with words in AZ and RU.', 'Choose a product photo'],
    ru: ['Одно фото.', 'Вся галерея.', 'Для онлайн-продавцов: одно фото с телефона превращается в главное фото на белом и слайды с текстом на AZ и RU.', 'Выбрать фото товара'],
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
  document.documentElement.lang = words[lang] ? lang : 'az';
  document.getElementById('root').innerHTML =
    '<div class="start"><section class="start__stage"><header class="start__bar"><span class="logo" role="img" aria-label="WowShot">' +
    '<svg class="logo__w" viewBox="0.6 3.2 30.8 26" fill="none" aria-hidden="true"><path d="M3.6 7.4 10 26.2 16 17.4 22 26.2 28.4 7.4" stroke="currentColor" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="16" cy="7.4" r="4.2"/></svg>' +
    '<span class="logo__word">owShot</span></span></header>' +
    '<div class="start__words"><h1 class="title"><span class="title__lead">' + w[0] + '</span> <span class="title__main">' + w[1] + '</span></h1>' +
    '<p class="start__what">' + w[2] + '</p><ul class="start__pills" style="visibility:hidden"><li>AZ + RU</li></ul></div>' +
    '<div class="start__act"><button type="button" class="btn btn--primary start__go">' + w[3] + '</button></div></section></div>';
  // a tap from this time counts: SignIn.tsx opens the photos as soon as it is here
  document.querySelector('.start__go').addEventListener('click', function () {
    window.wsTap = true;
  });
  // the first product's pictures come together with the program, not after it
  if (!kind)
    document.querySelectorAll('link[rel="first"]').forEach(function (l) {
      l.as = 'image';
      l.rel = 'preload';
    });
})();
