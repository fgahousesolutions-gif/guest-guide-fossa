/* FGA Fossa — original venue agreements and researched destination links. */
const LANGS=["it", "en", "fr", "es", "de"];
const LOCAL={
  "ui": {
    "guest": {
      "it": "Guida ospiti",
      "en": "Guest guide",
      "fr": "Guide des hôtes",
      "es": "Guía de huéspedes",
      "de": "Gästeführer"
    },
    "lang": {
      "it": "Lingua",
      "en": "Language",
      "fr": "Langue",
      "es": "Idioma",
      "de": "Sprache"
    },
    "back": {
      "it": "Torna alla guida dell’alloggio",
      "en": "Back to the guest guide",
      "fr": "Retour au guide du logement",
      "es": "Volver a la guía del alojamiento",
      "de": "Zurück zum Unterkunftsführer"
    },
    "territory": {
      "it": "Il territorio",
      "en": "Explore the area",
      "fr": "Découvrir les environs",
      "es": "Descubre la zona",
      "de": "Die Umgebung entdecken"
    },
    "title": {
      "it": "Gran Sasso, ogni stagione.",
      "en": "Gran Sasso, every season.",
      "fr": "Gran Sasso, en toute saison.",
      "es": "Gran Sasso, en cada estación.",
      "de": "Gran Sasso, zu jeder Jahreszeit."
    },
    "subtitle": {
      "it": "Montagne, borghi medievali e sapori d’Abruzzo: idee scelte per vivere il territorio, tutto l’anno.",
      "en": "Mountains, medieval villages and the flavours of Abruzzo: handpicked ideas for every season.",
      "fr": "Montagnes, villages médiévaux et saveurs des Abruzzes : nos idées pour chaque saison.",
      "es": "Montañas, pueblos medievales y sabores de Abruzos: ideas para todas las estaciones.",
      "de": "Berge, mittelalterliche Dörfer und die Küche der Abruzzen: Tipps für jede Jahreszeit."
    },
    "cityCta": {
      "it": "Apri i suggerimenti di zona",
      "en": "Open the local guide",
      "fr": "Ouvrir le guide local",
      "es": "Abrir la guía local",
      "de": "Lokalen Guide öffnen"
    },
    "illustrative": {
      "it": "Immagine evocativa",
      "en": "Illustrative image",
      "fr": "Image d’illustration",
      "es": "Imagen ilustrativa",
      "de": "Symbolbild"
    },
    "winter": {
      "it": "Inverno",
      "en": "Winter",
      "fr": "Hiver",
      "es": "Invierno",
      "de": "Winter"
    },
    "winterSub": {
      "it": "Sci e neve",
      "en": "Ski & snow",
      "fr": "Ski et neige",
      "es": "Esquí y nieve",
      "de": "Ski & Schnee"
    },
    "summer": {
      "it": "Estate",
      "en": "Summer",
      "fr": "Été",
      "es": "Verano",
      "de": "Sommer"
    },
    "summerSub": {
      "it": "Natura ed escursioni",
      "en": "Nature & outings",
      "fr": "Nature et randonnées",
      "es": "Naturaleza y excursiones",
      "de": "Natur & Ausflüge"
    },
    "culture": {
      "it": "Tutto l’anno",
      "en": "All year",
      "fr": "Toute l’année",
      "es": "Todo el año",
      "de": "Ganzjährig"
    },
    "cultureSub": {
      "it": "Arte, storia e borghi",
      "en": "Art, history & villages",
      "fr": "Art, histoire et villages",
      "es": "Arte, historia y pueblos",
      "de": "Kunst, Geschichte & Dörfer"
    },
    "info": {
      "it": "Scopri di più",
      "en": "Learn more",
      "fr": "En savoir plus",
      "es": "Más información",
      "de": "Mehr erfahren"
    },
    "featuredDesc": {
      "it": "La nostra prima scelta per assaporare l’Abruzzo: pasta fatta a mano, prodotti dell’azienda agricola e cucina del territorio. Pranzo e cena su prenotazione. Chiedete anche delle esperienze in e-bike o dei laboratori di cucina, secondo disponibilità.",
      "en": "Our first choice for tasting Abruzzo: handmade pasta, farm produce and local cooking. Lunch and dinner by reservation. Ask about e-bike outings or cooking workshops, subject to availability.",
      "fr": "Notre premier choix pour goûter les Abruzzes : pâtes faites à la main, produits de la ferme et cuisine locale. Déjeuner et dîner sur réservation. Renseignez-vous aussi sur les sorties en vélo électrique et les ateliers de cuisine, selon disponibilité.",
      "es": "Nuestra primera elección para saborear Abruzos: pasta artesanal, productos de la granja y cocina local. Almuerzo y cena con reserva. Preguntad por las salidas en bicicleta eléctrica o talleres de cocina, según disponibilidad.",
      "de": "Unsere erste Wahl für die Küche der Abruzzen: handgemachte Pasta, hofeigene Produkte und regionale Küche. Mittag- und Abendessen auf Reservierung. Fragt auch nach E-Bike-Ausflügen oder Kochkursen, je nach Verfügbarkeit."
    },
    "reserve": {
      "it": "Prenota / chiedi disponibilità",
      "en": "Book / check availability",
      "fr": "Réserver / vérifier les disponibilités",
      "es": "Reservar / consultar disponibilidad",
      "de": "Reservieren / Verfügbarkeit prüfen"
    },
    "otherDining": {
      "it": "Altri indirizzi selezionati",
      "en": "More dining recommendations",
      "fr": "Autres bonnes adresses",
      "es": "Otros locales recomendados",
      "de": "Weitere Restauranttipps"
    },
    "winterNote": {
      "it": "Prima di partire, controllate apertura degli impianti, meteo, strade e attrezzatura richiesta. Per ciaspolate o altre attività fuori pista affidatevi a guide qualificate e consultate il bollettino valanghe.",
      "en": "Before leaving, check lift operations, weather, road conditions and required equipment. For snowshoeing or other off-piste activities, use qualified guides and check the avalanche bulletin.",
      "fr": "Avant de partir, vérifiez l’ouverture des remontées, la météo, les routes et l’équipement requis. Pour les raquettes et les activités hors-piste, faites appel à des guides qualifiés et consultez le bulletin d’avalanches.",
      "es": "Antes de salir, consultad remontes, meteorología, carreteras y equipamiento. Para raquetas u otras actividades fuera de pista, acudid a guías cualificados y consultad el boletín de aludes.",
      "de": "Vor der Abfahrt Liftbetrieb, Wetter, Straßen und erforderliche Ausrüstung prüfen. Für Schneeschuh- und andere Touren abseits der Pisten qualifizierte Bergführer wählen und den Lawinenlagebericht prüfen."
    },
    "summerNote": {
      "it": "In montagna verificate meteo, percorribilità dei sentieri e accessi; scegliete percorsi adatti alla vostra esperienza. Per escursioni impegnative rivolgetevi a guide qualificate.",
      "en": "In the mountains, check the weather, trail conditions and access; choose routes suited to your experience. Use qualified guides for demanding hikes.",
      "fr": "En montagne, vérifiez la météo, l’état des sentiers et les accès ; choisissez des itinéraires adaptés à votre expérience. Faites appel à des guides qualifiés pour les randonnées exigeantes.",
      "es": "En la montaña, consultad la meteorología, el estado de senderos y accesos; elegid rutas acordes a vuestra experiencia. Para excursiones exigentes, acudid a guías cualificados.",
      "de": "In den Bergen Wetter, Wegzustand und Zugang prüfen; Routen passend zur eigenen Erfahrung wählen. Für anspruchsvolle Touren qualifizierte Bergführer hinzuziehen."
    },
    "cultureNote": {
      "it": "Verificate sempre le aperture, gli eventuali giorni di chiusura e le modalità di visita, specialmente per i siti archeologici e le chiese.",
      "en": "Always check opening hours, closures and visiting arrangements, especially for archaeological sites and churches.",
      "fr": "Vérifiez les horaires, fermetures et modalités de visite, notamment pour les sites archéologiques et les églises.",
      "es": "Consultad horarios, cierres y condiciones de visita, especialmente para yacimientos arqueológicos e iglesias.",
      "de": "Öffnungszeiten, Schließtage und Besuchsbedingungen prüfen, besonders bei archäologischen Stätten und Kirchen."
    },
    "more": {
      "it": "Altre idee e informazioni",
      "en": "More ideas & information",
      "fr": "Autres idées et informations",
      "es": "Más ideas e información",
      "de": "Weitere Ideen und Informationen"
    },
    "weather": {
      "it": "Bollettino neve e valanghe",
      "en": "Snow & avalanche bulletin",
      "fr": "Bulletin neige et avalanches",
      "es": "Boletín de nieve y aludes",
      "de": "Schnee- und Lawinenlagebericht"
    },
    "park": {
      "it": "Parco Nazionale Gran Sasso e Monti della Laga",
      "en": "Gran Sasso and Monti della Laga National Park",
      "fr": "Parc national du Gran Sasso et des Monti della Laga",
      "es": "Parque Nacional del Gran Sasso y Monti della Laga",
      "de": "Nationalpark Gran Sasso und Monti della Laga"
    }
  },
  "winter": [
    {
      "name": "Campo Imperatore",
      "address": "Funivia del Gran Sasso · Fonte Cerreto, Assergi (AQ)",
      "url": "https://www.ilgransasso.it/",
      "desc": {
        "it": "Il comprensorio sciistico del Gran Sasso: la base della funivia è a Fonte Cerreto. Consultate lo stato di impianti, piste e funivia prima di partire.",
        "en": "Gran Sasso’s ski area: the cable car starts at Fonte Cerreto. Check lifts, pistes and cable car status before leaving.",
        "fr": "Le domaine skiable du Gran Sasso : le téléphérique part de Fonte Cerreto. Vérifiez l’état des remontées, pistes et téléphérique avant le départ.",
        "es": "La estación de esquí del Gran Sasso: el teleférico parte de Fonte Cerreto. Consultad el estado de remontes, pistas y teleférico.",
        "de": "Das Skigebiet des Gran Sasso: Talstation der Seilbahn in Fonte Cerreto. Lift-, Pisten- und Seilbahnstatus vor Abfahrt prüfen."
      },
      "mapquery": "Funivia del Gran Sasso Fonte Cerreto Assergi L’Aquila Italia"
    },
    {
      "name": "Campo Felice",
      "address": "Stazione sciistica · Rocca di Cambio / Lucoli (AQ)",
      "url": "https://campofelice.it/",
      "desc": {
        "it": "Una scelta per famiglie e sciatori di diversi livelli. Cercate sul sito la situazione delle piste, le scuole sci e il punto di accesso più adatto.",
        "en": "A choice for families and skiers of different levels. Check the website for piste status, ski schools and the most suitable access point.",
        "fr": "Une destination pour familles et skieurs de différents niveaux. Consultez le site pour les pistes, écoles de ski et le point d’accès adapté.",
        "es": "Una opción para familias y esquiadores de varios niveles. Consultad pistas, escuelas y el acceso adecuado en la web.",
        "de": "Für Familien und Skifahrer verschiedener Niveaus. Pistenstatus, Skischulen und passenden Zugang auf der Website prüfen."
      },
      "mapquery": "Campo Felice impianti sci Rocca di Cambio Italia"
    },
    {
      "name": "Ovindoli – Monte Magnola",
      "address": "Via Monte Magnola · Ovindoli (AQ)",
      "url": "https://ovindolimagnola.it/",
      "desc": {
        "it": "Un’altra rinomata stazione dell’Altopiano delle Rocche: una giornata sulla neve tra piste e panorami. Verificate disponibilità di impianti e biglietti.",
        "en": "Another well-known resort on the Rocche plateau for a day of pistes and snowy views. Check lift operations and tickets.",
        "fr": "Autre station réputée du plateau des Rocche : une journée de ski et de panoramas enneigés. Vérifiez remontées et billets.",
        "es": "Otra estación conocida de la meseta de las Rocche para disfrutar de pistas y vistas nevadas. Consultad remontes y forfaits.",
        "de": "Ein weiteres bekanntes Skigebiet auf der Hochebene der Rocche. Liftbetrieb und Tickets vorab prüfen."
      },
      "mapquery": "Ovindoli – Monte Magnola, Via Monte Magnola · Ovindoli (AQ), Italia"
    }
  ],
  "summer": [
    {
      "name": "Campo Imperatore",
      "address": "Altopiano del Gran Sasso · L’Aquila (AQ)",
      "url": "https://www.italia.it/it/abruzzo/gran-sasso",
      "desc": {
        "it": "Vasti prati in quota e panorami sul massiccio, il cosiddetto Piccolo Tibet. Ideale per una giornata panoramica; accesso e strade dipendono dalle condizioni.",
        "en": "High meadows and massif views, the so-called Little Tibet. A scenic day out; access and roads depend on conditions.",
        "fr": "Grands alpages et panoramas sur le massif, le « Petit Tibet ». Une sortie panoramique ; accès et routes selon les conditions.",
        "es": "Praderas de altura y vistas del macizo, el llamado Pequeño Tíbet. Una salida panorámica; accesos y carreteras según las condiciones.",
        "de": "Weite Hochweiden und Bergpanoramen, das sogenannte Kleine Tibet. Ein landschaftlicher Ausflug; Zufahrt und Straßenlage prüfen."
      },
      "mapquery": "Campo Imperatore, Altopiano del Gran Sasso · L’Aquila (AQ), Italia"
    },
    {
      "name": "Lago di Sinizzo",
      "address": "Località Lago di Sinizzo · San Demetrio ne’ Vestini (AQ)",
      "url": "https://www.visitsandemetrio.it/place/lago-di-sinizzo/",
      "desc": {
        "it": "Un piccolo lago sorgivo circondato dal verde, perfetto per una pausa nella natura e una passeggiata. Rispettate le regole locali.",
        "en": "A small spring-fed lake surrounded by greenery, ideal for a nature break and a stroll. Follow local rules.",
        "fr": "Un petit lac de source entouré de verdure, idéal pour une pause et une promenade. Respectez les règles locales.",
        "es": "Un pequeño lago de manantial rodeado de vegetación, ideal para descansar y pasear. Respetad las normas locales.",
        "de": "Ein kleiner Quellsee im Grünen, ideal für eine Pause in der Natur und einen Spaziergang. Örtliche Regeln beachten."
      },
      "mapquery": "Lago di Sinizzo, Località Lago di Sinizzo · San Demetrio ne’ Vestini (AQ), Italia"
    },
    {
      "name": "Rocca Calascio",
      "address": "Borgo di Calascio · Rocca Calascio (AQ)",
      "url": "https://www.gransassolagapark.it/iti_dettaglio.php?id_iti=2164",
      "desc": {
        "it": "Una fortezza in pietra tra i panorami più suggestivi d’Abruzzo, accanto alla chiesa di Santa Maria della Pietà. Verificate parcheggi, navette e accesso pedonale.",
        "en": "A stone fortress with outstanding Abruzzo views, beside Santa Maria della Pietà church. Check parking, shuttles and pedestrian access.",
        "fr": "Une forteresse en pierre aux panoramas remarquables, près de Santa Maria della Pietà. Vérifiez parkings, navettes et accès piéton.",
        "es": "Una fortaleza de piedra con vistas espectaculares, junto a Santa Maria della Pietà. Consultad aparcamientos, lanzaderas y acceso peatonal.",
        "de": "Eine steinerne Festung mit beeindruckenden Ausblicken neben Santa Maria della Pietà. Parkplätze, Shuttle und Fußweg prüfen."
      },
      "mapquery": "Rocca Calascio, Borgo di Calascio · Rocca Calascio (AQ), Italia"
    },
    {
      "name": "Parco Nazionale Gran Sasso e Monti della Laga",
      "address": "Gran Sasso · Abruzzo",
      "url": "https://www.gransassolagapark.it/",
      "desc": {
        "it": "Una grande area protetta con itinerari, natura e borghi. Scegliete un’escursione tra le proposte del Parco in base alle condizioni e alle vostre capacità.",
        "en": "A large protected area with trails, nature and villages. Choose a park itinerary suited to conditions and your experience.",
        "fr": "Un vaste espace protégé avec sentiers, nature et villages. Choisissez un itinéraire du parc adapté aux conditions et à votre expérience.",
        "es": "Una extensa zona protegida con senderos, naturaleza y pueblos. Elegid un itinerario del parque adecuado a las condiciones y experiencia.",
        "de": "Ein großes Schutzgebiet mit Natur, Wegen und Dörfern. Eine passende Route aus dem Parkangebot nach Bedingungen und Erfahrung wählen."
      },
      "mapquery": "Parco Nazionale Gran Sasso e Monti della Laga, Gran Sasso · Abruzzo, Italia"
    }
  ],
  "culture": [
    {
      "name": "L’Aquila · centro storico",
      "address": "Piazza Duomo · L’Aquila (AQ)",
      "url": "https://www.italia.it/it/abruzzo/l-aquila",
      "desc": {
        "it": "Da non perdere Piazza Duomo, la Basilica di Santa Maria di Collemaggio e la Fontana delle 99 Cannelle: tre tappe per scoprire la storia della città.",
        "en": "Don’t miss Piazza Duomo, the Basilica of Santa Maria di Collemaggio and the Fountain of the 99 Spouts: three highlights of the city’s history.",
        "fr": "Ne manquez pas Piazza Duomo, la basilique Santa Maria di Collemaggio et la fontaine des 99 Cannelles, trois étapes de l’histoire de la ville.",
        "es": "No os perdáis Piazza Duomo, la basílica de Santa Maria di Collemaggio y la Fuente de los 99 Caños: tres hitos históricos.",
        "de": "Piazza Duomo, die Basilika Santa Maria di Collemaggio und der Brunnen der 99 Wasserspeier sind drei besondere Stationen der Stadtgeschichte."
      },
      "mapquery": "L’Aquila · centro storico, Piazza Duomo · L’Aquila (AQ), Italia"
    },
    {
      "name": "Grotte di Stiffe",
      "address": "Stiffe · San Demetrio ne’ Vestini (AQ)",
      "url": "https://grottedistiffeofficial.it/informazioni/",
      "desc": {
        "it": "Una visita guidata nel mondo sotterraneo, tra acque e cascate. Prenotate in anticipo e verificate le condizioni di accesso: temperatura fresca e presenza di gradini.",
        "en": "A guided visit underground, with flowing water and waterfalls. Book ahead and check entry conditions: cool temperatures and steps.",
        "fr": "Une visite guidée sous terre, entre eaux et cascades. Réservez à l’avance et vérifiez les conditions d’accès : fraîcheur et marches.",
        "es": "Una visita guiada al mundo subterráneo, entre aguas y cascadas. Reservad antes y consultad las condiciones de acceso: frío y escalones.",
        "de": "Eine Führung unter Tage mit Wasserläufen und Wasserfällen. Vorab buchen und Zugangsvoraussetzungen prüfen: kühle Temperaturen und Stufen."
      },
      "mapquery": "Grotte di Stiffe, Stiffe · San Demetrio ne’ Vestini (AQ), Italia"
    },
    {
      "name": "Santa Maria ad Cryptas",
      "address": "Fossa (AQ)",
      "url": "https://comune.fossa.aq.it/luoghi/2413388/santa-maria-ad-cryptas",
      "desc": {
        "it": "Una chiesa medievale vicino al paese, celebre per i suoi cicli di affreschi. Informatevi presso il Comune sulle modalità di visita.",
        "en": "A medieval church near the village, known for its frescoes. Ask the municipality about visiting arrangements.",
        "fr": "Une église médiévale près du village, célèbre pour ses fresques. Renseignez-vous auprès de la commune pour la visite.",
        "es": "Una iglesia medieval cerca del pueblo, célebre por sus frescos. Consultad al ayuntamiento las modalidades de visita.",
        "de": "Eine mittelalterliche Kirche nahe dem Dorf, bekannt für ihre Fresken. Besuchsmöglichkeiten bei der Gemeinde erfragen."
      },
      "mapquery": "Santa Maria ad Cryptas, Fossa (AQ), Italia"
    },
    {
      "name": "Necropoli di Fossa",
      "address": "Fossa (AQ)",
      "url": "https://comune.fossa.aq.it/luoghi/2413447/necropoli-fossa",
      "desc": {
        "it": "Un sito archeologico dell’antico territorio vestino, noto per le sepolture monumentali. Chiedete informazioni al Comune (protocollo@comune.fossa.aq.it) almeno 72 ore prima; l’accesso non è garantito.",
        "en": "An archaeological site of the ancient Vestini area, known for monumental burials. Email the municipality (protocollo@comune.fossa.aq.it) at least 72 hours in advance; access is not guaranteed.",
        "fr": "Un site archéologique du territoire des anciens Vestins, connu pour ses sépultures monumentales. Écrivez à la commune (protocollo@comune.fossa.aq.it) au moins 72 heures à l’avance ; accès non garanti.",
        "es": "Un yacimiento del antiguo territorio de los vestinos, conocido por sus tumbas monumentales. Escribid al ayuntamiento (protocollo@comune.fossa.aq.it) al menos 72 horas antes; acceso no garantizado.",
        "de": "Eine archäologische Stätte der antiken Vestiner, bekannt für monumentale Gräber. Mindestens 72 Stunden vorher an die Gemeinde schreiben (protocollo@comune.fossa.aq.it); Zugang nicht garantiert."
      },
      "mapquery": "Necropoli di Fossa, Fossa (AQ), Italia"
    },
    {
      "name": "Santo Stefano di Sessanio",
      "address": "Centro storico · Santo Stefano di Sessanio (AQ)",
      "url": "https://www.gransassolagapark.it/iti_dettaglio.php?id_iti=2164",
      "desc": {
        "it": "Un borgo medievale in pietra, tra vicoli e botteghe. Cercate le specialità del territorio, come le lenticchie locali; in inverno verificate la viabilità.",
        "en": "A medieval stone village of narrow lanes and shops. Look for local specialities like lentils; check the roads in winter.",
        "fr": "Un village médiéval de pierre, entre ruelles et boutiques. Découvrez les spécialités locales, comme les lentilles ; vérifiez les routes en hiver.",
        "es": "Un pueblo medieval de piedra con callejones y tiendas. Buscad especialidades como las lentejas locales; consultad las carreteras en invierno.",
        "de": "Ein mittelalterliches Steindorf mit Gassen und Läden. Regionale Spezialitäten wie Linsen entdecken; im Winter Straßenlage prüfen."
      },
      "mapquery": "Santo Stefano di Sessanio, Centro storico · Santo Stefano di Sessanio (AQ), Italia"
    }
  ],
  "dining": [
    {
      "name": "Agriturismo Statale 17",
      "address": "Strada Statale 17, km 48 · Poggio Picenze (AQ)",
      "url": "https://www.agriturismostatale17.it",
      "phone": "+393455160661",
      "partner": true,
      "mapquery": "Agriturismo Statale 17 Strada Statale 17, km 48 · Poggio Picenze (AQ), Italia"
    },
    {
      "name": "LiberaMia · Wine, Book & Coffee",
      "address": "Via Scardassieri 42 · L’Aquila (AQ)",
      "url": "https://www.liberamiawinebookandcoffee.it",
      "phone": "+393383337524",
      "partner": true,
      "mapquery": "LiberaMia · Wine, Book & Coffee Via Scardassieri 42 · L’Aquila (AQ), Italia"
    },
    {
      "name": "Old City",
      "address": "Via dell’Aquila 16 · Monticchio (AQ)",
      "url": "https://pizzeriaoldcity.it",
      "phone": "",
      "partner": false,
      "mapquery": "Old City Via dell’Aquila 16 · Monticchio (AQ), Italia"
    },
    {
      "name": "La Radice",
      "address": "Via Fontamara 5 · Cavalletto d’Ocre (AQ)",
      "url": "https://www.laradice.com",
      "phone": "+390862751999",
      "partner": false,
      "mapquery": "La Radice Via Fontamara 5 · Cavalletto d’Ocre (AQ), Italia"
    },
    {
      "name": "Visconti Kitchen",
      "address": "Via dell’Indipendenza 2 · San Demetrio ne’ Vestini (AQ)",
      "url": "https://visconti-cookingexperience.com/kitchen/",
      "phone": "+393281511491",
      "partner": false,
      "mapquery": "Visconti Kitchen Via dell’Indipendenza 2 · San Demetrio ne’ Vestini (AQ), Italia"
    },
    {
      "name": "Mordi e Fuggi",
      "address": "Via dell’Indipendenza 51 · San Demetrio ne’ Vestini (AQ)",
      "url": "https://www.visitsandemetrio.it/place-categories/mangiare/?city=san-demetrio-ne-vestini",
      "phone": "+390862810172",
      "partner": false,
      "mapquery": "Mordi e Fuggi Via dell’Indipendenza 51 · San Demetrio ne’ Vestini (AQ), Italia"
    },
    {
      "name": "Trattoria Le Grotte",
      "address": "Via Castello 38 · Stiffe (AQ)",
      "url": "https://www.visitsandemetrio.it/place-categories/mangiare/?city=san-demetrio-ne-vestini",
      "phone": "+39086286414",
      "partner": false,
      "mapquery": "Trattoria Le Grotte Via Castello 38 · Stiffe (AQ), Italia"
    },
    {
      "name": "Al Chicchirichì",
      "address": "Via del Mulino · Stiffe (AQ)",
      "url": "https://www.parks.it/parco.sirente.velino/Eristoratore.php?progressivooperatore=11002",
      "phone": "+39086286135",
      "partner": false,
      "mapquery": "Al Chicchirichì Via del Mulino · Stiffe (AQ), Italia"
    }
  ],
  "text": {
    "it": [
      "Importante: arrivate dal Municipio",
      "Per raggiungere la casa, impostate «Municipio di Fossa» nel navigatore. Non inserite Via della Baronessa 5: il percorso suggerito può portarvi dalla parte sbagliata.",
      "La casa si trova subito dopo Piazza del Municipio. Parcheggiate sulla strada principale e seguite le istruzioni di accesso qui sotto.",
      "📍 Apri il punto di arrivo",
      "🍴 Consigli di zona",
      "Da scoprire nei dintorni",
      "Dove mangiare e bere",
      "Convenzione ospiti",
      "Prenotate specificando che soggiornate al B&B di Marco Ricci per usufruire della tariffa agevolata riservata ai nostri ospiti.",
      "Altri locali nei dintorni, senza convenzione.",
      "Chiama",
      "Indicazioni",
      "Sito",
      "Spesa e negozi · Bazzano",
      "Per la spesa e le necessità quotidiane, raggiungete la zona commerciale di Bazzano, vicino alla stazione ferroviaria: a pochi minuti in auto dall’appartamento trovate alimentari, ferramenta, bazar e altri negozi.",
      "📍 Raggiungi la zona commerciale",
      "Contattate sempre il locale per verificare apertura e disponibilità e prenotare."
    ],
    "en": [
      "Important: arrive via the Town Hall",
      "To reach the house, enter “Municipio di Fossa” in your navigation app. Do not enter Via della Baronessa 5: the suggested route may take you to the wrong side.",
      "The house is just beyond Piazza del Municipio. Park on the main road and follow the access instructions below.",
      "📍 Open the arrival point",
      "🍴 Local tips",
      "Explore the area",
      "Where to eat and drink",
      "Guest offer",
      "When booking, say that you are staying at “B&B di Marco Ricci” to receive the preferential rate for our guests.",
      "Other nearby places, without a guest offer.",
      "Call",
      "Directions",
      "Website",
      "Shopping · Bazzano",
      "For groceries and everyday essentials, head to the Bazzano shopping area near the railway station, a short drive from the apartment. You will find food shops, hardware stores, general stores and other shops.",
      "📍 Find the shopping area",
      "Always contact the venue to check opening times and availability and to book."
    ],
    "de": [
      "Wichtig: Anfahrt über das Rathaus",
      "Geben Sie im Navi „Municipio di Fossa“ ein. Geben Sie nicht Via della Baronessa 5 ein: Die vorgeschlagene Route kann auf die falsche Seite führen.",
      "Das Haus liegt direkt hinter der Piazza del Municipio. Parken Sie an der Hauptstraße und folgen Sie der Zugangsbeschreibung unten.",
      "📍 Ankunftspunkt öffnen",
      "🍴 Tipps für die Umgebung",
      "Die Umgebung entdecken",
      "Essen und Trinken",
      "Gästevorteil",
      "Geben Sie bei der Reservierung an, dass Sie im „B&B di Marco Ricci“ wohnen, um den Sondertarif für unsere Gäste zu erhalten.",
      "Weitere Lokale in der Umgebung ohne Gästevereinbarung.",
      "Anrufen",
      "Route",
      "Website",
      "Einkaufen · Bazzano",
      "Für Lebensmittel und den täglichen Bedarf fahren Sie zum Einkaufsgebiet Bazzano nahe dem Bahnhof, nur wenige Autominuten von der Wohnung entfernt. Dort finden Sie Lebensmittelgeschäfte, Eisenwarenläden, Gemischtwarenläden und weitere Geschäfte.",
      "📍 Zum Einkaufsgebiet",
      "Bitte kontaktieren Sie das Lokal, um Öffnungszeiten und Verfügbarkeit zu prüfen und zu reservieren."
    ],
    "fr": [
      "Important : arrivez par la mairie",
      "Pour rejoindre la maison, saisissez « Municipio di Fossa » dans votre GPS. Ne saisissez pas Via della Baronessa 5 : le trajet proposé peut vous conduire du mauvais côté.",
      "La maison se trouve juste après Piazza del Municipio. Garez-vous sur la route principale et suivez les indications d’accès ci-dessous.",
      "📍 Ouvrir le point d’arrivée",
      "🍴 Conseils locaux",
      "Découvrir les environs",
      "Où manger et boire",
      "Avantage voyageurs",
      "Lors de la réservation, précisez que vous séjournez au « B&B di Marco Ricci » pour bénéficier du tarif préférentiel réservé à nos voyageurs.",
      "Autres établissements à proximité, sans convention.",
      "Appeler",
      "Itinéraire",
      "Site",
      "Courses et commerces · Bazzano",
      "Pour vos courses, rendez-vous dans la zone commerciale de Bazzano, près de la gare, à quelques minutes en voiture de l’appartement : alimentation, quincaillerie, bazars et autres commerces.",
      "📍 Rejoindre la zone commerciale",
      "Contactez toujours l’établissement pour vérifier les horaires et les disponibilités et réserver."
    ],
    "es": [
      "Importante: llegad por el ayuntamiento",
      "Para llegar a la casa, introducid «Municipio di Fossa» en el navegador. No introduzcáis Via della Baronessa 5: la ruta sugerida puede llevaros al lado equivocado.",
      "La casa está justo después de Piazza del Municipio. Aparcad en la carretera principal y seguid las instrucciones de acceso de abajo.",
      "📍 Abrir el punto de llegada",
      "🍴 Consejos de la zona",
      "Descubrir los alrededores",
      "Dónde comer y beber",
      "Ventaja para huéspedes",
      "Al reservar, indicad que os alojáis en el «B&B di Marco Ricci» para obtener la tarifa especial para nuestros huéspedes.",
      "Otros locales cercanos, sin convenio.",
      "Llamar",
      "Cómo llegar",
      "Web",
      "Compras y tiendas · Bazzano",
      "Para la compra y las necesidades diarias, id a la zona comercial de Bazzano, cerca de la estación de tren, a pocos minutos en coche del apartamento. Encontraréis alimentación, ferreterías, bazares y otras tiendas.",
      "📍 Ir a la zona comercial",
      "Contactad siempre con el local para consultar horarios y disponibilidad y reservar."
    ]
  }
};
