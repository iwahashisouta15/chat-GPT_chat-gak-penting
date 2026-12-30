const INDONESIAN_WORDS = new Set([
  "akan", "atau", "bahwa", "bisa", "dan", "dari", "dengan", "di", "diharapkan", "kami", "karena", "ke", "mohon", "pada", "rapat", "saya", "silakan", "untuk", "yang"
]);
const ENGLISH_WORDS = new Set([
  "and", "are", "can", "could", "for", "from", "hello", "is", "meeting", "must", "please", "the", "this", "to", "we", "will", "with", "you"
]);

const GREETING_ONLY = /^(?:halo|hai|hi|hello|selamat\s+(?:pagi|siang|sore|malam)|assalamualaikum)[.!\s]*$/iu;
const NOISE_SENTENCE = /^(?:terima kasih(?:\s+telah\s+menghubungi(?:\s+kami)?)?|thank you(?:\s+for\s+(?:contacting|reaching out(?:\s+to us)?))?|thanks|semoga(?: Anda)? sehat|semoga bermanfaat|hope this helps|demikian(?: informasi(?: ini)?(?: kami sampaikan)?)?|best regards|kind regards|regards|sincerely|hormat kami|salam hormat|pada kesempatan kali ini|seperti yang kita ketahui|as you know)(?:[,;]\s*(?:semoga bermanfaat|hope this helps))?[.!\s]*$/iu;
const OPENING_PHRASES = /^(?:pada kesempatan kali ini|seperti yang kita ketahui|on this occasion|as you know|kami ingin menginformasikan bahwa|kami menginformasikan bahwa|saya ingin menginformasikan bahwa|we would like to inform you that|this is to let you know that)\s*[,;:]?\s*/iu;
const GREETING_PREFIX = /^(?:halo|hai|hi|hello|selamat\s+(?:pagi|siang|sore|malam)|assalamualaikum)\s*[,!:]\s*/iu;
const INTENSIFIERS = /\b(?:sangat|amat|sekali|very|really|extremely)(?:[\s-]+\b(?:sangat|amat|sekali|very|really|extremely)\b)+/giu;
const ACTION_PHRASE = /\b(?:tolong|mohon|harap(?:kan)?|diharapkan|wajib|please|could you|can you|would you|must|need to)\b/iu;
const IMPERATIVE = /^(?:buat|kirim|hadiri|balas|periksa|tinjau|siapkan|unggah|submit|review|create|send|attend|reply|check|prepare|upload|update|fix|build|share)\b/iu;
const NUMBER = /\d|\b(?:\d+\s?(?:%|persen|rupiah|usd|eur|wib|wita|wit|am|pm))\b/iu;

function splitSentences(text) {
  return text
    .replace(/\r\n?/gu, "\n")
    .split(/(?<=[.!?。！？])\s+|\n+/u)
    .map((sentence) => sentence.trim())
    .filter(Boolean);
}

function normalizeSentence(sentence) {
  return sentence.toLocaleLowerCase("id")
    .replace(/[.!?。！？,;:]+$/gu, "")
    .replace(/\s+/gu, " ")
    .trim();
}

function cleanSentence(sentence) {
  let cleaned = sentence.replace(GREETING_PREFIX, "").trim();
  let previous;
  do {
    previous = cleaned;
    cleaned = cleaned.replace(OPENING_PHRASES, "").trim();
  } while (cleaned !== previous);
  return cleaned.replace(INTENSIFIERS, (match) => match.split(/[\s-]+/u)[0]).trim();
}

function isNoise(sentence) {
  return GREETING_ONLY.test(sentence) || NOISE_SENTENCE.test(sentence);
}

function detectLanguage(sentences) {
  const words = sentences.join(" ").toLocaleLowerCase("id").match(/[\p{L}]+/gu) ?? [];
  let indonesian = 0;
  let english = 0;
  for (const word of words) {
    if (INDONESIAN_WORDS.has(word)) indonesian += 1;
    if (ENGLISH_WORDS.has(word)) english += 1;
  }
  return english > indonesian ? "en" : "id";
}

function makeReport(text) {
  const source = text.trim();
  if (!source) return "";

  const sourceSentences = splitSentences(source);
  const seen = new Set();
  const kept = [];
  let removed = 0;
  for (const original of sourceSentences) {
    const sentence = cleanSentence(original);
    if (!sentence || isNoise(sentence)) {
      removed += 1;
      continue;
    }
    const key = normalizeSentence(sentence);
    if (seen.has(key)) {
      removed += 1;
      continue;
    }
    seen.add(key);
    kept.push(sentence);
  }

  const english = detectLanguage(sourceSentences) === "en";
  const labels = english
    ? { core: "CORE", points: "KEY POINTS", data: "DATA/NUMBERS", action: "REQUESTED ACTION", removed: "REMOVED" }
    : { core: "INTI", points: "POIN PENTING", data: "DATA/ANGKA", action: "AKSI YANG DIMINTA", removed: "DIBUANG" };

  if (kept.length === 0) {
    return `---\n**${labels.core}:** ${english ? "No useful information." : "Tidak ada informasi berguna."}\n\n**${labels.points}:**\n- ${english ? "None." : "Tidak ada."}\n\n**${labels.data}:** ${english ? "None." : "Tidak ada."}\n\n**${labels.action}:** ${english ? "None." : "Tidak ada."}\n\n**${labels.removed}:** ${removed} ${english ? "sentences" : "kalimat"}\n---`;
  }

  const actions = kept.filter((sentence) => ACTION_PHRASE.test(sentence) || IMPERATIVE.test(sentence));
  const data = kept.filter((sentence) => NUMBER.test(sentence));
  const points = kept.slice(1);
  const none = english ? "None." : "Tidak ada.";
  const lines = [
    "---",
    `**${labels.core}:** ${kept[0]}`,
    "",
    `**${labels.points}:**`,
    ...(points.length ? points.map((sentence) => `- ${sentence}`) : [`- ${none}`]),
    "",
    `**${labels.data}:** ${data.length ? data.join(" ") : none}`,
    "",
    `**${labels.action}:** ${actions.length ? actions.join(" ") : none}`,
    "",
    `**${labels.removed}:** ${removed} ${english ? "sentences" : "kalimat"}`,
    "---"
  ];
  return lines.join("\n");
}

export { makeReport };
