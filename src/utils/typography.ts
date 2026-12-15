import type { Lang } from '../i18n/ui';

const NBSP = '\u00A0';

const COMPOUND_PATTERNS: Array<[RegExp, string]> = [
  // Multi-word hardware, tech, model, and competition tokens that must stay together
  [/\bRaspberry Pi 4\/5\b/g, `Raspberry${NBSP}Pi${NBSP}4/5`],
  [/\bRaspberry Pi ([45])\b/g, `Raspberry${NBSP}Pi${NBSP}$1`],
  [/\bRaspberry Pi\b/g, `Raspberry${NBSP}Pi`],
  [/\bBooster K1\b/g, `Booster${NBSP}K1`],
  [/\bROS 2 Humble\b/g, `ROS${NBSP}2${NBSP}Humble`],
  [/\bROS 2\b/g, `ROS${NBSP}2`],
  [/\bAstro 7\b/g, `Astro${NBSP}7`],
  [/\bQt 5\b/g, `Qt${NBSP}5`],
  [/\bSAM 2\b/g, `SAM${NBSP}2`],
  [/\bUnitree (G1|H1(?:-2)?)\b/g, `Unitree${NBSP}$1`],
  [/\bFigure 02\b/g, `Figure${NBSP}02`],
  [/\b1X NEO\b/g, `1X${NBSP}NEO`],
  [/\bU-blox (NEO-M8N|U-Center|UBX)\b/g, `U-blox${NBSP}$1`],
  [/\bArduino UNO\b/g, `Arduino${NBSP}UNO`],
  [/\bIskra JS\b/g, `Iskra${NBSP}JS`],
  [/\bRobo Pi\b/g, `Robo${NBSP}Pi`],
  [/\bMobileNet v2\b/g, `MobileNet${NBSP}v2`],
  [/\bShield v5\.0\b/g, `Shield${NBSP}v5.0`],
  [/\bNMEA 0183\b/g, `NMEA${NBSP}0183`],
  [/\bШкола 21\b/g, `Школа${NBSP}21`],
  [/\bSchool 21\b/g, `School${NBSP}21`],
  [/\bЛицей №64\b/g, `Лицей${NBSP}№64`],
  [/\bLyceum No\. 64\b/g, `Lyceum${NBSP}No.${NBSP}64`],
  [/\bNo\. (\d+)/g, `No.${NBSP}$1`],
  [/\b3-е место\b/g, `3-е${NBSP}место`],
  [/\b3rd [Pp]lace\b/g, (m) => m.replace(' ', NBSP)],
  [/\bData (Scientist|Analyst|Analysis|Science)\b/g, `Data${NBSP}$1`],
  [/\bML Engineer\b/g, `ML${NBSP}Engineer`],
  [/\bAI Researcher\b/g, `AI${NBSP}Researcher`],
  [/\bEdge CV\b/g, `Edge${NBSP}CV`],
  [/\bEdge Computer Vision\b/g, `Edge${NBSP}Computer${NBSP}Vision`],
  [/\bPhysical AI\b/g, `Physical${NBSP}AI`],
  [/\bPDF \((RU|EN)\)/g, `PDF${NBSP}($1)`],
  [/\bCV PDF\b/g, `CV${NBSP}PDF`],
  [/\b1 курс\b/g, `1${NBSP}курс`],
  [/\b1st year\b/g, `1st${NBSP}year`],
  [/\bВыпуск (\d{4})\b/g, `Выпуск${NBSP}$1`],
  [/\bGraduated (\d{4})\b/g, `Graduated${NBSP}$1`],
  [/\b(Январь|Февраль|Март|Апрель|Май|Июнь|Июль|Август|Сентябрь|Октябрь|Ноябрь|Декабрь|января|февраля|марта|апреля|мая|июня|июля|августа|сентября|октября|ноября|декабря|январе|феврале|марте|апреле|мае|июне|июле|августе|сентябре|октябре|ноябре|декабре|январь|февраль|март|апрель|май|июнь|июль|август|сентябрь|октябрь|ноябрь|декабрь) (\d{4})\b/g, `$1${NBSP}$2`],
  [/\b(January|February|March|April|May|June|July|August|September|October|November|December) (\d{4})\b/g, `$1${NBSP}$2`],
  [/\b(\d{4}) (год[ауе]?|годов)\b/g, `$1${NBSP}$2`],
];

