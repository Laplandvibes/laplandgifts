/** Luku ja yksikkö, lukuväli ja y-tunnus pysyvät samalla rivillä (sääntö 143). */
export const sido = (s: string) =>
  s
    .replace(/(\d)([–-])(\d)/g, '$1\u2060$2\u2060$3')
    .replace(/(\d) (?=(?:%|cm|dl|ml|g\/m|×))/g, '$1\u00a0')
    .replace(/% /g, '%\u00a0')
    .replace(/(\d) (?=(?:arkip|päiv|kuukau|vuo|working|days|months|years|euro))/g, '$1\u00a0')
