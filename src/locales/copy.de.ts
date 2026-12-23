import type { ChromeCopy } from './types'

const de: ChromeCopy = {
  nav: {
    categories: 'Kategorien',
    products: 'Produkte',
    guides: 'Ratgeber',
    promises: 'Versprechen',
  },
  hero: {
    kicker: 'Aus dem Herzen Finnisch-Lapplands',
    badge: '',
    title: 'Verschenken Sie ein Stück',
    titleAccent: 'Arktis',
    lead: 'Wählen Sie ein Land, und Sie sehen nur Geschenke, die dorthin geliefert werden. Verkauft und verschickt werden sie von finnischen oder nordischen Shops.',
    ctaExplore: 'Geschenke entdecken',
    ctaGuide: 'Geschenke-Ratgeber',
  },
  categories: {
    h2: 'Drei Wege, Lappland zu verschenken',
    sub: 'Ob bedruckte Tasse, handgeschnitzte Kuksa oder Nordlicht-Safari, bei uns finden Sie das perfekte arktische Geschenk',
    items: [
      {
        name: '#LaplandVibes Merch',
        tag: 'Eigene Marke',
        description: 'Tassen, T-Shirts, Hoodies und Leinwanddrucke mit unseren typischen arktischen Motiven. Print-on-Demand mit weltweitem Versand, sobald der Shop öffnet.',
      },
      {
        name: 'Handwerkskunst',
        tag: 'Handgemacht',
        description: 'Handgeschmiedete Puukko-Messer, geschnitzte Kuksa-Becher, Sámi-Duodji-Schmuck und wilde Beerenkonfitüren, direkt von lappländischen Handwerkerinnen und Handwerkern.',
      },
      {
        name: 'Erlebnisse & Geschenkkarten',
        tag: 'Geschenkideen',
        description: 'Nordlicht-Safaris, Rentierschlittenfahrten, gemütliche Hüttennächte und kuratierte Lapland Trip Boxes, verschenken Sie einen echten arktischen Moment.',
      },
    ],
  },
  valueProp: {
    h2: 'Im Urlaub bestellen. Zu Hause vorfinden.',
    sub: 'Schluss mit zerbrechlichen Souvenirs im Koffer. So funktioniert LaplandGifts, sobald der Shop öffnet: Sie shoppen während der Reise, wir kümmern uns um den Rest.',
    steps: [
      { title: 'Im Urlaub stöbern', description: 'Ein Puukko-Messer entdeckt? Eine Kuksa für die Mutter? Bestellen Sie unterwegs, Sie müssen nichts tragen.' },
      { title: 'Wir versenden aus Lappland', description: 'Ihre Geschenke werden sorgfältig verpackt und direkt von finnischen Kunsthandwerkerinnen und Kunsthandwerkern sowie unseren EU-Druckpartnern versendet.' },
      { title: 'Zu Hause schon angekommen', description: 'Sie kommen heim und Ihre lappländischen Schätze stehen schon vor der Tür. Kein Gepäckstress, keine zerbrochenen Souvenirs.' },
    ],
  },
  productGrid: {
    h2: 'Demnächst verfügbar',
    sub: 'Unsere erste Kollektion wird gerade aus Lapplands besten Handwerksbetrieben kuratiert. Der Newsletter meldet sich, wenn Neues eintrifft.',
    priceTbd: 'Preis folgt',
    notifyMe: 'Benachrichtigen',
    notifyAria: (name) => `Benachrichtigen, sobald ${name} verfügbar ist`,
    products: [
      { name: 'Polarlicht-Tasse', category: 'merch' },
      { name: 'Rentier-Tasse', category: 'merch' },
      { name: 'Polarlicht-T-Shirt', category: 'merch' },
      { name: 'Arktis-Hoodie', category: 'merch' },
      { name: 'Lappland-Poster', category: 'merch' },
      { name: 'Wollmütze', category: 'merch' },
      { name: 'Puukko-Messer', category: 'artisan' },
      { name: 'Kuksa-Trinkgefäß', category: 'artisan' },
      { name: 'Sámi-Armband', category: 'artisan' },
      { name: 'Beerenmarmeladen-Set', category: 'artisan' },
      { name: 'Geweihkerzenhalter', category: 'artisan' },
      { name: 'Wolldecke', category: 'artisan' },
    ],
    catMerch: 'Merch',
    catArtisan: 'Handwerk',
  },
  giftGuide: {
    h2: 'Zu welchem Anlass?',
    sub: 'Ideen für jeden Anlass, mit Fotos und Preisen.',
    suggested: 'Empfohlene Geschenke',
    occasions: [
      {
        name: 'Weihnachten',
        description: 'Nichts ist weihnachtlicher als ein Geschenk aus der Heimat des Weihnachtsmanns. Wählen Sie aus unseren kuratierten Weihnachtskollektionen.',
        suggestions: ['Geschenkkorb „Lapland Luxury“', 'Lappland-Wolldecke', 'Moltebeerenmarmeladen-Set', 'Filzpantoffeln'],
      },
      {
        name: 'Hochzeit',
        description: 'Feiern Sie die Liebe mit zeitlosen handgefertigten Stücken, die das Paar über Jahre in Ehren halten wird.',
        suggestions: ['Polarlicht-Schmuckanhänger', 'Holz-Kuksa-Becher (Paar)', 'Rentierleder-Geldbörse', 'Birkenrinden-Korb'],
      },
      {
        name: 'Geburtstag',
        description: 'Überraschen Sie jemand Besonderen mit einem einzigartigen Geschenk, das in keinem gewöhnlichen Laden zu finden ist.',
        suggestions: ['Sámi-Duodji-Armband', 'Puukko-Messer', 'Geschenkkorb „Arctic Taste“', 'Rentiergeweih-Kerzenhalter'],
      },
      {
        name: 'Firmenkunden',
        description: 'Beeindrucken Sie Kunden und Partner mit hochwertigen arktischen Geschenken, die sich vom üblichen Firmenangebot abheben.',
        suggestions: ['Puukko-Messer (graviert)', 'Geschenkkorb „Lapland Luxury“', 'Holz-Kuksa-Becher', 'Polarlicht-Schmuckanhänger'],
      },
    ],
  },
  guides: {
    kicker: 'Kostenlose Ratgeber',
    h2: 'Zwei kostenlose Lappland-Ratgeber',
    sub: 'Hinterlassen Sie Ihre E-Mail-Adresse, und Sie erhalten beide sofort.',
    guides: [
      {
        title: 'Das geheime Handwerk',
        subtitle: 'Ein Leitfaden zu echtem Handwerk aus Lappland',
        description: 'So erkennen Sie ein handgefertigtes Puukko-Messer und eine Kuksa und erfahren, was samisches Duodji bedeutet.',
        topics: ['Puukko-Messer', 'Kuksa-Becher', 'Sámi-Duodji', 'Wilde Beeren', 'Käuferregeln'],
        pages: 9,
      },
      {
        title: '7 Tage Lappland-Magie',
        subtitle: 'Ihre Woche, Tag für Tag geplant',
        description: 'Eine Woche von Rovaniemi nach Inari und zurück, mit Budget und Packliste.',
        topics: ['7-Tage-Route', 'Budgetplaner', 'Packliste', 'Saison-Guide', 'Lokale Tipps'],
        pages: 13,
      },
    ],
    pagesPdf: (pages) => `${pages} Seiten, PDF`,
    cta: 'E-Mail eintragen und beide Ratgeber kostenlos erhalten',
  },
  newsletter: {
    kicker: 'Beide Ratgeber kostenlos',
    h2: 'E-Mail eintragen und herunterladen',
    body: 'Sie erhalten sofort Zugang zu beiden Arktis-Ratgebern. In den Briefen erzähle ich von Boutique-Funden und den Menschen dahinter.',
    placeholder: 'ihre@email.de',
    submit: 'Beide Ratgeber holen',
    submitting: 'Senden…',
    successHeading: 'Ihre Ratgeber sind bereit!',
    successFootnote: 'Willkommen in der Arktis-Familie. Schauen Sie auch in Ihr Postfach!',
    btnSecret: 'Das geheime Handwerk',
    btnSeven: '7 Tage Magie',
    errorMsg: 'Etwas ist schiefgelaufen. Bitte versuchen Sie es erneut.',
    spamNote: 'Kein Spam, niemals. Jederzeit abbestellbar.',
  },
  shipping: {
    h2: 'Unsere Versprechen',
    sub: 'Womit Sie rechnen können, sobald der LaplandGifts-Shop öffnet',
    items: [
      { title: 'Direkt aus Lappland', description: 'Jedes Produkt wird aus Finnland oder von unseren EU-Druckpartnern verschickt. Keine Zwischenhändler, keine mysteriösen Lager.' },
      { title: 'Echtheitsgarantie', description: 'Handwerksprodukte werden mit Herkunftszertifikat geliefert. Sámi-Handwerk ausschließlich von autorisierten Anbietern.' },
      { title: 'Geschenkfertige Verpackung', description: 'Jede Bestellung wird sorgfältig in recycelbares Material gepackt, inspiriert von der arktischen Natur. Eine persönliche Botschaft können Sie an der Kasse hinzufügen.' },
      { title: 'Handwerker unterstützen', description: 'Ein Teil jedes verkauften Handwerksprodukts geht direkt an die Kunsthandwerkerin oder den Kunsthandwerker und deren Gemeinschaft zurück.' },
    ],
  },
  faq: {
    kicker: 'Gut zu wissen',
    h2: 'Fragen zu Geschenken aus Lappland',
    sub: 'Was sich lohnt und was Sie mit nach Hause nehmen dürfen.',
    items: [
      {
        q: 'Welche authentischen Souvenirs kann man in Lappland kaufen?',
        a: 'Die echtesten Lappland-Souvenirs stammen aus lokaler Hand: ein Puukko (ein traditionelles finnisches Gürtelmesser), eine Kuksa (ein aus einer Birkenmaserknolle geschnitzter Becher), Waren aus Rentierleder, Wolltextilien sowie Wildsammelprodukte wie Moltebeerenmarmelade, Preiselbeerkonfitüre und Birkensaftprodukte. Sámi-Duodji-Handwerk (Silberschmuck, Geweiharbeiten und gewebte Bänder) gilt als das Wertvollste. Achten Sie auf den Namen des Herstellers oder ein Herkunftszertifikat.',
      },
      {
        q: 'Kann ich Sámi-Handwerk fair kaufen, und was ist das Sámi-Duodji-Zeichen?',
        a: 'Ja. Duodji ist das samische Wort für traditionelles Handwerk, und die runde Marke „Sámi Duodji“ ist ein Echtheitszeichen, das für Arbeiten samischer Handwerkerinnen und Handwerker mit traditionellen Methoden und Materialien vergeben wird. Wer ein Stück mit diesem Zeichen wählt oder direkt bei einer namentlich genannten samischen Werkstatt oder einem autorisierten Händler kauft, lässt das Geld in der Gemeinschaft und bekommt echte Arbeit statt einer Fabrikimitation. LaplandGifts führt überhaupt kein samisches Handwerk. Wir verweisen lieber auf einen Duodji-Händler, als Ihnen eine Nachahmung zu verkaufen.',
      },
      {
        q: 'Versenden Geschäfte in Lappland Geschenke ins Ausland?',
        a: 'Manche ja, manche nicht. Auf jeder Produktkarte steht, in welche Länder der Shop liefert. Für Lebensmittel gelten strengere Regeln, getrocknetes Rentierfleisch darf zum Beispiel nicht nach Großbritannien, in die USA oder nach Japan geschickt werden.',
      },
      {
        q: 'Was sollte man aus Rovaniemi mitbringen?',
        a: 'Rovaniemi liegt am Polarkreis und ist das Tor zum finnischen Lappland, also ein guter Ort zum Einkaufen. Beliebt sind eine Kuksa, ein Puukko-Messer, Accessoires aus Rentierleder, Wollsocken und -mützen, Moomin- und Weihnachtsmann-Artikel sowie arktische Lebensmittel wie Moltebeerenmarmelade, Salmiakki (Salzlakritz) und Birkensaftsirup. Für etwas mit Herkunft wählen Sie ein vom Hersteller signiertes Stück statt eines generischen „Lappland“-Souvenirs.',
      },
      {
        q: 'Dürfen Rentier- und Geweihprodukte eingeführt werden?',
        a: 'Das Rentier (Rangifer tarandus) ist weder gefährdet noch im CITES-Abkommen gelistet, daher sind Artikel aus natürlich abgeworfenem Geweih oder aus Nebenprodukten (Geweih, Leder und Wolle) als persönliche Souvenirs innerhalb der EU und in die meisten Länder in der Regel erlaubt. Die Regeln unterscheiden sich je nach Zielland, besonders bei unbehandelten tierischen Materialien; prüfen Sie daher vor der Reise die Zoll- und Einfuhrbestimmungen Ihres Heimatlandes. Im Zweifel sind behandeltes Leder, Wolle und Holzwaren am sichersten mitzuführen.',
      },
      {
        q: 'Wie weit im Voraus sollte man Weihnachtsgeschenke aus Lappland bestellen?',
        a: 'Bestellen Sie für den Versand ins Ausland spätestens im November. Den genauen letzten Bestelltag nennt der Shop auf seiner Seite.',
      },
    ],
  },
  related: {
    kicker: 'Wohin als Nächstes',
    h2: 'Planen Sie den Rest Ihrer Lappland-Reise',
    sub: 'Teil des LaplandVibes-Netzwerks: Entdecken Sie weiter auf unseren Schwesterseiten.',
    items: [
      { label: 'Weihnachten in Lappland & Weihnachtsmann', blurb: 'Weihnachtsmanndorf, Weihnachtsreisen und Tipps für die Festtage.', href: 'https://laplandchristmas.com/santa-village/' },
      { label: 'In Lappland gefertigte Produkte', blurb: 'Ein größeres Sortiment lappländischer Waren und arktischen Designs.', href: 'https://laplandstore.fi' },
      { label: 'Planen Sie Ihre Lappland-Reise', blurb: 'Reiseziele, Jahreszeiten und praktische Tipps für Finnisch-Lappland.', href: 'https://laplandvisit.com/itineraries/' },
    ],
  },
  footer: {
    pillars: [
      { name: 'Kategorien', href: '/#categories' },
      { name: 'Ausgewählte Produkte', href: '/#products' },
      { name: 'Geschenke-Ratgeber', href: '/#gift-guide' },
      { name: 'Kostenlose Ratgeber', href: '/#guides' },
      { name: 'LaplandStays', href: 'https://laplandstays.com' },
      { name: 'LaplandActivities', href: 'https://laplandactivities.fi' },
    ],
    editorialNote: 'Unabhängig betreut von LaPeso Oy (Handelsregisternummer 3309136-7) · zuletzt überprüft Mai 2026 · wir kooperieren direkt mit ausgewählten Handwerkern und Geschäften und legen das auf jeder Produktseite offen.',
    extraLegalUnsub: 'Newsletter abbestellen',
  },
  notFound: {
    h1: 'Seite nicht gefunden',
    body: 'Diese Seite gibt es nicht. Vielleicht haben die Nordlichter sie woanders hingebracht.',
    back: 'Zurück zur Startseite',
  },
  unsubscribe: {
    title: 'Newsletter abbestellen',
    h1: 'Newsletter abbestellen',
    body: 'Geben Sie Ihre E-Mail-Adresse ein, um sich aus unserem Newsletter auszutragen.',
    successH1: 'Sie haben sich abgemeldet',
    successBody: 'Sie erhalten keine weiteren E-Mails von uns. Schade, dass Sie gehen.',
    submit: 'Abbestellen',
    submitting: 'Abbestellen…',
    backHome: 'Zur Startseite',
    errorMsg: 'Etwas ist schiefgelaufen. Bitte versuchen Sie es erneut oder schreiben Sie an info@laplandvibes.com',
  },
  legal: {
    backHome: 'Zur Startseite',
  },
}

// ---------- JA ----------

export default de