const UNIT_PATTERN = new RegExp(
  String.raw`([+\-~≥≤]?\d+(?:[.,]\d+)?\+?) ` +
  String.raw`(млн|тыс\.|тысяч|миллиардов|%|₽|RUB|рублей|эпох[а-яё]*|кадр[а-яё]*|дней|месяц[а-яё]*|лет|года?|см|мм|ГГц|МГц|MP|Мп|человек|модул[а-яё]*|скетч[а-яё]*|прошивок|лент|слов|отзывов|жалоб|классах|классов|этап[а-яё]*|игры?|игр|приложен[а-яё]*|программ[а-яё]*|попыток|секунд[а-яё]*|минут[а-яё]*|часов|магазинах|слоёв|параметров|паттернов|пинов|порта|ядер|блоков|источников|epochs?|frames?|days?|months?|years?|tries|seconds?|minutes?|min|hours?|layers?|parameters?|samples?|patterns?|modules?|sketches?|scripts?|feeds?|keywords?|reviews?|complaints?|stores?|blocks?|apps?|games?|pins?|ports?|GHz|MHz|GB|MB)(?=$|[\s.,;:)\]»"'])`,
  'gi'
);

const METER_UNIT_PATTERN = /([+\-~≥≤]?\d+(?:[.,]\d+)?) (м|m)(?=$|[\s.,;:)\]»"'])/g;

/**
 * Hardens plain text with non-breaking spaces so arrows, dashes, numbers+units,
 * thousands separators, versioned hardware names, and short prepositions never
 * produce ugly orphaned line breaks at any viewport width.
 */
