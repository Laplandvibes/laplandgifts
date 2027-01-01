import type { Viesti } from '../viestit.ts'

const suoja = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!)
const linkit = (s: string) => suoja(s).replace(/https:\/\/[^\s<]+?(?=[.,]?(?:\s|$))/g, (u) => `<a href="${u}" style="color:#002F6C;font-weight:600">${u.replace('https://', '').replace(/\/$/, '')}</a>`)

/** Vaalea viestipohja. Tyylit ovat elementeissä, koska Gmailin puhelinsovellus ei lue tyylilohkoja. */
export function kirje(v: Viesti): string {
  const k = v.kappaleet.map((x) => `<p style="margin:0 0 16px;font:450 16px/1.55 'Schibsted Grotesk',Arial,sans-serif;color:#0F172A">${linkit(x)}</p>`).join('')
  return `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${suoja(v.aihe)}</title></head><body style="margin:0;background:#E4ECF7"><div style="max-width:560px;margin:0 auto;padding:24px 14px"><div style="background:#fff;border:1px solid #9DB4D2;border-radius:18px;padding:26px 22px"><img src="https://laplandgifts.com/lv-logo-vaalea.svg" alt="#LaplandVibes" width="190" style="display:block;margin:0 0 18px"><h1 style="margin:0 0 16px;font:740 24px/1.2 'Schibsted Grotesk',Arial,sans-serif;color:#0F172A">${suoja(v.aihe)}</h1>${k}</div></div></body></html>`
}
