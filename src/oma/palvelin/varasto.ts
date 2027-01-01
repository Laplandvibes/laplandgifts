import type { Tilaus } from '../tilaus.ts'

/** Tilausten tallennus. `tallenna` onnistuu vain, jos kukaan muu ei ole ehtinyt muuttaa samaa tilausta (versio). */
export interface Varasto {
  lue(numero: string): Promise<{ tilaus: Tilaus; versio: number } | null>
  lisaa(t: Tilaus): Promise<void>
  tallenna(t: Tilaus, versio: number): Promise<boolean>
}

export class MuistiVarasto implements Varasto {
  rivit = new Map<string, { tilaus: Tilaus; versio: number }>()
  async lue(n: string) {
    const r = this.rivit.get(n)
    return r ? structuredClone(r) : null
  }
  async lisaa(t: Tilaus) {
    if (this.rivit.has(t.numero)) throw new Error('Numero on jo käytössä')
    this.rivit.set(t.numero, { tilaus: structuredClone(t), versio: 1 })
  }
  async tallenna(t: Tilaus, versio: number) {
    if (this.rivit.get(t.numero)?.versio !== versio) return false
    this.rivit.set(t.numero, { tilaus: structuredClone(t), versio: versio + 1 })
    return true
  }
}

/** Cloudflare D1. Taulu on tiedostossa functions/api/oma/taulu.sql. */
interface D1Lause { bind(...a: unknown[]): D1Lause; first<T>(): Promise<T | null>; run(): Promise<{ meta: { changes: number } }> }
export interface D1 { prepare(sql: string): D1Lause }

export class D1Varasto implements Varasto {
  private db: D1
  constructor(db: D1) { this.db = db }
  async lue(n: string) {
    const r = await this.db.prepare('SELECT tiedot, versio FROM oma_tilaus WHERE numero = ?').bind(n).first<{ tiedot: string; versio: number }>()
    return r ? { tilaus: JSON.parse(r.tiedot) as Tilaus, versio: r.versio } : null
  }
  async lisaa(t: Tilaus) {
    await this.db.prepare('INSERT INTO oma_tilaus (numero, tila, luotu, tiedot, versio) VALUES (?, ?, ?, ?, 1)').bind(t.numero, t.tila, t.luotu, JSON.stringify(t)).run()
  }
  async tallenna(t: Tilaus, versio: number) {
    const r = await this.db.prepare('UPDATE oma_tilaus SET tila = ?, tiedot = ?, versio = versio + 1 WHERE numero = ? AND versio = ?').bind(t.tila, JSON.stringify(t), t.numero, versio).run()
    return r.meta.changes === 1
  }
}
