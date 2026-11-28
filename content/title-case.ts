/**
 * Title Case for headings, page names, card titles, menu items and buttons: the first letter of every word
 * is a capital ("Book A Free Demo"). Words with a set spelling are left alone: anything with a capital after
 * its first letter (GitHub, MySQL, RBAC, iPhone), URLs, emails and paths. Hyphenated parts are capitalised
 * too ("Point-In-Time"). Single exception: "vs" stays lower case, as in "Free vs Pro".
 */
export function toTitleCase(text: string): string {
  return text
    .split(" ")
    .map((word) => {
      if (!word || word === "vs" || /@|:\/\/|^\/|^www\./.test(word) || /[a-z].*[A-Z]|^[a-z]+[A-Z]/.test(word)) return word;
      return word.replace(/(^|-|\/)([^A-Za-z]*)([a-z])/g, (_, sep: string, pre: string, ch: string) => sep + pre + ch.toUpperCase());
    })
    .join(" ");
}

/** True when every word starts with a capital (or is a number, symbol, set-spelling word or "vs"). */
export const isTitleCase = (text: string) => toTitleCase(text) === text;
