/**
 * Joululahjojen tilausaikaa koskevat tekstit näkyvät vain 1.11.–23.12. Suomen aikaa (Hero 25.12.2026). Muulloin ne olisivat vanhentuneita.
 */
export function onJoulukausi(nyt: Date = new Date()): boolean {
  const paiva = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Helsinki', year: 'numeric', month: '2-digit', day: '2-digit' }).format(nyt).slice(5)
  return paiva >= '11-01' && paiva <= '12-23'
}