export function fixTypography(input: string, lang: Lang = 'ru'): string {
  if (!input) return input;
  let out = input;

  // 1. Arrows: never orphan ↗, →, ← or split metric progressions (0.680 → 0.938)
  out = out.replace(/(\S) → (\S)/g, `$1${NBSP}→${NBSP}$2`);
  out = out.replace(/ ([↗→])/g, `${NBSP}$1`);
  out = out.replace(/(←) /g, `$1${NBSP}`);

  // 2. En-dash: bind to preceding word so a wrapped line never starts with "–"
  out = out.replace(/ – /g, `${NBSP}– `);

  // 3. Math multiplication & short equations (6.3 × 10⁻⁷, conf = 0.60, α = 5%, F1 = 0.976)
  out = out.replace(/(\d) × (\d)/g, `$1${NBSP}×${NBSP}$2`);
  out = out.replace(/\b(conf|F1|mAP@0\.50|mAP@0\.50:0\.95) = ([\d.,%]+)/g, `$1${NBSP}=${NBSP}$2`);
  out = out.replace(/α = (\d+%)/g, `α${NBSP}=${NBSP}$1`);
  out = out.replace(/(≥|≤) (\d+(?:[.,]\d+)?%?)/g, `$1${NBSP}$2`);

  // 4. Thousands groups ("3 449", "2 000", "10 461 394 944 000", "$90 000")
  for (let pass = 0; pass < 4; pass++) {
    const next = out.replace(/(\d{1,3}) (\d{3})(?!\d)/g, `$1${NBSP}$2`);
    if (next === out) break;
    out = next;
  }

  // 5. Numbers with units / currencies / labels
  out = out.replace(UNIT_PATTERN, `$1${NBSP}$2`);
  out = out.replace(METER_UNIT_PATTERN, `$1${NBSP}$2`);
  out = out.replace(/млн (₽|рублей)/g, `млн${NBSP}$1`);
  out = out.replace(/\b(Test|Val|ROI|NPV|EMA): ([+\-]?\d[\d.,%]*)/g, `$1:${NBSP}$2`);
  out = out.replace(/\b(Test|Val|ROI|NPV|EMA|Stage|Этап|этап|Year|Level) ([+\-]?\d[\d.,%()]*|I{1,3})\b/g, `$1${NBSP}$2`);
  out = out.replace(/\b(\d+(?:[.,]\d+)?) (×)/g, `$1${NBSP}$2`);
  out = out.replace(/\b(II|I|III) (степени|уровень|уровня)\b/g, `$1${NBSP}$2`);

  // 6. Compound product/tech/brand terms
  for (const [pat, rep] of COMPOUND_PATTERNS) {
    out = out.replace(pat, rep as any);
  }

  // 7. Short hanging prepositions & conjunctions (two passes for consecutive pairs like "и в ...")
  if (lang === 'ru') {
    const ruShort = /(^|[\s(«„–—\u00A0])([ВвСсКкОоУуИиАаЯя]|на|На|по|По|из|Из|за|За|от|От|до|До|не|Не|ни|Ни|но|Но|во|Во|со|Со|ко|Ко|об|Об) (?=[^\s–—·\u00A0])/g;
    out = out.replace(ruShort, `$1$2${NBSP}`);
    out = out.replace(ruShort, `$1$2${NBSP}`);
  } else {
    const enShort = /(^|[\s(“"\u00A0])(I|a|A) (?=[^\s–—·\u00A0])/g;
    out = out.replace(enShort, `$1$2${NBSP}`);
  }

  return out;
}

const SKIP_HTML_TAGS = new Set(['pre', 'script', 'style', 'textarea', 'svg']);
const INLINE_OPEN_TAG = /^<(?:span|strong|em|b|i|a|code|abbr|small)\b/i;

/**
 * Lighter typographic pass safe inside inline <code> chips (only binds numbers+units,
 * thousands separators, equations, and arrows without touching code identifiers).
 */
function fixInlineCodeTypography(input: string): string {
  let out = input;
  out = out.replace(/(\S) → (\S)/g, `$1${NBSP}→${NBSP}$2`);
  out = out.replace(/(\d) × (\d)/g, `$1${NBSP}×${NBSP}$2`);
  out = out.replace(/\b(conf|F1|mAP@0\.50|mAP@0\.50:0\.95) = ([\d.,%]+)/g, `$1${NBSP}=${NBSP}$2`);
  out = out.replace(/α = (\d+%)/g, `α${NBSP}=${NBSP}$1`);
  for (let pass = 0; pass < 4; pass++) {
    const next = out.replace(/(\d{1,3}) (\d{3})(?!\d)/g, `$1${NBSP}$2`);
    if (next === out) break;
    out = next;
  }
  out = out.replace(UNIT_PATTERN, `$1${NBSP}$2`);
  out = out.replace(/млн (₽|рублей)/g, `млн${NBSP}$1`);
  out = out.replace(/\bв (год|месяц|день)\b/g, `в${NBSP}$1`);
  return out;
}

/**
 * Applies fixTypography safely to rendered HTML text nodes while skipping
 * pre/script/style blocks and preserving all attributes untouched.
 */
export function fixTypographyHtml(html: string, lang: Lang = 'ru'): string {
  if (!html) return html;
  const tokens = html.split(/(<[^>]+>)/g);
  let skipDepth = 0;
  let codeDepth = 0;

  for (let i = 0; i < tokens.length; i++) {
    const tok = tokens[i];
    if (!tok) continue;

    if (tok.startsWith('<')) {
      const m = /^<(\/?)([a-zA-Z0-9]+)\b/.exec(tok);
      const isClosing = m ? m[1] === '/' : false;
      const tagName = m ? m[2].toLowerCase() : '';
      const isSelfClosing = /\/>\s*$/.test(tok);
      if (tagName && SKIP_HTML_TAGS.has(tagName) && !isSelfClosing) {
        if (!isClosing) skipDepth++;
        else skipDepth = Math.max(0, skipDepth - 1);
      }
      if (tagName === 'code' && !isSelfClosing) {
        if (!isClosing) codeDepth++;
        else codeDepth = Math.max(0, codeDepth - 1);
      }
      continue;
    }

    if (skipDepth > 0) continue;
    if (codeDepth > 0) {
      tokens[i] = fixInlineCodeTypography(tok);
      continue;
    }

    let text = fixTypography(tok, lang);

    // Handle leading " – " right after a closing inline tag (e.g., "</span> – текст")
    if (/^ – /.test(text) && i > 0 && /^<\/(?:span|strong|em|b|i|a|code)>$/i.test(tokens[i - 1])) {
      text = `${NBSP}– ${text.slice(3)}`;
    }
    // Handle leading " ↗" / " →" right after a closing inline tag
    if (/^ [↗→]/.test(text) && i > 0 && /^<\/(?:span|strong|em|b|i|code)>$/i.test(tokens[i - 1])) {
      text = `${NBSP}${text.slice(1)}`;
    }
    // Handle trailing short Russian preposition right before an opening inline tag
    if (lang === 'ru' && i + 1 < tokens.length && INLINE_OPEN_TAG.test(tokens[i + 1])) {
      text = text.replace(
        /(^|[\s(«„–—\u00A0])([ВвСсКкОоУуИиАаЯя]|на|На|по|По|из|Из|за|За|от|От|до|До|не|Не|ни|Ни|но|Но|во|Во|со|Со|ко|Ко|об|Об) $/,
        `$1$2${NBSP}`
      );
      // Also bind trailing number right before an inline tag (e.g. "10 <span class='term'>эпох</span>")
      text = text.replace(/(\d+) $/, `$1${NBSP}`);
      // Bind trailing "→ " before an inline tag
      text = text.replace(/ → $/, `${NBSP}→${NBSP}`);
    }
    if (lang === 'en' && i + 1 < tokens.length && INLINE_OPEN_TAG.test(tokens[i + 1])) {
      text = text.replace(/(^|[\s(“"\u00A0])(I|a|A) $/, `$1$2${NBSP}`);
      text = text.replace(/ → $/, `${NBSP}→${NBSP}`);
    }

    tokens[i] = text;
  }

  return tokens.join('');
}

/**
 * Splits a middot-delimited metadata string ("A · B · C") into clean non-empty items
 * for rendering inside <MetaRow> without leading or trailing orphan middots.
 */
export function splitMetaItems(text: string): string[] {
  return text
    .split(/\s*·\s*/)
    .map((s) => s.trim())
    .filter(Boolean);
}
