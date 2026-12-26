"use strict";

/**
 * Conversor de letras bonitas con caracteres Unicode.
 * Sin dependencias: funciona en el navegador y en Node.js.
 *
 * Los estilos son caracteres Unicode, no fuentes. Por eso el texto
 * convertido se puede copiar y pegar, pero algunos dispositivos
 * pueden no dibujar todos los caracteres.
 */

const STYLES = {
  negrita: {
    label: "Negrita",
    upper: "𝐀𝐁𝐂𝐃𝐄𝐅𝐆𝐇𝐈𝐉𝐊𝐋𝐌𝐍𝐎𝐏𝐐𝐑𝐒𝐓𝐔𝐕𝐖𝐗𝐘𝐙",
    lower: "𝐚𝐛𝐜𝐝𝐞𝐟𝐠𝐡𝐢𝐣𝐤𝐥𝐦𝐧𝐨𝐩𝐪𝐫𝐬𝐭𝐮𝐯𝐰𝐱𝐲𝐳",
    digits: "𝟎𝟏𝟐𝟑𝟒𝟓𝟔𝟕𝟖𝟗",
  },
  cursiva: {
    label: "Cursiva negrita",
    upper: "𝓐𝓑𝓒𝓓𝓔𝓕𝓖𝓗𝓘𝓙𝓚𝓛𝓜𝓝𝓞𝓟𝓠𝓡𝓢𝓣𝓤𝓥𝓦𝓧𝓨𝓩",
    lower: "𝓪𝓫𝓬𝓭𝓮𝓯𝓰𝓱𝓲𝓳𝓴𝓵𝓶𝓷𝓸𝓹𝓺𝓻𝓼𝓽𝓾𝓿𝔀𝔁𝔂𝔃",
    digits: null,
  },
  gotica: {
    label: "Gótica",
    upper: "𝕬𝕭𝕮𝕯𝕰𝕱𝕲𝕳𝕴𝕵𝕶𝕷𝕸𝕹𝕺𝕻𝕼𝕽𝕾𝕿𝖀𝖁𝖂𝖃𝖄𝖅",
    lower: "𝖆𝖇𝖈𝖉𝖊𝖋𝖌𝖍𝖎𝖏𝖐𝖑𝖒𝖓𝖔𝖕𝖖𝖗𝖘𝖙𝖚𝖛𝖜𝖝𝖞𝖟",
    digits: null,
  },
  dobleTrazo: {
    label: "Doble trazo",
    upper: "𝔸𝔹ℂ𝔻𝔼𝔽𝔾ℍ𝕀𝕁𝕂𝕃𝕄ℕ𝕆ℙℚℝ𝕊𝕋𝕌𝕍𝕎𝕏𝕐ℤ",
    lower: "𝕒𝕓𝕔𝕕𝕖𝕗𝕘𝕙𝕚𝕛𝕜𝕝𝕞𝕟𝕠𝕡𝕢𝕣𝕤𝕥𝕦𝕧𝕨𝕩𝕪𝕫",
    digits: "𝟘𝟙𝟚𝟛𝟜𝟝𝟞𝟟𝟠𝟡",
  },
  monoespaciada: {
    label: "Monoespaciada",
    upper: "𝙰𝙱𝙲𝙳𝙴𝙵𝙶𝙷𝙸𝙹𝙺𝙻𝙼𝙽𝙾𝙿𝚀𝚁𝚂𝚃𝚄𝚅𝚆𝚇𝚈𝚉",
    lower: "𝚊𝚋𝚌𝚍𝚎𝚏𝚐𝚑𝚒𝚓𝚔𝚕𝚖𝚗𝚘𝚙𝚚𝚛𝚜𝚝𝚞𝚟𝚠𝚡𝚢𝚣",
    digits: "𝟶𝟷𝟸𝟹𝟺𝟻𝟼𝟽𝟾𝟿",
  },
  burbuja: {
    label: "Burbuja",
    upper: "ⒶⒷⒸⒹⒺⒻⒼⒽⒾⒿⓀⓁⓂⓃⓄⓅⓆⓇⓈⓉⓊⓋⓌⓍⓎⓏ",
    lower: "ⓐⓑⓒⓓⓔⓕⓖⓗⓘⓙⓚⓛⓜⓝⓞⓟⓠⓡⓢⓣⓤⓥⓦⓧⓨⓩ",
    digits: "⓪①②③④⑤⑥⑦⑧⑨",
  },
  ancha: {
    label: "Ancha (aesthetic)",
    upper: "ＡＢＣＤＥＦＧＨＩＪＫＬＭＮＯＰＱＲＳＴＵＶＷＸＹＺ",
    lower: "ａｂｃｄｅｆｇｈｉｊｋｌｍｎｏｐｑｒｓｔｕｖｗｘｙｚ",
    digits: "０１２３４５６７８９",
  },
  versalitas: {
    label: "Versalitas",
    upper: "ᴀʙᴄᴅᴇꜰɢʜɪᴊᴋʟᴍɴᴏᴘǫʀꜱᴛᴜᴠᴡxʏᴢ",
    lower: "ᴀʙᴄᴅᴇꜰɢʜɪᴊᴋʟᴍɴᴏᴘǫʀꜱᴛᴜᴠᴡxʏᴢ",
    digits: null,
  },
};

function toCodePoints(str) {
  return Array.from(str);
}

function buildMap(style) {
  const map = new Map();
  const upper = toCodePoints(style.upper);
  const lower = toCodePoints(style.lower);
  "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").forEach((ch, i) => map.set(ch, upper[i]));
  "abcdefghijklmnopqrstuvwxyz".split("").forEach((ch, i) => map.set(ch, lower[i]));
  if (style.digits) {
    const digits = toCodePoints(style.digits);
    "0123456789".split("").forEach((ch, i) => map.set(ch, digits[i]));
  }
  return map;
}

const MAPS = Object.fromEntries(
  Object.entries(STYLES).map(([name, style]) => [name, buildMap(style)])
);

/**
 * Convierte un texto a un estilo Unicode.
 * La ñ y las vocales con tilde conservan su marca: se descompone el
 * carácter, se convierte la letra base y se vuelve a agregar la marca.
 */
function convert(text, styleName) {
  const map = MAPS[styleName];
  if (!map) throw new Error("Estilo no válido: " + styleName);
  let out = "";
  for (const ch of String(text).normalize("NFD")) {
    out += map.get(ch) ?? ch;
  }
  return out;
}

function convertAll(text) {
  return Object.entries(STYLES).map(([name, style]) => ({
    style: name,
    label: style.label,
    text: convert(text, name),
  }));
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = { STYLES, convert, convertAll };
}
if (typeof window !== "undefined") {
  window.LetrasBonitas = { STYLES, convert, convertAll };
}
