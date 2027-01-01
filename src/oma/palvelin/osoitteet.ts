import type { Kieli } from '../asetukset.ts'
export { KIITOS } from '../polut.ts'
export const omanPolku = (kieli: Kieli, polku: string) => `${kieli === 'fi' ? '/fi' : ''}${polku}/`
