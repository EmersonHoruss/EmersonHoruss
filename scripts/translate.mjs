/** Values the site works with, never shown as they are. */
const CODES = new Set(["id", "status", "photo", "image", "icon", "url", "link", "timeZone", "start", "end", "cv", "privateLinks"]);
/** Lists of technologies: most names are the same in every language, so they never cause a warning. */
const TECHNOLOGIES = new Set(["tech", "chips", "skills"]);
/** Contact details. */
const isContact = (key, value) => key === "links" && !Array.isArray(value);

/** "Dec 2022", "2021 — 2023", "Oct 2026 — Present". */
const DATES = /^([A-Z][a-z]{2} )?\d{4}( — (([A-Z][a-z]{2} )?\d{4}|Present))?$/;

/**
 * Copy of the profile in another language, and the texts that have no translation yet.
 * `translation`: one of ./translations/.
 */
export function translateProfile(profile, { texts, same, months, present }) {
  const known = new Set(same);
  const missing = new Set();
  const translateDates = (text) => text.replace(/[A-Z][a-z]{2}(?= )/g, (m) => months[m] ?? m).replace("Present", present);

  const translateText = (text, isTech) => {
    if (Object.hasOwn(texts, text)) return texts[text];
    if (DATES.test(text)) return translateDates(text);
    if (!isTech && !known.has(text) && !/^https?:/.test(text)) missing.add(text);
    return text;
  };
  const translate = (value, isTech = false) => {
    if (typeof value === "string") return translateText(value, isTech);
    if (Array.isArray(value)) return value.map((item) => translate(item, isTech));
    if (!value || typeof value !== "object") return value;
    return Object.fromEntries(Object.entries(value).map(([key, v]) =>
      [key, CODES.has(key) || isContact(key, v) ? v : translate(v, TECHNOLOGIES.has(key))]));
  };
  return { profile: translate(profile), missing: [...missing] };
}
