# Oppaiden yhteinen pohja (24.12.2026)

Kaikki LaplandVibes-verkoston ladattavat oppaat käyttävät tätä kansiota. Vain aihe, tekstit ja kuvat vaihtuvat.

| Tiedosto | Mitä |
|---|---|
| `opas.css` | taitto: sivu, kansi, sisällys, luvun alku, arkki, taulukko, kortit, vinkkilaatikko, viimeinen sivu |
| `pohja.mjs` | osat valmiina: `kansi`, `sisallys`, `luku`, `vinkit`, `takakansi`, `ylarivi`, `alarivi`, `logo`, `fonttiCss` |
| `fontit` | Schibsted Grotesk kiinteinä leikkauksina 450, 600, 700 ja 780 (muuttuva fontti menisi PDF:ään piirto-ohjeina) |
| `logot` | viralliset logot kansiosta `Shared\brandi` ja sovelluksen QR-koodi |

## Oppaat, joissa on yksi aihe sivulla (lisätty 24.12.2026)

| Tiedosto | Mitä |
|---|---|
| `koonti.mjs` | `teeOpas({...})` tekee koko oppaan: kuvat, sisällys, arkit, loppukuva, kieliasun tarkistus, PDF. Osat `osa`, `kortit`, `taulukko`, `vaiheet`, `lista`, `vinkki`, `kuvarivi` |
| `koonti.css` | näiden osien taitto |
| `koonti-sivut.js` | valitsee jokaiselle sivulle suurimman kuvan, joka mahtuu, ja jakaa vapaan tilan. CC BY-SA -kuvaa ei rajata |

Ajo `..\aja-koonti.sh <työpuu> <skripti>`. Pelkkä tekstin tarkistus ilman selainta: `LV_VAIN_TEKSTI=1`. Liikenneopas ei käytä näitä kolmea tiedostoa.

Käyttö: kopioi kansio sivuston `scripts`-kansioon. Kopiota ei muokata, muutos tehdään täällä ja kopioidaan kaikkiin.

Mitat: A4, marginaali 15 mm, leipäteksti 10,5 pt, taulukon otsikkorivi 9 pt, tekijäluettelo 7,6 pt. Kuvat 210 dpi, tiedosto enintään 4 Mt.
Valmis PDF tarkistetaan ohjelmalla `..\tarkista.py` ja katsotaan sivu sivulta ohjelmalla `..\arkki.py`.
