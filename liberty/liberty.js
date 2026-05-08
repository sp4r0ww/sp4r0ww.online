async function loadLiberty() {
  const res = await fetch("liberty/liberty.html");
  const html = await res.text();

  document.getElementById("liberty").innerHTML = html;

  const link = document.createElement("link");
  link.rel = "stylesheet";
  link.href = "liberty/liberty.css";
  document.head.appendChild(link);

  initLiberty();
}

loadLiberty();
function initLiberty() {
  (function () {
  const NOTO = [
    "'Noto Sans'","'Noto Sans JP'","'Noto Sans KR'","'Noto Sans SC'",
    "'Noto Sans Arabic'","'Noto Sans Hebrew'","'Noto Sans Georgian'",
    "'Noto Sans Armenian'","sans-serif"
  ].join(",");

  const FONTS = [
    `'Orbitron',${NOTO}`,
    `'Bebas Neue',${NOTO}`,
    `'Black Ops One',${NOTO}`,
    `'Russo One',${NOTO}`,
    `'Teko',${NOTO}`,
    `'Chakra Petch',${NOTO}`,
    `'Rajdhani',${NOTO}`,
    `'Michroma',${NOTO}`,
    `'Audiowide',${NOTO}`,
    `'Exo 2',${NOTO}`,
    `'Oxanium',${NOTO}`,
    `'Aldrich',${NOTO}`,
    `'Quantico',${NOTO}`,
    `'Saira Condensed',${NOTO}`,
    `'Barlow Condensed',${NOTO}`,
  ];

  const WORDS = [
    {w:"LIBERTY",     l:"EN · ENGLISH"},
    {w:"LIBERTÉ",     l:"FR · FRANÇAIS"},
    {w:"LIBERTAD",    l:"ES · ESPAÑOL"},
    {w:"FREIHEIT",    l:"DE · DEUTSCH"},
    {w:"VRIJHEID",    l:"NL · NEDERLANDS"},
    {w:"FRIHET",      l:"SV · SVENSKA"},
    {w:"FRIHED",      l:"DA · DANSK"},
    {w:"FRIHET",      l:"NO · NORSK"},
    {w:"VRIJHEID",    l:"AF · AFRIKAANS"},
    {w:"SAORSA",      l:"GD · GÀIDHLIG"},
    {w:"SAOIRSE",     l:"GA · GAEILGE"},
    {w:"RHYDDID",     l:"CY · CYMRAEG"},
    {w:"LIBERTÀ",     l:"IT · ITALIANO"},
    {w:"LIBERDADE",   l:"PT · PORTUGUÊS"},
    {w:"LIBERTATE",   l:"RO · ROMÂNĂ"},
    {w:"LIBERTAT",    l:"CA · CATALÀ"},
    {w:"LIBERTAD",    l:"GL · GALEGO"},
    {w:"LIBERTAS",   l:"LA · LATINA"},
    {w:"LIBERECO",    l:"EO · ESPERANTO"},
    {w:"СВОБОДА",     l:"RU · РУССКИЙ"},
    {w:"SLOBODA",     l:"SK · SLOVENČINA"},
    {w:"SVOBODA",     l:"CS · ČEŠTINA"},
    {w:"SLOBODA",     l:"HR · HRVATSKI"},
    {w:"СЛОБОДА",     l:"SR · СРПСКИ"},
    {w:"ВОЛЯ",        l:"UK · УКРАЇНСЬКА"},
    {w:"СВАБОДА",     l:"BE · БЕЛАРУСКАЯ"},
    {w:"WOLNOŚĆ",     l:"PL · POLSKI"},
    {w:"SVOBODA",     l:"SL · SLOVENŠČINA"},
    {w:"СВОБОДА",     l:"MK · МАКЕДОНСКИ"},
    {w:"СВОБОДА",     l:"BG · БЪЛГАРСКИ"},
    {w:"LAISVĖ",      l:"LT · LIETUVIŲ"},
    {w:"BRĪVĪBA",     l:"LV · LATVIEŠU"},
    {w:"VABADUS",     l:"ET · EESTI"},
    {w:"VAPAUS",      l:"FI · SUOMI"},
    {w:"SZABADSÁG",   l:"HU · MAGYAR"},
    {w:"ΕΛΕΥΘΕΡΙΑ",   l:"EL · ΕΛΛΗΝΙΚΆ"},
    {w:"LIRI",        l:"SQ · SHQIP"},
    {w:"حرية",         l:"AR · العربية"},
    {w:"חירות",        l:"HE · עברית"},
    {w:"آزادی",        l:"FA · فارسی"},
    {w:"AZADÎ",       l:"KU · KURDÎ"},
    {w:"ОЗОДӢ",     l:"TJ · ТОҶИКӢ"},
    {w:"ÖZGÜRLÜK",    l:"TR · TÜRKÇE"},
    {w:"AZATLYK",     l:"TK · TÜRKMENÇE"},
    {w:"AZADLIQ",     l:"AZ · AZƏRBAYCAN"},
    {w:"ERKINLIK",    l:"UZ · O'ZBEK"},
    {w:"ЭРКИНДИК",    l:"KY · КЫРГЫЗ"},
    {w:"АЗАТЛЫК",     l:"TT · ТАТАРЧА"},
    {w:"लिबर्टी",       l:"HI · हिन्दी"},
    {w:"স্বাধীনতা",   l:"BN · বাংলা"},
    {w:"लिबर्टी", l:"MR · मराठी"},
    {w:"சுதந்திரம்",   l:"TA · தமிழ்"},
    {w:"స్వేచ్ఛ",      l:"TE · తెలుగు"},
    {w:"TỰ DO",       l:"VI · TIẾNG VIỆT"},
    {w:"เสรีภาพ",      l:"TH · ภาษาไทย"},
    {w:"KALAYAAN",    l:"TL · TAGALOG"},
    {w:"KEMERDEKAAN", l:"ID · BAHASA INDO"},
    {w:"KEBEBASAN",   l:"MS · BAHASA MELAYU"},
    {w:"自由",          l:"ZH · 與簡體中文"},
    {w:"自由",          l:"TW · 繁體中文"},
    {w:"自由",          l:"JA · 日本語"},
    {w:"자유",          l:"KO · 한국어"},
    {w:"თავისუფლება", l:"KA · ქართული"},
    {w:"ԱԶԱՏՈՒԹՅՈՒՆ", l:"HY · ՀԱՅԵՐԵՆ"},
    {w:"UHURU",       l:"SW · KISWAHILI"},
    {w:"OMINIRA",     l:"YO · YORÙBÁ"},
    {w:"NTÓLÒ",       l:"LN · LINGÁLA"},
    {w:"TOKOLOKO",    l:"ST · SESOTHO"},
    {w:"INKULULEKO",  l:"ZU · ISIZULU"},
    {w:"'YANCI",       l:"HA · HAUSA"},
  ];

  const mainEl = document.getElementById("libertyMain");
  const gaEl   = document.getElementById("libertyGa");
  const gbEl   = document.getElementById("libertyGb");
  const langEl = document.getElementById("libertyLang");
  const wordEl = document.getElementById("libertyWord");

  let prevWord = 0, prevFont = 0;

  function rnd(max, excl) {
    let n; do { n = Math.floor(Math.random() * max); } while (n === excl);
    return n;
  }

  function applyFont(f) {
    [mainEl, gaEl, gbEl].forEach(el => { el.style.fontFamily = f; });
  }

  function next() {
    const wi = rnd(WORDS.length, prevWord);
    const fi = rnd(FONTS.length, prevFont);
    prevWord = wi; prevFont = fi;

    wordEl.classList.add("liberty-switching");
    setTimeout(() => {
      const {w, l} = WORDS[wi];
      mainEl.textContent = w;
      gaEl.textContent   = w;
      gbEl.textContent   = w;
      langEl.textContent = l;
      applyFont(FONTS[fi]);
      wordEl.classList.remove("liberty-switching");
    }, 55);
  }

  function loop() {
    setTimeout(() => { next(); loop(); }, 180 + Math.random() * 320);
  }

  loop();
})();
}