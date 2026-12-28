/* ORLANDO 2027 · Datos normalizados v12.0 · actualización 28-dic-2026
   + Reservas confirmadas sin CTA duplicado, guía visual familiar y transporte solo Uber/bus Universal.
   + Orden por sectores y anclas festivas: EPCOT NYE, Epic 1/3-ene y USF/IoA 2-ene.
   + Grinchmas adelantado a 10:15; EPA Epic corregido con pruebas TouringPlans oct-2026.
   + Memory Maker confirmado en la cuenta de Ivan + ruta PhotoPass EPCOT para NYE.
   + Mr. & Mrs. Crab (Kirkman) en COMIDA/AHORRO/COMIDA_DIA.
   + COMPRAS_CERCANAS: 7 tiendas/servicios más cercanos al hotel (con distancias ≈ y Apple 1-ene).
   + UBICACIONES: dirección por restaurante/snack para buscar en Uber (copia visible en tarjeta).
   + 1-ene: almuerzo Mr. & Mrs. Crab (Kirkman) en lugar de Golden Corral.
   + FAMOSO: plato más famoso de cada local (63/63), visible en Comida, Café/Snacks y bloques de comida.
   Sin migraciones push/splice ni decisiones/reservas descartadas. */

const META = {
  "titulo": "Orlando 2027 · Familia 7 (+ abuelo: 8 personas del 31-dic al 3-ene)",
  "rango": "31 dic 2026 → 10 ene 2027 · llegada MCO 31-dic 13:15 · 11 ene vuelo de regreso sin actividad",
  "hotel": "Universal's Endless Summer Resort · Dockside Inn & Suites (7125 Universal Blvd) — Early Park Admission + buses incluidos a parques Universal; Uber para todos los demás traslados · sin auto",
  "clima": "Pronóstico Open-Meteo consultado 28-dic: NYE 18,5/7,8°C, 0 mm y 1% de probabilidad. 5-ene 7,8 mm/21%; 8-ene 7,8 mm/48%. Son previsiones, no observaciones en vivo.",
  "reglaOro": "Las niñas de 10 y 15 años pagan tarifa ADULTA en entradas Disney/Universal y en los restaurantes de este plan. Presupuestar 7 adultos; 8 cuando esté el abuelo.",
  "actualizacion": "28-dic-2026 · v12.0: 6 confirmaciones en 5 comidas identificadas en verde y sin botón de reservar · estados sin reserva/opcional · mayor contraste, iconos y etapa según hora · solo Uber + buses incluidos de Universal · Old Town 9-ene y NBA 5-ene verificados · pronóstico Open-Meteo actualizado · v11.9: rutas numeradas y colores por parque · v11.7: Memory Maker verificado"
};

const PARQUES = {
  "USF": "Universal Studios Florida",
  "IoA": "Islands of Adventure",
  "Epic": "Epic Universe",
  "Volcano": "Volcano Bay",
  "CityWalk": "Universal CityWalk",
  "MK": "Magic Kingdom",
  "EPCOT": "EPCOT",
  "HS": "Hollywood Studios",
  "AK": "Animal Kingdom",
  "Springs": "Disney Springs",
  "SeaWorld": "SeaWorld",
  "Otros": "Fuera de parques"
};

const FUENTES = [
  {
    "name": "Disney · My Plans de Ivan: boletos y Memory Maker",
    "date": "28-dic-2026",
    "type": "Oficial",
    "scope": "Cuenta autenticada: 8 boletos EPCOT válidos 31-dic-2026; Memory Maker asignado a Ivan, confirmación ZDSC26078490",
    "url": "https://disneyworld.disney.go.com/es-co/plan/tickets"
  },
  {
    "name": "Disney · catálogo oficial de Fotografía en EPCOT",
    "date": "28-dic-2026",
    "type": "Oficial",
    "scope": "Puntos publicados: Spaceship Earth, Inspiration Garden, Dreamers Point, Remy, pabellones y Magic Shots; disponibilidad diaria variable",
    "url": "https://disneyworld.disney.go.com/es-co/photography/"
  },
  {
    "name": "Disney · PhotoPass: vinculación y Magic Shots",
    "date": "28-dic-2026",
    "type": "Oficial",
    "scope": "MagicBand, Disney MagicMobile, tarjeta de entrada o tarjeta PhotoPass; Tiny World y Super Zoom en Spaceship Earth",
    "url": "https://disneyworld.disney.go.com/es-co/guest-services/photo-pass-service/"
  },
  {
    "name": "Disney · Memory Maker: vencimiento de fotos",
    "date": "28-dic-2026",
    "type": "Oficial",
    "scope": "Fotos vencen 45 días después de tomarlas; posible extensión única de 15 días desde la galería",
    "url": "https://disneyworld.disney.go.com/es-co/faq/photopass/photo-availability-period/"
  },
  {
    "name": "Disney · Memory Maker: período de uso y grupo",
    "date": "28-dic-2026",
    "type": "Oficial",
    "scope": "Primera descarga/canje inicia 30 días para capturar más; fotos compartidas de hasta 25 Familiares y Amigos",
    "url": "https://disneyworld.disney.go.com/es-co/faq/photopass/family-friends-photo-downloading/"
  },
  {
    "name": "Universal · calendario oficial de parques",
    "date": "27-dic-2026",
    "type": "Oficial",
    "scope": "Horarios, EPA y cierres temporales 31-dic → 11-ene",
    "url": "https://www.universalorlando.com/web/en/us/plan-your-visit/hours-information/park-hours"
  },
  {
    "name": "Disney · calendario EPCOT 31-dic",
    "date": "27-dic-2026",
    "type": "Oficial",
    "scope": "EPCOT 9:00–1:00 · Luminous 18:30 · Cheers 23:54",
    "url": "https://disneyworld.disney.go.com/calendars/day/2026-12-31/#/epcot/"
  },
  {
    "name": "WDW Info · programación NYE EPCOT",
    "date": "27-dic-2026",
    "type": "Secundaria",
    "scope": "Fiestas 19:00–1:00; complementa el calendario Disney",
    "url": "https://www.wdwinfo.com/walt-disney-world/epcot-new-years-eve-2026-entertainment-schedule-released/"
  },
  {
    "name": "Universal · Holidays y showtimes",
    "date": "27-dic-2026",
    "type": "Oficial",
    "scope": "Temporada 14-nov → 3-ene · Grinchmas y Macy's 2-ene",
    "url": "https://www.universalorlando.com/web/en/us/things-to-do/events/holidays-at-universal"
  },
  {
    "name": "TouringPlans · Holidays at Universal Orlando 2026",
    "date": "28-dic-2026",
    "type": "Secundaria",
    "scope": "Guía actualizada 14-nov-2026: eventos incluidos hasta 3-ene; Grinchmas temprano y márgenes de llegada; Macy's, Celestina, Frog Choir, Hogwarts al anochecer, Tribute Store y CityWalk",
    "url": "https://touringplans.com/blog/getting-to-know-holidays-at-universal-orlando/"
  },
  {
    "name": "TouringPlans · Epic Universe Rope Drop Guide",
    "date": "28-dic-2026",
    "type": "Secundaria",
    "scope": "Prueba 29-oct-2026: llegar 45–90 min antes de EPA; Mine-Cart→Ministry si se está al frente, invertir si no; lista EPA variable y verificación del pase",
    "url": "https://www.touringplans.com/blog/2026/10/29/epic-universe-rope-drop-guide/"
  },
  {
    "name": "TouringPlans · decoración navideña 2026 en Universal",
    "date": "28-dic-2026",
    "type": "Secundaria",
    "scope": "Reporte 19-dic-2026: árboles de Celestial Park, figuras Mario/Luigi, detalles Snoggletog, luces de Ministry, Tribute Store y nuevo globo de Earl",
    "url": "https://touringplans.com/blog/the-saturday-six-looks-at-the-holiday-season-at-universal-orlando/"
  },
  {
    "name": "Disney Tourist Blog · EPCOT New Year's Eve",
    "date": "28-dic-2026",
    "type": "Secundaria",
    "scope": "Reporte actualizado 26-dic-2026: priorizar ambiente sobre filas, Cheers ≈8 min, posición sin acampar, dragón/fuego en China y salida lenta tras medianoche",
    "url": "https://www.disneytouristblog.com/epcot-new-years-eve/"
  },
  {
    "name": "TouringPlans · Guía NYE Walt Disney World 2026",
    "date": "28-dic-2026",
    "type": "Secundaria",
    "scope": "Programación 31-dic: fiestas EPCOT 19:00–1:00 incluidas con entrada, foto 2027, Goofy Santa y recomendación de llegar temprano",
    "url": "https://www.touringplans.com/blog/guide-to-new-years-eve-at-walt-disney-world/"
  },
  {
    "name": "Reddit r/UniversalOrlando · día festivo centrado en Harry Potter",
    "date": "28-dic-2026",
    "type": "Experiencia",
    "scope": "Experiencia individual 13-dic-2025 consultada en archivo público: Hogsmeade→Seuss→tren→Diagon→USF; demuestra que shows/decoración llenan el día y que desfile y castillo compiten por la noche",
    "url": "https://www.reddit.com/r/UniversalOrlando/comments/1plnb86/how_we_spent_our_day_at_ioa_us_unable_to_do_rides/"
  },
  {
    "name": "Reddit r/WaltDisneyWorld · New Years Eve at EPCOT",
    "date": "28-dic-2026",
    "type": "Experiencia",
    "scope": "Experiencias individuales consultadas en archivo público: congestión al caminar entre países y salidas; se usan como advertencia, no como horarios ni reglas oficiales",
    "url": "https://www.reddit.com/r/WaltDisneyWorld/comments/13qn6tz/new_years_eve_at_epcot/"
  },
  {
    "name": "Universal · menús",
    "date": "27-dic-2026",
    "type": "Oficial",
    "scope": "Mythos, Bigfire, The Palm, Broomsticks, Today Cafe; Epic sin precios",
    "url": "https://www.universalorlando.com/web/en/us/plan-your-visit/dining-experiences/reservations"
  },
  {
    "name": "Disney · La Crêperie de Paris",
    "date": "27-dic-2026",
    "type": "Oficial",
    "scope": "Rango $15–34.99 y advertencia de acceso al parque",
    "url": "https://disneyworld.disney.go.com/dining/epcot/creperie-de-paris/"
  },
  {
    "name": "Universal · ofertas",
    "date": "27-dic-2026",
    "type": "Oficial",
    "scope": "25% Dockside desde 3-ene · reglas Annual/Seasonal Pass Epic",
    "url": "https://www.universalorlando.com/web/en/us/tickets-packages/deals-specials"
  },
  {
    "name": "Disney · ofertas 2027",
    "date": "27-dic-2026",
    "type": "Oficial",
    "scope": "4-Day 4-Park desde $540; no aplicado al plan",
    "url": "https://disneyworld.disney.go.com/es-co/special-offers/2027-latam-four-park-magic-ticket-offer/"
  },
  {
    "name": "SeaWorld · entradas y eventos",
    "date": "27-dic-2026",
    "type": "Oficial",
    "scope": "Single-day $69.99 · Fun Card $104.99 · Three Kings y Ocean Discovery",
    "url": "https://seaworld.com/orlando/tickets/"
  },
  {
    "name": "runDisney · Marathon Weekend",
    "date": "27-dic-2026",
    "type": "Oficial",
    "scope": "6–10 ene; inscripciones agotadas",
    "url": "https://www.rundisney.com/events/disneyworld/disneyworld-marathon-weekend/"
  },
  {
    "name": "Open-Meteo · pronóstico diario",
    "date": "28-dic-2026",
    "type": "Modelo",
    "scope": "Temperatura y precipitación del 31-dic al 11-ene; pronóstico consultado 28-dic, no observación en vivo",
    "url": "https://api.open-meteo.com/v1/forecast?latitude=28.3772&longitude=-81.5707&daily=temperature_2m_max,temperature_2m_min,precipitation_sum,precipitation_probability_max,sunrise,sunset&timezone=America%2FNew_York&start_date=2026-12-31&end_date=2027-01-11"
  },
  {
    "name": "Old Town Kissimmee · Classic Car Show & Cruise",
    "date": "28-dic-2026",
    "type": "Oficial",
    "scope": "Sábados: exposición desde 13:00 y desfile 20:30 · gratis para espectadores · vehículos anteriores a 1985",
    "url": "https://www.myoldtownusa.com/car-shows-events"
  },
  {
    "name": "Kia Center · Orlando Magic vs. Los Angeles Clippers",
    "date": "28-dic-2026",
    "type": "Oficial",
    "scope": "5-ene-2027 19:00 · puertas 18:00 · entradas a la venta · opción no comprada",
    "url": "https://www.kiacenter.com/events/detail/orlando-magic-vs-los-angeles-clippers-010527"
  },
  {
    "name": "My Disney Experience · App Store oficial",
    "date": "28-dic-2026",
    "type": "Oficial",
    "scope": "Patrones aplicados: My Day/Plans, qué sigue, mapas y filtros, reservas organizadas, esperas en vivo diferenciadas de estimaciones offline",
    "url": "https://apps.apple.com/us/app/my-disney-experience/id547436543"
  },
  {
    "name": "Mr. & Mrs. Crab · sede Kirkman y menú oficial",
    "date": "27-dic-2026",
    "type": "Oficial",
    "scope": "Horarios 12:00–22:00 Dom–Jue / 12:00–23:00 Vie–Sáb · menú con precios · almuerzo y happy hour",
    "url": "https://mmcseafood.com/orlando/"
  },
  {
    "name": "Mr. & Mrs. Crab · Our Menu (precios)",
    "date": "27-dic-2026",
    "type": "Oficial",
    "scope": "Chef's Pick S-1 a S-5, boil por libra, lunch 12:00–15:00 Lun–Vie; no festivos/eventos",
    "url": "https://mmcseafood.com/menu/"
  },
  {
    "name": "Mr. & Mrs. Crab · Specials y #CrabFam",
    "date": "27-dic-2026",
    "type": "Oficial",
    "scope": "Happy hour Dom–Jue 12:00–17:00 y 20:30–22:00 · semanal Lun–Mié · #CrabFam 10% bienvenida",
    "url": "https://mmcseafood.com/specials/"
  },
  {
    "name": "Trader Joe's · Dr. Phillips (horario festivo)",
    "date": "27-dic-2026",
    "type": "Oficial",
    "scope": "8323 Sand Lake Rd · Dom–Sáb 8 AM–9 PM · 31 dic cierra 17:00 · 1 ene CERRADO · reabre 2-ene",
    "url": "https://locations.traderjoes.com/fl/orlando/768/"
  },
  {
    "name": "Apple Florida Mall · horarios incl. 1-ene",
    "date": "27-dic-2026",
    "type": "Oficial",
    "scope": "8001 S Orange Blossom Trail · 1 ene 10:00–18:00 (horario especial oficial)",
    "url": "https://www.apple.com/retail/florida-mall/"
  },
  {
    "name": "Apple Millenia · horarios incl. 1-ene",
    "date": "27-dic-2026",
    "type": "Oficial",
    "scope": "4200 Conroy Rd · 1 ene 10:00–19:00 (horario especial oficial)",
    "url": "https://www.apple.com/retail/millenia/"
  },
  {
    "name": "Loews Hotels · Dockside Inn and Suites (hotel oficial)",
    "date": "27-dic-2026",
    "type": "Oficial",
    "scope": "7125 Universal Blvd · check-in 4 PM / check-out 11 AM · Wi-Fi gratis 4 dispositivos · Premium $14.95 · Sunset Lounge y Oasis Beach Bar · tienda en lobby · pizza a la habitación · buses incluidos de Universal a USF/IoA/Volcano Bay/CityWalk",
    "url": "https://www.loewshotels.com/dockside-inn-and-suites"
  },
  {
    "name": "Universal · Pier 8 Market y Starbucks de Dockside",
    "date": "27-dic-2026",
    "type": "Oficial",
    "scope": "Food court de 5 estaciones con barra de ensaladas + Grab & Go · Starbucks en el lobby · menú oficial enlazado",
    "url": "https://www.universalorlando.com/web/en/us/things-to-do/dining/pier-8-market"
  },
  {
    "name": "Universal · Dockside Inn and Suites (ficha oficial del hotel)",
    "date": "27-dic-2026",
    "type": "Oficial",
    "scope": "2 piscinas grandes + zona infantil + playas de arena · fitness gratis · game room (arcade) · Universal Studios Store en lobby · lavandería a monedas y con tarjeta · check-in 4 pm / check-out 11 am · teléfono (407) 503-8000 · reservas (888) 273-1311 · horarios de outlets: solo en la app (\"Download Mobile App\")",
    "url": "https://www.universalorlando.com/web/en/us/places-to-stay/universals-endless-summer-resort-dockside-inn-and-suites"
  },
  {
    "name": "Universal · API pública de hoteles UOR (Dockside)",
    "date": "27-dic-2026",
    "type": "Oficial",
    "scope": "Amenities: recepción 24 h, ATM, guarda de equipaje, lavandería onsite, cunas · Sunset Lounge: cócteles y cerveza artesanal · pool bars Oasis + Wave Maker's (21+) · Wave Maker's ☎ (407) 503-3463 · pizza delivery en horario limitado",
    "url": "https://api.universalparks.com/resort-areas/UOR/hotels"
  },
  {
    "name": "Orlando Informer · Dockside: horarios, bus incluido de Universal y Coca-Cola Freestyle",
    "date": "27-dic-2026",
    "type": "Secundaria",
    "scope": "Pier 8: desayuno 7:00–11:30 · comida/cena 11:30–23:00 · grab-n-go 7:00–23:00 · bus incluido de Universal cada 15 min (1 h antes de EPA → 2:00 AM) · Freestyle $19.99 (2 a $17.99 c/u) · días extra $12.99 · vasos de hotel solo válidos en el hotel",
    "url": "https://orlandoinformer.com/universal/endless-summer-resort-dockside-inn-and-suites-dining-lounges/"
  }
];

const DIAS = [
  {
    "date": "2026-12-31",
    "label": "Jue 31 dic",
    "crowd": 10,
    "theme": "🎆 NOCHEVIEJA · EPCOT (8 personas)",
    "parks": [
      "EPCOT"
    ],
    "hours": {
      "EPCOT": "9:00–1:00 · oficial Disney 27-dic"
    },
    "events": [
      "✈️ Vuelo confirmado por la familia: despegue 9:00 y llegada MCO 13:15; habitaciones 16:00 y salida a EPCOT 16:30.",
      "🎟️ Entradas EPCOT compradas para 8; no hay otro parque previsto hoy.",
      "Oficial Disney: EPCOT 9:00–1:00 · Luminous 18:30 · Cheers to the New Year 23:54.",
      "Fiestas y música 19:00–1:00 en World Celebration y World Showcase; ruta base Francia→Marruecos→Japón→Italia/America Gardens→China, sin intentar todas.",
      "Exclusivos de la noche: foto 2027 en World Celebration; Goofy Santa en Odyssey 11:30–15:15 y 16:10–18:30; PaJAMa Jam con countdowns familiares; dragón/fuego en China según programación."
    ],
    "warnings": [
      "🔒 CENA: La Crêperie de Paris, 2 mesas de 4 · Ivan 18:10 #356305081685 · Lina 18:20 #356305087171. Host 17:55 y pedir mesas adyacentes.",
      "Luminous 18:30 coincide con la cena y queda fuera del plan; el espectáculo protegido es Cheers 23:54.",
      "Una reserva de restaurante NO garantiza entrada ni reingreso por capacidad: entrar con margen y no salir del parque.",
      "Pronóstico 28-dic: 18,5/7,8°C y 1% de probabilidad de lluvia; capas ligeras y cortaviento para la espera nocturna."
    ],
    "transport": "MCO→Dockside y Dockside↔EPCOT: 2 Uber XL. Salida del aeropuerto 14:00–14:15; pedir los vehículos a EPCOT 16:15 para salir 16:30. Regreso también en 2 Uber XL.",
    "weather": {
      "hi": 18.5,
      "lo": 7.8,
      "hiF": 65,
      "loF": 46,
      "sr": "07:18",
      "ss": "17:40",
      "rain": "pronóstico diario Open-Meteo 28-dic",
      "mm": 0,
      "prob": 1
    },
    "options": [
      {
        "reco": true,
        "title": "Llegada + EPCOT + La Crêperie + medianoche",
        "summary": "Un solo parque, dos reservas adyacentes y Cheers to the New Year a las 23:54.",
        "steps": [
          "09:00 vuelo; 13:15 MCO; migración/equipaje con margen de 45–75 min.",
          "14:00–14:15 salida hacia Dockside en 2 Uber XL; check-in y Bell Services si las habitaciones no están listas.",
          "16:00 entrar a las habitaciones; aseo, cambio de ropa y baterías.",
          "16:30 salida a EPCOT; objetivo dentro 17:00–17:15.",
          "17:15–17:45 paseo corto hacia Francia; ninguna atracción que comprometa la cena.",
          "17:55 host stand; 18:10/18:20 La Crêperie en 2 mesas de 4 adyacentes.",
          "19:45 ruta base Francia→Marruecos→Japón→Italia/America Gardens→China, con paradas cortas. Variante: Silent DJ/Reino Unido o PaJAMa Jam sustituyendo Italia/China, nunca añadiéndolos todos.",
          "22:00–22:15 elegir posición disponible en el sector donde estén, siguiendo a Cast Members; baños antes y no regresar corriendo a Japón.",
          "23:54 Cheers to the New Year; tras medianoche seguir dentro hasta 00:45–1:00 y usar la última hora de fiestas antes de una salida lenta."
        ]
      }
    ]
  },
  {
    "date": "2027-01-01",
    "label": "Vie 1 ene",
    "crowd": 10,
    "theme": "😴 Año Nuevo · Mr. & Mrs. Crab + noche Epic (8)",
    "parks": [
      "Otros",
      "Epic"
    ],
    "hours": {
      "Epic": "9:00–22:00 · EPA 8:00"
    },
    "events": [
      "Recuperación + almuerzo Mr. & Mrs. Crab + Epic por la noche para 8.",
      "Epic oficial 9:00–22:00 · EPA 8:00; Holidays hasta 3-ene: árboles de Celestial Park, figuras Mario/Luigi, Snoggletog en Berk, luces de Ministry y decoración de Pizza Moon.",
      "Almuerzo walk-in Mr. & Mrs. Crab (Kirkman), 3875 S Kirkman Rd; horario regular publicado 12:00–22:00. El horario especial de Año Nuevo no está publicado.",
      "Golden Corral (5535 S Kirkman Rd) queda como opción alterna del día."
    ],
    "warnings": [
      "No convertir el día de recuperación en una jornada completa de colas.",
      "Mr. & Mrs. Crab: horario regular publicado 12:00–22:00; el horario especial y las promos de New Year's Day no están publicados. Golden Corral queda como alternativa, sin afirmar su horario festivo.",
      "Presupuesto Mr. & Mrs. Crab orientativo, no confirmado; bebidas y propina aparte."
    ],
    "transport": "Dockside↔Mr. & Mrs. Crab: 2 Uber. Dockside↔Epic: bus incluido de Universal; horario de referencia publicado hasta 2:00.",
    "weather": {
      "hi": 20.3,
      "lo": 9.9,
      "hiF": 69,
      "loF": 50,
      "sr": "07:18",
      "ss": "17:41",
      "rain": "pronóstico diario Open-Meteo 28-dic",
      "mm": 0,
      "prob": 1
    },
    "ocupacion": {
      "pct": 80,
      "rango": "72-88%",
      "porQue": "Modelo sobre el histórico 2022-26 (no hay aforos reales de 2027): el viernes 1 ene los colegios siguen en vacaciones y los parques amanecen llenos; Epic sube desde las 16:00 con el público de noche, y la mañana es para dormir tras NYE."
    },
    "options": [
      {
        "reco": true,
        "title": "Dormir + almuerzo walk-in + Epic de noche",
        "summary": "Día suave con siesta y Celestial Park iluminado.",
        "steps": [
          "Dormir y desayuno ligero en el hotel.",
          "12:30 almuerzo walk-in Mr. & Mrs. Crab Kirkman (3875 S Kirkman Rd), dentro de su horario regular 12:00–22:00; el horario especial del 1-ene no está publicado. Alternativa: Golden Corral.",
          "14:00 regreso y siesta real.",
          "16:30 bus incluido de Universal a Epic; ≈17:00 árboles de Celestial Park y fotos junto a Chronos/Luna/Cosmos.",
          "17:20 Nintendo: figuras Mario/Luigi y guirnaldas; 18:20 Snoggletog en Berk; 19:00 cena rápida en Spit Fyre Grill si está sirviendo (precios Epic estimados/no publicados); alternativa en Celestial Park.",
          "19:45 luces navideñas de Ministry; 20:25 Celestial Park iluminado y decoración de Pizza Moon; una atracción opcional solo con espera real ≤30 min.",
          "21:00 regreso temprano; el 2-ene comienza con EPA a las 8:00."
        ]
      }
    ]
  },
  {
    "date": "2027-01-02",
    "label": "Sáb 2 ene",
    "crowd": 9,
    "theme": "🌎 Universal clásicos: USF + IoA (8)",
    "parks": [
      "USF",
      "IoA"
    ],
    "hours": {
      "USF": "9:00–21:00",
      "IoA": "9:00–21:00 · EPA 8:00"
    },
    "events": [
      "USF e IoA 9:00–21:00 · EPA confirmado en IoA 8:00–9:00.",
      "Holidays oficial hasta 3-ene. Grinchmas 2-ene: 10:15, 11:15, 12:15, 13:15, 15:30, 16:30, 17:30, 18:30; se elige la primera función 10:15.",
      "Desfile Macy's 2-ene 17:30 (oficial) + Celestina en Diagon, Frog Choir navideño y The Magic of Christmas at Hogwarts Castle al anochecer; funciones variables sin hora inventada.",
      "USF: Tribute Store 2026 dedicada al centenario de Macy's, Earl the Squirrel y Blues Brothers navideños al pasar; no añadir todos como filas separadas.",
      "MYTHOS 13:00 para 8 · ID 639283096121236992.",
      "THE PALM 20:00 para 8 · OpenTable #2110135415."
    ],
    "warnings": [
      "Desayuno rápido en Dockside: la EPA de IoA empieza 8:00; Starbucks CityWalk solo sirve si se entra a las 9:00.",
      "Grinchmas elegido 10:15: fila 9:30 por crowd 9/10; show ≈30 min. Si se pierde, usar 11:15/12:15 solo si Mythos 13:00 sigue protegido; no asumir asiento.",
      "Hogwarts nocturno: funciones variables desde el anochecer hasta cierre; salir de Hogsmeade a más tardar 19:10. Si no encaja, omitir el castillo antes que The Palm.",
      "The Palm: llegar 19:45, dress code resort/business-casual; no-show $50/pp según confirmación.",
      "Mythos aplica 18% automático a grupos de 6+; política registrada en la confirmación activa."
    ],
    "transport": "Bus incluido Dockside→CityWalk/IoA: salir 7:15 para EPA 8:00. The Palm está en Hard Rock Hotel, 5–10 min a pie por el complejo Universal; regreso Hard Rock→Dockside en 2 Uber.",
    "weather": {
      "hi": 19.4,
      "lo": 10.1,
      "hiF": 67,
      "loF": 50,
      "sr": "07:18",
      "ss": "17:41",
      "rain": "pronóstico diario Open-Meteo 28-dic",
      "mm": 0,
      "prob": 2
    },
    "planB": "Si llueve: Grinchmas es techado y sigue siendo el ancla; Tribute Store, Forbidden Journey y restaurantes sirven de pausa. Macy's y el castillo pueden cancelarse por clima: no prometerlos ni retrasar The Palm esperando una reposición. Si el abuelo se cansa, dividir el grupo y descansar en Mythos/Hard Rock sin separarlo sin un adulto.",
    "ocupacion": {
      "pct": 88,
      "rango": "82-94%",
      "porQue": "Modelo sobre el histórico 2022-26 (sin aforos reales de 2027): el primer sábado de enero marca 85-93% en USF/IoA. Con 8 personas y un adulto mayor, la mañana fría (8:00-10:00) es la única ventana por debajo del 60%; el pico se absorbe sentado (shows + almuerzo largo)."
    },
    "estrategias": {
      "garantiza": {
        "desc": "EPA asegura las atracciones volátiles; Grinchmas 10:15, Mythos, Celestina/Frog Choir, Macy's, Hogwarts y The Palm son anclas. Bourne/Gringotts ceden si compiten.",
        "pasos": [
          {
            "h": "07:15-09:30",
            "occ": 50,
            "items": [
              "Desayuno Dockside, bus incluido de Universal 7:15 y EPA IoA 8:00",
              "Hagrid's primero y VelociCoaster después; salir hacia Seuss a las 9:30"
            ]
          },
          {
            "h": "09:30-12:50",
            "occ": 68,
            "items": [
              "Grinchmas 10:15 con 45 min de margen; decoración Seuss al salir",
              "Forbidden Journey o Spider-Man solo si la cola permite llegar a Mythos 12:50"
            ]
          },
          {
            "h": "12:50-16:30",
            "occ": 90,
            "items": [
              "Mythos 13:00; Frog Choir navideño en Hogsmeade y tren a USF si el pase lo permite",
              "Diagon: Celestina en función compatible + Tribute Store; posición Macy's 16:30"
            ]
          },
          {
            "h": "16:30-20:00",
            "occ": 93,
            "items": [
              "Macy's 17:30; después reingreso a pie a IoA para Hogwarts navideño si una función está en curso al llegar",
              "Salir de Hogsmeade a más tardar 19:10; The Palm host 19:45 y cena 20:00 para 8"
            ]
          }
        ]
      },
      "cantidad": {
        "desc": "Sumar atracciones cortas solo en los huecos: se mantienen Grinchmas 10:15, Mythos, Macy's, los shows navideños posibles y The Palm. El modo cantidad no convierte Macy's en opcional.",
        "pasos": [
          {
            "h": "07:15-09:30",
            "occ": 50,
            "items": [
              "EPA IoA: Hagrid's y VelociCoaster si operan; usar single rider solo si el grupo acepta separarse",
              "No superar las 9:30: la primera Grinchmas también es prioridad en este modo"
            ]
          },
          {
            "h": "09:30-12:50",
            "occ": 68,
            "items": [
              "Grinchmas 10:15; después elegir Forbidden Journey, Spider-Man o Kong, no los tres",
              "Baños y host Mythos 12:50; reserva 13:00 intacta"
            ]
          },
          {
            "h": "12:50-16:30",
            "occ": 90,
            "items": [
              "Tras Mythos: Frog Choir + tren; Diagon/Celestina y Tribute Store forman el bloque festivo",
              "Una atracción USF de espera <20 min solo si no desplaza esos anclas ni la posición Macy's 16:30"
            ]
          },
          {
            "h": "16:30-20:00",
            "occ": 93,
            "items": [
              "Macy's 17:30 completo; Hogwarts navideño solo si una función en curso permite salir 19:10",
              "Sin re-rides que comprometan The Palm 20:00; las cantidades se recuperan el 6 y 9"
            ]
          }
        ]
      }
    },
    "options": [
      {
        "reco": true,
        "title": "EPA IoA + Grinchmas 10:15 + Harry Potter navideño + Macy's + The Palm",
        "summary": "Festividades por sectores, dos headliners temprano y ambas reservas intactas; atracciones secundarias solo en huecos.",
        "steps": [
          "06:45 desayuno rápido Dockside o alimentos comprados; 07:15 bus incluido de Universal; 08:00 EPA IoA: Hagrid's y VelociCoaster según elegibilidad.",
          "09:30 fila Seuss; 10:15 Grinchmas; decoración/Whos al salir y una atracción compatible antes de Mythos.",
          "12:50 host Mythos; 13:00 almuerzo para 8; 14:15 Frog Choir navideño si una función está en curso al pasar; Mythos sigue protegido.",
          "15:10 Hogwarts Express a USF si el pase es park-to-park; Celestina, Diagon y Tribute Store sin añadir Bourne/Gringotts si retrasan la tarde.",
          "16:30 posición New York/Mummy para Macy's 17:30; alternativa tardía junto a Transformers.",
          "18:00 salida a pie por CityWalk y reingreso a IoA; Hogwarts navideño solo si una función está en curso al llegar; salida obligatoria de Hogsmeade 19:10.",
          "19:45 host The Palm; 20:00 cena para 8; bus incluido de Universal al hotel al terminar."
        ]
      }
    ]
  },
  {
    "date": "2027-01-03",
    "label": "Dom 3 ene",
    "crowd": 8,
    "theme": "🌌 Epic Universe día completo (8)",
    "parks": [
      "Epic"
    ],
    "hours": {
      "Epic": "10:00–21:00 · EPA 9:00"
    },
    "events": [
      "Epic oficial 10:00–21:00 · EPA 9:00.",
      "Último día de Holidays Universal: Snoggletog en Berk, decoración Nintendo, luces de Ministry y árboles de Celestial Park; nada de esto se pospone al 4-ene.",
      "THE BLUE DRAGON 19:00 para 8 · ID 639291479245311104."
    ],
    "warnings": [
      "EPA Epic 9:00 publicada. La elegibilidad individual y la lista de atracciones son variables; Ministry, Nintendo, Berk y Stardust figuraban en la prueba TouringPlans oct-2026, sin garantía de operación.",
      "Día cargado: fila de bus incluido de Universal ≈7:15 y turnstiles ≈7:30 para EPA 9:00; no llegar a las 8:15 esperando estar al frente.",
      "Blue Dragon exige entrada válida al parque y aplica 18% automático para grupos de 6+.",
      "El menú de Blue Dragon no publica precios: el presupuesto por persona es estimado."
    ],
    "transport": "Bus incluido Dockside↔Epic: fila ≈7:15 para llegar a turnstiles ≈7:30 (45–90 min antes de EPA 9:00 según prueba TouringPlans). Regreso en el mismo bus incluido.",
    "weather": {
      "hi": 20.7,
      "lo": 11.4,
      "hiF": 69,
      "loF": 53,
      "sr": "07:18",
      "ss": "17:42",
      "rain": "pronóstico diario Open-Meteo 28-dic",
      "mm": 0,
      "prob": 2
    },
    "planB": "Ajustar el día a clima, cierres y horarios oficiales; proteger siempre las reservas activas y el regreso al hotel.",
    "ocupacion": {
      "pct": 86,
      "rango": "78-93%",
      "porQue": "Modelo sobre el histórico 2022-26 (sin aforos reales de 2027): los domingos de la semana de Año Nuevo son el segundo pico de enero (80-90%) y Epic, por novedad, satura más que el promedio del resort; la hora de EPA es la única ventana por debajo del 55%."
    },
    "estrategias": {
      "garantiza": {
        "desc": "Atacar las colas costosas con EPA y dedicar el pico a decoración/shows. Mine-Cart/Ministry se ordenan por posición real; Snoggletog y Blue Dragon no se mueven.",
        "pasos": [
          {
            "h": "07:15-10:00",
            "occ": 50,
            "items": [
              "Fila bus incluido de Universal ≈7:15, turnstiles ≈7:30 y EPA 9:00; mostrar elegibilidad",
              "Si están al frente: Mine-Cart Madness→Battle at the Ministry; si no, invertir. Si una atracción no opera, sustituirla por otra del mismo sector sin mover reservas"
            ]
          },
          {
            "h": "10:00-14:00",
            "occ": 68,
            "items": [
              "Nintendo: figuras y guirnaldas si están de paso; no repetir si quedaron completas el 1-ene",
              "Berk: Snoggletog + The Untrainable Dragon en función compatible + almuerzo Spit Fyre"
            ]
          },
          {
            "h": "14:00-17:20",
            "occ": 88,
            "items": [
              "Le Cirque Arcanus, Monsters Unchained y pendientes cortos; evitar una sola fila de horas",
              "Stardust Racers solo si opera y encaja antes de la transición al anochecer"
            ]
          },
          {
            "h": "17:20-21:00",
            "occ": 93,
            "items": [
              "Celestial Park al anochecer; luces Ministry pendientes con salida 18:25 hacia cena",
              "Blue Dragon host 18:45/cena 19:00; cierre con árboles iluminados y Pizza Moon"
            ]
          }
        ]
      },
      "cantidad": {
        "desc": "Más atracciones cortas en los huecos, pero sin borrar el último Snoggletog ni la cena. EPA prioriza Mine-Cart/Ministry; Berk y Celestial son bloques fijos aunque no sumen rides.",
        "pasos": [
          {
            "h": "07:15-10:00",
            "occ": 50,
            "items": [
              "Llegada temprana y EPA: Mine-Cart→Ministry al frente; invertir si ya hay mucha gente",
              "Si alguna no opera: Mario Kart, Hiccup's o Stardust según lista y espera real, sin asumir Monsters en EPA"
            ]
          },
          {
            "h": "10:00-14:00",
            "occ": 68,
            "items": [
              "Nintendo: decoración + una espera corta; Berk: Snoggletog, show compatible y Spit Fyre",
              "Toothless solo si la familia lo elige sobre otra atracción: su fila puede consumir la ventana"
            ]
          },
          {
            "h": "14:00-17:20",
            "occ": 88,
            "items": [
              "Le Cirque Arcanus en el pico y luego Dark Universe/Nintendo por zonas con esperas <40 min",
              "Ministry solo si no se hizo en EPA; no reiniciar el día cruzando por una espera larga"
            ]
          },
          {
            "h": "17:20-21:00",
            "occ": 93,
            "items": [
              "Detener el recuento para árboles/luces del último día; host Blue Dragon 18:45",
              "Cena 19:00 y cierre Celestial; re-rides únicamente después si quedan tiempo y energía"
            ]
          }
        ]
      }
    },
    "options": [
      {
        "reco": true,
        "title": "Epic completo + último día Holidays + Blue Dragon",
        "summary": "EPA 9:00, mundos principales y cena confirmada para 8.",
        "steps": [
          "07:15 fila de bus incluido de Universal; ≈07:30 turnstiles; 09:00 EPA con lista y elegibilidad confirmadas.",
          "Al frente: Donkey Kong Mine-Cart Madness→Battle at the Ministry; si no, invertir. Sustituir según operación, sin asumir Monsters Unchained en EPA.",
          "10:00 detalles Nintendo de paso; 11:00 último Snoggletog en Berk + The Untrainable Dragon en función compatible + almuerzo Spit Fyre.",
          "Tarde: Le Cirque Arcanus y Dark Universe/Nintendo por zonas; Stardust Racers solo si opera y la espera encaja.",
          "17:20 árboles de Celestial Park; luces Ministry pendientes con salida 18:25 hacia la cena.",
          "18:45 llegada a The Blue Dragon; 19:00 cena para 8; cierre con árboles iluminados y decoración de Pizza Moon; bus incluido de Universal al hotel."
        ]
      }
    ]
  },
  {
    "date": "2027-01-04",
    "label": "Lun 4 ene",
    "crowd": 7,
    "theme": "🏨→🌆 Hotel relax + Disney Springs (7)",
    "parks": [
      "Springs"
    ],
    "hours": {},
    "events": [
      "Día de hotel + Disney Springs para 7; sin entrada de parque.",
      "Cena por reservar: Homecomin' o The Boathouse; no figura como reserva confirmada."
    ],
    "warnings": [
      "Reservar la cena solo cuando se confirme restaurante/hora; no hay confirmación cargada.",
      "runDisney comienza el 6-ene: hoy no hay cierres de carrera atribuibles al evento.",
      "Descanso real y traslado en 2 Uber; estacionamiento gratis solo si se usa auto."
    ],
    "transport": "🏨→Disney Springs: 2 Uber ≈ $15-20 por vehículo por trayecto (zona rideshare The Crossing). 🚌→Universal: bus incluido cada ~10-15 min si se elige parque al final del día.",
    "weather": {
      "hi": 23.5,
      "lo": 14.2,
      "hiF": 74,
      "loF": 58,
      "sr": "07:19",
      "ss": "17:43",
      "rain": "pronóstico diario Open-Meteo 28-dic",
      "mm": 0,
      "prob": 10
    },
    "planB": "La lluvia cae de madrugada y suele terminar antes del mediodía. Springs es mayormente al aire libre: si hay tormenta al anochecer, refugio en AMC / The World of Disney / Coca-Cola Store y cena larga. Si piden Universal: Bourne Stuntacular y Horror Make-Up son 100% techados.",
    "ocupacion": {
      "pct": 79,
      "rango": "73-85%",
      "porQue": "Lunes de la semana de Año Nuevo con los colegios aún en vacaciones: el histórico 2022-26 mantiene los parques Disney en 72-82% y Disney Springs lleno desde las 15:00 (cae 6-8 puntos sobre el fin de semana). Por eso hoy toca descanso + tarde-noche de Springs."
    },
    "options": [
      {
        "reco": true,
        "title": "Mañana de hotel + Disney Springs de tarde/noche",
        "summary": "Piscinas del Dockside por la mañana, siesta y Springs sin ticket: cena especial y shows gratis.",
        "steps": [
          "Dormir hasta que el cuerpo diga (tras NYE y la noche de Epic): desayuno en la habitación o Market & Grill",
          "09:30-13:00 piscinas y lazy river del Dockside (gratis para huéspedes): el descanso acuático oficial del viaje",
          "13:30 comida ligera en el hotel + siesta real de 90 min",
          "16:00 salida a DISNEY SPRINGS (entrada gratis): acts de calle, Waterside Stage, LEGO Store y World of Disney",
          "18:30 CENA para 7: HOMECOMIN' (el fried chicken más famoso de Disney, mesa con vista a la laguna) o THE BOATHOUSE (steaks, mariscos y amphicars sobre el agua) — PENDIENTE: completar reserva online antes del viaje",
          "20:30 Raglan Road: show irlandés EN VIVO gratis con la cena, o postre en Amorette's / Gideon's Bakehouse",
          "22:00 regreso al hotel: mañana empieza la tanda final de rides"
        ]
      },
      {
        "title": "Tarde de Universal con el pase ilimitado",
        "parks": [
          "USF",
          "IoA",
          "CityWalk"
        ],
        "summary": "Si el cuerpo pide rides: media jornada a costo $0 sin desmontar la mañana de piscina.",
        "vs": {
          "aFavor": [
            "Pase ilimitado: entrar desde las 15:00 cuesta $0 y llegan frescos de la mañana en el hotel",
            "CityWalk de noche: cena en Bigfire o Cowfish y paseo por la Promenade sin entrada",
            "Las colas del lunes bajan después de las 17:00 según el histórico de enero"
          ],
          "enContra": [
            "Pierden la noche de Disney Springs: entrada gratis + la mejor cena del tramo Disney (Homecomin'/Boathouse)",
            "Doble traslado con 7 personas y bolsas de compras encima",
            "Si compran en la tarde, la maleta del 5-ene se llena antes de tiempo"
          ],
          "cambiaSi": "Solo si amanecen inquietos por hacer rides o si la cena en Springs no consigue mesa para 7",
          "baseReco": "Tras cuatro días seguidos de parque (31-dic al 3-ene) el lunes está diseñado para bajar revoluciones: hotel por la mañana y Springs de noche dan descanso real sin gastar una entrada"
        },
        "steps": [
          "Dormir y piscina del Dockside hasta el almuerzo",
          "15:00 bus incluido de Universal a USF/IoA: re-rides de tus favoritas sin presión de cola",
          "17:30 Bourne Stuntacular + Diagon Alley de noche",
          "20:00 cena CityWalk (Bigfire o Cowfish) y regreso al hotel"
        ]
      }
    ]
  },
  {
    "date": "2027-01-05",
    "label": "Mar 5 ene",
    "crowd": 6,
    "theme": "🛍️ HARD DISCOUNT DAY",
    "parks": [],
    "hours": {},
    "events": [
      "Liquidaciones post-navidad en su punto MÁXIMO (markdowns extra sobre clearance)",
      "Martes = el día más vacío de los outlets"
    ],
    "warnings": [
      "El modelo del 28-dic proyecta 7,8 mm y 21% de probabilidad máxima. Es un pronóstico, no una observación en vivo; las compras son bajo techo.",
      "Si se confirma lluvia fuerte, intercambiar con el 6-ene: compras el 6 hasta las 19:00 y Bigfire a las 20:00; parques el 5.",
      "Los descuentos varían por tienda; SIMON+ no garantiza porcentaje ni acumulación con clearance."
    ],
    "transport": "Vineland, International Premium Outlets y Cafe Mineiro: 2 Uber en todos los traslados externos. Opción NBA en Kia Center: también 2 Uber; no se suma a IoA.",
    "weather": {
      "hi": 22.7,
      "lo": 17,
      "hiF": 73,
      "loF": 63,
      "sr": "07:19",
      "ss": "17:44",
      "rain": "pronóstico diario Open-Meteo 28-dic",
      "mm": 7.8,
      "prob": 21
    },
    "ocupacion": {
      "pct": 65,
      "rango": "58-72%",
      "porQue": "Martes = el día más vacío del viaje en el histórico 2022-26: outlets en ~65% de afluencia y parques Disney en su punto más bajo (58-66%), con los markdowns post-navidad en pico. Es el valle de ocupación de la semana: por eso hoy toca descanso y compras."
    },
    "options": [
      {
        "reco": true,
        "title": "Outlets full day (ver pestaña Compras)",
        "summary": "Vineland por la mañana (cerca de Disney), International Drive por la tarde.",
        "steps": [
          "9:30 Orlando Vineland Premium Outlets (Disney Character Warehouse PRIMERO, se llena)",
          "13:00 almuerzo: Bolay o Chipotle (proteína barata)",
          "15:00 Orlando International Premium Outlets (I-Drive)",
          "19:00 cena: Cafe Mineiro (rodizio brasileño, mejor proteína/$ de Orlando)",
          "Día de descanso físico perfecto a mitad del viaje"
        ]
      },
      {
        "title": "Universal a media jornada si piden rides",
        "parks": [
          "IoA",
          "CityWalk"
        ],
        "summary": "Si el martes amanece con ganas de parque: la tarde de Universal cuesta $0 con el pase ilimitado.",
        "vs": {
          "aFavor": [
            "Martes = jornada más floja de Universal (histórico de enero): colas bajas",
            "Pase ilimitado: media jornada a $0, sin gastar el día de outlets",
            "CityWalk de noche para cerrar el día sin prisa"
          ],
          "enContra": [
            "Pierden el pico de markdowns post-navidad: hoy es el día óptimo de outlets del viaje",
            "El Disney Character Warehouse se llena rápido: perder la mañana es perder el outlet",
            "Bolsas de compras + parque = traslados incómodos con 7 personas"
          ],
          "cambiaSi": "Solo si el mal tiempo o las ganas de rides imponen parque sobre compras, o si el 5-ene ya cubrieron todo el clearance",
          "baseReco": "El martes más vacío del viaje con pico de liquidaciones: outlets primero, y con pase ilimitado un parque siempre cabe en otro hueco de la semana"
        },
        "steps": [
          "Mañana de outlets como en el plan A",
          "16:00 bus incluido de Universal a IoA: Hagrid's o tu favorita con la cola de cierre",
          "Cena en CityWalk y regreso al hotel"
        ]
      }
    ]
  },
  {
    "date": "2027-01-06",
    "label": "Mié 6 ene",
    "crowd": 5,
    "theme": "🎢 Universal clásicos: USF + IoA sin prisa (7)",
    "parks": [
      "USF",
      "IoA"
    ],
    "hours": {
      "USF": "10:00–19:00",
      "IoA": "9:00–19:00 · EPA 8:00"
    },
    "events": [
      "USF 10:00–19:00 · IoA 9:00–19:00 con EPA 8:00.",
      "runDisney Marathon Weekend comienza hoy; la logística de carreras afecta Disney, no el bus incluido de Universal.",
      "BIGFIRE 20:00 para 7 · ID 639283093226406400.",
      "Holidays terminó el 3-ene: no hay Grinchmas ni desfile Macy's hoy."
    ],
    "warnings": [
      "Salir hacia CityWalk 19:35 para Bigfire 20:00; el parque cierra 19:00.",
      "Bigfire aplica 18% automático a grupos de 6+.",
      "Si el pase es Annual/Seasonal, Epic solo se usa con una reserva válida; en otro caso se mantiene USF/IoA."
    ],
    "transport": "🚌 Bus incluido del hotel a USF/IoA/CityWalk cada ~10-15 min: cero costo y cero surge con 7 personas. Para EPA: salida de referencia 45-60 min antes de abrir; alternativa Uber corto ≈$8-12.",
    "weather": {
      "hi": 25.8,
      "lo": 16.5,
      "hiF": 78,
      "loF": 62,
      "sr": "07:19",
      "ss": "17:44",
      "rain": "pronóstico diario Open-Meteo 28-dic",
      "mm": 0,
      "prob": 15
    },
    "planB": "La lluvia típica 09-14 cae justo en la franja de cruce de parques: Bourne Stuntacular, Horror Make-Up, Transformers y Mummy son indoor. Con tormenta eléctrica cierran Hulk/VelociCoaster → refugio en Three Broomsticks o almuerzo largo en Mythos; el Hogwarts Express opera bajo lluvia (vagón techado).",
    "ocupacion": {
      "pct": 62,
      "rango": "55-70%",
      "porQue": "Miércoles post-festivo con los colegios de vuelta: el histórico 2022-26 marca 58-66% en Universal, la tercera jornada más floja de la semana; con EPA la primera hora arranca en 45-55% y el pico 16:00-19:00 toca 70-75% en Hogsmeade."
    },
    "estrategias": {
      "garantiza": {
        "desc": "Garantiza Hagrid's y VelociCoaster —las colas más volátiles de Universal— con la hora de EPA/rope drop; el resto del día fluye entre shows techados y descansos.",
        "pasos": [
          {
            "h": "08:00-10:00",
            "occ": 45,
            "items": [
              "EPA/rope drop IoA: Hagrid's PRIMERO — sin la hora de ventaja rara vez baja de 60 min",
              "VelociCoaster enseguida: por debajo de 40 min solo en la primera hora"
            ]
          },
          {
            "h": "10:00-12:00",
            "occ": 68,
            "items": [
              "Forbidden Journey y Spider-Man (indoor): estrellas aseguradas con cola corta",
              "Diagon Alley: Escape from Gringotts antes de que inflen la fila del mediodía"
            ]
          },
          {
            "h": "12:00-16:00",
            "occ": 89,
            "items": [
              "Pico → almuerzo largo en Three Broomsticks o Mythos (asientos = descanso) mientras Hagrid's toca 70+ min",
              "Bourne Stuntacular + Horror Make-Up: shows techados con aire acondicionado"
            ]
          },
          {
            "h": "16:00-cierre",
            "occ": 93,
            "items": [
              "Re-ride de tu favorita en la última hora + Hogsmeade iluminado",
              "Salida sin presión: el pase ilimitado permite volver mañana sin gastar"
            ]
          }
        ]
      },
      "cantidad": {
        "desc": "Máximo recuento: lote frío en la primera hora, solo colas por debajo de 45 min y el pico entero en shows y comida. Toda cola de 60+ min se salta.",
        "pasos": [
          {
            "h": "08:00-10:00",
            "occ": 45,
            "items": [
              "Lote frío USF: Gringotts → Transformers → Mummy con colas casi nulas",
              "Si la segunda estrella queda por debajo de 30 min, encadenar una tercera"
            ]
          },
          {
            "h": "10:00-12:00",
            "occ": 68,
            "items": [
              "Cruce a IoA: Hulk, Spider-Man y Kong — todo indoor suma recuento sin cola larga",
              "Single rider en VelociCoaster si el grupo se divide para ganar tiempo"
            ]
          },
          {
            "h": "12:00-16:00",
            "occ": 89,
            "items": [
              "Pico → comida y teatros (Bourne + Horror Make-Up): aire, asiento y cero espera",
              "Seuss Landing y Jurassic a cola corta; Hagrid's solo si cede por debajo de 45 min"
            ]
          },
          {
            "h": "16:00-cierre",
            "occ": 93,
            "items": [
              "Última hora: re-rides rápidos de tus 2 favoritas y salida a cena o CityWalk"
            ]
          }
        ]
      }
    },
    "options": [
      {
        "reco": true,
        "title": "USF + IoA sin programación navideña + Bigfire",
        "summary": "EPA en IoA, atracciones vigentes y cena confirmada en CityWalk.",
        "steps": [
          "08:00 EPA IoA: Hagrid's y VelociCoaster.",
          "Mañana: Forbidden Journey, Spider-Man y Kong; Jurassic Park River Adventure está cerrado hasta 27-ene.",
          "Almuerzo en Three Broomsticks: Great Feast $74.99 para 4.",
          "Hogwarts Express a USF si el pase es park-to-park; Bourne Stuntacular y Diagon Alley.",
          "18:45 salida hacia CityWalk; cierre de parques 19:00.",
          "20:00 Bigfire para 7; 18% automático para el grupo."
        ]
      },
      {
        "title": "Epic Universe a media jornada",
        "parks": [
          "Epic"
        ],
        "summary": "Si piden el parque nuevo otra vez: la tarde en Epic cuesta $0 con el pase ilimitado.",
        "vs": {
          "aFavor": [
            "Pase ilimitado: media jornada en Epic cuesta $0 de entrada",
            "Battle at the Ministry a la tarde suele bajar respecto al mediodía; la espera de la guía es estimada, no en vivo",
            "Celestial Park de noche es el mejor espectáculo gratis del viaje"
          ],
          "enContra": [
            "Pierden la jornada completa USF+IoA en el día más flojo de la semana (histórico)",
            "La tarde sola no cubre Nintendo + Ministerio + Berk: menos rides que el día completo",
            "Desplazamiento extra hotel ↔ Epic con 7 personas y la cena de CityWalk perdida"
          ],
          "cambiaSi": "Solo si el 3-ene les quedó Epic corto o si piden expresamente segunda vuelta al parque nuevo",
          "baseReco": "El miércoles es el día más flojo de Universal (histórico) y USF+IoA completos aprovechan mejor la semana: Epic ya tiene su día completo el jueves 7"
        },
        "steps": [
          "15:00 bus incluido de Universal a Epic: Nintendo World con la cola de la tarde",
          "Battle at the Ministry o Stardust Racers según lo que haya quedado corto",
          "Cena ligera en The Oak & Star Tavern y cierre en Celestial Park iluminado"
        ]
      }
    ]
  },
  {
    "date": "2027-01-07",
    "label": "Jue 7 ene",
    "crowd": 6,
    "theme": "🌌 Epic Universe · segunda vuelta (7)",
    "parks": [
      "Epic"
    ],
    "hours": {
      "Epic": "10:00–21:00 · EPA 9:00"
    },
    "events": [
      "Epic 10:00–21:00 · EPA 9:00; segunda jornada completa para pendientes.",
      "runDisney 5K hoy en Disney; no se prevé asistir.",
      "Si el pase es Annual/Seasonal, Epic requiere reserva desde 4-ene; límite 2 activas por pasajero."
    ],
    "warnings": [
      "Acceso a Epic condicionado al tipo de entrada y, para Annual/Seasonal, a una reserva válida.",
      "Cena rápida flexible; The Blue Dragon ya se utiliza el 3-ene y no hay otra reserva cargada para hoy."
    ],
    "transport": "🚌 Bus incluido del hotel a Epic Universe (~10 min): cero costo de transporte. Regreso en el mismo bus incluido o en Uber corto ≈$10-15.",
    "weather": {
      "hi": 25.5,
      "lo": 17.1,
      "hiF": 78,
      "loF": 63,
      "sr": "07:19",
      "ss": "17:45",
      "rain": "pronóstico diario Open-Meteo 28-dic",
      "mm": 0,
      "prob": 21
    },
    "planB": "Ajustar el día a clima, cierres y horarios oficiales; proteger siempre las reservas activas y el regreso al hotel.",
    "ocupacion": {
      "pct": 63,
      "rango": "56-70%",
      "porQue": "Jueves con los colegios de vuelta: el histórico 2022-26 marca 58-66% en Universal + el techo de novedad de Epic (Ministry toca 60-90 min casi todos los días). El jueves es el segundo mejor día de la semana para el parque nuevo, después del miércoles."
    },
    "estrategias": {
      "garantiza": {
        "desc": "Usar la lista EPA real para Mine-Cart Madness y Battle at the Ministry, las dos colas más costosas en la prueba TouringPlans oct-2026; Mario Kart queda después según espera.",
        "pasos": [
          {
            "h": "08:00-10:00",
            "occ": 50,
            "items": [
              "EPA publicada 9:00; estar en turnstiles 45–60 min antes. Ministry figuraba en la prueba oct-2026; la lista es variable",
              "Al frente: Mine-Cart Madness→Battle at the Ministry; si no, invertir. Mario Kart/Monsters después según lista y cola real"
            ]
          },
          {
            "h": "10:00-12:00",
            "occ": 68,
            "items": [
              "Isle of Berk: Hiccup's Wing Gliders y Dragon Racer si están por debajo de 40 min",
              "Le Cirque Arcanus (show techado): descanso sentado en pleno pico"
            ]
          },
          {
            "h": "12:00-16:00",
            "occ": 88,
            "items": [
              "Pico → almuerzo BBQ en The Oak & Star Tavern (música en vivo, sin reserva)",
              "Dark Universe y re-rides de Nintendo en su franja menos cargada"
            ]
          },
          {
            "h": "16:00-cierre",
            "occ": 94,
            "items": [
              "Última hora: pendientes del 3-ene + Stardust Racers nocturno"
            ]
          }
        ]
      },
      "cantidad": {
        "desc": "Máximo recuento en Epic: lote frío por zonas, solo colas por debajo de 45 min y el pico entero en shows y comida. El Ministerio se salta activamente en su pico.",
        "pasos": [
          {
            "h": "08:00-10:00",
            "occ": 50,
            "items": [
              "EPA confirmada: Mine-Cart/Ministry según posición; alternativas Yoshi's o Stardust si figuran y tienen cola corta",
              "Sin EPA: Curse of the Werewolf→Stardust Racers→Hiccup's Wing Gliders según prueba TouringPlans; Monsters cuando ceda"
            ]
          },
          {
            "h": "10:00-12:00",
            "occ": 68,
            "items": [
              "Isle of Berk completo: Hiccup's Wing Gliders y Fjord por debajo de 40 min",
              "Mario Kart si cede por debajo de 40 min; si no, se salta sin culpa"
            ]
          },
          {
            "h": "12:00-16:00",
            "occ": 88,
            "items": [
              "Pico → shows y comida: Le Cirque Arcanus + Untrainable Dragon (aire y asiento)",
              "Ministry solo si cede por debajo de 50 min; si no, queda para el cierre"
            ]
          },
          {
            "h": "16:00-cierre",
            "occ": 94,
            "items": [
              "Última ronda: pendientes + re-rides rápidos → salida a cena"
            ]
          }
        ]
      }
    },
    "options": [
      {
        "reco": true,
        "title": "Epic Universe segunda vuelta completa",
        "summary": "Rescatar pendientes del domingo3 + lo que haya nuevo: el parque más reciente merece dos días.",
        "steps": [
          "EPA/rope drop con la estrategia del día: pendientes primero",
          "Si el 3-ene se quedó Battle at the Ministry: intentarlo en la primera hora",
          "ALMUERZO: Spit Fyre Grill (costillas con vista al show de dragones) o repetir The Oak & Star Tavern",
          "Tarde: Nintendo World y Dark Universe a tu ritmo + shows teatrales",
          "Noche: Celestial Park iluminado + Stardust Racers y bus incluido de Universal al hotel"
        ]
      },
      {
        "title": "Disney Springs día completo (entrada gratis)",
        "parks": [
          "Springs"
        ],
        "summary": "Si piden una dosis de Disney sin comprar nada: el jueves es el día más tranquilo de Springs en la semana.",
        "vs": {
          "aFavor": [
            "Entrada GRATIS sin comprar nada: el único plan Disney que queda aparte del 31-dic",
            "Jueves más tranquilo que el lunes: paseo de orilla, tiendas y shows en vivo sin empuje",
            "Raglan Road con show irlandés en vivo + cena (reserva de 60 días vía OpenTable)"
          ],
          "enContra": [
            "Dejan Epic con un solo día completo esta semana (el parque nuevo merece dos)",
            "No es día de atracciones: tiendas, comida y paseo — los rides se quedan en casa",
            "Podrían repetir IoA gratis otro día con el pase: Springs no es exclusivo de hoy"
          ],
          "cambiaSi": "Si el 3-ene dejó pendientes concretos en Epic (Ministry, Nintendo, Blue Dragon) o si la familia pide a gritos una dosis Disney",
          "baseReco": "Epic es la novedad del viaje y el jueves es su segundo mejor día (histórico): dos días completos justifican el pase ilimitado; Disney Springs ya tuvo su noche el lunes y siempre cabe en una tarde suelta"
        },
        "steps": [
          "10:00 salida hacia Disney Springs en 2 Uber",
          "Mañana de tiendas: World of Disney, LEGO Store y Disney Store con calma",
          "13:00 almuerzo: The Polite Pig (BBQ, mejor proteína/$ de Springs) o Chicken Guy",
          "16:00 orilla del lago + Waterside Stage (shows en vivo gratis)",
          "19:00 cena en Raglan Road o The Boathouse (reservar con días)",
          "22:00 regreso al hotel"
        ]
      }
    ]
  },
  {
    "date": "2027-01-08",
    "label": "Vie 8 ene",
    "crowd": 6,
    "theme": "⚡ Islands of Adventure",
    "parks": [
      "IoA"
    ],
    "hours": {
      "IoA": "9:00–19:00 · EPA 8:00"
    },
    "events": [
      "IoA 9:00–19:00 · EPA 8:00; jornada para profundizar en el parque.",
      "runDisney 10K hoy (no medio maratón).",
      "Jurassic Park River Adventure figura cerrado hasta 27-ene-2027."
    ],
    "warnings": [
      "Cierre 19:00: adelantar almuerzo/cena y no planificar Hogsmeade hasta las 21:00.",
      "No incluir atracciones cerradas ni contar este día como primera visita a IoA."
    ],
    "transport": "🚌 Bus incluido del hotel a CityWalk/IoA (~10 min): cero costo. Para EPA: salida de referencia 45-60 min antes de abrir; alternativa Uber corto ≈$8-12.",
    "weather": {
      "hi": 21.5,
      "lo": 17.9,
      "hiF": 71,
      "loF": 64,
      "sr": "07:19",
      "ss": "17:46",
      "rain": "pronóstico diario Open-Meteo 28-dic",
      "mm": 7.8,
      "prob": 48
    },
    "planB": "Lluvia típica 14-18 h: adelantar Hagrid's/VelociCoaster a la mañana (como marca la estrategia) y meter Spider-Man, Forbidden Journey y Kong (indoor) en la tarde. Con tormenta eléctrica cierran Hulk/VelociCoaster: refugio en Three Broomsticks o Mythos. Rides acuáticos con frío + lluvia = hoy no.",
    "ocupacion": {
      "pct": 76,
      "rango": "68-84%",
      "porQue": "Modelo sobre el histórico 2022-26: los viernes de enero marcan 70-78% en Universal (7 puntos sobre el jueves) y con la temporada navideña ya cerrada no hay empuje extra; con EPA la primera hora arranca en 45-55% y el pico 16:00-19:00 toca 80-85% en Hogsmeade."
    },
    "estrategias": {
      "garantiza": {
        "desc": "Con EPA el viernes se decide en la primera hora: garantizas Hagrid's y VelociCoaster cuando el parque está al 45% y el resto del día fluye sin prisas de fila.",
        "pasos": [
          {
            "h": "08:00-10:00",
            "occ": 45,
            "items": [
              "EPA: Hagrid's PRIMERO con la hora de ventaja (después rara vez baja de 60 min)",
              "Luego rope drop VelociCoaster mientras esté por debajo de 40 min"
            ]
          },
          {
            "h": "10:00-12:00",
            "occ": 68,
            "items": [
              "Forbidden Journey y Spider-Man (indoor): aseguras tus estrellas restantes con cola corta"
            ]
          },
          {
            "h": "12:00-16:00",
            "occ": 89,
            "items": [
              "Pico → almuerzo Three Broomsticks (interior, asientos = descanso) mientras Hulk está en 70+ min"
            ]
          },
          {
            "h": "16:00-cierre",
            "occ": 93,
            "items": [
              "Re-ride de la estrella favorita + Hogsmeade de noche antes de cerrar"
            ]
          }
        ]
      },
      "cantidad": {
        "desc": "Si el objetivo es cantidad, la regla es clara: solo rides con cola corta. Una cola de 60+ min se salta aunque sea estrella; hoy el recuento manda.",
        "pasos": [
          {
            "h": "08:00-10:00",
            "occ": 45,
            "items": [
              "Lote frío: VelociCoaster (single rider si se divide el grupo) + Hulk: 2 thrill en la primera hora"
            ]
          },
          {
            "h": "10:00-12:00",
            "occ": 68,
            "items": [
              "Spider-Man, Kong y Jurassic: indoor y temáticos acumulando recuento mientras Hagrid's se infla"
            ]
          },
          {
            "h": "12:00-16:00",
            "occ": 89,
            "items": [
              "Pico → comida indoor y Seuss Landing: evitas activamente Hagrid's y VelociCoaster en su pico (80-120 min)"
            ]
          },
          {
            "h": "16:00-cierre",
            "occ": 93,
            "items": [
              "Última hora: Hagrid's solo si cede por debajo de 45 min; si no, re-rides rápidos de Spider-Man/Hulk"
            ]
          }
        ]
      }
    },
    "options": [
      {
        "reco": true,
        "title": "Islands of Adventure · jornada completa sin reservas",
        "summary": "El mejor parque para las edades 10-15: VelociCoaster, Hagrid's, Hulk.",
        "steps": [
          "08:00 EPA IoA: Hagrid's y VelociCoaster según elegibilidad.",
          "Forbidden Journey, Spider-Man y Kong; Jurassic Park River Adventure está cerrado.",
          "Almuerzo en Three Broomsticks: Great Feast $74.99 para 4 o platos individuales.",
          "Tarde de re-rides y Hogsmeade; cierre 19:00.",
          "Cena rápida sin reserva en Three Broomsticks, Leaky Cauldron o CityWalk."
        ]
      }
    ]
  },
  {
    "date": "2027-01-09",
    "label": "Sáb 9 ene",
    "crowd": 7,
    "theme": "🔄 Repetir favoritos",
    "parks": [
      "USF",
      "IoA"
    ],
    "hours": {
      "USF": "10:00–19:00",
      "IoA": "9:00–19:00 · EPA 8:00"
    },
    "events": [
      "USF 10:00–19:00 · IoA 9:00–19:00 con EPA 8:00.",
      "runDisney Half Marathon hoy; cierres viales de madrugada en zona Disney.",
      "Old Town Kissimmee 9-ene: Classic Car Show desde 13:00 y desfile 20:30, gratis para espectadores; programa semanal oficial sin excepción publicada."
    ],
    "warnings": [
      "Cierre 19:00: salida hacia Old Town 16:00 en 2 Uber; el desfile oficial comienza 20:30. Plan nocturno sujeto solo a la energía del grupo.",
      "Si se elige SeaWorld por Ocean Discovery Days (11:00–17:00), comprar entrada aparte y reorganizar el día."
    ],
    "transport": "Mañana Universal: bus incluido (cero costo). Old Town Kissimmee o Gatorland/airboat: 2 Uber en todos los traslados externos. Old Town: exposición 13:00 y desfile 20:30.",
    "weather": {
      "hi": 24.3,
      "lo": 15.7,
      "hiF": 76,
      "loF": 60,
      "sr": "07:19",
      "ss": "17:47",
      "rain": "pronóstico diario Open-Meteo 28-dic",
      "mm": 0,
      "prob": 27
    },
    "planB": "Old Town es al aire libre; el sustituto de lluvia ya definido es CityWalk techado (cine + cena). Refugios Universal: Bourne Stuntacular, Horror Make-Up, Mummy y Transformers (todo indoor).",
    "ocupacion": {
      "pct": 84,
      "rango": "78-90%",
      "porQue": "Sábado de repetir favoritos: histórico 2022-26 de 78-88% en Universal (más manejable que los Disney llenos con tu pase ilimitado). runDisney puede cerrar vías de madrugada y Old Town por la tarde queda al 55-65% de afluencia (gratis)."
    },
    "estrategias": {
      "garantiza": {
        "desc": "Repetir no es bajar el nivel: con pase ilimitado garantizas tu estrella pendiente en la primera hora (con EPA) y el resto del día va sin presión de fila.",
        "pasos": [
          {
            "h": "08:00-10:00",
            "occ": 55,
            "items": [
              "EPA publicada en IoA 8:00: tu estrella pendiente — Hagrid's o VelociCoaster — antes de la apertura general"
            ]
          },
          {
            "h": "10:00-13:00",
            "occ": 80,
            "items": [
              "Segunda estrella + Diagon Alley completo: Escape from Gringotts sin correr"
            ]
          },
          {
            "h": "13:00-15:00",
            "occ": 89,
            "items": [
              "Pico → Bourne Stuntacular y Horror Make-Up (teatro) + comida: descanso real sin colas"
            ]
          },
          {
            "h": "15:00-16:00",
            "occ": 92,
            "items": [
              "Re-ride final de la favorita → 16:00 salida a Old Town Kissimmee (car cruise gratis)"
            ]
          }
        ]
      },
      "cantidad": {
        "desc": "Máximo recuento con el pase: lote de rides en la primera hora, single rider donde aplica, picos con shows y toda cola de 60+ min se salta.",
        "pasos": [
          {
            "h": "08:00-10:00",
            "occ": 55,
            "items": [
              "EPA lote frío: Escape from Gringotts + Revenge of the Mummy (USF) o Hulk/Spider-Man (IoA) según el parque con EPA"
            ]
          },
          {
            "h": "10:00-13:00",
            "occ": 80,
            "items": [
              "Kong, Jurassic y Seuss Landing: todo lo que esté por debajo de 40 min suma al recuento"
            ]
          },
          {
            "h": "13:00-15:00",
            "occ": 89,
            "items": [
              "Pico → shows de teatro y comida: evitas activamente Hagrid's y VelociCoaster en su pico"
            ]
          },
          {
            "h": "15:00-16:00",
            "occ": 92,
            "items": [
              "Última vuelta: re-ride rápido de la mejor → 16:00 Old Town (gratis) o CityWalk de noche"
            ]
          }
        ]
      }
    },
    "options": [
      {
        "reco": true,
        "title": "Universal remix + Old Town",
        "summary": "Repetir lo mejor de Universal sin prisa + noche americana gratis.",
        "steps": [
          "Mañana: favoritas de USF/IoA (con pase ilimitado, entrar tarde sin culpa)",
          "Descanso de tarde en el hotel",
          "16:00 llegada a Old Town en 2 Uber: exposición de clásicos + tiendas; desfile oficial 20:30 (gratis)",
          "Cena en Old Town o regreso a CityWalk"
        ]
      },
      {
        "title": "Gatorland o airboat + outlets",
        "parks": [
          "Otros"
        ],
        "summary": "Mañana de naturaleza Florida (caimanes) + tarde de últimas compras.",
        "vs": {
          "aFavor": [
            "Naturaleza Florida real: caimanes y airboats",
            "Último día para outlets con calma",
            "Escapan de los parques llenos del sábado"
          ],
          "enContra": [
            "~$35 pp × 7 ≈ $245 de entradas frente a $0 con el pase ilimitado",
            "Pierden re-rides gratis de sus favoritas el penúltimo día",
            "Madrugada extra tras la semana más larga del viaje"
          ],
          "cambiaSi": "Si ya repitieron todo Universal, o si el safari de caimanes es sueño declarado de las niñas",
          "baseReco": "Con pase ilimitado repetir favoritas cuesta $0; el sábado en Universal es manejable y Old Town de noche es gratis"
        },
        "steps": [
          "9:00 Gatorland (~$35 pp) o Boggy Creek Airboat (~$35 pp)",
          "Tarde: outlets por lo que faltó comprar",
          "Cena temprano (mañana es el último día)"
        ]
      }
    ]
  },
  {
    "date": "2027-01-10",
    "label": "Dom 10 ene",
    "crowd": 6,
    "theme": "🎢 Último día · gran cierre",
    "parks": [
      "Epic",
      "IoA",
      "USF"
    ],
    "hours": {
      "USF": "10:00–19:00",
      "IoA": "9:00–19:00 · EPA 8:00",
      "Epic": "10:00–21:00 · EPA 9:00"
    },
    "events": [
      "Último día completo; votación Universal según cobertura del pase.",
      "USF 10:00–19:00 · IoA 9:00–19:00 · Epic 10:00–21:00.",
      "runDisney Marathon hoy; no planear conducción temprana por zona Disney.",
      "Ocean Discovery Days en SeaWorld 11:00–17:00 es opcional con entrada adicional."
    ],
    "warnings": [
      "Epic requiere reserva desde 4-ene para Annual/Seasonal Pass; si no está disponible, la votación se limita a USF/IoA.",
      "Maletas casi listas y regreso temprano; el vuelo es el 11-ene.",
      "La cena de despedida no está reservada y no se muestra como confirmada; cualquier elección requiere una reserva nueva."
    ],
    "transport": "Bus incluido de Universal según el parque votado; USF/IoA cierran 19:00 y Epic 21:00. Regreso temprano en el mismo bus para empacar.",
    "weather": {
      "hi": 24,
      "lo": 12.8,
      "hiF": 75,
      "loF": 55,
      "sr": "07:19",
      "ss": "17:47",
      "rain": "pronóstico diario Open-Meteo 28-dic",
      "mm": 0,
      "prob": 12
    },
    "planB": "Hacer los imprescindibles por la mañana y usar shows interiores durante la lluvia. Epic solo con entrada/reserva válida; en otro caso USF/IoA. Cenar antes del cierre del parque elegido.",
    "ocupacion": {
      "pct": 76,
      "rango": "68-84%",
      "porQue": "Domingo de cierre: histórico 2022-26 de 70-82% (el lunes la ocupación cae 12-15 puntos). runDisney maratón tiene cierres viales de madrugada; el plan ya evita desplazamientos tempranos por zona Disney."
    },
    "estrategias": {
      "garantiza": {
        "desc": "Gane quien gane la votación, la mañana se dedica a GARANTIZAR tu pendiente personal —la estrella que no hiciste o quieres repetir— y el resto va suave.",
        "pasos": [
          {
            "h": "08:00-10:00",
            "occ": 52,
            "items": [
              "EPA/rope drop de TU pendiente: la atracción estrella del parque votado, primero y sin cola",
              "Si la primera fue por debajo de 30 min, encadena la segunda estrella"
            ]
          },
          {
            "h": "10:00-13:00",
            "occ": 78,
            "items": [
              "Re-rides de tus 2-3 favoritas y fotos finales sin prisa"
            ]
          },
          {
            "h": "13:00-17:00",
            "occ": 88,
            "items": [
              "Pico → comida temprana y shows indoor: nadie se queda en fila larga el último día"
            ]
          },
          {
            "h": "17:00-cierre",
            "occ": 93,
            "items": [
              "Cena de despedida solo si está confirmada; si no, quick-service sin desplazamientos",
              "USF/IoA: salida antes de las 19:00 · Epic: antes de las 21:00; hotel para empacar"
            ]
          }
        ]
      },
      "cantidad": {
        "desc": "El último día se maximiza el recuento: lote de rides por zonas en la mañana fría, picos con shows y una última ronda de re-rides antes de empacar.",
        "pasos": [
          {
            "h": "08:00-10:00",
            "occ": 52,
            "items": [
              "Zona por zona empezando por la de menor cola: 3-4 rides cortos para encabezar el recuento"
            ]
          },
          {
            "h": "10:00-13:00",
            "occ": 78,
            "items": [
              "Siguiente zona: todo lo que esté por debajo de 40 min entra; lo que pase de 60 min se salta"
            ]
          },
          {
            "h": "13:00-17:00",
            "occ": 88,
            "items": [
              "Pico → shows y comida: el recuento no justifica 60 min de fila"
            ]
          },
          {
            "h": "17:00-cierre",
            "occ": 93,
            "items": [
              "Última ronda corta antes del cierre y cena sin reserva si no hay mesa confirmada",
              "USF/IoA: salida antes de las 19:00 · Epic: antes de las 21:00; empacar al llegar"
            ]
          }
        ]
      }
    },
    "options": [
      {
        "reco": true,
        "title": "El parque favorito de la familia (votación)",
        "summary": "Votación entre Epic, IoA o USF según cobertura del pase y cualquier reserva requerida.",
        "steps": [
          "Votación familiar la noche anterior; Epic solo con acceso/reserva confirmado si aplica.",
          "Re-rides y fotos finales antes del pico.",
          "Cena de despedida únicamente con mesa confirmada; alternativa quick-service en el parque elegido.",
          "USF/IoA: regreso tras cierre 19:00 · Epic: salida a más tardar 20:30 para empacar."
        ]
      },
      {
        "title": "Epic Universe · rescate de pendientes",
        "parks": [
          "Epic"
        ],
        "summary": "Si el 3 o el 7 dejaron pendientes: siempre cabe una vuelta más al parque nuevo.",
        "vs": {
          "aFavor": [
            "Rescatan Battle at the Ministry si el 3 o el 7 no alcanzaron",
            "Cierre del viaje con Celestial Park iluminado",
            "Segunda vuelta con menos cola a media jornada"
          ],
          "enContra": [
            "Pierden la VOTACIÓN familiar: cada uno repite su parque favorito",
            "Si el 7 fue completo, Epic será repetir en vez de descubrir",
            "Se van sin la cena especial de despedida del viaje"
          ],
          "cambiaSi": "Si se quedaron con pendientes concretos en Epic (Ministry, un show, una cena)",
          "baseReco": "El último día lo decide la familia: repetir el parque que amaron vale más que cualquier plan optimizado"
        },
        "steps": [
          "EPA 9:00 si está disponible y el acceso/reserva está confirmado.",
          "Pendientes de atracciones y souvenirs Harry Potter/Nintendo.",
          "Cena rápida y cierre en Celestial Park; salida a más tardar 20:30."
        ]
      }
    ]
  },
  {
    "date": "2027-01-11",
    "label": "Lun 11 ene",
    "crowd": 3,
    "theme": "✈️ VUELO · sin actividad",
    "parks": [],
    "hours": {},
    "events": [
      "Vuelo de regreso — día bloqueado por decisión familiar"
    ],
    "warnings": [
      "Salir hacia MCO 3–3,5 h antes del vuelo.",
      "Dockside→MCO únicamente en 2 Uber XL, con recogida 3–3,5 h antes del vuelo.",
      "Check-out y desayuno resueltos antes de pedir los vehículos."
    ],
    "transport": "Dockside→MCO en 2 Uber XL. Recogida 3–3,5 h antes del vuelo; no se contempla otro medio de transporte.",
    "weather": {
      "hi": 25.5,
      "lo": 17,
      "hiF": 78,
      "loF": 63,
      "sr": "07:19",
      "ss": "17:48",
      "rain": "pronóstico diario Open-Meteo 28-dic",
      "mm": 0,
      "prob": 16
    },
    "ocupacion": {
      "pct": 60,
      "rango": "50-72%",
      "porQue": "Salida: el pico histórico de MCO es 10:00-14:00 en lunes post-vacaciones (seguridad y vuelos domésticos al 80%+). Con recoger el hotel 3-3,5 h antes del vuelo evitan justo ese pico; la primera hora de la mañana está en el 50-60%."
    },
    "options": [
      {
        "reco": true,
        "title": "Solo logística",
        "summary": "Desayuno, check-out, aeropuerto.",
        "steps": [
          "Desayuno tranquilo y check-out 10:00–11:00.",
          "Maletas listas antes de pedir 2 Uber XL; recogida 3–3,5 h antes del vuelo.",
          "Salida de Dockside 3–3,5 h antes del vuelo.",
          "MCO con 3 h de margen."
        ]
      }
    ]
  }
];

/* v11.8 · Rutas festivas visibles en todos los modos: las reservas y los eventos
   irrepetibles son anclas; las atracciones se intercambian alrededor de ellos. */
const RUTAS_FESTIVAS = {
  "2026-12-31": {
    "titulo": "🎆 EPCOT · fiestas exclusivas sin cruzar el parque",
    "badge": "SOLO 31-DIC · entrada regular",
    "regla": "Cena y Cheers mandan. Elegir la ruta base de World Showcase O una variante; no intentar las ocho fiestas ni una atracción con espera larga. Los horarios se revalidan en My Disney Experience.",
    "sectores": [
      {"hora":"17:00–17:25", "zona":"World Celebration → Francia", "que":"Foto 2027 y Spaceship Earth solo sin fila. Goofy Santa en Odyssey figura hasta 18:30, pero se omite si hay espera. Salir hacia La Crêperie a tiempo."},
      {"hora":"17:50–19:40", "zona":"Francia · cena protegida", "que":"Host 17:55; Ivan 18:10 y Lina 18:20. Luminous 18:30 queda excluido por incompatibilidad real."},
      {"hora":"19:45–22:00", "zona":"Ruta base: Francia → Marruecos → Japón → Italia/America Gardens → China", "que":"Paradas cortas de ambiente y PhotoPass activo. Priorizar Japón, Italia y el dragón iluminado/fuego de China; elegir posición de fuegos en el sector disponible sin regresar corriendo a Japón."},
      {"hora":"Variante, NO adicional", "zona":"Reino Unido/Canadá o Imagination!", "que":"Si la familia prefiere Silent DJ + rock británico, sustituir Italia/China. Si prefiere personajes y countdowns familiares, elegir PaJAMa Jam y renunciar a China/Italia; así se evita un doble cruce."},
      {"hora":"22:15–00:00", "zona":"Laguna · Cheers 23:54", "que":"Baños antes, posición segura indicada por Cast Members y permanecer en ella. Cheers dura aproximadamente 8 minutos: no hace falta acampar toda la tarde."},
      {"hora":"00:00–1:00", "zona":"Fiestas + salida lenta", "que":"Aprovechar la última hora dentro de EPCOT y pedir transporte sin sumarse de inmediato a la avalancha de salida; mantener el punto de encuentro."}
    ],
    "base": "Base: programación oficial Disney; TouringPlans y Disney Tourist Blog para estrategia; Reddit solo como experiencia de congestión."
  },
  "2027-01-01": {
    "titulo": "🎄 Epic de noche · decoración por mundos",
    "badge": "HOLIDAYS HASTA 3-ENE",
    "regla": "Es recuperación, no maratón: cinco paradas festivas alrededor del eje Celestial Park y una sola atracción opcional con espera real ≤30 min. Si falta energía, proteger Nintendo, Snoggletog y Celestial Park nocturno.",
    "sectores": [
      {"hora":"17:00–17:20", "zona":"Celestial Park · entrada", "que":"Chronos, Luna Overlook y Cosmos Fountain con árboles antes del anochecer; fotos sin alejarse del eje central."},
      {"hora":"17:20–18:20", "zona":"SUPER NINTENDO WORLD", "que":"Figuras de nieve de Mario y Luigi en el portal, guirnaldas con bloques/estrellas/hongos y gráficos de copos en la iluminación. Atracción solo si no desplaza la ruta."},
      {"hora":"18:20–19:45", "zona":"Isle of Berk · Snoggletog + cena", "que":"Árboles, coronas de cuernos, detalles de manzanas junto a Spit Fyre y ambiente vikingo. Cena rápida en Spit Fyre Grill si está sirviendo al pasar; alternativa en Celestial Park sin desplazamiento extra."},
      {"hora":"19:45–20:25", "zona":"Ministry of Magic", "que":"Place Cachée y su paquete de luces navideñas ya de noche; paseo ambiental, sin añadir Ministry si la espera es larga."},
      {"hora":"20:25–21:00", "zona":"Celestial Park + Pizza Moon", "que":"Árboles iluminados y la decoración temática de Pizza Moon antes del bus incluido de Universal. No quedarse hasta el cierre si el grupo está agotado."}
    ],
    "base": "Base: fechas oficiales Universal + reporte fotográfico TouringPlans 19-dic-2026. La decoración es ambiente, no una función con asiento garantizado."
  },
  "2027-01-02": {
    "titulo": "🎄 USF + IoA · anclas festivas sin desvíos innecesarios",
    "badge": "PENÚLTIMO FIN DE SEMANA · crowd 9/10",
    "regla": "Hoy se sacrifican Bourne, Gringotts y re-rides si compiten con la ruta: se recuperan el 6 o 9; Grinchmas, Celestina, Frog Choir, Macy's y Hogwarts navideño terminan el 3-ene. Shows callejeros con horario variable; asientos/posiciones no están garantizados.",
    "sectores": [
      {"hora":"07:15–09:30", "zona":"IoA · EPA → Hogsmeade/Jurassic", "que":"bus incluido de Universal 7:15; Hagrid's y VelociCoaster según elegibilidad y operación. No añadir Spider-Man si pone en riesgo la llegada a Seuss."},
      {"hora":"09:30–10:45", "zona":"Seuss Landing · Grinchmas 10:15", "que":"Fila a las 9:30 (45 min de margen en día cargado), primera función 10:15 y salida aproximada 10:45. La primera función suele ser menos demandada; no hay Express ni asiento reservado incluido."},
      {"hora":"10:45–12:50", "zona":"Seuss → Marvel/Hogsmeade → Mythos", "que":"Decoración y Whos de paso; Forbidden Journey o Spider-Man solo con cola compatible. Baños antes; host de Mythos 12:50 y reserva 13:00 para 8."},
      {"hora":"14:15–15:10", "zona":"Hogsmeade · Frog Choir navideño", "que":"Frog Choir si una función está en curso al pasar, decoración de tiendas y fotos. Después Hogwarts Express a USF si el pase es park-to-park; si no, salida/cruce por CityWalk."},
      {"hora":"15:30–16:30", "zona":"Diagon Alley → New York", "que":"Celestina Warbeck en su primera función compatible; decoración de Diagon y Tribute Store 2026 dedicada al centenario de Macy's. Earl solo si el encuentro/cola encaja; Blues Brothers navideño únicamente al pasar."},
      {"hora":"16:30–18:00", "zona":"New York · Macy's 17:30", "que":"Posición 16:30 por ser día 9/10: primera opción frente a Mummy/Palace Arcade junto al árbol; alternativa de último momento, lado de laguna de Transformers. Desfile ≈30 min; no sentarse a comer durante esta ventana."},
      {"hora":"18:00–19:10", "zona":"CityWalk → IoA · Hogwarts al anochecer", "que":"Salir de USF y reingresar a IoA a pie, sin depender de la cola del tren. Ver The Magic of Christmas at Hogwarts Castle solo si una función está en curso al llegar. Salida obligatoria de Hogsmeade a más tardar 19:10."},
      {"hora":"19:10–20:00", "zona":"IoA → CityWalk → Hard Rock", "que":"Caminata directa a The Palm; host 19:45 y cena 20:00 para 8. Si el grupo no puede cumplir el límite de 19:10, se omite el castillo antes que arriesgar la reserva."}
    ],
    "base": "Base: Universal fija temporada/funciones; TouringPlans aporta márgenes y posiciones; Orlando Informer y Reddit validan que la noche obliga a elegir entre desfile y castillo. Esta ruta los separa con margen, no los garantiza."
  },
  "2027-01-03": {
    "titulo": "🎄 Epic · último día para cerrar cada mundo festivo",
    "badge": "ÚLTIMO DÍA HOLIDAYS",
    "regla": "Snoggletog y la decoración no se posponen al 4-ene. Llegada temprana para las dos colas más costosas; shows y decoración durante el pico; Blue Dragon sigue bloqueado a las 19:00.",
    "sectores": [
      {"hora":"07:15–10:00", "zona":"Entrada → Nintendo/Ministry · EPA 9:00", "que":"Estar en fila de bus incluido de Universal ≈7:15 y en turnstiles ≈7:30. Elegibilidad individual obligatoria y lista EPA variable: si están al frente, Mine-Cart Madness→Battle at the Ministry; si no, invertir. Sustituir por Mario Kart/Berk si la operación lo exige."},
      {"hora":"10:00–11:00", "zona":"SUPER NINTENDO WORLD", "que":"Figuras Mario/Luigi, guirnaldas temáticas y copos en iluminación mientras ya están en el mundo; no cruzar el parque solo para repetirlas si quedaron completas el 1-ene."},
      {"hora":"11:00–14:00", "zona":"Isle of Berk · Snoggletog completo", "que":"Árboles, coronas, manzanas junto a Spit Fyre y fotos; The Untrainable Dragon en la función publicada que encaje y almuerzo en Spit Fyre. Toothless solo si su cola no sacrifica el show ni el almuerzo."},
      {"hora":"14:00–17:20", "zona":"Ministry/Dark Universe/Celestial · pico", "que":"Le Cirque Arcanus en función publicada, Monsters Unchained o pendientes cortos. Stardust Racers si opera y la espera encaja; evitar consumir toda la tarde en una sola fila."},
      {"hora":"17:20–18:35", "zona":"Celestial Park + Ministry al anochecer", "que":"Árboles de Luna/Cosmos y foto navideña. Si las luces de Ministry quedaron pendientes del 1-ene, hacerlas ahora y salir hacia el restaurante a más tardar 18:25."},
      {"hora":"18:35–cierre", "zona":"The Blue Dragon → Celestial Park", "que":"Host 18:45 y cena 19:00 para 8. Después, última vista de árboles iluminados, detalles de Pizza Moon y cierre tranquilo; no programar otra atracción obligatoria."}
    ],
    "base": "Base: horarios oficiales de Universal y operación variable identificada como tal; TouringPlans 29-oct-2026 para EPA y reporte 19-dic-2026 para los detalles por mundo."
  }
};

const ACTIVIDADES = [
  {
    "id": "u1",
    "name": "Harry Potter: Escape from Gringotts",
    "park": "USF",
    "cat": [
      "Simulador",
      "Ride familiar"
    ],
    "desc": "Montaña rusa oscura en el banco de Gringotts, dentro de Diagon Alley.",
    "minAge": 8,
    "restr": "42\" (107 cm)",
    "thrill": 3,
    "dur": 5,
    "a": 0,
    "c": null,
    "note": "Incluida en tu pase",
    "tips": "Rope drop o última hora. La fila temática es parte de la experiencia.",
    "best": "Mañana temprano"
  },
  {
    "id": "u2",
    "name": "Revenge of the Mummy",
    "park": "USF",
    "cat": [
      "Montaña rusa"
    ],
    "desc": "Coaster indoor con efectos de fuego y oscuridad total.",
    "minAge": 9,
    "restr": "48\" (122 cm)",
    "thrill": 4,
    "dur": 4,
    "a": 0,
    "c": null,
    "note": "Incluida",
    "tips": "Las niñas de 10 la aman o la odian: ver primero un video.",
    "best": "Mediodía"
  },
  {
    "id": "u4",
    "name": "Villain-Con Minion Blast",
    "park": "USF",
    "cat": [
      "Ride familiar"
    ],
    "desc": "Galería de tiro interactiva en movimiento, en Minion Land.",
    "minAge": 5,
    "restr": null,
    "thrill": 1,
    "dur": 5,
    "a": 0,
    "c": null,
    "note": "Incluida",
    "tips": "Ideal para descansar: sin fila larga casi nunca.",
    "best": "Tarde"
  },
  {
    "id": "u5",
    "name": "Despicable Me Minion Mayhem",
    "park": "USF",
    "cat": [
      "Simulador"
    ],
    "desc": "Simulador familiar de los Minions.",
    "minAge": 5,
    "restr": "40\" (102 cm)",
    "thrill": 2,
    "dur": 6,
    "a": 0,
    "c": null,
    "note": "Incluida",
    "tips": "Hay asientos fijos para quien se maree.",
    "best": "Mañana"
  },
  {
    "id": "u6",
    "name": "Transformers: The Ride 3D",
    "park": "USF",
    "cat": [
      "Simulador"
    ],
    "desc": "Simulador 3D de acción estilo Spider-Man.",
    "minAge": 7,
    "restr": "40\" (102 cm)",
    "thrill": 3,
    "dur": 5,
    "a": 0,
    "c": null,
    "note": "Incluida",
    "tips": "Similar a Spider-Man; hacer uno de los dos si hay poco tiempo.",
    "best": "Tarde"
  },
  {
    "id": "u7",
    "name": "The Bourne Stuntacular",
    "park": "USF",
    "cat": [
      "Show teatro"
    ],
    "desc": "Show de acrobacias en vivo con pantalla gigante móvil. El mejor show de acción de Orlando.",
    "minAge": 7,
    "restr": null,
    "thrill": 3,
    "dur": 25,
    "a": 0,
    "c": null,
    "note": "Incluido",
    "tips": "TEATRO CLIMATIZADO = descanso perfecto. Llegar 20 min antes.",
    "best": "Hora pico"
  },
  {
    "id": "u8",
    "name": "Horror Make-Up Show",
    "park": "USF",
    "cat": [
      "Show teatro"
    ],
    "desc": "Comedia en vivo sobre efectos de maquillaje de terror. Muy gracioso.",
    "minAge": 10,
    "restr": null,
    "thrill": 2,
    "dur": 25,
    "a": 0,
    "c": null,
    "note": "Incluido",
    "tips": "Humor un poco subido de tono: apto para las 3 niñas.",
    "best": "Tarde"
  },
  {
    "id": "u9",
    "name": "E.T. Adventure",
    "park": "USF",
    "cat": [
      "Ride familiar"
    ],
    "desc": "Clásico ride oscuro volando en bicicleta.",
    "minAge": 4,
    "restr": "34\" (86 cm)",
    "thrill": 1,
    "dur": 5,
    "a": 0,
    "c": null,
    "note": "Incluida",
    "tips": "Nostalgia pura para los adultos.",
    "best": "Cualquiera"
  },
  {
    "id": "u10",
    "name": "Desfile Macy's Holiday Parade",
    "park": "USF",
    "cat": [
      "Desfile",
      "Show calle"
    ],
    "desc": "Desfile navideño con globos gigantes y Santa. Temporada oficial 14-nov-2026 → 3-ene-2027.",
    "minAge": 3,
    "restr": null,
    "thrill": 1,
    "dur": 30,
    "a": 0,
    "c": null,
    "note": "Incluido · estacional",
    "tips": "Día cargado: posición 16:30 frente a Mummy/Palace Arcade; si llegan tarde, lado de laguna de Transformers. Después, salida hacia IoA sin retrasar The Palm.",
    "best": "2-ene 17:30 · oficial",
    "validFrom": "2026-11-14",
    "validTo": "2027-01-03"
  },
  {
    "id": "u11",
    "name": "Hagrid's Magical Creatures Motorbike",
    "park": "IoA",
    "cat": [
      "Montaña rusa"
    ],
    "desc": "La mejor coaster de Universal: moto o sidecar por el Bosque Prohibido.",
    "minAge": 9,
    "restr": "48\" (122 cm)",
    "thrill": 4,
    "dur": 4,
    "a": 0,
    "c": null,
    "note": "Incluida",
    "tips": "La fila más larga del parque: rope drop o single rider (divide al grupo).",
    "best": "Apertura"
  },
  {
    "id": "u12",
    "name": "Jurassic World VelociCoaster",
    "park": "IoA",
    "cat": [
      "Montaña rusa"
    ],
    "desc": "La coaster más intensa de Florida: 2 lanzamientos y barril sobre la laguna.",
    "minAge": 12,
    "restr": "51\" (130 cm)",
    "thrill": 5,
    "dur": 3,
    "a": 0,
    "c": null,
    "note": "Incluida",
    "tips": "La sobrina de 15 la adorará; las de 10 miden ~137 cm y podrían, pero es MUY intensa.",
    "best": "Mañana"
  },
  {
    "id": "u13",
    "name": "Harry Potter: Forbidden Journey",
    "park": "IoA",
    "cat": [
      "Simulador"
    ],
    "desc": "Ride robótico dentro del castillo de Hogwarts.",
    "minAge": 9,
    "restr": "48\" (122 cm)",
    "thrill": 4,
    "dur": 5,
    "a": 0,
    "c": null,
    "note": "Incluida",
    "tips": "Puede marear (motion sickness): avisar antes.",
    "best": "Mañana"
  },
  {
    "id": "u14",
    "name": "The Incredible Hulk Coaster",
    "park": "IoA",
    "cat": [
      "Montaña rusa"
    ],
    "desc": "Lanzamiento 0-67 km/h con 7 inversiones.",
    "minAge": 11,
    "restr": "54\" (137 cm)",
    "thrill": 5,
    "dur": 3,
    "a": 0,
    "c": null,
    "note": "Incluida",
    "tips": "Estatura límite para las de 10: medirlas antes de prometerla.",
    "best": "Tarde"
  },
  {
    "id": "u15",
    "name": "The Amazing Adventures of Spider-Man",
    "park": "IoA",
    "cat": [
      "Simulador"
    ],
    "desc": "Clásico 3D de acción, envejeció muy bien.",
    "minAge": 7,
    "restr": "40\" (102 cm)",
    "thrill": 3,
    "dur": 5,
    "a": 0,
    "c": null,
    "note": "Incluida",
    "tips": "Renovada en alta definición.",
    "best": "Tarde"
  },
  {
    "id": "u16",
    "name": "Skull Island: Reign of Kong",
    "park": "IoA",
    "cat": [
      "Ride familiar"
    ],
    "desc": "Expedición en camión con Kong gigante animatrónico.",
    "minAge": 7,
    "restr": "36\" (91 cm)",
    "thrill": 2,
    "dur": 6,
    "a": 0,
    "c": null,
    "note": "Incluida",
    "tips": "La cola da miedo a niños sensibles; el final es tierno.",
    "best": "Mediodía"
  },
  {
    "id": "u18",
    "name": "Hogwarts Express",
    "park": "IoA",
    "cat": [
      "Ride familiar",
      "Experiencia"
    ],
    "desc": "Tren real entre Hogsmeade (IoA) y Diagon Alley (USF). Requiere entrada multi-parque.",
    "minAge": 3,
    "restr": null,
    "thrill": 1,
    "dur": 8,
    "a": 0,
    "c": null,
    "note": "Incluida (pase multi-parque)",
    "tips": "La experiencia es DISTINTA en cada sentido: hacerla ida y vuelta.",
    "best": "Mediodía"
  },
  {
    "id": "u19",
    "name": "Grinchmas Who-liday Spectacular",
    "park": "IoA",
    "cat": [
      "Show teatro"
    ],
    "desc": "Musical del Grinch en Seuss Landing. Temporada oficial 14-nov-2026 → 3-ene-2027.",
    "minAge": 3,
    "restr": null,
    "thrill": 1,
    "dur": 30,
    "a": 0,
    "c": null,
    "note": "Incluido · estacional",
    "tips": "Primera función 10:15; fila 9:30 en este día 9/10. Otras funciones exigen 45–60 min; sin Express ni asiento reservado incluido.",
    "best": "2-ene 10:15 · elegida",
    "validFrom": "2026-11-14",
    "validTo": "2027-01-03"
  },
  {
    "id": "u21",
    "name": "Mario Kart: Bowser's Challenge",
    "park": "Epic",
    "cat": [
      "Simulador",
      "Ride familiar"
    ],
    "desc": "Mario Kart en realidad aumentada en Super Nintendo World.",
    "minAge": 6,
    "restr": "40\" (102 cm) · solo: 48\"",
    "thrill": 2,
    "dur": 6,
    "a": 0,
    "c": null,
    "note": "Incluida",
    "tips": "La más popular de Epic: rope drop o virtual queue.",
    "best": "Apertura"
  },
  {
    "id": "u22",
    "name": "Harry Potter: Battle at the Ministry",
    "park": "Epic",
    "cat": [
      "Simulador"
    ],
    "desc": "La atracción más avanzada del mundo (2025): batalla con Umbridge en el Ministerio.",
    "minAge": 7,
    "restr": "40\" (102 cm)",
    "thrill": 3,
    "dur": 6,
    "a": 0,
    "c": null,
    "note": "Incluida",
    "tips": "Confirmado: tu pase ilimitado INCLUYE Epic Universe.",
    "best": "Mañana"
  },
  {
    "id": "u23",
    "name": "Stardust Racers",
    "park": "Epic",
    "cat": [
      "Montaña rusa"
    ],
    "desc": "Coaster de lanzamiento dual en Celestial Park, hermosa de noche.",
    "minAge": 11,
    "restr": "48\" (122 cm)",
    "thrill": 5,
    "dur": 3,
    "a": 0,
    "c": null,
    "note": "Incluida",
    "tips": "Montarla de noche con el parque iluminado.",
    "best": "Noche"
  },
  {
    "id": "u24",
    "name": "Hiccup's Wing Gliders",
    "park": "Epic",
    "cat": [
      "Montaña rusa"
    ],
    "desc": "Coaster familiar de lanzamiento en Isle of Berk (Cómo Entrenar a tu Dragón).",
    "minAge": 7,
    "restr": "40\" (102 cm)",
    "thrill": 3,
    "dur": 3,
    "a": 0,
    "c": null,
    "note": "Incluida",
    "tips": "Ideal primera coaster 'grande' para las de 10.",
    "best": "Mañana"
  },
  {
    "id": "u25",
    "name": "Mine-Cart Madness",
    "park": "Epic",
    "cat": [
      "Montaña rusa"
    ],
    "desc": "Coaster de Donkey Kong que 'salta' los rieles (efecto visual único).",
    "minAge": 7,
    "restr": "42\" (107 cm)",
    "thrill": 3,
    "dur": 3,
    "a": 0,
    "c": null,
    "note": "Incluida",
    "tips": "Fila larga constante: la espera de esta guía es estimada, no un dato en vivo.",
    "best": "Mediodía"
  },
  {
    "id": "u26",
    "name": "Monsters Unchained: Frankenstein Experiment",
    "park": "Epic",
    "cat": [
      "Simulador"
    ],
    "desc": "Dark ride de Dark Universe con los monstruos clásicos. Intenso y oscuro.",
    "minAge": 8,
    "restr": "48\" (122 cm)",
    "thrill": 4,
    "dur": 5,
    "a": 0,
    "c": null,
    "note": "Incluida",
    "tips": "Puede asustar a las de 10: es la más 'oscura' de Epic.",
    "best": "Tarde"
  },
  {
    "id": "u27",
    "name": "Le Cirque Arcanus",
    "park": "Epic",
    "cat": [
      "Show teatro"
    ],
    "desc": "Show de circo + magia del mundo de Animales Fantásticos. Teatro espectacular.",
    "minAge": 6,
    "restr": null,
    "thrill": 1,
    "dur": 30,
    "a": 0,
    "c": null,
    "note": "Incluido",
    "tips": "IMPERDIBLE para amantes de musicales. La entrada puede requerir reserva de horario; no se considera garantizada sin esa reserva.",
    "best": "Según horario"
  },
  {
    "id": "u28",
    "name": "The Untrainable Dragon",
    "park": "Epic",
    "cat": [
      "Show teatro"
    ],
    "desc": "Show con dragones volando sobre el público (Cómo Entrenar a tu Dragón).",
    "minAge": 4,
    "restr": null,
    "thrill": 1,
    "dur": 25,
    "a": 0,
    "c": null,
    "note": "Incluido",
    "tips": "Dragones de tamaño real vuelan sobre tu cabeza. Llegar 30 min antes.",
    "best": "Según horario"
  },
  {
    "id": "d11",
    "name": "Guardians of the Galaxy: Cosmic Rewind",
    "park": "EPCOT",
    "cat": [
      "Montaña rusa"
    ],
    "desc": "Coaster indoor con lanzamiento hacia atrás y música aleatoria. Favorita absoluta de pre-teens.",
    "minAge": 8,
    "restr": "42\" (107 cm)",
    "thrill": 4,
    "dur": 3,
    "a": 0,
    "c": null,
    "note": "Entrada EPCOT ya comprada",
    "tips": "La cola puede ser standby o virtual; antes de la cena solo si la espera total cabe holgadamente. El acceso virtual no está garantizado.",
    "best": "Virtual queue"
  },
  {
    "id": "d12",
    "name": "Test Track 3.0",
    "park": "EPCOT",
    "cat": [
      "Ride familiar",
      "Simulador"
    ],
    "desc": "Diseña tu auto y pruébalo a 105 km/h. Renovada 2025.",
    "minAge": 7,
    "restr": "40\" (102 cm)",
    "thrill": 3,
    "dur": 5,
    "a": 0,
    "c": null,
    "note": "Incluida",
    "tips": "Single rider divide al grupo pero ahorra 40 min.",
    "best": "Mañana"
  },
  {
    "id": "d13",
    "name": "Soarin' Around the World",
    "park": "EPCOT",
    "cat": [
      "Simulador"
    ],
    "desc": "Vuelo simulado sobre paisajes del mundo con olores.",
    "minAge": 5,
    "restr": "40\" (102 cm)",
    "thrill": 2,
    "dur": 6,
    "a": 0,
    "c": null,
    "note": "Incluida",
    "tips": "Fila corta al final del día.",
    "best": "Noche"
  },
  {
    "id": "d14",
    "name": "Frozen Ever After",
    "park": "EPCOT",
    "cat": [
      "Ride familiar"
    ],
    "desc": "Paseo en bote por Arendelle (pabellón Noruega).",
    "minAge": 3,
    "restr": null,
    "thrill": 1,
    "dur": 5,
    "a": 0,
    "c": null,
    "note": "Incluida",
    "tips": "Las niñas la aman; fila larga siempre: rope drop.",
    "best": "Apertura"
  },
  {
    "id": "d15",
    "name": "Remy's Ratatouille Adventure",
    "park": "EPCOT",
    "cat": [
      "Ride familiar"
    ],
    "desc": "Ride 3D sin rieles en el pabellón de Francia.",
    "minAge": 4,
    "restr": null,
    "thrill": 2,
    "dur": 5,
    "a": 0,
    "c": null,
    "note": "Incluida",
    "tips": "Single rider disponible.",
    "best": "Tarde"
  },
  {
    "id": "d16",
    "name": "World Showcase: paseo de países",
    "park": "EPCOT",
    "cat": [
      "Experiencia",
      "Compras"
    ],
    "desc": "11 países con comida, música en vivo gratis (mariachis, taiko, Voices of Liberty) y tiendas.",
    "minAge": 3,
    "restr": null,
    "thrill": 1,
    "dur": 180,
    "a": 0,
    "c": null,
    "note": "Incluido",
    "tips": "Las presentaciones musicales son GRATIS e incluidas; sus horarios son variables y no se fijan en esta guía.",
    "best": "Tarde-noche"
  },
  {
    "id": "d17",
    "name": "Luminous: The Symphony of Us",
    "park": "EPCOT",
    "cat": [
      "Fuegos"
    ],
    "desc": "Show nocturno de fuegos, fuentes y música sobre la laguna.",
    "minAge": 3,
    "restr": null,
    "thrill": 1,
    "dur": 20,
    "a": 0,
    "c": null,
    "note": "Incluido",
    "tips": "Es una presentación separada de Cheers to the New Year; durante la cena no se podrá ver.",
    "best": "31-dic 18:30 · oficial"
  },
  {
    "id": "d18",
    "name": "Journey of Water (Moana)",
    "park": "EPCOT",
    "cat": [
      "Experiencia"
    ],
    "desc": "Sendero interactivo de agua inspirado en Moana.",
    "minAge": 3,
    "restr": null,
    "thrill": 1,
    "dur": 30,
    "a": 0,
    "c": null,
    "note": "Incluida",
    "tips": "Ruta 'seca' disponible si hace frío.",
    "best": "Mediodía"
  },
  {
    "id": "d37",
    "name": "Disney Springs: música en vivo gratis",
    "park": "Springs",
    "cat": [
      "Concierto",
      "Show calle"
    ],
    "desc": "Escenarios gratuitos todas las noches: Waterside Stage, The Landing y músicos callejeros. Entrada al complejo GRATIS.",
    "minAge": 3,
    "restr": null,
    "thrill": 1,
    "dur": 120,
    "a": 0,
    "c": 0,
    "note": "GRATIS (sin entrada)",
    "tips": "Consultar el calendario semanal oficial: la programación y el número de actos varían.",
    "best": "18:00-22:00"
  },
  {
    "id": "s1",
    "name": "Mako",
    "park": "SeaWorld",
    "cat": [
      "Montaña rusa"
    ],
    "desc": "Hipercoaster de 61 m: la más alta y rápida de Orlando.",
    "minAge": 11,
    "restr": "54\" (137 cm)",
    "thrill": 5,
    "dur": 3,
    "a": 69.99,
    "c": null,
    "note": "Entrada fechada Holiday Sale desde $69.99 + tasas",
    "tips": "Comparar fecha exacta; Fun Card 2027 cuesta $104.99 pero no compensa para una sola visita.",
    "best": "Mañana"
  },
  {
    "id": "s2",
    "name": "Orca Encounter + Sea Lion High",
    "park": "SeaWorld",
    "cat": [
      "Animales",
      "Show teatro"
    ],
    "desc": "Shows de orcas y leones marinos (comedia). Anfiteatros con sombra.",
    "minAge": 3,
    "restr": null,
    "thrill": 1,
    "dur": 25,
    "a": 0,
    "c": null,
    "note": "Incluido",
    "tips": "Filas 'splash zone' = mojarse seguro.",
    "best": "Según horario"
  },
  {
    "id": "s3",
    "name": "SeaWorld Christmas Celebration",
    "park": "SeaWorld",
    "cat": [
      "Show calle",
      "Experiencia"
    ],
    "desc": "Celebración navideña con luces y entretenimiento estacional.",
    "minAge": 3,
    "restr": null,
    "thrill": 1,
    "dur": 120,
    "a": 0,
    "c": null,
    "note": "Requiere entrada · temporada oficial hasta 4-ene-2027",
    "tips": "Dentro del viaje puede aprovecharse hasta el 4-ene; no confundir con Three Kings del 2–6 ene.",
    "best": "Noche"
  },
  {
    "id": "o4",
    "name": "Gatorland",
    "park": "Otros",
    "cat": [
      "Animales"
    ],
    "desc": "El 'parque de caimanes' clásico de Florida (1949): shows y zip line sobre cocodrilos.",
    "minAge": 5,
    "restr": "Zip line: 37 kg mínimo",
    "thrill": 2,
    "dur": 240,
    "a": 35,
    "c": 25,
    "note": "~$35 adulto / ~$25 niño",
    "tips": "Zip line extra (~$70): la de 15 la amará.",
    "best": "Mañana"
  },
  {
    "id": "o5",
    "name": "Boggy Creek Airboat Adventures",
    "park": "Otros",
    "cat": [
      "Experiencia",
      "Animales"
    ],
    "desc": "Paseo en aerobote por pantanos reales buscando caimanes salvajes.",
    "minAge": 4,
    "restr": null,
    "thrill": 2,
    "dur": 60,
    "a": 35,
    "c": 30,
    "note": "~$35-40 pp",
    "tips": "Con frío los caimanes salen a tomar sol al mediodía: reservar 11:00-13:00.",
    "best": "Mediodía"
  },
  {
    "id": "o6",
    "name": "Old Town Kissimmee + Car Cruise",
    "park": "Otros",
    "cat": [
      "Show calle",
      "Compras"
    ],
    "desc": "Calle temática años 50: exposición de clásicos los sábados desde 13:00 y desfile 20:30 GRATIS para espectadores, tiendas y rueda.",
    "minAge": 3,
    "restr": null,
    "thrill": 1,
    "dur": 180,
    "a": 0,
    "c": 0,
    "note": "GRATIS (rides aparte)",
    "tips": "Plan de sábado perfecto y barato: 9 ene encaja ideal.",
    "best": "Sábado 16:00-20:00"
  },
  {
    "id": "o10",
    "name": "runDisney Marathon Weekend (espectador)",
    "park": "Otros",
    "cat": [
      "Show calle",
      "Experiencia"
    ],
    "desc": "Walt Disney World Marathon Weekend: 6–10 ene-2027. 5K 7 ene, 10K 8 ene, medio maratón 9 ene y maratón 10 ene.",
    "minAge": 3,
    "restr": null,
    "thrill": 1,
    "dur": 120,
    "a": 0,
    "c": 0,
    "note": "Espectador gratis · inscripciones agotadas",
    "tips": "Cierres viales de madrugada cerca de Disney; las fechas ya no son una estimación.",
    "best": "Madrugada vie-dom"
  },
  {
    "id": "d41",
    "name": "Cheers to the New Year: A Sparkling Celebration",
    "park": "EPCOT",
    "cat": [
      "Fuegos"
    ],
    "desc": "Celebración de Año Nuevo sobre World Showcase Lagoon, con cuenta regresiva hacia medianoche.",
    "minAge": 3,
    "restr": null,
    "thrill": 1,
    "dur": 10,
    "a": 0,
    "c": null,
    "note": "Incluido con entrada EPCOT",
    "tips": "Horario oficial 31-dic: comienza 23:54; no confundir con Luminous de las 18:30.",
    "best": "31-dic 23:54"
  },
  {
    "id": "s4",
    "name": "Three Kings Celebration",
    "park": "SeaWorld",
    "cat": [
      "Show calle",
      "Experiencia"
    ],
    "desc": "Celebración de Reyes con programación estacional de SeaWorld.",
    "minAge": 3,
    "restr": null,
    "thrill": 1,
    "dur": 90,
    "a": 0,
    "c": null,
    "note": "Requiere entrada SeaWorld",
    "tips": "Fechas oficiales: 2–6 ene-2027. Consultar horarios específicos en el calendario del parque.",
    "best": "2–6 ene"
  },
  {
    "id": "s5",
    "name": "Ocean Discovery Days",
    "park": "SeaWorld",
    "cat": [
      "Animales",
      "Experiencia"
    ],
    "desc": "Presentaciones de cuidado animal, actividades familiares, Bubblebration, Heroes Harbor y recorridos selectos.",
    "minAge": 3,
    "restr": null,
    "thrill": 1,
    "dur": 180,
    "a": 0,
    "c": null,
    "note": "Requiere entrada; algunos productos opcionales se venden aparte",
    "tips": "Oficial: fines de semana 9–24 ene-2027, 11:00–17:00; dentro del viaje cae 9 y 10 ene.",
    "best": "9–10 ene 11:00–17:00"
  }
];

/* v11.3 · Dirección de cada restaurante/snack (para buscar en Uber).
   Claves por id de COMIDA (r##). `dir` = texto visible; `dest` = destino para Google Maps/Uber.
   Fuera de parques: dirección de calle real. Dentro de parques: parque + zona (el PIN es el parque). */
const UBICACIONES = {
  /* — Universal · dentro de parques — */
  "r2":  { dir: "Hogsmeade · Islands of Adventure, 6000 Universal Blvd, Orlando, FL 32819", dest: "Islands of Adventure, 6000 Universal Blvd, Orlando, FL 32819" },
  "r3":  { dir: "Lagoon · Islands of Adventure, 6000 Universal Blvd, Orlando, FL 32819", dest: "Islands of Adventure, 6000 Universal Blvd, Orlando, FL 32819" },
  "r4":  { dir: "Dark Universe · Epic Universe, 6400 Universal Blvd, Orlando, FL 32819", dest: "Epic Universe, 6400 Universal Blvd, Orlando, FL 32819" },
  "r5":  { dir: "Dark Universe · Epic Universe, 6400 Universal Blvd, Orlando, FL 32819", dest: "Epic Universe, 6400 Universal Blvd, Orlando, FL 32819" },
  "r6":  { dir: "Super Nintendo World · Epic Universe, 6400 Universal Blvd, Orlando, FL 32819", dest: "Epic Universe, 6400 Universal Blvd, Orlando, FL 32819" },
  "r7":  { dir: "Diagon Alley · Universal Studios Florida, 6000 Universal Blvd, Orlando, FL 32819", dest: "Universal Studios Florida, 6000 Universal Blvd, Orlando, FL 32819" },
  "r8":  { dir: "Production Central · Universal Studios Florida, 6000 Universal Blvd, Orlando, FL 32819", dest: "Universal Studios Florida, 6000 Universal Blvd, Orlando, FL 32819" },
  "r56": { dir: "Diagon Alley · Universal Studios Florida, 6000 Universal Blvd, Orlando, FL 32819", dest: "Universal Studios Florida, 6000 Universal Blvd, Orlando, FL 32819" },
  "r79": { dir: "Springfield · Universal Studios Florida, 6000 Universal Blvd, Orlando, FL 32819", dest: "Universal Studios Florida, 6000 Universal Blvd, Orlando, FL 32819" },
  "r80": { dir: "Production Central · Universal Studios Florida, 6000 Universal Blvd, Orlando, FL 32819", dest: "Universal Studios Florida, 6000 Universal Blvd, Orlando, FL 32819" },
  "r81": { dir: "San Francisco · Universal Studios Florida, 6000 Universal Blvd, Orlando, FL 32819", dest: "Universal Studios Florida, 6000 Universal Blvd, Orlando, FL 32819" },
  "r57": { dir: "Hogsmeade y Diagon Alley · parques Universal, Orlando, FL 32819", dest: "Islands of Adventure, 6000 Universal Blvd, Orlando, FL 32819" },
  "r58": { dir: "Port of Entry · Islands of Adventure, 6000 Universal Blvd, Orlando, FL 32819", dest: "Islands of Adventure, 6000 Universal Blvd, Orlando, FL 32819" },
  "r82": { dir: "Hogsmeade · Islands of Adventure, 6000 Universal Blvd, Orlando, FL 32819", dest: "Islands of Adventure, 6000 Universal Blvd, Orlando, FL 32819" },
  "r83": { dir: "Seuss Landing · Islands of Adventure, 6000 Universal Blvd, Orlando, FL 32819", dest: "Islands of Adventure, 6000 Universal Blvd, Orlando, FL 32819" },
  "r84": { dir: "Port of Entry · Islands of Adventure, 6000 Universal Blvd, Orlando, FL 32819", dest: "Islands of Adventure, 6000 Universal Blvd, Orlando, FL 32819" },
  "r59": { dir: "Celestial Park · Epic Universe, 6400 Universal Blvd, Orlando, FL 32819", dest: "Epic Universe, 6400 Universal Blvd, Orlando, FL 32819" },
  "r111":{ dir: "Celestial Park · Epic Universe, 6400 Universal Blvd, Orlando, FL 32819", dest: "Epic Universe, 6400 Universal Blvd, Orlando, FL 32819" },
  "r112":{ dir: "Celestial Park · Epic Universe, 6400 Universal Blvd, Orlando, FL 32819", dest: "Epic Universe, 6400 Universal Blvd, Orlando, FL 32819" },
  /* — Universal CityWalk — */
  "r9":  { dir: "Universal CityWalk, 6000 Universal Blvd, Orlando, FL 32819", dest: "Universal CityWalk, Orlando, FL" },
  "r10": { dir: "Universal CityWalk, 6000 Universal Blvd, Orlando, FL 32819", dest: "Universal CityWalk, Orlando, FL" },
  "r12": { dir: "Universal CityWalk, 6000 Universal Blvd, Orlando, FL 32819", dest: "Universal CityWalk, Orlando, FL" },
  "r13": { dir: "Universal CityWalk, 6000 Universal Blvd, Orlando, FL 32819", dest: "Universal CityWalk, Orlando, FL" },
  "r11": { dir: "Universal CityWalk, 6000 Universal Blvd, Orlando, FL 32819", dest: "Universal CityWalk, Orlando, FL" },
  "r47": { dir: "Universal CityWalk, 6000 Universal Blvd, Orlando, FL 32819", dest: "Universal CityWalk, Orlando, FL" },
  "r48": { dir: "Universal CityWalk, 6000 Universal Blvd, Orlando, FL 32819", dest: "Universal CityWalk, Orlando, FL" },
  "r85": { dir: "Universal CityWalk, 6000 Universal Blvd, Orlando, FL 32819", dest: "Universal CityWalk, Orlando, FL" },
  "r86": { dir: "Universal CityWalk, 6000 Universal Blvd, Orlando, FL 32819", dest: "Universal CityWalk, Orlando, FL" },
  "r87": { dir: "Universal CityWalk, 6000 Universal Blvd, Orlando, FL 32819", dest: "Universal CityWalk, Orlando, FL" },
  /* — Disney · EPCOT — */
  "r16": { dir: "America Pavilion · EPCOT, 200 Epcot Center Dr, Orlando, FL 32821", dest: "Epcot, 200 Epcot Center Dr, Orlando, FL 32821" },
  "r52": { dir: "World Celebration · EPCOT, 200 Epcot Center Dr, Orlando, FL 32821", dest: "Epcot, 200 Epcot Center Dr, Orlando, FL 32821" },
  "r53": { dir: "France Pavilion · EPCOT, 200 Epcot Center Dr, Orlando, FL 32821", dest: "Epcot, 200 Epcot Center Dr, Orlando, FL 32821" },
  "r67": { dir: "Norway Pavilion · EPCOT, 200 Epcot Center Dr, Orlando, FL 32821", dest: "Epcot, 200 Epcot Center Dr, Orlando, FL 32821" },
  "r68": { dir: "France Pavilion · EPCOT, 200 Epcot Center Dr, Orlando, FL 32821", dest: "Epcot, 200 Epcot Center Dr, Orlando, FL 32821" },
  "r69": { dir: "Germany Pavilion · EPCOT, 200 Epcot Center Dr, Orlando, FL 32821", dest: "Epcot, 200 Epcot Center Dr, Orlando, FL 32821" },
  "r70": { dir: "Canada Pavilion · EPCOT, 200 Epcot Center Dr, Orlando, FL 32821", dest: "Epcot, 200 Epcot Center Dr, Orlando, FL 32821" },
  "r71": { dir: "Japan Pavilion · EPCOT, 200 Epcot Center Dr, Orlando, FL 32821", dest: "Epcot, 200 Epcot Center Dr, Orlando, FL 32821" },
  "r72": { dir: "American Adventure · EPCOT, 200 Epcot Center Dr, Orlando, FL 32821", dest: "Epcot, 200 Epcot Center Dr, Orlando, FL 32821" },
  "r122":{ dir: "France Pavilion · EPCOT, 200 Epcot Center Dr, Orlando, FL 32821", dest: "Epcot, 200 Epcot Center Dr, Orlando, FL 32821" },
  /* — Disney Springs — */
  "r31": { dir: "The Landing · Disney Springs, 1486 Buena Vista Dr, Orlando, FL 32830", dest: "Disney Springs, 1486 Buena Vista Dr, Orlando, FL 32830" },
  "r32": { dir: "Marketplace · Disney Springs, 1486 Buena Vista Dr, Orlando, FL 32830", dest: "Disney Springs, 1486 Buena Vista Dr, Orlando, FL 32830" },
  "r33": { dir: "The Landing · Disney Springs, 1486 Buena Vista Dr, Orlando, FL 32830", dest: "Disney Springs, 1486 Buena Vista Dr, Orlando, FL 32830" },
  "r34": { dir: "The Landing · Disney Springs, 1486 Buena Vista Dr, Orlando, FL 32830", dest: "Disney Springs, 1486 Buena Vista Dr, Orlando, FL 32830" },
  "r35": { dir: "The Landing · Disney Springs, 1486 Buena Vista Dr, Orlando, FL 32830", dest: "Disney Springs, 1486 Buena Vista Dr, Orlando, FL 32830" },
  "r36": { dir: "The Landing · Disney Springs, 1486 Buena Vista Dr, Orlando, FL 32830", dest: "Disney Springs, 1486 Buena Vista Dr, Orlando, FL 32830" },
  "r37": { dir: "The West Side · Disney Springs, 1486 Buena Vista Dr, Orlando, FL 32830", dest: "Disney Springs, 1486 Buena Vista Dr, Orlando, FL 32830" },
  "r38": { dir: "The West Side · Disney Springs, 1486 Buena Vista Dr, Orlando, FL 32830", dest: "Disney Springs, 1486 Buena Vista Dr, Orlando, FL 32830" },
  "r60": { dir: "The Marketplace · Disney Springs, 1486 Buena Vista Dr, Orlando, FL 32830", dest: "Disney Springs, 1486 Buena Vista Dr, Orlando, FL 32830" },
  "r61": { dir: "The Marketplace · Disney Springs, 1486 Buena Vista Dr, Orlando, FL 32830", dest: "Disney Springs, 1486 Buena Vista Dr, Orlando, FL 32830" },
  "r88": { dir: "The West Side · Disney Springs, 1486 Buena Vista Dr, Orlando, FL 32830", dest: "Disney Springs, 1486 Buena Vista Dr, Orlando, FL 32830" },
  "r89": { dir: "The Marketplace · Disney Springs, 1486 Buena Vista Dr, Orlando, FL 32830", dest: "Disney Springs, 1486 Buena Vista Dr, Orlando, FL 32830" },
  "r90": { dir: "The Marketplace · Disney Springs, 1486 Buena Vista Dr, Orlando, FL 32830", dest: "Disney Springs, 1486 Buena Vista Dr, Orlando, FL 32830" },
  "r91": { dir: "The West Side · Disney Springs, 1486 Buena Vista Dr, Orlando, FL 32830", dest: "Disney Springs, 1486 Buena Vista Dr, Orlando, FL 32830" },
  "r92": { dir: "The West Side · Disney Springs, 1486 Buena Vista Dr, Orlando, FL 32830", dest: "Disney Springs, 1486 Buena Vista Dr, Orlando, FL 32830" },
  "r93": { dir: "The West Side · Disney Springs, 1486 Buena Vista Dr, Orlando, FL 32830", dest: "Disney Springs, 1486 Buena Vista Dr, Orlando, FL 32830" },
  "r94": { dir: "The Marketplace · Disney Springs, 1486 Buena Vista Dr, Orlando, FL 32830", dest: "Disney Springs, 1486 Buena Vista Dr, Orlando, FL 32830" },
  /* — Fuera de parques (dirección de calle real) — */
  "r39": { dir: "Cafe Mineiro Brazilian Steakhouse · International Drive, Orlando, FL 32819", dest: "Cafe Mineiro Brazilian Steakhouse, International Drive, Orlando, FL" },
  "r40": { dir: "Bolay Fresh Kitchen · Orlando (cerca de I-Drive), FL", dest: "Bolay Fresh Kitchen, Orlando, FL" },
  "r41": { dir: "Chipotle / Cava · International Drive, Orlando, FL 32819", dest: "Chipotle, International Drive, Orlando, FL" },
  "r42": { dir: "Mr. & Mrs. Crab · 3875 S Kirkman Rd, Orlando, FL 32811", dest: "3875 S Kirkman Rd, Orlando, FL 32811" },
  "r45": { dir: "Publix Super Market · International Drive, Orlando, FL 32819", dest: "Publix, International Drive, Orlando, FL" },
  "r46": { dir: "Golden Corral · 5535 S Kirkman Rd, Orlando, FL 32811", dest: "5535 S Kirkman Rd, Orlando, FL 32811" },
  "r114":{ dir: "The Palm · Hard Rock Hotel, 5900 Universal Blvd, Orlando, FL 32819", dest: "Hard Rock Hotel at Universal Orlando, 5900 Universal Blvd, Orlando, FL 32819" }
};
/* Resuelve la ubicación: id exacto → parque. `dir` es el texto visible; `dest` el destino de ruta. */
function UBI(item){
  if(!item) return null;
  if(item.id && UBICACIONES[item.id]) return UBICACIONES[item.id];
  const map = { USF:"Universal Studios Florida, 6000 Universal Blvd, Orlando, FL 32819",
    IoA:"Islands of Adventure, 6000 Universal Blvd, Orlando, FL 32819",
    Epic:"Epic Universe, 6400 Universal Blvd, Orlando, FL 32819",
    EPCOT:"Epcot, 200 Epcot Center Dr, Orlando, FL 32821",
    Springs:"Disney Springs, 1486 Buena Vista Dr, Orlando, FL 32830",
    CityWalk:"Universal CityWalk, Orlando, FL",
    SeaWorld:"SeaWorld Orlando, 7007 Sea World Dr, Orlando, FL 32821",
    Otros:"Orlando, FL" };
  const d = map[item.park];
  return d ? { dir: (PARQUES[item.park]||item.park)+", "+d, dest: d } : null;
}

const COMIDA = [
  {
    "id": "r2",
    "name": "Three Broomsticks",
    "famoso": "Great Feast",
    "park": "IoA",
    "zone": "Universal",
    "service": "Rápido",
    "a": 20,
    "c": 10,
    "note": "Great Feast $74.99 (4 personas) · porción extra $20.99",
    "protein": 4,
    "proteinNote": "Great Feast: pollo entero + costillas, rinde para 4-5",
    "dishes": "Great Feast, fish & chips, butterbeer",
    "res": "No requiere",
    "seating": "Mesas techadas (gran salón)",
    "tips": "Para 7: 1 Great Feast + 3 porciones extra = $137.96 antes de impuestos; 2 Great Feast = $149.98. Butterbeer $9.99.",
    "priceVerified": true
  },
  {
    "id": "r3",
    "name": "Mythos",
    "famoso": "Medallones de res",
    "park": "IoA",
    "zone": "Universal",
    "service": "Mesa",
    "a": 35,
    "c": null,
    "note": "Entrées oficiales $24–49 · 18% automático para 6+",
    "protein": 4,
    "proteinNote": "Filete y cerdo a buen precio para restaurante de parque",
    "dishes": "Medallones de res $37, salmón $39, pollo $34, hamburguesa Wagyu $26",
    "res": "App/web Universal (180 d)",
    "seating": "Mesas · cueva con cascada",
    "tips": "CONFIRMADA: 2-ene 13:00 para 8 · ID 639283096121236992. Llegar 12:50; 18% automático para el grupo.",
    "priceVerified": true
  },
  {
    "id": "r4",
    "name": "Spit Fyre Grill",
    "famoso": "Ribs",
    "park": "Epic",
    "zone": "Universal",
    "service": "Rápido",
    "a": 19,
    "c": 11,
    "note": "≈Costillas ~$19 · estimado; menú Epic sin precios visibles al 27-dic",
    "protein": 5,
    "proteinNote": "Costillas y pollo al fuego: top proteína/$ de Epic",
    "dishes": "Ribs, pollo, mac & cheese",
    "res": "No requiere",
    "seating": "Mesas con vista al show de dragones",
    "tips": "Ver el show de agua Fyre Drill desde la terraza.",
    "priceVerified": false
  },
  {
    "id": "r5",
    "name": "Das Stakehaus",
    "famoso": "Steak",
    "park": "Epic",
    "zone": "Universal",
    "service": "Rápido",
    "a": 21,
    "c": 11,
    "note": "≈Steak QS ~$21 · estimado; menú Epic sin precios visibles al 27-dic",
    "protein": 4,
    "proteinNote": "Steak en restaurante rápido (tema vampiros)",
    "dishes": "Steak, pollo, ensaladas",
    "res": "No requiere",
    "seating": "Mesas temáticas Dark Universe",
    "tips": "De los pocos QS con steak real.",
    "priceVerified": false
  },
  {
    "id": "r6",
    "name": "Toadstool Cafe",
    "famoso": "Super Mushroom Soup",
    "park": "Epic",
    "zone": "Universal",
    "service": "Mesa",
    "a": 28,
    "c": 13,
    "note": "≈Platos $18-35 · estimado; menú Epic sin precios visibles al 27-dic",
    "protein": 3,
    "proteinNote": "Experiencia > proteína, pero hay pollo y pasta con carne",
    "dishes": "Super Mushroom Soup, Mt. Beanpole Cake",
    "res": "App Universal (muy demandada)",
    "seating": "Mesas con 'ventanas' animadas de Nintendo",
    "tips": "Reservar apenas se abra: la experiencia favorita de niños en Epic.",
    "priceVerified": false
  },
  {
    "id": "r7",
    "name": "The Leaky Cauldron",
    "famoso": "Bangers & mash",
    "park": "USF",
    "zone": "Universal",
    "service": "Rápido",
    "a": 18,
    "c": 10,
    "note": "Platos británicos ~$16-20",
    "protein": 4,
    "proteinNote": "Bangers & mash, cottage pie: comida contundente",
    "dishes": "Bangers & mash, fish & chips, butterbeer",
    "res": "No requiere",
    "seating": "Mesas techadas en Diagon Alley",
    "tips": "Ir 11:00 o 14:30 para evitar la marea."
  },
  {
    "id": "r8",
    "name": "Today Cafe",
    "famoso": "Bowls de proteína",
    "park": "USF",
    "zone": "Universal",
    "service": "Rápido",
    "a": 17,
    "c": null,
    "note": "Sandwiches/platos oficiales $15.99–18.99",
    "protein": 4,
    "proteinNote": "Bowls con pollo/pavo: de lo más sano en USF",
    "dishes": "Bowls de proteína, sandwiches de pavo",
    "res": "No requiere",
    "seating": "Algunas mesas",
    "tips": "Opción saludable top dentro de USF.",
    "priceVerified": true
  },
  {
    "id": "r9",
    "name": "Bigfire",
    "famoso": "Chuleta BBQ de la casa",
    "kids": "Menú infantil: chicken fingers, sliders de queso, mac & cheese, skewers y sirloin 4 oz, con manzana o uvas. $12–14.",
    "park": "CityWalk",
    "zone": "Universal",
    "service": "Mesa",
    "a": 45,
    "c": null,
    "note": "Entrées oficiales $26–88 · 18% automático para 6+",
    "protein": 5,
    "proteinNote": "Cortes de carne al fuego de leña: excelente calidad",
    "dishes": "Filet $52, chuleta BBQ $42, salmón $39, pollo $35, burger $26",
    "res": "App/web Universal (90 d)",
    "seating": "Mesas amplias · ambiente lodge",
    "tips": "CONFIRMADA: 6-ene 20:00 para 7 · ID 639283093226406400. 18% automático para el grupo.",
    "priceVerified": true
  },
  {
    "id": "r10",
    "name": "NBC Sports Grill & Brew",
    "famoso": "Alitas y ribs",
    "kids": "Kids Menu (hasta 9 años): sliders de carne, chicken fingers, pollo a la parrilla, mac & cheese y flatbread de queso. $11,95 c/u.",
    "park": "CityWalk",
    "zone": "Universal",
    "service": "Mesa",
    "a": 26,
    "c": 12,
    "note": "Platos $18-32",
    "protein": 4,
    "proteinNote": "Alitas, burgers, ribs: proteína sólida a precio justo",
    "dishes": "Alitas, ribs, burgers",
    "res": "Walk-in usualmente",
    "seating": "Mesas + 100 pantallas",
    "tips": "Buena opción sin reserva cuando todo está lleno."
  },
  {
    "id": "r12",
    "name": "The Cowfish",
    "famoso": "Burgushi (sushi + burger fusionado)",
    "kids": "Kids' Bento Boxes (9 años o menos): nuggets, sushi PB&J, California roll, mac & cheese y mini burgers, con dos guarniciones. $13–14.",
    "park": "CityWalk",
    "zone": "Universal",
    "service": "Mesa",
    "a": 30,
    "c": 12,
    "note": "Sushi + burgers $20-38",
    "protein": 4,
    "proteinNote": "Burgushi: lo mejor de dos mundos",
    "dishes": "Burgushi, sushi rolls, burgers",
    "res": "App/web Universal (180 d)",
    "seating": "Mesas modernas",
    "tips": "Algo para todos: sushi para los adultos, burgers para las niñas."
  },
  {
    "id": "r13",
    "name": "Voodoo Doughnut",
    "famoso": "Donas gigantes coloridas (Voodoo Doll, Grape Ape)",
    "park": "CityWalk",
    "zone": "Universal",
    "service": "Rápido",
    "a": 6,
    "c": null,
    "note": "Donas $4-8",
    "protein": 1,
    "proteinNote": "Es postre: antojo, no proteína",
    "dishes": "Donas gigantes icónicas",
    "res": "No requiere",
    "seating": "Pocas mesas",
    "tips": "Comprar una caja para el hotel: desayuno barato del día siguiente."
  },
  {
    "id": "r16",
    "name": "Regal Eagle Smokehouse",
    "famoso": "Brisket",
    "park": "EPCOT",
    "zone": "Disney",
    "service": "Rápido",
    "a": 17,
    "c": 11,
    "note": "BBQ ~$15-19",
    "protein": 5,
    "proteinNote": "Brisket y costillas estilo Texas en EPCOT",
    "dishes": "Brisket, ribs, sampler de BBQ",
    "res": "No requiere",
    "seating": "Mesas techadas enormes",
    "tips": "El mejor QS de EPCOT para comer mucho y bien."
  },
  {
    "id": "r11",
    "name": "Antojitos",
    "famoso": "Fajitas para compartir",
    "kids": "Menú infantil (9 años o menos): pollo a la parrilla, tacos de pollo o carne molida y quesadillas, con uvas, manzana o arroz. $11,95.",
    "park": "CityWalk",
    "zone": "Universal",
    "service": "Mesa",
    "a": 26,
    "c": 12,
    "note": "Mexicana $18-32",
    "protein": 4,
    "proteinNote": "Tacos de carne asada, fajitas para compartir",
    "dishes": "Fajitas, tacos, guacamole en mesa",
    "res": "App/web Universal (90 d)",
    "seating": "Mesas · ambiente festivo",
    "tips": "Fajitas para 2 rinden para 3 niñas."
  },
  {
    "id": "r31",
    "name": "The Polite Pig",
    "famoso": "Brisket",
    "park": "Springs",
    "zone": "Disney Springs",
    "service": "Rápido",
    "a": 17,
    "c": 10,
    "note": "BBQ $14-20",
    "protein": 5,
    "proteinNote": "BBQ nominado a James Beard: brisket y pollo top a precio QS",
    "dishes": "Brisket, pulled pork, pollo ahumado, sides",
    "res": "No requiere",
    "seating": "Mesas amplias",
    "tips": "EL MEJOR proteína/$ de Disney Springs. Llegar antes de 18:00."
  },
  {
    "id": "r32",
    "name": "Chicken Guy!",
    "famoso": "Chicken tenders con salsas",
    "park": "Springs",
    "zone": "Disney Springs",
    "service": "Rápido",
    "a": 11,
    "c": 8,
    "note": "Tenders ~$9-13",
    "protein": 4,
    "proteinNote": "Tenders de pollo de Guy Fieri: barato y rico",
    "dishes": "Chicken tenders + 22 salsas",
    "res": "No requiere",
    "seating": "Pocas mesas",
    "tips": "El almuerzo más barato y proteico de Springs para 7 (~$75 todos)."
  },
  {
    "id": "r33",
    "name": "Homecomin'",
    "famoso": "Fried chicken",
    "park": "Springs",
    "zone": "Disney Springs",
    "service": "Mesa",
    "a": 29,
    "c": 13,
    "note": "Comida sureña $22-38",
    "protein": 4,
    "proteinNote": "El fried chicken más famoso de Disney",
    "dishes": "Fried chicken, thigh high chicken biscuits",
    "res": "App Disney/OpenTable · MUY difícil",
    "seating": "Mesas con vista a la laguna",
    "tips": "Reservar con 60 días. Si no hay: walk-up barra a veces disponible."
  },
  {
    "id": "r34",
    "name": "The Boathouse",
    "famoso": "Lobster roll",
    "park": "Springs",
    "zone": "Disney Springs",
    "service": "Mesa",
    "a": 38,
    "c": 13,
    "note": "Steaks/seafood $28-60",
    "protein": 5,
    "proteinNote": "Steaks y mariscos premium; porciones enormes",
    "dishes": "Filete, salmón, lobster roll, burgers",
    "res": "OpenTable/web",
    "seating": "Mesas frente al agua + amphicars",
    "tips": "Pedir mesa en el muelle al atardecer."
  },
  {
    "id": "r35",
    "name": "Raglan Road",
    "famoso": "Fish & chips",
    "park": "Springs",
    "zone": "Disney Springs",
    "service": "Mesa",
    "a": 28,
    "c": 12,
    "note": "Pub irlandés $22-35",
    "protein": 4,
    "proteinNote": "Fish & chips y shepherd's pie + SHOW IRLANDÉS GRATIS",
    "dishes": "Fish & chips, ribs, bread pudding",
    "res": "OpenTable/web",
    "seating": "Mesas frente al escenario",
    "tips": "Música y baile irlandés EN VIVO incluido con la cena: comida + show."
  },
  {
    "id": "r36",
    "name": "Morimoto Asia",
    "famoso": "Pato Pekín",
    "park": "Springs",
    "zone": "Disney Springs",
    "service": "Mesa",
    "a": 36,
    "c": 14,
    "note": "Asiática $25-55",
    "protein": 4,
    "proteinNote": "Pato laqueado, sushi, ramen",
    "dishes": "Pato Pekín, Morimoto ramen, sushi",
    "res": "OpenTable",
    "seating": "Mesas elegantes 2 pisos",
    "tips": "El ramen es excelente para noche fría."
  },
  {
    "id": "r37",
    "name": "Wine Bar George",
    "famoso": "Mac & cheese trufado",
    "park": "Springs",
    "zone": "Disney Springs",
    "service": "Mesa",
    "a": 32,
    "c": 12,
    "note": "Tapas y tablas $25-45",
    "protein": 4,
    "proteinNote": "Tablas de quesos/charcutería + skirt steak",
    "dishes": "Tablas para compartir, skirt steak, mac & cheese trufado",
    "res": "OpenTable",
    "seating": "Mesas + terraza",
    "tips": "Tablas para compartir = perfecto para grupos que picotean."
  },
  {
    "id": "r38",
    "name": "Jaleo",
    "famoso": "Paella",
    "park": "Springs",
    "zone": "Disney Springs",
    "service": "Mesa",
    "a": 40,
    "c": null,
    "note": "Tapas españolas $30-55",
    "protein": 4,
    "proteinNote": "Tapas de José Andrés: jamón, croquetas, carne",
    "dishes": "Tapas, paella (para 2-4)",
    "res": "OpenTable",
    "seating": "Mesas modernas",
    "tips": "La paella familiar es una experiencia para los 7."
  },
  {
    "id": "r39",
    "name": "Cafe Mineiro Brazilian Steakhouse",
    "famoso": "Rodizio de carnes",
    "park": "Otros",
    "zone": "Fuera (I-Drive)",
    "service": "Buffet",
    "a": 30,
    "c": 15,
    "note": "Rodizio AYCE ~$28-34 adulto",
    "protein": 5,
    "proteinNote": "TODO LO QUE PUEDAS COMER: 10+ cortes servidos a la mesa. EL MEJOR proteína/$ de Orlando",
    "dishes": "Rodizio de carnes + barra de ensaladas",
    "res": "Walk-in o web",
    "seating": "Mesas grandes",
    "tips": "7 personas ≈ $210-240 con carne ILIMITADA. Imbatible tras día de compras."
  },
  {
    "id": "r40",
    "name": "Bolay",
    "famoso": "Bol personalizable",
    "park": "Otros",
    "zone": "Fuera (varios)",
    "service": "Rápido",
    "a": 13,
    "c": 8,
    "note": "Bowls ~$12-15",
    "protein": 5,
    "proteinNote": "Bowls frescos: doble proteína (pollo+steak) por $14",
    "dishes": "Bol personalizable: base + 2 proteínas + veggies",
    "res": "No requiere",
    "seating": "Mesas",
    "tips": "La opción sana-barata #1 fuera de parques."
  },
  {
    "id": "r41",
    "name": "Chipotle / Cava (I-Drive)",
    "famoso": "Burrito bowl",
    "park": "Otros",
    "zone": "Fuera (I-Drive)",
    "service": "Rápido",
    "a": 14,
    "c": 9,
    "note": "Bowls ~$12-16",
    "protein": 4,
    "proteinNote": "Doble proteína en el bowl = ~60g por $14",
    "dishes": "Bowls y burritos",
    "res": "No requiere",
    "seating": "Mesas",
    "tips": "Pedir bowl (no burrito) con doble carne = máxima proteína/$."
  },
  {
    "id": "r42",
    "name": "Mr. & Mrs. Crab (Kirkman)",
    "famoso": "S-4 #CrabFam Classic (boil en bolsa)",
    "park": "Otros",
    "zone": "Fuera (I-Drive)",
    "service": "Mesa",
    "a": 25,
    "c": null,
    "note": "Chef's Pick $24.95–$57.95 · S-4 Classic $39.95 · snow crab 1 lb $37.95 · menú oficial 27-dic",
    "protein": 5,
    "proteinNote": "Seafood boil a la libra con camarón, cangrejo y salchicha: proteína alta y compartible",
    "dishes": "S-1 Basics $24.95 · S-4 #CrabFam Classic $39.95 · S-5 Big Eats $57.95 (2–3) · snow crab ½ lb $19.95 / 1 lb $37.95 · camarón ½ lb $13.95",
    "res": "Walk-in · app oficial",
    "seating": "Mesas con mantel de papel · ambiente casual de boil",
    "tips": "Plan 1-ene (12:30): walk-in Mr. & Mrs. Crab Kirkman, 3875 S Kirkman Rd · (407) 751-4900 · Dom–Jue 12:00–22:00 · Vie–Sáb 12:00–23:00. Llamar antes de salir: el horario de New Year's Day y las promos no están garantizados para 8. Alternativa: Golden Corral 5535 S Kirkman Rd.",
    "priceVerified": true
  },
  {
    "id": "r45",
    "name": "Publix (supermercado)",
    "famoso": "Pub Sub",
    "park": "Otros",
    "zone": "Fuera (varios)",
    "service": "Rápido",
    "a": 9,
    "c": null,
    "note": "Subs ~$7-10 · pollo rostizado entero $8",
    "protein": 4,
    "proteinNote": "Pollo rostizado $8 + ensaladas = cena proteica para 2 por $12",
    "dishes": "Pub Subs, pollo rostizado, ensaladas",
    "res": "No",
    "seating": "No (llevar al hotel)",
    "tips": "Comprar desayunos y snacks aquí = ahorro de $50+/día para 7."
  },
  {
    "id": "r46",
    "name": "Golden Corral",
    "famoso": "Buffet + carvery",
    "park": "Otros",
    "zone": "Fuera (varios)",
    "service": "Buffet",
    "a": 19,
    "c": 12,
    "note": "≈$19 adulto estimado · precio/horario festivo no publicado",
    "protein": 4,
    "proteinNote": "Buffet ilimitado con carnes asadas",
    "dishes": "Buffet completo + carvery",
    "res": "Walk-in",
    "seating": "Mesas grandes",
    "tips": "Plan alterno 1-ene: walk-in. El precio y el horario festivo no están publicados; no hay total garantizado.",
    "priceVerified": false
  },
  {
    "id": "r47",
    "name": "Toothsome Chocolate Emporium",
    "famoso": "Milkshakes gigantes",
    "kids": "Kids' Menu (9 años o menos): chicken fingers, mini burger, pollo con arroz, waffle con panceta y mac & cheese. $11,95.",
    "park": "CityWalk",
    "zone": "Universal",
    "service": "Mesa",
    "a": 27,
    "c": 12,
    "note": "Platos $19-34",
    "protein": 3,
    "proteinNote": "Steak y burgers correctos; la fama son los shakes",
    "dishes": "Burgers, steak frites, milkshakes gigantes",
    "res": "App/web Universal (180 d)",
    "seating": "Mesas steampunk",
    "tips": "Un shake para compartir entre 2 niñas (son enormes)."
  },
  {
    "id": "r48",
    "name": "Vivo Italian Kitchen",
    "famoso": "Pizza al horno de leña y pollo parmigiana",
    "kids": "Menú infantil (9 años o menos): espagueti con albóndiga, chicken fingers, pizza de queso o pepperoni, pollo a la parrilla y pasta con mantequilla. $13.",
    "park": "CityWalk",
    "zone": "Universal",
    "service": "Mesa",
    "a": 28,
    "c": 12,
    "note": "Italiana $20-35",
    "protein": 3,
    "proteinNote": "Pastas frescas + pollo parmigiana",
    "dishes": "Pastas, pollo parm, pizzas",
    "res": "App/web Universal (60 d)",
    "seating": "Mesas modernas",
    "tips": "Buena pasta fresca cuando se antoja italiano en Universal."
  },
  {
    "id": "r52",
    "name": "Connections Café (Starbucks)",
    "famoso": "Frappuccino",
    "park": "EPCOT",
    "zone": "Disney",
    "service": "Café/Snack",
    "a": 7,
    "c": null,
    "note": "Café ~$5-8",
    "protein": 1,
    "proteinNote": "Café y sandwiches: energía, no proteína",
    "dishes": "Starbucks completo + sandwiches y bakery",
    "res": "No requiere · mobile order",
    "seating": "Salón amplio con mesas (World Celebration)",
    "tips": "El Starbucks de EPCOT: buen wifi y mesas para recargar celulares a media tarde.",
    "sub": "cafe"
  },
  {
    "id": "r53",
    "name": "L'Artisan des Glaces",
    "famoso": "Brioche prensado con helado",
    "park": "EPCOT",
    "zone": "Disney",
    "service": "Café/Snack",
    "a": 8,
    "c": null,
    "note": "Helado artesanal ~$6-9",
    "protein": 1,
    "proteinNote": "Heladería francesa: el postre top de EPCOT",
    "dishes": "Helados y sorbetes artesanales, macaron con helado, brioche prensado",
    "res": "No requiere",
    "seating": "Pocas mesas (pabellón Francia)",
    "tips": "El helado en brioche prensado (caliente-frío) es legendario: pedir uno por cada 2 personas.",
    "sub": "helado",
    "hype": true
  },
  {
    "id": "r56",
    "name": "Florean Fortescue's Ice-Cream",
    "famoso": "Helado de butterbeer",
    "park": "USF",
    "zone": "Universal",
    "service": "Café/Snack",
    "a": 8,
    "c": null,
    "note": "Helado ~$6-9",
    "protein": 1,
    "proteinNote": "Heladería de Harry Potter: antojo, no proteína",
    "dishes": "Helado de butterbeer, sticky toffee, sabores mágicos",
    "res": "No requiere",
    "seating": "Pocas mesas (Diagon Alley)",
    "tips": "El helado de butterbeer SOLO existe aquí: parada obligatoria en Diagon Alley.",
    "sub": "helado",
    "hype": true
  },
  {
    "id": "r57",
    "name": "Butterbeer (carros de Hogsmeade y Diagon)",
    "famoso": "Butterbeer fría",
    "park": "IoA",
    "zone": "Universal",
    "service": "Café/Snack",
    "a": 9.99,
    "c": null,
    "note": "Butterbeer fría, frozen o caliente $9.99",
    "protein": 1,
    "proteinNote": "Bebida dulce icónica: antojo, no proteína",
    "dishes": "Butterbeer fría, frozen y caliente (solo invierno)",
    "res": "No requiere",
    "seating": "De pie / bancas de Hogsmeade",
    "tips": "La frozen es la favorita; la CALIENTE solo sale en invierno y es perfecta para enero. También en USF.",
    "sub": "bebida",
    "hype": true,
    "priceVerified": true
  },
  {
    "id": "r58",
    "name": "Starbucks IoA (Port of Entry)",
    "famoso": "Frappuccino",
    "park": "IoA",
    "zone": "Universal",
    "service": "Café/Snack",
    "a": 7,
    "c": null,
    "note": "Café ~$5-8",
    "protein": 1,
    "proteinNote": "Café: energía, no proteína",
    "dishes": "Starbucks completo",
    "res": "No requiere",
    "seating": "Mesas (entrada del parque)",
    "tips": "Está en la entrada: ideal para el café de llegada o el último antes de salir del parque.",
    "sub": "cafe"
  },
  {
    "id": "r59",
    "name": "Moonship Chocolates & Celestial Sweets",
    "famoso": "Chocolate Celestial",
    "park": "Epic",
    "zone": "Universal",
    "service": "Café/Snack",
    "a": 9,
    "c": null,
    "note": "Chocolates ~$6-12",
    "protein": 1,
    "proteinNote": "Chocolatería artesanal: antojo, no proteína",
    "dishes": "Chocolates artesanales y dulces de Celestial Park",
    "res": "No requiere",
    "seating": "Mostrador (Celestial Park)",
    "tips": "El postre de lujo para la caminata nocturna por Celestial Park iluminado.",
    "sub": "postre",
    "hype": true
  },
  {
    "id": "r60",
    "name": "Gideon's Bakehouse",
    "famoso": "Cookie de media libra",
    "park": "Springs",
    "zone": "Disney Springs",
    "service": "Café/Snack",
    "a": 6,
    "c": null,
    "note": "Cookies ~$6 c/u",
    "protein": 1,
    "proteinNote": "Las cookies más famosas de Orlando: antojo, no proteína",
    "dishes": "Cookies de media libra (chocolate chip + edición limitada del mes)",
    "res": "Fila virtual",
    "seating": "Pocas mesas",
    "tips": "Registrarse en la fila virtual APENAS llegan a Springs y volver 1-2 h después: se agotan.",
    "sub": "postre",
    "hype": true
  },
  {
    "id": "r61",
    "name": "Ghirardelli Soda Fountain",
    "famoso": "Sundae de chocolate",
    "park": "Springs",
    "zone": "Disney Springs",
    "service": "Café/Snack",
    "a": 12,
    "c": null,
    "note": "Sundaes ~$10-14",
    "protein": 1,
    "proteinNote": "Sundaes gigantes: antojo, no proteína",
    "dishes": "Sundaes enormes, chocolate caliente, squares de chocolate de regalo",
    "res": "No requiere",
    "seating": "Mesas",
    "tips": "Un sundae alcanza para 2-3 personas: pedir varios para compartir y probar de todo.",
    "sub": "helado"
  },
  {
    "id": "r67",
    "name": "Kringla Bakeri Og Kafe",
    "famoso": "School Bread",
    "park": "EPCOT",
    "zone": "Disney",
    "service": "Café/Snack",
    "sub": "postre",
    "hype": true,
    "a": 6,
    "c": null,
    "note": "Bakery ~$5-8",
    "protein": 1,
    "proteinNote": "Bakery noruego: antojo, no proteína",
    "dishes": "School Bread (bollo de crema y coco), Lefse, Troll Horn",
    "res": "No requiere",
    "seating": "Mesas del pabellón Noruega",
    "tips": "El School Bread es EL snack de culto de EPCOT desde hace décadas: probarlo es tradición."
  },
  {
    "id": "r68",
    "name": "Les Halles Boulangerie-Patisserie",
    "famoso": "Macaron",
    "park": "EPCOT",
    "zone": "Disney",
    "service": "Café/Snack",
    "sub": "postre",
    "hype": true,
    "a": 9,
    "c": null,
    "note": "Repostería francesa ~$5-9",
    "protein": 1,
    "proteinNote": "Patisserie francesa: antojo, no proteína",
    "dishes": "Macarons, éclairs, napoleones, croissants, baguettes",
    "res": "No requiere",
    "seating": "Pocas mesas (fondo del pabellón Francia)",
    "tips": "Panadería francesa real: ir temprano, los mejores postres se agotan por la tarde."
  },
  {
    "id": "r79",
    "name": "Lard Lad Donuts",
    "famoso": "Big Pink Donut",
    "park": "USF",
    "zone": "Universal",
    "service": "Café/Snack",
    "sub": "postre",
    "hype": true,
    "a": 7,
    "c": null,
    "note": "Donas ~$5-8",
    "protein": 1,
    "proteinNote": "Donas: antojo, no proteína",
    "dishes": "Big Pink Donut (dona rosa gigante de Los Simpson), donas normales",
    "res": "No requiere",
    "seating": "Mesas de Springfield",
    "tips": "La Big Pink alcanza para 3-4 personas y es LA foto de Springfield."
  },
  {
    "id": "r80",
    "name": "TODAY Cafe",
    "famoso": "Café de especialidad",
    "park": "USF",
    "zone": "Universal",
    "service": "Café/Snack",
    "sub": "cafe",
    "a": 8,
    "c": null,
    "note": "Café ~$5-8",
    "protein": 1,
    "proteinNote": "Café y pastelería: energía ligera",
    "dishes": "Cafés de especialidad, sandwiches de desayuno, pastelería",
    "res": "No requiere",
    "seating": "Salón temático del show TODAY",
    "tips": "El café con más diseño de USF, justo en la entrada: ideal apenas abren."
  },
  {
    "id": "r81",
    "name": "San Francisco Pastry Company",
    "famoso": "Croissant",
    "park": "USF",
    "zone": "Universal",
    "service": "Café/Snack",
    "sub": "postre",
    "a": 7,
    "c": null,
    "note": "Pastelería ~$5-8",
    "protein": 1,
    "proteinNote": "Pastelería: antojo, no proteína",
    "dishes": "Croissants, napoleones, cheesecake, café",
    "res": "No requiere",
    "seating": "Mesas (zona San Francisco)",
    "tips": "Pastelería subestimada: casi sin fila y postres grandes para compartir."
  },
  {
    "id": "r82",
    "name": "Honeydukes",
    "famoso": "Chocolate Frog",
    "park": "IoA",
    "zone": "Universal",
    "service": "Café/Snack",
    "sub": "postre",
    "hype": true,
    "a": 8,
    "c": null,
    "note": "Dulces ~$5-12",
    "protein": 1,
    "proteinNote": "Dulces de Harry Potter: antojo",
    "dishes": "Chocolate Frog (con carta coleccionable), Bertie Bott's Every Flavour Beans, fudge",
    "res": "No requiere",
    "seating": "Tienda (Hogsmeade)",
    "tips": "La rana de chocolate con carta de mago es el souvenir comestible #1 de Harry Potter."
  },
  {
    "id": "r83",
    "name": "Hop on Pop Ice Cream Shop",
    "famoso": "Cono estilo Dr. Seuss",
    "park": "IoA",
    "zone": "Universal",
    "service": "Café/Snack",
    "sub": "helado",
    "a": 7,
    "c": null,
    "note": "Helado ~$6-8",
    "protein": 1,
    "proteinNote": "Helado: antojo, no proteína",
    "dishes": "Conos y sundaes estilo Dr. Seuss",
    "res": "No requiere",
    "seating": "Mesas (Seuss Landing)",
    "tips": "El helado con más colorido del parque: las niñas lo aman."
  },
  {
    "id": "r84",
    "name": "Croissant Moon Bakery",
    "famoso": "Croissant",
    "park": "IoA",
    "zone": "Universal",
    "service": "Café/Snack",
    "sub": "cafe",
    "a": 8,
    "c": null,
    "note": "Bakery y café ~$5-9",
    "protein": 1,
    "proteinNote": "Café y panadería: energía ligera",
    "dishes": "Croissants, muffins, sándwiches de desayuno, café",
    "res": "No requiere",
    "seating": "Mesas (Port of Entry)",
    "tips": "Desayuno tranquilo apenas entras al parque, antes de correr a Hagrid's."
  },
  {
    "id": "r85",
    "name": "Cinnabon",
    "famoso": "Cinnamon roll clásico (y Minibon)",
    "park": "CityWalk",
    "zone": "Universal",
    "service": "Café/Snack",
    "sub": "postre",
    "a": 7,
    "c": null,
    "note": "Rolls ~$5-8",
    "protein": 1,
    "proteinNote": "Cinnamon rolls: antojo, no proteína",
    "dishes": "Cinnamon rolls clásicos y Minibon, café",
    "res": "No requiere",
    "seating": "Pocas mesas (CityWalk)",
    "tips": "El olor te atrapa al pasar: caja de Minibons para el hotel."
  },
  {
    "id": "r86",
    "name": "Cold Stone Creamery",
    "famoso": "Helado mezclado en piedra fría",
    "park": "CityWalk",
    "zone": "Universal",
    "service": "Café/Snack",
    "sub": "helado",
    "a": 9,
    "c": null,
    "note": "Helado ~$7-10",
    "protein": 1,
    "proteinNote": "Helado mezclado: antojo, no proteína",
    "dishes": "Helado mezclado en piedra fría con toppings a elegir",
    "res": "No requiere",
    "seating": "Mesas (CityWalk)",
    "tips": "Armar el Create Your Own con brownie: el postre de despedida de CityWalk."
  },
  {
    "id": "r87",
    "name": "Starbucks CityWalk",
    "famoso": "Frappuccino",
    "park": "CityWalk",
    "zone": "Universal",
    "service": "Café/Snack",
    "sub": "cafe",
    "a": 7,
    "c": null,
    "note": "Café ~$5-8",
    "protein": 1,
    "proteinNote": "Starbucks: energía + café",
    "dishes": "Menú Starbucks completo",
    "res": "No requiere",
    "seating": "Salón amplio",
    "tips": "El café de llegada antes de entrar a los parques: abre temprano."
  },
  {
    "id": "r88",
    "name": "Amorette's Patisserie",
    "famoso": "Mickey Dome Cake",
    "park": "Springs",
    "zone": "Disney Springs",
    "service": "Café/Snack",
    "sub": "postre",
    "hype": true,
    "a": 9,
    "c": null,
    "note": "Postres ~$8-12",
    "protein": 1,
    "proteinNote": "Pastelería de autor: antojo",
    "dishes": "Mickey Dome Cake, petit cakes, macarons, éclairs",
    "res": "No requiere",
    "seating": "Pocas mesas",
    "tips": "La pastelería de autor de Springs: el dome cake de Mickey es arte (y viral)."
  },
  {
    "id": "r89",
    "name": "The Ganachery",
    "famoso": "Ganache de 16 sabores",
    "park": "Springs",
    "zone": "Disney Springs",
    "service": "Café/Snack",
    "sub": "postre",
    "a": 9,
    "c": null,
    "note": "Chocolates ~$6-12",
    "protein": 1,
    "proteinNote": "Chocolate artesanal: antojo",
    "dishes": "Ganaches de 16 sabores, paletas de chocolate, s'mores",
    "res": "No requiere",
    "seating": "Pocas mesas",
    "tips": "Chocolatería boutique con chocolatero en vivo: la paleta con flor de sal."
  },
  {
    "id": "r90",
    "name": "Vivoli il Gelato",
    "famoso": "Gelato",
    "park": "Springs",
    "zone": "Disney Springs",
    "service": "Café/Snack",
    "sub": "helado",
    "a": 8,
    "c": null,
    "note": "Gelato ~$6-9",
    "protein": 1,
    "proteinNote": "Gelato: antojo, no proteína",
    "dishes": "Gelato italiano, affogato, copas",
    "res": "No requiere",
    "seating": "Pocas mesas",
    "tips": "Gelato de tradición florentina: el affogato (gelato + espresso) para los adultos."
  },
  {
    "id": "r91",
    "name": "Salt & Straw",
    "famoso": "Sea Salt con Caramel Ribbons",
    "park": "Springs",
    "zone": "Disney Springs",
    "service": "Café/Snack",
    "sub": "helado",
    "hype": true,
    "a": 8,
    "c": null,
    "note": "Helado ~$6-9",
    "protein": 1,
    "proteinNote": "Helado de culto: antojo",
    "dishes": "Sabores locos rotativos: Sea Salt con Caramel Ribbons, Honey Lavender, ediciones mensuales",
    "res": "No requiere",
    "seating": "Pocas mesas",
    "tips": "La heladería de culto de Portland: pidan muestras gratis antes de elegir."
  },
  {
    "id": "r92",
    "name": "Sprinkles",
    "famoso": "Cupcake",
    "park": "Springs",
    "zone": "Disney Springs",
    "service": "Café/Snack",
    "sub": "postre",
    "hype": true,
    "a": 6,
    "c": null,
    "note": "Cupcakes ~$5-7",
    "protein": 1,
    "proteinNote": "Cupcakes: antojo",
    "dishes": "Cupcakes, cookies, helado + la famosa Cupcake ATM 24h",
    "res": "No requiere",
    "seating": "Pocas mesas",
    "tips": "El cajero automático de cupcakes es la atracción gratis más divertida de Springs."
  },
  {
    "id": "r93",
    "name": "Everglazed Donuts & Cold Brew",
    "famoso": "Dona maple bacon",
    "park": "Springs",
    "zone": "Disney Springs",
    "service": "Café/Snack",
    "sub": "postre",
    "hype": true,
    "a": 7,
    "c": null,
    "note": "Donas ~$5-8",
    "protein": 1,
    "proteinNote": "Donas gourmet: antojo",
    "dishes": "Donas gourmet (maple bacon, s'mores, Fruity Pebbles), cold brew",
    "res": "No requiere",
    "seating": "Mesas",
    "tips": "Fila movida pero rápida: dona de maple-bacon + cold brew = desayuno de campeones."
  },
  {
    "id": "r94",
    "name": "Sunshine Churros",
    "famoso": "Churros rellenos",
    "park": "Springs",
    "zone": "Disney Springs",
    "service": "Café/Snack",
    "sub": "snack",
    "a": 6,
    "c": null,
    "note": "Churros ~$5-7",
    "protein": 1,
    "proteinNote": "Churros: antojo",
    "dishes": "Churros clásicos y rellenos (dulce de leche, Nutella)",
    "res": "No requiere",
    "seating": "De pie",
    "tips": "El snack caminable perfecto para recorrer Springs."
  },
  {
    "id": "r69",
    "name": "Karamel-Küche",
    "famoso": "Manzana acaramelada",
    "park": "EPCOT",
    "zone": "Disney",
    "service": "Café/Snack",
    "sub": "postre",
    "a": 7,
    "c": null,
    "note": "Caramelos ~$5-9",
    "protein": 1,
    "proteinNote": "Caramelo artesanal: antojo, no proteína",
    "dishes": "Caramelos Werther's hechos a mano, manzanas acarameladas, palomitas de caramelo",
    "res": "No requiere",
    "seating": "Mostrador (Alemania)",
    "tips": "Huele a caramelo desde la calle: las palomitas de caramelo viajan perfectas al hotel."
  },
  {
    "id": "r70",
    "name": "Refreshment Port",
    "famoso": "Poutine",
    "park": "EPCOT",
    "zone": "Disney",
    "service": "Café/Snack",
    "sub": "snack",
    "hype": true,
    "a": 9,
    "c": null,
    "note": "Poutine ~$9-11",
    "protein": 1,
    "proteinNote": "Poutine: snack salado contundente",
    "dishes": "Poutine clásico y beef brisket poutine",
    "res": "No requiere",
    "seating": "Mesas al aire libre (Canadá)",
    "tips": "El snack salado más amado de EPCOT: parada fija del paseo por World Showcase."
  },
  {
    "id": "r71",
    "name": "Kabuki Café",
    "famoso": "Kakigori",
    "park": "EPCOT",
    "zone": "Disney",
    "service": "Café/Snack",
    "sub": "helado",
    "a": 7,
    "c": null,
    "note": "Kakigori ~$6-8",
    "protein": 1,
    "proteinNote": "Raspado japonés: antojo, no proteína",
    "dishes": "Kakigori (raspado con leche condensada), helado de té verde",
    "res": "No requiere",
    "seating": "De pie (Japón)",
    "tips": "El kakigori arcoíris con 'sweet milk' es el anti-calor oficial de World Showcase."
  },
  {
    "id": "r72",
    "name": "Funnel Cakes (pabellón USA)",
    "famoso": "Funnel cake",
    "park": "EPCOT",
    "zone": "Disney",
    "service": "Café/Snack",
    "sub": "postre",
    "a": 8,
    "c": null,
    "note": "Funnel cake ~$7-9",
    "protein": 1,
    "proteinNote": "Funnel cake: antojo, no proteína",
    "dishes": "Funnel cake clásico con azúcar en polvo y toppings de temporada",
    "res": "No requiere",
    "seating": "Mesas del pabellón American Adventure",
    "tips": "Simple, gigante y perfecto para compartir."
  },
  {
    "id": "r111",
    "name": "The Blue Dragon",
    "famoso": "Wagyu",
    "park": "Epic",
    "zone": "Universal",
    "service": "Mesa",
    "a": 38,
    "c": null,
    "note": "≈$38 pp estimado · menú oficial sin precios · 18% automático para 6+",
    "protein": 4,
    "proteinNote": "Wagyu y otras proteínas; precio no publicado",
    "dishes": "Wagyu, sea bass, beef & broccoli, noodles, ramen",
    "res": "App/portal Universal",
    "seating": "Interior neón + terraza sobre Celestial Park",
    "tips": "CONFIRMADA: 3-ene 19:00 para 8 · ID 639291479245311104. Menú oficial sin precios publicados; 18% automático.",
    "priceVerified": false
  },
  {
    "id": "r112",
    "name": "The Oak & Star Tavern",
    "famoso": "Costillas BBQ",
    "park": "Epic",
    "zone": "Universal",
    "service": "Rápido",
    "a": 22,
    "c": null,
    "note": "≈$22 por adulto · estimado no verificado · estimado; menú Epic sin precios visibles al 27-dic",
    "protein": 5,
    "proteinNote": "BBQ del cosmos: costillas, brisket y pollo ahumado",
    "dishes": "Platos BBQ, costillas, cerveza artesanal",
    "res": "No requiere",
    "seating": "Jardín cósmico + bar The Plastered Owl (música en vivo diaria desde 10:45)",
    "tips": "",
    "priceVerified": false
  },
  {
    "id": "r114",
    "name": "The Palm (Hard Rock Hotel)",
    "famoso": "NY Strip / Filet mignon (prime)",
    "park": "Otros",
    "zone": "Universal (hoteles)",
    "service": "Mesa",
    "a": 60,
    "c": null,
    "note": "Cortes oficiales $48–99.50 · sides desde $9.50",
    "protein": 5,
    "proteinNote": "Cortes prime de res + jumbo lobster: proteína de máxima categoría",
    "dishes": "Filet $49.50–52.50, NY Strip $48–52, rib-eye $59",
    "res": "(407) 503-7256 u online",
    "seating": "Steakhouse de NY con caricaturas de famosos · salones privados",
    "tips": "CONFIRMADA: 2-ene 20:00 para 8 · OpenTable #2110135415. No-show $50/pp según confirmación; dress code resort/business-casual.",
    "priceVerified": true
  },
  {
    "id": "r122",
    "name": "La Crêperie de Paris",
    "famoso": "Galette Complete (jamón, queso, huevo)",
    "park": "EPCOT",
    "zone": "Disney",
    "service": "Mesa",
    "a": 26,
    "c": null,
    "note": "Rango oficial $15–34.99 por adulto · sin alcohol/impuestos/propina",
    "protein": 4,
    "proteinNote": "Galette de trigo sarraceno con huevo, jamón, queso, pollo o salmón + crepes dulces — proteína real a $$",
    "dishes": "Galettes: Complete (jamón/queso/huevo), Savoyarde, pollo, salmón · crepes dulces de postre",
    "res": "Consultar canal oficial",
    "seating": "Salón interior climatizado de Francia — cómodo y sentado, ideal para el abuelo",
    "tips": "NYE: 2 mesas de 4 · Ivan 18:10 #356305081685 · Lina 18:20 #356305087171. Pedir mesas adyacentes.",
    "priceVerified": true
  }
];

const SHOWS = [
  {
    "park": "EPCOT",
    "name": "Luminous: The Symphony of Us",
    "type": "Nocturno",
    "times": "31-dic 18:30 · oficial",
    "dur": 20,
    "arrive": "30-45 min",
    "seat": "No",
    "note": "Show separado de Cheers to the New Year 23:54."
  },
  {
    "park": "EPCOT",
    "name": "Cheers to the New Year: A Sparkling Celebration",
    "type": "Nocturno",
    "times": "31-dic 23:54 · oficial",
    "dur": 8,
    "arrive": "Posición disponible 22:15; no exige acampar",
    "seat": "No",
    "note": "Presentación breve y exclusiva de NYE; prioridad sobre atracciones. Cena 18:10/18:20 intacta.",
    "validFrom": "2026-12-31",
    "validTo": "2026-12-31"
  },
  {
    "park": "EPCOT",
    "name": "Voices of Liberty",
    "type": "Musical",
    "times": "~12:15-17:15 cada hora · horario típico",
    "dur": 15,
    "arrive": "15 min",
    "seat": "SÍ · rotunda techada",
    "note": "Coro a capella espectacular en el pabellón de EE.UU."
  },
  {
    "park": "EPCOT",
    "name": "Mariachi Cobre (México)",
    "type": "Calle",
    "times": "Varias veces PM",
    "dur": 20,
    "arrive": "10 min",
    "seat": "Algunas",
    "note": "Mariachi de clase mundial, gratis."
  },
  {
    "park": "EPCOT",
    "name": "Matsuriza Taiko (Japón)",
    "type": "Calle",
    "times": "Varias veces PM",
    "dur": 15,
    "arrive": "10 min",
    "seat": "No",
    "note": "Tambores japoneses potentes."
  },
  {
    "park": "USF",
    "name": "The Bourne Stuntacular",
    "type": "Teatro",
    "times": "Continuo (cada ~45 min)",
    "dur": 25,
    "arrive": "20 min",
    "seat": "SÍ · A/C",
    "note": "Acción en vivo + pantalla gigante. Top 3 shows de Orlando."
  },
  {
    "park": "USF",
    "name": "Universal Orlando's Horror Make-Up Show",
    "type": "Teatro",
    "times": "~Cada hora",
    "dur": 25,
    "arrive": "15 min",
    "seat": "SÍ · A/C",
    "note": "Comedia de efectos especiales."
  },
  {
    "park": "USF",
    "name": "Animal Actors on Location",
    "type": "Teatro",
    "times": "~12:30, 14:00, 15:30 · horario típico",
    "dur": 20,
    "arrive": "15 min",
    "seat": "SÍ",
    "note": "Animales entrenados de películas."
  },
  {
    "park": "USF",
    "name": "The Blues Brothers Show",
    "type": "Calle",
    "times": "Varias veces · horario variable",
    "dur": 20,
    "arrive": "10 min",
    "seat": "No",
    "note": "Concierto callejero con autos y baile."
  },
  {
    "park": "USF",
    "name": "Desfile Macy's Holiday Parade",
    "type": "Desfile",
    "times": "2-ene 17:30 · temporada hasta 3-ene",
    "dur": 30,
    "arrive": "30 min",
    "seat": "No",
    "note": "2-ene: posición 16:30 frente a Mummy/Palace Arcade; alternativa tardía junto a Transformers.",
    "validFrom": "2026-11-14",
    "validTo": "2027-01-03"
  },
  {
    "park": "USF",
    "name": "Celestina Warbeck and the Banshees · Navidad",
    "type": "Calle/Musical",
    "times": "Funciones durante el día · repertorio navideño hasta 3-ene; hora exacta variable",
    "dur": 20,
    "arrive": "10-15 min",
    "seat": "No",
    "note": "Diagon Alley: elegir la primera función compatible después de Mythos; no cruzar USF por una hora que esta guía no fija.",
    "validFrom": "2026-11-14",
    "validTo": "2027-01-03"
  },
  {
    "park": "IoA",
    "name": "Grinchmas Who-liday Spectacular",
    "type": "Teatro/Musical",
    "times": "2-ene 10:15, 11:15, 12:15, 13:15, 15:30, 16:30, 17:30, 18:30",
    "dur": 30,
    "arrive": "45 min en día cargado",
    "seat": "SÍ · techado · no reservado",
    "note": "Elegida primera función 10:15 con fila 9:30; temporada hasta 3-ene.",
    "validFrom": "2026-11-14",
    "validTo": "2027-01-03"
  },
  {
    "park": "IoA",
    "name": "Frog Choir + Triwizard Spirit Rally",
    "type": "Calle/Musical",
    "times": "Varias veces · horario variable",
    "dur": 15,
    "arrive": "10 min",
    "seat": "No",
    "note": "Coro de ranas de Hogwarts + baile de Beauxbatons/Durmstrang en Hogsmeade. Repertorio Frog Choir navideño hasta 3-ene."
  },
  {
    "park": "IoA",
    "name": "The Magic of Christmas at Hogwarts Castle",
    "type": "Nocturno",
    "times": "Desde anochecer hasta cierre · suele repetirse ≈cada 20 min · hasta 3-ene; horario variable",
    "dur": 0,
    "arrive": "15 min antes del anochecer",
    "seat": "No",
    "note": "2-ene: después de Macy's mediante reingreso a pie a IoA; salir de Hogsmeade 19:10 para The Palm.",
    "validFrom": "2026-11-14",
    "validTo": "2027-01-03"
  },
  {
    "park": "IoA",
    "name": "Oh! The Stories You'll Hear!",
    "type": "Teatro/Musical",
    "times": "Varias veces · horario variable",
    "dur": 15,
    "arrive": "10 min",
    "seat": "SÍ",
    "note": "Musical Dr. Seuss en Seuss Landing."
  },
  {
    "park": "Epic",
    "name": "Le Cirque Arcanus",
    "type": "Teatro",
    "times": "Funciones de horario variable publicadas por Universal",
    "dur": 30,
    "arrive": "30 min",
    "seat": "SÍ · teatro",
    "note": "Circo + magia de Animales Fantásticos."
  },
  {
    "park": "Epic",
    "name": "The Untrainable Dragon",
    "type": "Teatro",
    "times": "Funciones de horario variable publicadas por Universal",
    "dur": 25,
    "arrive": "30 min",
    "seat": "SÍ · teatro",
    "note": "Dragones volando sobre el público."
  },
  {
    "park": "Epic",
    "name": "Snoggletog + Navidad en Epic Universe",
    "type": "Ambientación",
    "times": "Durante horario del parque · último día 3-ene",
    "dur": 0,
    "arrive": "-",
    "seat": "No",
    "note": "Berk, Nintendo, Ministry y Celestial Park: seguir la ruta festiva del día; es decoración/ambiente, no función garantizada.",
    "validFrom": "2026-11-14",
    "validTo": "2027-01-03"
  },
  {
    "park": "Epic",
    "name": "Celestial Park: música y fuentes",
    "type": "Calle",
    "times": "Todo el día · noche iluminada",
    "dur": 0,
    "arrive": "-",
    "seat": "Bancas",
    "note": "El parque central es el show: fuentes, música, jardines."
  },
  {
    "park": "SeaWorld",
    "name": "Orca Encounter",
    "type": "Teatro",
    "times": "~12:00, 15:30 · horario típico",
    "dur": 25,
    "arrive": "20 min",
    "seat": "SÍ · anfiteatro",
    "note": "Las orcas: educativo e impresionante."
  },
  {
    "park": "SeaWorld",
    "name": "Sea Lion & Otter: Flippers, Facts & Fun",
    "type": "Teatro",
    "times": "Horario variable publicado por SeaWorld",
    "dur": 25,
    "arrive": "20 min",
    "seat": "SÍ · anfiteatro",
    "note": "Presentación actual de leones marinos y nutrias; trainer talk antes según programación."
  },
  {
    "park": "Springs",
    "name": "Música en vivo Disney Springs",
    "type": "Concierto/Calle",
    "times": "~18:00-22:00 todas las noches",
    "dur": 0,
    "arrive": "-",
    "seat": "No",
    "note": "3-4 actos gratis: Waterside Stage es el principal."
  },
  {
    "park": "EPCOT",
    "name": "Sergio (Italia) + música de pabellones",
    "type": "Calle",
    "times": "Horario variable",
    "dur": 20,
    "arrive": "10 min",
    "seat": "No",
    "note": "Malabarista cómico + músicos en varios países."
  },
  {
    "park": "EPCOT",
    "name": "The American Adventure",
    "type": "Teatro",
    "times": "~Cada hora",
    "dur": 30,
    "arrive": "10 min",
    "seat": "SÍ · teatro enorme",
    "note": "Animatrónicos de la historia de EE.UU. 30 min sentados con A/C."
  },
  {
    "park": "CityWalk",
    "name": "Música gratis CityWalk + Rising Star karaoke",
    "type": "Concierto",
    "times": "Noches · karaoke ~20:00+",
    "dur": 0,
    "arrive": "-",
    "seat": "Bar",
    "note": "Rising Star: karaoke con banda en vivo (cover ~$7, algunas noches 21+)."
  }
];

const EVENTOS_ORLANDO = [
  {
    "id":"old-town-2027-01-09",
    "date":"2027-01-09",
    "dateLabel":"Sábado 9 de enero",
    "icon":"🚗",
    "name":"Saturday Night Classic Car Show & Cruise · Old Town Kissimmee",
    "type":"Desfile de autos clásicos",
    "time":"Exposición desde 13:00 · desfile 20:30",
    "place":"Old Town Kissimmee",
    "address":"5770 W Irlo Bronson Memorial Hwy, Kissimmee, FL 34746",
    "price":"GRATIS para espectadores · comida y atracciones aparte",
    "family":"Programa semanal para todas las edades",
    "fit":"RECOMENDADO · encaja con el plan ya elegido",
    "note":"Llegada 16:00, paseo por la exposición y cena flexible; el desfile comienza 20:30. Vehículos anteriores a 1985; el evento semanal oficial no publica una excepción para esta fecha.",
    "url":"https://www.myoldtownusa.com/car-shows-events",
    "recommended":true
  },
  {
    "id":"magic-clippers-2027-01-05",
    "date":"2027-01-05",
    "dateLabel":"Martes 5 de enero",
    "icon":"🏀",
    "name":"Orlando Magic vs. Los Angeles Clippers",
    "type":"NBA · baloncesto en vivo",
    "time":"19:00 · puertas 18:00",
    "place":"Kia Center",
    "address":"400 W Church St, Orlando, FL 32801",
    "price":"Entradas a la venta · no incluidas en el presupuesto",
    "family":"Alternativa de noche para las niñas y adultos",
    "fit":"OPCIÓN · sustituye la vuelta opcional a IoA, no se suma",
    "note":"Evento verificado y a la venta. No hay entradas compradas ni reservadas en la guía. El traslado sería Dockside↔Kia Center en 2 Uber.",
    "url":"https://www.kiacenter.com/events/detail/orlando-magic-vs-los-angeles-clippers-010527",
    "recommended":false
  }
];

const COMPRAS = [
  {
    "name": "Orlando Vineland Premium Outlets",
    "zone": "Cerca de Disney (20 min de Springs)",
    "horas": "Lun-Sáb 10:00-21:00 · Dom 10:00-19:00 · horario especial 1-ene no publicado",
    "tam": "160 tiendas",
    "key": "Disney Character Warehouse AQUÍ: merch oficial de parques con 30-70% dcto. Ir APENAS ABRE.",
    "tiendas": "Disney Character Warehouse, Nike, Adidas, Coach, Kate Spade, Lululemon, Columbia",
    "tip": "El Disney Character Warehouse forma fila desde las 9:30: llegar a la apertura."
  },
  {
    "name": "Orlando International Premium Outlets",
    "zone": "International Drive",
    "horas": "Lun-Sáb 10:00-21:00 · Dom 10:00-19:00 · horario especial 31-dic no publicado",
    "tam": "180 tiendas (el más grande de Florida)",
    "key": "El más grande: Nike Factory gigante, Coach, Michael Kors, Polo, Saks Off 5th.",
    "tiendas": "Nike, Coach, Michael Kors, Polo Ralph Lauren, Hugo Boss, Saks Off 5th",
    "tip": "Descargar app SIMON+: cupones extra y cash back gratis."
  }
];

/* v11.2 · tiendas/servicios más cercanos al hotel (Dockside, 7125 Universal Blvd).
   Distancias/tiempos ≈ medidos con Google Maps en coche desde el hotel (27-dic-2026);
   horarios de festivos verificados en las webs oficiales cuando se indican. */
const COMPRAS_CERCANAS = [
  {
    "name": "Trader Joe's · Dr. Phillips",
    "dir": "8323 Sand Lake Rd, Orlando, FL 32819",
    "dist": "≈2,8 mi · 13 min en coche por W Sand Lake Rd",
    "horas": "Dom–Sáb 8:00 AM–9:00 PM · Vie 8:00 AM–9:00 PM · oficial 8 AM–9 PM",
    "aviso": "31 dic cierra 17:00 · 1 ene CERRADO (oficial) · reabre 2-ene 8:00",
    "tel": "(407) 345-0611",
    "nota": "La sede más cercana al hotel (sede Alafaya queda lejos).",
    "url": "https://locations.traderjoes.com/fl/orlando/768/"
  },
  {
    "name": "Walmart Supercenter · Turkey Lake",
    "dir": "8990 Turkey Lake Rd, Orlando, FL 32819",
    "dist": "≈2,5 mi · 12 min en coche por W Sand Lake Rd",
    "horas": "Horario regular hasta 0:00 · horario especial 31-dic/1-ene no publicado",
    "aviso": "Supercenter con despensa, farmacia y óptica; horario especial del 1-ene no publicado",
    "tel": "(407) 351-2229",
    "nota": "El supermercado completo más cercano al hotel (tienda 8101 S John Young Pkwy es 2.ª opción).",
    "url": "https://www.walmart.com/store/finder"
  },
  {
    "name": "Target · Millenia Plaza",
    "dir": "4750 Millenia Plaza Way, Orlando, FL 32839",
    "dist": "≈3,9 mi · 15 min en coche por I-4 E",
    "horas": "Dom–Sáb hasta 23:00 · horario especial del 1-ene no publicado",
    "aviso": "Próximo a Apple Millenia (4200 Conroy Rd): misma parada",
    "tel": "(407) 541-0019",
    "nota": "Opción super/objetivo más cercana al hotel sin ir hasta Disney.",
    "url": "https://www.target.com/store-locator"
  },
  {
    "name": "Primark · The Florida Mall",
    "dir": "8001 S Orange Blossom Trail, Suite 1420B, Orlando, FL 32809",
    "dist": "≈5,3 mi · 19 min en coche",
    "horas": "Dom 11:00–20:00 · Lun–Jue 10:00–20:00 · Vie–Sáb 10:00–21:00 (puede variar festivos)",
    "aviso": "Horario especial del 1-ene no publicado en la ficha consultada",
    "tel": "(321) 241-9058",
    "nota": "También hay Primark en Vineland Outlets (8249 Vineland Ave) si se hace la salida del 5-ene.",
    "url": "https://www.primark.com/us/en/stores/fl/orlando/florida-mall"
  },
  {
    "name": "Walgreens · International Dr",
    "dir": "8959 International Dr, Orlando, FL 32819",
    "dist": "≈2,2 mi · 9 min en coche · a pie ≈43 min",
    "horas": "Abierto 24 h (farmacia con horario propio)",
    "aviso": "Farmacia dentro del complejo Pointe Orlando; horario de farmacia del 1-ene no publicado",
    "tel": "(407) 345-0473",
    "nota": "Farmacia/viaje 24 h más cercana; alternativas: 6201 International Dr y 9650 Universal Blvd.",
    "url": "https://www.walgreens.com/storelocator"
  },
  {
    "name": "Skechers Outlet · International Premium Outlets",
    "dir": "4951 International Dr (local 1C06), Orlando, FL 32819",
    "dist": "≈2,2 mi · 15 min en coche (o en la salida del 5-ene al outlet)",
    "horas": "Mismas que el outlet: Dom–Sáb 10:00–21:00 · Dom 10:00–19:00",
    "aviso": "Outlet de fábrica: descuentos por local, no por centro",
    "tel": "(407) 352-9600",
    "nota": "También en Vineland Outlets (8200 Vineland Ave) el día del 5-ene.",
    "url": "https://www.premiumoutlets.com/outlet/orlando-international/stores/4967-international-dr/skechers"
  },
  {
    "name": "Apple Store · Florida Mall (ABIERTO 1 ENE)",
    "dir": "8001 S Orange Blossom Trail, Orlando, FL 32809",
    "dist": "≈5,3 mi · 18 min en coche (misma parada que Primark)",
    "horas": "1 ene: 10:00–18:00 (horario especial oficial) · habitual 10:00–21:00",
    "aviso": "Apple Millenia (4200 Conroy Rd, 1 ene 10:00–19:00) está más lejos (≈15 min); ambas abren el 1-ene",
    "tel": "(407) 563-1020",
    "nota": "Única Apple verificada con hora publicada de Año Nuevo; reservar Genius Bar si hace falta.",
    "url": "https://www.apple.com/retail/florida-mall/"
  }
];

const SHOPPING_DIAS = [
  {
    "fecha": "5 ene",
    "nivel": "🛍️ Día elegido",
    "nota": "Vineland + International; pronóstico 28-dic 7,8 mm/21%. Compras bajo techo y Bigfire 6-ene protegido; sin intercambio automático."
  },
  {
    "fecha": "9 ene",
    "nivel": "✅ Opcional",
    "nota": "Solo compras pendientes; cierre Universal 19:00. Old Town: exposición 13:00 y desfile 20:30."
  }
];

const NYE = {
  "intro": "31-dic-2026 en EPCOT para 8. Vuelo MCO 13:15 → habitaciones 16:00 → salida 16:30 → EPCOT aproximadamente 17:00. Parque oficial 9:00–1:00. Cena protegida en La Crêperie 18:10/18:20. Luminous 18:30 no es compatible; Cheers 23:54 sí. Ruta base de fiestas: Francia→Marruecos→Japón→Italia/America Gardens→China; variantes sustituyen, no se acumulan.",
  "plan": [
    "Entradas EPCOT para 8 compradas; una reserva de restaurante no garantiza acceso ni reingreso por capacidad.",
    "La Crêperie: Ivan 18:10 #356305081685 y Lina 18:20 #356305087171, 2 mesas de 4. Host 17:55 y solicitud de mesas adyacentes.",
    "Oficial Disney: Luminous 18:30 y Cheers to the New Year 23:54. Son presentaciones distintas; se protege Cheers.",
    "Fiestas 19:00–1:00 según programación publicada; horarios sujetos a cambio en My Disney Experience.",
    "Memory Maker confirmado en la cuenta de Ivan el 28-dic: paquete asignado, confirmación ZDSC26078490; preparar el medio de vinculación antes de entrar."
  ],
  "fotos": {
    "estado": "✅ Memory Maker confirmado en tu cuenta",
    "verificado": "Verificado 28-dic-2026 en My Disney Experience → Mis Planes, Reservaciones y Boletos → Tickets, Pases y Memory Maker.",
    "detalle": "Asignado a Mr. Ivan C Alarcon · confirmación ZDSC26078490. La misma vista muestra 8 boletos de EPCOT válidos para el 31-dic-2026.",
    "acceso": [
      "NO necesitas cédula, pasaporte ni otro documento de identidad para las fotos PhotoPass. El fotógrafo necesita escanear un medio Disney vinculado, no tu identificación personal.",
      "Puedes usar MagicBand, pase digital Disney MagicMobile, tarjeta de entrada o tarjeta Disney PhotoPass. Si no llevas ninguno, pide una tarjeta PhotoPass gratuita al primer fotógrafo y enlázala a tu cuenta.",
      "Para las fotos de los 8, la opción más simple es que Ivan presente el mismo medio vinculado en cada parada. Si cada persona usa su propio boleto/tarjeta, debe estar en Familiares y Amigos y compartir fotos con Ivan.",
      "Memory Maker permite descargar fotos y videos de hasta 25 miembros de Familiares y Amigos que compartan fotos durante el período del paquete; los demás no tienen que comprarlo.",
      "En atracciones selectas, usa smartphone o MagicBand para vinculación automática; mantén el teléfono fuera de modo de bajo consumo. Un Apple Watch no sirve para la vinculación automática. También puedes tocar la pantalla de vista previa con el teléfono, boleto o MagicBand donde esté disponible."
    ],
    "rutaNota": "Los nombres y lugares figuran en el catálogo oficial de Fotografía de EPCOT, pero Disney no garantiza fotógrafo, horario ni Magic Shot específico para NYE. El 31, abre My Disney Experience → mapa → PhotoPass/Fotografía y sigue solo los puntos activos. La cena manda: antes de las 17:55, omite cualquier puesto con fila.",
    "spots": [
      {
        "name": "Spaceship Earth + Inspiration Garden",
        "priority": "IMPRESCINDIBLE",
        "when": "Al entrar · primera parada",
        "where": "Entrada principal e Inspiration Garden, World Celebration",
        "ask": "Foto clásica de los 8 con Spaceship Earth. Pregunta en el puesto activo por Tiny World (360°) y Super Zoom (ráfaga/video); son experiencias distintas y pueden operar por separado.",
        "place": "Spaceship Earth, EPCOT, Orlando, FL"
      },
      {
        "name": "Dreamers Point · estatua de Walt Disney",
        "priority": "ALTA, SOLO SIN FILA",
        "when": "Antes de 17:25 · salir hacia Francia a tiempo",
        "where": "Dreamers Point, World Celebration",
        "ask": "Retrato familiar con Walt Disney y Spaceship Earth al fondo. Si hay fila, omitirlo: la cena tiene prioridad.",
        "place": "Dreamers Point, EPCOT, Orlando, FL"
      },
      {
        "name": "Fuente de Remy + Pabellón de Francia",
        "priority": "IMPRESCINDIBLE POR CERCANÍA",
        "when": "Antes de 17:45 solo sin fila, o después de cenar",
        "where": "Fuente frente a Remy's Ratatouille Adventure y área de Francia",
        "ask": "Foto junto a la fuente de Remy y otra con la arquitectura/torre Eiffel de Francia. Está junto a La Crêperie; no retrasar el host stand de las 17:55.",
        "place": "Remy's Ratatouille Adventure Fountain, France Pavilion, EPCOT, Orlando, FL"
      },
      {
        "name": "Pabellón de Marruecos",
        "priority": "RECOMENDADO DE PASO",
        "when": "Después de cenar · camino hacia Japón",
        "where": "Pabellón de Marruecos, World Showcase",
        "ask": "Arquitectura, arcos y detalles del pabellón. Si el encuentro con Jasmine está activo y ya decidieron hacer la fila, pregunta si hay PhotoPass.",
        "place": "Morocco Pavilion, EPCOT, Orlando, FL"
      },
      {
        "name": "Pabellón de Japón",
        "priority": "PRIORIDAD NOCTURNA",
        "when": "Después de cenar · compatible con la fiesta de Japón",
        "where": "Pabellón de Japón, World Showcase",
        "ask": "Foto familiar con la pagoda iluminada. Hacerla antes de buscar posición para Cheers a las 22:15; no asumir que habrá fotógrafo durante los fuegos.",
        "place": "Japan Pavilion, EPCOT, Orlando, FL"
      },
      {
        "name": "Pabellón de Italia",
        "priority": "OPCIONAL SEGÚN TIEMPO",
        "when": "Después de Japón · sin comprometer el puesto de las 22:15",
        "where": "Pabellón de Italia, World Showcase",
        "ask": "Foto con la arquitectura veneciana y faroles. Si hay fila o el grupo necesita descansar, saltarla y priorizar la laguna.",
        "place": "Italy Pavilion, EPCOT, Orlando, FL"
      },
      {
        "name": "International Gateway Bridge + marcos artísticos",
        "priority": "DESVÍO OPCIONAL",
        "when": "Solo si el paseo los lleva hacia Reino Unido/Canadá",
        "where": "International Gateway Bridge y Artful Photo Frames on World Showcase Bridge",
        "ask": "Foto en el puente y marcos artísticos si el mapa los muestra activos. No cruzar el parque solo por esta parada en NYE.",
        "place": "International Gateway Bridge, EPCOT, Orlando, FL"
      }
    ],
    "despues": [
      "Revisa la galería en My Disney Experience o Disney PhotoPass; las fotos pueden tardar hasta 24 horas en aparecer.",
      "Las fotos vencen 45 días después de tomarlas: las del 31-dic vencen aproximadamente el 14-feb-2027. Descárgalas antes y guarda copia fuera de la app; Disney puede ofrecer una extensión única de 15 días desde la galería.",
      "Al descargar la primera foto o canjear Memory Maker comienza un período de 30 días para capturar más fotos. El paquete ya está asignado a Ivan; no hace falta reasignarlo.",
      "Si falta una foto, enlaza todas las pulseras/tarjetas usadas y reporta la foto perdida en Disney PhotoPass o llama al (407) 560-4300."
    ],
    "oficial": "https://disneyworld.disney.go.com/es-co/photography/",
    "galeria": "https://disneyworld.disney.go.com/es-co/photopass/",
    "reglas": "https://disneyworld.disney.go.com/es-co/faq/photopass/photo-availability-period/"
  },
  "cenas": [
    {
      "name": "La Crêperie de Paris · Francia · reserva activa",
      "v": "Galettes de trigo sarraceno y crepes dulces en servicio de mesa interior, junto a Remy's.",
      "pp": "$15–34.99 por adulto",
      "res": "18:10 Ivan #356305081685 · 18:20 Lina #356305087171",
      "grupo": "≈$208 base para 8 a $26 pp; impuestos/propina aparte",
      "place": "La Creperie de Paris, France Pavilion, EPCOT World Showcase, Orlando, FL",
      "book": "https://disneyworld.disney.go.com/dining/epcot/creperie-de-paris/",
      "note": "Llegar al host 17:55 y pedir las 2 mesas adyacentes. Guardar ambas confirmaciones offline. La reserva no sustituye la entrada ni garantiza reingreso."
    }
  ],
  "fiestas": [
    {
      "name": "PaJAMa Jam! A New EARS Party",
      "where": "Exterior del pabellón Imagination!",
      "what": "Fiesta de pijamas con Mickey, Minnie y amigos; cuenta regresiva cada hora."
    },
    {
      "name": "Silent DJ Dance Party",
      "where": "Entre Reino Unido y Canadá",
      "what": "Auriculares y cinco géneros musicales."
    },
    {
      "name": "Japón",
      "where": "Pabellón Japón",
      "what": "Urban beats y pop global."
    },
    {
      "name": "Italia",
      "where": "Pabellón Italia",
      "what": "Electronic dance music y glow sticks."
    },
    {
      "name": "China",
      "where": "Pabellón China",
      "what": "Éxitos actuales bajo un dragón iluminado."
    },
    {
      "name": "America Gardens Theatre",
      "where": "Pabellón EE.UU.",
      "what": "Disney hits de los 2000 y otros throwbacks."
    },
    {
      "name": "CommuniCore Plaza",
      "where": "World Celebration",
      "what": "Banda latina y pianistas a duelo por turnos."
    },
    {
      "name": "Rock británico en vivo",
      "where": "Pabellón Reino Unido",
      "what": "Rock británico de los años 60 a los 90."
    }
  ],
  "timeline": [
    [
      "9:00",
      "Vuelo de llegada; desayuno en origen."
    ],
    [
      "13:15",
      "Aterrizaje MCO; migración y equipaje con margen de 45–75 min."
    ],
    [
      "14:00",
      "Salida hacia Dockside en 2 Uber XL."
    ],
    [
      "14:35",
      "Llegada orientativa al hotel; registro y Bell Services si hace falta."
    ],
    [
      "16:00",
      "Entrada a habitaciones: aseo, cambio de ropa y carga de teléfonos."
    ],
    [
      "16:30",
      "Salida a EPCOT en 2 vehículos pedidos 16:15."
    ],
    [
      "17:00",
      "Objetivo de entrada 17:00–17:15; foto prioritaria en Spaceship Earth solo sin fila y salida hacia Francia a más tardar 17:25."
    ],
    [
      "17:50",
      "Llegada a La Crêperie; host stand 17:55 y mesas adyacentes."
    ],
    [
      "18:10",
      "Cena: mesa Ivan 18:10 y mesa Lina 18:20 para 8 en total."
    ],
    [
      "19:45",
      "Ruta base Francia→Marruecos→Japón→Italia/America Gardens→China; paradas cortas y PhotoPass activo. Silent DJ o PaJAMa Jam son variantes que sustituyen Italia/China."
    ],
    [
      "22:15",
      "Elegir posición disponible junto a la laguna; no hay asientos garantizados."
    ],
    [
      "23:54",
      "Comienza Cheers to the New Year: A Sparkling Celebration."
    ],
    [
      "00:00",
      "Cuenta regresiva y bienvenida a 2027."
    ],
    [
      "00:30",
      "Seguir dentro para fiestas hasta 1:00; pedir 2 Uber sin sumarse de inmediato a la avalancha de salida."
    ],
    [
      "1:00",
      "Cierre de EPCOT; regreso al hotel y descanso."
    ]
  ],
  "pasosDet": {
    "16:30": {
      "h": 16.5,
      "dec": [
        "Pedir 2 Uber 16:15 con margen; recogida únicamente en el punto de Uber del hotel."
      ]
    },
    "17:00": {
      "h": 17,
      "atr": [
        [
          "Guardians of the Galaxy: Cosmic Rewind",
          "Solo si la espera real es menor de 30 min y el grupo puede salir hacia Francia a tiempo"
        ],
        [
          "Test Track 3.0",
          "No recomendado si compromete el desplazamiento a Francia"
        ],
        [
          "Journey of Water (Moana)",
          "Paseo al aire libre; no sirve como refugio de lluvia"
        ]
      ],
      "dec": [
        "La cena manda: si hay duda de tiempo, ir directo a Francia sin atracciones ni fotos.",
        "PhotoPass: Spaceship Earth/Inspiration Garden es la foto prioritaria; Dreamers Point y Remy solo si el mapa los muestra activos y no hay fila.",
        "Punto de encuentro 17:45 junto a La Crêperie; el abuelo no espera solo."
      ]
    },
    "17:50": {
      "lock": "🔒 CENA 18:10 · host 17:55",
      "buf": "Alarma del grupo 17:40",
      "dec": [
        "Presentar ambas confirmaciones y pedir mesas adyacentes; avisar al host si alguien se retrasa."
      ]
    },
    "18:10": {
      "lock": "🔒 Ivan 18:10 #356305081685 · Lina 18:20 #356305087171",
      "dec": [
        "Cena sin prisa pero con salida objetivo 19:30–19:45 para las fiestas.",
        "No trasladar al grupo a Luminous 18:30: coincide con la reserva."
      ]
    },
    "19:45": {
      "h": 19.75,
      "atr": [
        [
          "Remy's Ratatouille Adventure",
          "Cercano; solo si la espera encaja antes de buscar posición"
        ],
        [
          "Frozen Ever After",
          "Candidata si la cola real es manejable"
        ],
        [
          "Soarin' Around the World",
          "Alternativa sentada si el grupo necesita descanso"
        ],
        [
          "World Showcase: paseo de países",
          "Fiestas en Japón, Italia, China, Silent DJ o CommuniCore"
        ]
      ],
      "dec": [
        "Elegir fiestas sobre una atracción con espera larga: la experiencia exclusiva de NYE tiene prioridad.",
        "Ruta base: Francia → Marruecos → Japón → Italia/America Gardens → China. Pedir Magic Shots disponibles y terminar antes de buscar posición 22:15 en el sector disponible.",
        "No añadir Silent DJ ni PaJAMa Jam a esa ruta: cada variante sustituye Italia/China. PaJAMa Jam ofrece countdown cada hora; Silent DJ tiene cinco géneros."
      ]
    },
    "22:15": {
      "h": 22.25,
      "dec": [
        "Baños antes de buscar posición; seguir indicaciones de Cast Members.",
        "Japón es una opción, no una promesa de bancos ni vista libre; moverse si está congestionado."
      ]
    },
    "23:54": {
      "h": 23.9,
      "atr": [
        [
          "Cheers to the New Year: A Sparkling Celebration",
          "Presentación oficial de Año Nuevo, separada de Luminous"
        ]
      ],
      "dec": [
        "Permanecer en una posición segura hasta el final; evitar cambiar de zona a última hora."
      ]
    },
    "00:00": {
      "h": 24,
      "dec": [
        "Fotos y punto de encuentro acordado antes de moverse con la multitud."
      ]
    },
    "00:30": {
      "h": 24.5,
      "dec": [
        "Aprovechar las fiestas hasta el cierre; pedir 2 Uber al punto oficial de recogida y esperar dentro mientras baja la salida."
      ]
    }
  },
  "calor": [
    "La Crêperie durante la cena; salir con capas antes de las fiestas.",
    "Les Halles en Francia para alimentos calientes según fila.",
    "Tiendas de World Showcase como pausas interiores, sin bloquear accesos.",
    "Connections Eatery como interior amplio si el grupo está en World Celebration."
  ],
  "tips": [
    "No salir de EPCOT por cierre de capacidad: la reserva de cena no garantiza reingreso.",
    "Pronóstico 28-dic: mínima diaria 7,8°C; capas ligeras y cortaviento para la espera nocturna.",
    "Dos confirmaciones de cena guardadas en dos teléfonos y también offline.",
    "Punto de encuentro fijo y batería externa para cada subgrupo.",
    "NYE es ambiente, no recuento de atracciones: máximo 3–4 fiestas en una ruta; quedarse dentro hasta 00:45–1:00 ayuda a evitar la primera avalancha."
  ]
};

const CLAVES = [
  {
    "t": "🗓️ Actualización 28-dic",
    "d": "Actualización editorial 28-dic: horarios, eventos, reservas, transporte y pronóstico revisados. Los datos no publicados se identifican como tales; afluencia y esperas son estimaciones."
  },
  {
    "t": "💵 Regla de precios del grupo",
    "d": "Las tres niñas pagan tarifa adulta. Los importes por restaurante son referencias por persona antes de impuestos/propina salvo indicación. Mythos, Bigfire y Blue Dragon añaden 18% automático para grupos de 6+."
  },
  {
    "t": "🔒 Reservas activas",
    "d": "6 confirmaciones en 5 comidas: La Crêperie 31-dic 18:10/18:20 (2×4) · Mythos 2-ene 13:00×8 · The Palm 2-ene 20:00×8 · Blue Dragon 3-ene 19:00×8 · Bigfire 6-ene 20:00×7. Verde = ya reservado, no reservar de nuevo."
  },
  {
    "t": "🎟️ Entradas y pase",
    "d": "EPCOT 31-dic comprado para 8 + pase Universal pagado. El producto exacto del pase no está visible en la guía: para Annual/Seasonal, Epic exige reserva desde 4-ene-2027; un boleto multifecha se rige por sus propias condiciones. La opción Epic solo aplica cuando la entrada lo permite."
  },
  {
    "t": "📸 Memory Maker confirmado",
    "d": "Verificado 28-dic en la cuenta de Ivan: Memory Maker asignado, confirmación ZDSC26078490, y 8 boletos EPCOT válidos el 31-dic. No necesitas cédula para PhotoPass; presenta MagicBand, Disney MagicMobile, tarjeta de entrada o tarjeta PhotoPass. Descarga cada foto antes de 45 días."
  },
  {
    "t": "⚡ EPA confirmado",
    "d": "IoA: 8:00–9:00 durante el viaje. Epic: 8:00 el 1–2 ene y 9:00 desde el 3-ene. USF no aparece con EPA en el calendario consultado. La lista de atracciones participantes es variable y no se presenta como garantizada."
  },
  {
    "t": "🚧 Cierres del viaje",
    "d": "Volcano Bay cerrado por temporada (reapertura prevista a más tardar 1-abr-2027, sujeta a cambio). Jurassic Park River Adventure figura con reapertura 27-ene-2027. No se incluyen atracciones retiradas permanentemente."
  },
  {
    "t": "🎆 Eventos confirmados",
    "d": "EPCOT: Luminous 18:30 y Cheers 23:54 el 31-dic; fiestas 19:00–1:00. Universal Holidays termina 3-ene. runDisney: 6–10 ene, con 5K 7, 10K 8, medio maratón 9 y maratón 10."
  },
  {
    "t": "🐋 SeaWorld opcional",
    "d": "Christmas hasta 4-ene · Three Kings 2–6 ene · Ocean Discovery Days 9/10 ene 11:00–17:00. Requiere entrada adicional; no sustituye el plan sin decisión familiar."
  },
  {
    "t": "🚕 Transporte sin auto",
    "d": "Solo dos sistemas: buses incluidos de Universal para sus parques y Uber para MCO, Disney, restaurantes, eventos y compras. Recorridos a pie únicamente dentro de parques y complejos; no se usan otros medios."
  },
  {
    "t": "🌡️ Clima fechado",
    "d": "Open-Meteo 28-dic: NYE 18,5/7,8°C y 1% lluvia · 5-ene 7,8 mm/21% · 8-ene 7,8 mm/48%. Es pronóstico, no observación en vivo. Ocupación y esperas también son modelos."
  },
  {
    "t": "🛍️ Compras",
    "d": "El 5-ene sigue siendo el día elegido. Los porcentajes de liquidación son orientativos, no garantía; no se asume acumulación de cupones con clearance."
  },
  {
    "t": "📱 Antes de salir",
    "d": "Documentos y confirmaciones guardados offline; Uber activado para traslados externos y buses incluidos de Universal para sus parques. Las entradas Epic se rigen por la condición ya indicada, sin tareas editoriales pendientes."
  }
];

const VIAJE = {
  "inicio": "2026-12-31",
  "fin": "2027-01-11"
};

const VENCIMIENTOS = [
  {
    "f": "2026-12-29",
    "label": "Guardar documentos y confirmaciones offline. Disney Springs 4-ene y despedida 10-ene permanecen explícitamente sin reserva asignada; no se muestran como confirmadas."
  },
  {
    "f": "2026-12-30",
    "label": "Check-in del vuelo cuando abra la aerolínea; capas para NYE 18,5/7,8°C y 2 Uber XL para MCO→Dockside. Horarios y eventos ya quedan guardados en esta guía offline."
  },
  {
    "f": "2026-12-31",
    "label": "La Crêperie 18:10/18:20 · host 17:55 · EPCOT Luminous 18:30 (no compatible) y Cheers 23:54 · no salir por capacidad."
  },
  {
    "f": "2027-01-01",
    "label": "Epic ≈17:00: Celestial Park→Nintendo→Snoggletog Berk/cena Spit Fyre→Ministry→Celestial/Pizza Moon; salida ≈21:00."
  },
  {
    "f": "2027-01-02",
    "label": "EPA IoA 8:00 · fila Grinchmas 9:30/show 10:15 · Mythos 13:00×8 · posición Macy's 16:30/show 17:30 · salir Hogsmeade 19:10 · The Palm 20:00×8."
  },
  {
    "f": "2027-01-03",
    "label": "Epic fila bus incluido de Universal ≈7:15/EPA 9:00 · último día Holidays: Nintendo→Snoggletog Berk→Celestial/Ministry · Blue Dragon 19:00×8 (host 18:45)."
  },
  {
    "f": "2027-01-05",
    "label": "Pronóstico 28-dic: 22,7/17°C, 7,8 mm y 21%. Plan B de compras bajo techo; Bigfire 6-ene 20:00 permanece protegido."
  },
  {
    "f": "2027-01-06",
    "label": "Bigfire 20:00×7 · salir hacia CityWalk 19:35 · 18% automático para el grupo."
  },
  {
    "f": "2027-01-10",
    "label": "Check-in del vuelo de regreso + maletas + 2 Uber XL para MCO el 11-ene. La opción Epic depende de las condiciones de entrada indicadas en Claves."
  },
  {
    "f": "2027-02-14",
    "label": "Descargar y respaldar todas las fotos Disney PhotoPass del 31-dic: vencen 45 días después de la captura (fecha aproximada según política oficial)."
  }
];

const PREVIAJE = [
  {
    "sec": "🔒 Reservas activas y pendientes explícitos",
    "items": [
      {
        "id": "res-nye",
        "t": "La Crêperie 31-dic: Ivan 18:10 #356305081685 + Lina 18:20 #356305087171 (2×4); capturas en dos teléfonos",
        "w": "confirmada"
      },
      {
        "id": "res-mythos",
        "t": "Mythos 2-ene 13:00 para 8 · ID 639283096121236992",
        "w": "confirmada"
      },
      {
        "id": "res-palm",
        "t": "The Palm 2-ene 20:00 para 8 · OpenTable #2110135415 · llegar 19:45",
        "w": "confirmada"
      },
      {
        "id": "res-bluedragon",
        "t": "The Blue Dragon 3-ene 19:00 para 8 · ID 639291479245311104",
        "w": "confirmada"
      },
      {
        "id": "res-bigfire",
        "t": "Bigfire 6-ene 20:00 para 7 · ID 639283093226406400",
        "w": "confirmada"
      },
      {
        "id": "res-springs",
        "t": "PENDIENTE, no confirmada: elegir/reservar Homecomin' o The Boathouse para 7 el 4-ene",
        "w": "antes del viaje"
      },
      {
        "id": "res-despedida",
        "t": "PENDIENTE, no confirmada: decidir y reservar cena de despedida 10-ene para 7",
        "w": "antes del viaje"
      }
    ]
  },
  {
    "sec": "📸 Memory Maker y PhotoPass · EPCOT 31-dic",
    "items": [
      {
        "id": "memory-maker",
        "t": "Memory Maker confirmado y asignado a Ivan el 28-dic · #ZDSC26078490 · 8 boletos EPCOT válidos 31-dic",
        "w": "confirmada"
      },
      {
        "id": "photo-link",
        "t": "Preparar MagicMobile/MagicBand o tarjeta de entrada; Ivan puede escanear por el grupo. El uso compartido depende del vínculo Familiares y Amigos; llevar batería",
        "w": "30 dic"
      },
      {
        "id": "photo-download",
        "t": "Descargar y respaldar PhotoPass antes de 45 días por foto; las del 31-dic vencen aproximadamente el 14-feb-2027",
        "w": "14 feb"
      }
    ]
  },
  {
    "sec": "🧳 Documentos y dinero",
    "items": [
      {
        "id": "doc-pass",
        "t": "Pasaportes/visas vigentes del grupo y copias digitales",
        "w": ""
      },
      {
        "id": "doc-bank",
        "t": "Aviso de viaje al banco + tarjeta sin comisión internacional y respaldo separado",
        "w": ""
      },
      {
        "id": "doc-qr",
        "t": "Capturas offline: entradas, pases, hotel, vuelos y todas las reservas activas",
        "w": ""
      },
      {
        "id": "doc-seguro",
        "t": "Seguro de viaje/médico vigente y contactos de urgent care",
        "w": ""
      },
      {
        "id": "doc-transport",
        "t": "Uber activado con método de pago; buses incluidos de Universal para sus parques",
        "w": ""
      }
    ]
  },
  {
    "sec": "🎒 Mochila y equipaje",
    "items": [
      {
        "id": "bag-capas",
        "t": "Capas para todos: camiseta + sudadera + cortaviento según pronóstico actualizado",
        "w": ""
      },
      {
        "id": "bag-ponchos",
        "t": "Ponchos para todos; especial atención al parte del 5-ene",
        "w": ""
      },
      {
        "id": "bag-power",
        "t": "Power banks y cables para cada subgrupo",
        "w": ""
      },
      {
        "id": "bag-botellas",
        "t": "Botellas reutilizables; agua de cortesía en quick-service",
        "w": ""
      },
      {
        "id": "bag-sol",
        "t": "Bloqueador solar incluso en invierno",
        "w": ""
      },
      {
        "id": "bag-ampollas",
        "t": "Curitas/gel anti-ampollas para jornadas largas",
        "w": ""
      },
      {
        "id": "bag-snacks",
        "t": "Snacks y desayuno rápido para EPA 8:00",
        "w": ""
      },
      {
        "id": "bag-duffel",
        "t": "Duffel plegable y revisión de franquicia para compras",
        "w": ""
      },
      {
        "id": "bag-calor",
        "t": "Guantes/hand warmers solo si el pronóstico nocturno actualizado los justifica",
        "w": ""
      }
    ]
  }
];

const MAPAS = [
  {
    "name": "Disney World (MK · EPCOT · HS · AK · Springs)",
    "url": "https://disneyworld.disney.go.com/guest-services/downloadable-maps/",
    "note": "Página oficial de mapas PDF descargables de los 4 parques y Disney Springs"
  },
  {
    "name": "Universal Orlando (USF · IoA · Epic · Volcano Bay)",
    "url": "https://www.universalorlando.com/web/en/us/plan-your-visit/park-maps",
    "note": "Mapas oficiales de los 4 parques y CityWalk"
  },
  {
    "name": "SeaWorld Orlando",
    "url": "https://seaworld.com/orlando/park-info/park-map/",
    "note": "Mapa oficial del parque (opción extra con bus incluido de Universal gratis desde el hotel)"
  }
];

const PRESUPUESTO = [
  {
    "sec": "🎟️ Entradas y pases",
    "items": [
      {
        "id": "p-epcot",
        "label": "Entradas EPCOT 31-dic ×8 · monto manual",
        "amt": 1200,
        "note": "Ya compradas: sustituir por el total real pagado; no es una cotización nueva."
      },
      {
        "id": "p-ll",
        "label": "Lightning Lane / días Disney extra",
        "amt": 0,
        "note": "No previstos en el plan."
      },
      {
        "id": "p-uni",
        "label": "Pase Universal",
        "amt": 0,
        "note": "Ya comprado; mantener en 0 si el gasto se contabilizó aparte."
      }
    ]
  },
  {
    "sec": "🍗 Comida y bebida",
    "items": [
      {
        "id": "p-springs",
        "label": "Cena Disney Springs 4-ene para 7",
        "amt": 250,
        "note": "Estimado editable antes de propina; restaurante aún no confirmado."
      },
      {
        "id": "p-food",
        "label": "Comidas del resto del viaje, incluidas reservas",
        "amt": 4500,
        "note": "Incluye Mythos, The Palm, Blue Dragon estimado, Bigfire, QS y snacks; antes de propina y con margen por precios Epic no publicados."
      },
      {
        "id": "p-propinas",
        "label": "Propinas de mesa, incluidos cargos automáticos",
        "amt": 500,
        "note": "Referencia 18–20%; Mythos/Bigfire/Blue Dragon cargan 18% automático a 6+."
      }
    ]
  },
  {
    "sec": "🚕 Transporte sin auto",
    "items": [
      {
        "id": "p-uber-disney",
        "label": "Uber: NYE EPCOT + Disney Springs",
        "amt": 220,
        "note": "Incluye margen de demanda NYE; ajustar a tarifas reales."
      },
      {
        "id": "p-uber-extra",
        "label": "MCO + outlets + Old Town opcional + buffer",
        "amt": 260,
        "note": "Traslados externos previstos para 2 Uber. Old Town: desfile oficial 9-ene 20:30."
      }
    ]
  },
  {
    "sec": "🛍️ Compras e imprevistos",
    "items": [
      {
        "id": "p-shopping",
        "label": "Compras y souvenirs",
        "amt": 800,
        "note": "Editable; las liquidaciones no están garantizadas."
      },
      {
        "id": "p-buffer",
        "label": "Imprevistos",
        "amt": 400,
        "note": "Farmacia, lockers, cambios de clima y variación de precios."
      }
    ]
  }
];

const AHORRO = [
  {
    "sec": "🏷️ Promociones verificadas 27-dic · no descontadas del total",
    "items": [
      {
        "id": "sv-dockside25",
        "prog": "Dockside: 25% en estadía 5+ noches",
        "costo": "Sujeto a disponibilidad",
        "save": 0,
        "url": "https://www.universalorlando.com/web/en/us/places-to-stay/hotels/special-offers",
        "d": "Ventana oficial 3-ene → 15-mar-2027. La reserva actual empieza 31-dic: cotizar si la estadía completa califica o si conviene dividirla; comparar penalizaciones antes de cambiar."
      },
      {
        "id": "sv-seaworld-day",
        "prog": "SeaWorld single-day Holiday Sale",
        "costo": "Desde $69.99 + tasas",
        "save": 0,
        "url": "https://seaworld.com/orlando/tickets/",
        "d": "Entrada fechada; All-Day Dining se anuncia por +$40. Útil solo si la familia decide añadir SeaWorld; comparar precio para la fecha exacta antes de comprar."
      },
      {
        "id": "sv-seaworld-fun",
        "prog": "SeaWorld + Aquatica Fun Card 2027",
        "costo": "$104.99 + tasas",
        "save": 0,
        "url": "https://seaworld.com/orlando/tickets/fun-card/",
        "d": "Visitas ilimitadas hasta 31-dic-2027; blockouts publicados no caen 1–10 ene. No compensa frente a single-day para una sola visita salvo uso posterior."
      },
      {
        "id": "sv-disney4park",
        "prog": "Disney 4-Day, 4-Park Magic Ticket",
        "costo": "Desde $540 + impuestos por ticket",
        "save": 0,
        "url": "https://disneyworld.disney.go.com/es-co/special-offers/2027-latam-four-park-magic-ticket-offer/",
        "d": "Inicios 3-ene → 22-may-2027, 4 parques en 4 días, uso en 7 días; Disney+ añade Water Park and Sports y amplía a 8. NO recomendado con el pase Universal ya comprado y sin 4 días Disney libres."
      },
      {
        "id": "sv-uni3",
        "prog": "Universal 3 parques/3 días",
        "costo": "Desde $297 + impuestos",
        "save": 0,
        "url": "https://www.universalorlando.com/web/en/us/tickets-packages/deals-specials",
        "d": "Un día por parque. No comprar como supuesta mejora: el viaje ya tiene pase Universal y este producto no sustituye sus condiciones."
      }
    ]
  },
  {
    "sec": "✅ Incluidos y compras opcionales con precio actual",
    "items": [
      {
        "id": "sv-epa",
        "prog": "EPA y buses incluidos de Universal de Dockside",
        "costo": "Incluido con hotel y entrada válida",
        "save": 0,
        "included": true,
        "url": "https://www.universalorlando.com/web/en/us/early-park-admission",
        "d": "Horarios EPA cargados con fecha de consulta. Annual/Seasonal Pass puede exigir reserva Epic desde 4-ene; el beneficio solo se usa cuando la entrada/reserva lo permite."
      },
      {
        "id": "sv-freestyle",
        "prog": "Coca-Cola Freestyle Souvenir Cup",
        "costo": "1 $19.99 · 2 $17.99 c/u · 3–6 $15.99 c/u",
        "save": 0,
        "url": "https://www.universalorlando.com/web/en/us/things-to-do/dining/today-cafe/menu.html",
        "d": "Recargas durante el día; día adicional publicado a $12.99. Agua de cortesía sigue siendo $0: comprar vasos solo por consumo real, no como ahorro automático."
      },
      {
        "id": "sv-simon",
        "prog": "SIMON+ / ofertas Premium Outlets",
        "costo": "Registro según programa",
        "save": 0,
        "url": "https://www.premiumoutlets.com/orlando-vineland/deals",
        "d": "Descuentos por tienda no garantizados. No se contabilizan 10–25% ni acumulación con clearance sin términos publicados por cada comercio."
      },
      {
        "id": "sv-publix",
        "prog": "Club Publix",
        "costo": "Gratis",
        "save": 0,
        "url": "https://www.publix.com/savings/club-publix",
        "d": "Cupones y BOGO variables para agua, fruta y desayuno. Comparar precio local; útil para llegar temprano a EPA sin desayuno sentado."
      },
      {
        "id": "sv-mmc-crabfam",
        "prog": "Mr. & Mrs. Crab · #CrabFam (10% de bienvenida)",
        "costo": "Gratis · suscripción por correo",
        "save": 0,
        "url": "https://mmcseafood.com/crabfam/",
        "d": "Cupón de bienvenida al unirse; también cumpleaños y promos mensuales. No descuentado hasta canjearlo. Aplicar en 4-ene o 6-ene si la visita queda fuera de holidays/special events."
      },
      {
        "id": "sv-mmc-hh",
        "prog": "Mr. & Mrs. Crab · happy hour bebidas",
        "costo": "Draft $2 · house wine $3 · house cocktail $4",
        "save": 0,
        "url": "https://mmcseafood.com/the-drinks/",
        "d": "Dom–Jue 12:00–17:00 y 20:30–22:00; excluye holidays y special events. En el viaje: 4-ene y 6-ene (no el 1-ene ni fin de semana 31-dic/2-ene/3-ene). Combinar con almuerzo 12:00–15:00 solo Lun–Vie."
      },
      {
        "id": "sv-mmc-lunch",
        "prog": "Mr. & Mrs. Crab · lunch special boil",
        "costo": "Desde $7.55 · camarón ½ lb $12.95",
        "save": 0,
        "url": "https://mmcseafood.com/menu/",
        "d": "Lun–Vie 12:00–15:00; no disponible en holidays ni special events. Aplica dentro de la regla regular; no se da por válido en una fecha festiva sin publicación específica."
      },
      {
        "id": "sv-ftf",
        "prog": "Tarjeta 0% comisión internacional",
        "costo": "Según la comisión del banco emisor",
        "save": 0,
        "included": true,
        "url": "",
        "d": "Pagar siempre en USD y rechazar conversión dinámica. No hay porcentaje de ahorro cargado porque depende de la tarjeta del viajero."
      }
    ]
  }
];

/* MAPA_URLS: mapa oficial de restaurantes sin página propia (fuente: página oficial del restaurante) */
const MAPA_URLS = {
};
/* MENU_URLS: enlace directo al menú de los 6 locales con reserva confirmada en el viaje
   (v11.4.1). Verificado 27-dic-2026 en navegador. */
const MENU_URLS = {
  "r122": "https://disneyworld.disney.go.com/dining/epcot/creperie-de-paris/",          /* La Crêperie de Paris: sin menú dedicado; oficial con "Ver menú" */
  "r3":   "https://www.universalorlando.com/web/en/us/things-to-do/dining/mythos-restaurant/menu.html",
  "r114": "https://www.universalorlando.com/web/en/us/things-to-do/dining/the-palm/dinner-menu.html",
  "r111": "https://www.universalorlando.com/web/en/us/things-to-do/dining/the-blue-dragon-pan-asian-restaurant/menu.html",
  "r9":   "https://www.universalorlando.com/web/en/us/things-to-do/dining/bigfire/menu.html",
  "r42":  "https://mmcseafood.com/menu/"
};
/* KIDS_URLS: menú infantil de los locales CityWalk que lo publican (verificado 27-dic-2026
   en los menús oficiales de Universal). Solo en CityWalk; el resto del plan no lo tiene. */
const KIDS_URLS = {
  "r9":   "https://www.universalorlando.com/web/en/us/things-to-do/dining/bigfire/kids-menu.html",
  "r11":  "https://www.universalorlando.com/web/en/us/things-to-do/dining/antojitos-authentic-mexican-food/kids-menu.html",
  "r10":  "https://www.universalorlando.com/web/en/us/things-to-do/dining/nbc-sports-grill-brew/kids-menu.html",
  "r12":  "https://www.universalorlando.com/web/en/us/things-to-do/dining/the-cowfish/kids-menu.html",
  "r47":  "https://www.universalorlando.com/web/en/us/things-to-do/dining/toothsome-chocolate-emporium-and-savory-feast-kitchen/kids-menu.html",
  "r48":  "https://www.universalorlando.com/web/en/us/things-to-do/dining/vivo-italian-kitchen/kids-menu.html"
};
/* v12.0 · Fuente única de estado visual: 5 servicios / 6 confirmaciones.
   Estos datos replican reservas-vigentes.json para que el PWA y el HTML único
   puedan mostrar el estado sin red. No se crean enlaces de reserva para estos IDs. */
const RESERVAS_CONFIRMADAS = {
  "r122": {"date":"31 dic 2026","time":"18:10 y 18:20","people":"8 · dos mesas de 4","arrival":"Host stand 17:55","confirmations":"Ivan #356305081685 · Lina #356305087171","count":2},
  "r3": {"date":"2 ene 2027","time":"13:00","people":"8","arrival":"Llegada 12:50","confirmations":"ID 639283096121236992","count":1},
  "r114": {"date":"2 ene 2027","time":"20:00","people":"8","arrival":"Llegada 19:45","confirmations":"OpenTable #2110135415","count":1},
  "r111": {"date":"3 ene 2027","time":"19:00","people":"8","arrival":"Llegada 18:45","confirmations":"ID 639291479245311104","count":1},
  "r9": {"date":"6 ene 2027","time":"20:00","people":"7","arrival":"Salida hacia CityWalk 19:35","confirmations":"ID 639283093226406400","count":1}
};

const RES_URLS = {
  "r6": "https://www.universalorlando.com/web/en/us/things-to-do/dining/toadstool-cafe",
  "r10": "https://www.universalorlando.com/web/en/us/things-to-do/dining/nbc-sports-grill-brew/menu.html",
  "r11": "https://www.universalorlando.com/web/en/us/things-to-do/dining/antojitos-authentic-mexican-food/menu.html",
  "r12": "https://www.universalorlando.com/web/en/us/things-to-do/dining/the-cowfish/menu.html",
  "r47": "https://www.universalorlando.com/web/en/us/things-to-do/dining/toothsome-chocolate-emporium-and-savory-feast-kitchen/menu.html",
  "r48": "https://www.universalorlando.com/web/en/us/things-to-do/dining/vivo-italian-kitchen/menu.html",
  "r33": "https://disneyworld.disney.go.com/dining/disney-springs/homecomin/",
  "r34": "https://disneyworld.disney.go.com/dining/disney-springs/the-boathouse/",
  "r35": "https://disneyworld.disney.go.com/dining/disney-springs/raglan-road-irish-pub/",
  "r36": "https://disneyworld.disney.go.com/dining/disney-springs/morimoto-asia/",
  "r37": "https://disneyworld.disney.go.com/dining/disney-springs/wine-bar-george/",
  "r38": "https://disneyworld.disney.go.com/dining/disney-springs/jaleo/",
  "r42": "https://mmcseafood.com/orlando/"
};

const PERFILES = [
  {
    "ic": "👧",
    "t": "Las niñas de 10 (2)",
    "dias": "Todo el viaje · 7 personas; 8 con el abuelo 31-dic → 3-ene",
    "pts": [
      "Pagan tarifa adulta en este plan.",
      "La estatura e intensidad se evalúan por persona: VelociCoaster/Hulk no se prometen solo por altura.",
      "Butterbeer $9.99 y Great Feast $74.99 para 4 como referencias actuales.",
      "Desayuno rápido preparado para EPA 8:00."
    ]
  },
  {
    "ic": "🌟",
    "t": "La teen de 15",
    "dias": "Todo el viaje",
    "pts": [
      "Tarifa adulta y apoyo con apps/fotos/puntos de encuentro.",
      "Spots dentro del plan: Celestial Park, Hogsmeade, Diagon Alley y World Showcase.",
      "31-dic: foto 2027 en World Celebration y Cheers 23:54.",
      "Single rider solo si el grupo define reencuentro y nadie queda solo."
    ]
  },
  {
    "ic": "👨‍👩‍👧‍👦",
    "t": "Los 4 adultos",
    "dias": "Todo el viaje",
    "pts": [
      "Rotación para rides y acompañamiento del abuelo.",
      "Cada reserva activa guardada en dos teléfonos.",
      "Mythos/Bigfire/Blue Dragon: 18% automático para 6+ al calcular la cuenta.",
      "El plan protege las reservas existentes; Epic depende de las condiciones de entrada y, cuando aplica, de una reserva válida."
    ]
  },
  {
    "ic": "👴",
    "t": "El abuelo",
    "dias": "8 personas: 31-dic → 3-ene",
    "pts": [
      "Pausas sentadas: Grinchmas 10:15, Mythos, shows Epic y cenas confirmadas.",
      "NYE: mínima diaria 7,8°C según modelo 28-dic; capas ligeras y cortaviento para el abuelo.",
      "Movilidad: cotizar ECV/silla directamente con proveedor; no hay precio de alquiler verificado en esta actualización.",
      "Ritmo: pausa sentada al menos cada 2 h y desayuno rápido preparado para EPA."
    ]
  }
];

const COMIDA_DIA = {
  "2026-12-31": [
    "r122",
    "r16",
    "r52",
    "r53",
    "r67",
    "r68",
    "r70",
    "r71"
  ],
  "2027-01-01": [
    "r42",
    "r46",
    "r112",
    "r111",
    "r5",
    "r4",
    "r59"
  ],
  "2027-01-02": [
    "r87",
    "r3",
    "r2",
    "r7",
    "r12",
    "r114",
    "r47",
    "r13"
  ],
  "2027-01-03": [
    "r4",
    "r5",
    "r6",
    "r112",
    "r111",
    "r59"
  ],
  "2027-01-04": [
    "r33",
    "r34",
    "r35",
    "r36",
    "r37",
    "r31",
    "r38",
    "r60"
  ],
  "2027-01-05": [
    "r40",
    "r41",
    "r42",
    "r39",
    "r45"
  ],
  "2027-01-06": [
    "r2",
    "r7",
    "r12",
    "r9",
    "r57",
    "r13"
  ],
  "2027-01-07": [
    "r111",
    "r112",
    "r4",
    "r5",
    "r6",
    "r59"
  ],
  "2027-01-08": [
    "r2",
    "r3",
    "r57",
    "r58"
  ],
  "2027-01-09": [
    "r7",
    "r8",
    "r56",
    "r11",
    "r13"
  ],
  "2027-01-10": [
    "r3",
    "r111",
    "r112",
    "r2",
    "r7"
  ],
  "2027-01-11": [
    "r45"
  ]
};

/* HOTEL_INFO (v11.6): ficha del hotel para la pestaña 🏨 Hotel.
   Verificado 27-dic-2026 en Loews Hotels (operador oficial del hotel) y Universal Orlando
   (páginas de Pier 8 Market y Starbucks) + Orlando Informer (fuente secundaria) para horas,
   bus incluido de Universal y Coca-Cola Freestyle. Loews advierte que los horarios de los outlets pueden cambiar
   sin aviso: revalidar en recepción al llegar. */
const HOTEL_INFO = {
  "nombre": "Universal's Endless Summer Resort – Dockside Inn & Suites",
  "dir": "7125 Universal Blvd, Orlando, FL 32819",
  "tel": "407-503-8000",
  "reservas": "1-888-430-4999",
  "web": "https://www.loewshotels.com/dockside-inn-and-suites",
  "mapa": "https://www.google.com/maps/search/?api=1&query=Universal%20Endless%20Summer%20Resort%20Dockside%20Inn%20and%20Suites%207125%20Universal%20Blvd%20Orlando%20FL%2032819",
  "checkin": "4:00 PM",
  "checkout": "11:00 AM",
  "lateCheckout": "Late check-out disponible con cargo adicional (pedir en recepción)",
  "habitaciones": "2,050 habitaciones · incl. 1,059 suites de 2 dormitorios (hasta 6 personas)",
  "hermano": "Surfside Inn and Suites (7000 Universal Blvd), justo al lado y de la misma categoría Value",
  "piscinas": "2 piscinas resort-style con pool bars, splash pad infantil y camastros",
  "horasNota": "Los horarios diarios de los outlets no están publicados en la web del operador. Esta guía muestra referencias fechadas y deja lo no publicado explícitamente como tal; no inventa horarios.",
  "notas": [
    "Categoría Value Inn & Suites: los huéspedes de Dockside/Surfside NO pueden usar las piscinas de los hoteles Prime Value ni Signature (Loews).",
    "No se admiten mascotas · todas las habitaciones son libres de humo.",
    "3.er adulto en la habitación: $15 por adulto extra por noche.",
    "Correo y paquetes en Luggage Storage: $5 por paquete; no aceptan comestibles ni perecederos.",
    "Early Park Admission: hasta 1 hora antes de la apertura con llave del hotel + boleto válido (atracciones selectas; parque y horario según Universal).",
    "Cunas/Pack 'n Play gratis a pedido (Loews + Universal).",
    "Reservas de habitación: (888) 273-1311 · teléfono del hotel: (407) 503-8000."
  ],
  "venues": [
    {
      "name": "Pier 8 Market",
      "tipo": "Food court · 5 estaciones",
      "donde": "Junto al lobby, planta principal",
      "horas": "Desayuno 7:00–11:30 AM · Comida y cena 11:30 AM–11:00 PM · Grab & Go 7:00 AM–11:00 PM (referencia Orlando Informer, consulta 27-dic)",
      "que": "Harbor Grille (desayunos, sándwiches), Pier Point Pizza (pizza y flatbreads), Chicken & Waffles, bowls y ensaladas con barra de ensaladas self-service, y postres. Zona Grab & Go con sándwiches, snacks y bebidas.",
      "precio": "≈$8 menús infantiles · $11–15.50 platos · bucket Chicken & Waffles 8 piezas $27.50 · pizza pepperoni $14.50 (precios IO)",
      "tip": "La opción más barata del resort: 5 estaciones para elegir con el grupo. No acepta reservas.",
      "menu": "https://pier-8-market.constantcontactsites.com/",
      "fuente": "Universal (oficial) + Orlando Informer"
    },
    {
      "name": "Starbucks®",
      "tipo": "Café",
      "donde": "Lobby del hotel",
      "horas": "No publicadas por el operador",
      "que": "Cafés, tés y snacks (Universal oficial); repostería, sándwiches y smoothies (Loews).",
      "precio": "Precios de Starbucks (no del hotel)",
      "tip": "Si el día arranca con Early Park Admission, el café del lobby puede abrir más tarde: el de los parques abre con el parque.",
      "fuente": "Loews + Universal (oficial)"
    },
    {
      "name": "Sunset Lounge",
      "tipo": "Lobby bar",
      "donde": "Nivel del lobby",
      "horas": "Abierto a diario · horario no publicado por el operador",
      "que": "Cócteles y cerveza artesanal (Universal oficial); solo bebidas, sin platos (Orlando Informer).",
      "tip": "Un trago tranquilo al volver: queda de paso a los elevadores de las habitaciones.",
      "fuente": "Loews (oficial) + Orlando Informer"
    },
    {
      "name": "Oasis Beach Bar",
      "tipo": "Pool bar",
      "donde": "Junto a la piscina",
      "horas": "Horario no publicado por el operador",
      "que": "Bebidas congeladas, cócteles, vino y cerveza (Universal oficial); smoothies según Loews.",
      "tip": "Solo bebidas (21+ con ID): para el rato de piscina de las niñas, llevar agua/snack del cuarto.",
      "fuente": "Loews (oficial)"
    },
    {
      "name": "The Wave Maker's Pool Bar",
      "tipo": "Pool bar (2.ª piscina)",
      "donde": "Área de piscinas",
      "horas": "Horario no publicado por el operador",
      "que": "Cócteles de autor, bebidas congeladas, vino, cerveza y smoothies (Universal oficial).",
      "tel": "(407) 503-3463",
      "tip": "Universal lo publica junto a Oasis Beach Bar: son los dos pool bars del hotel (21+ con ID). La operación simultánea de ambos no está publicada.",
      "fuente": "Universal (oficial) + Orlando Informer"
    },
    {
      "name": "Pizza delivery a la habitación",
      "tipo": "Entrega a la habitación",
      "donde": "Se pide desde la habitación y lo llevan a la puerta",
      "horas": "Horario no publicado por el operador",
      "que": "Pizza recién hecha (10\" con los toppings que quieras), pollo frito y bebidas; disponible solo en horario limitado (Universal oficial). Especial familiar: pizza + entrada + postre + dos bebidas de 20 oz por menos de $12 por persona (Orlando Informer).",
      "tip": "La mejor opción para la noche de llegada (31-dic) o después de un día largo: nadie sale del cuarto.",
      "fuente": "Loews (oficial) + Orlando Informer"
    }
  ],
  "servicios": [
    {"icon": "🏊", "t": "Piscinas (2) + splash pad", "d": "Dos piscinas resort-style con pool bars, splash pad infantil y camastros. Horario de piscina no publicado por el operador."},
    {"icon": "🏋️", "t": "Fitness center", "d": "Gratuito, con equipos de cardio y vestuarios separados de hombres y mujeres (Loews)."},
    {"icon": "🎮", "t": "Game room", "d": "Sala de juegos dentro del hotel (Loews): buena carta para las niñas de 10."},
    {"icon": "🛎️", "t": "Recepción y seguridad 24 h", "d": "Recepción 24 h, oficiales de seguridad 24 h, ATM/cajero, guarda de equipaje y servicio de despertador (Universal + Loews). Check-in 4:00 PM · check-out 11:00 AM · late check-out con cargo."},
    {"icon": "🧺", "t": "Lavandería en el hotel", "d": "Lavadoras y secadoras a monedas y con tarjeta de crédito (Universal oficial: 'credit and coin-operated washer and dryers')."},
    {"icon": "📦", "t": "Correo y paquetes", "d": "Reciben correo durante la estadía; $5 por paquete en Luggage Storage. No aceptan comestibles ni perecederos."},
    {"icon": "🚗", "t": "Movilidad elegida", "d": "Sin auto: Uber para todos los traslados externos y buses incluidos de Universal para sus parques. Scooters solo con los 4 proveedores preferidos."},
    {"icon": "🛍️", "t": "Universal Studios Store", "d": "Tienda en el lobby: toallas, camisetas, juguetes, artículos de baño y souvenirs (Loews)."},
    {"icon": "🎟️", "t": "Early Park Admission", "d": "Hasta 1 hora antes de la apertura con llave del hotel + boleto válido; atracciones selectas y parque según el calendario de Universal."}
  ],
  "shuttle": {
    "resumen": "Buses incluidos y gratuitos entre Dockside y los parques de Universal (CityWalk, USF, IoA, Volcano Bay y Epic Universe). Para cualquier destino externo se usa Uber.",
    "frecuencia": "≈cada 15 minutos (Orlando Informer). A la hora de cierre de los parques la fila puede ser larga: calcular 20–30 min de espera.",
    "horario": "Desde 1 hora antes de Early Park Admission hasta las 2:00 AM, todos los días (Orlando Informer).",
    "destinos": [
      {"k": "CityWalk · USF · IoA", "v": "Bus continuo hasta el área de llegada junto a los estacionamientos (≈10–15 min de trayecto)."},
      {"k": "Epic Universe", "v": "Bus dedicado desde Dockside, ≈15–25 min."},
      {"k": "Volcano Bay", "v": "bus incluido de Universal directo, sale ≈cada 15 minutos."},
    ],
    "tip": "Dentro de Universal, el bus incluido es la vía principal. Para Disney, MCO, restaurantes externos, eventos y compras se usan 2 Uber. Horario de referencia publicado: hasta 2:00.",
    "fuente": "Loews (oficial: buses incluidos de Universal a USF, IoA, Volcano Bay y CityWalk) + Orlando Informer (frecuencia y horario)"
  },
  "wifi": {
    "gratis": "Wi-Fi gratis en habitaciones, áreas públicas, lobby y piscina: hasta 4 dispositivos por habitación cada 24 h (Loews).",
    "premium": "Wi-Fi Premium: $14.95 por hasta 8 dispositivos por habitación cada 24 h (Loews).",
    "tip": "Con 7 personas y varios celulares, los 4 dispositivos gratis quedan cortos: el Premium cubre 8. Descargar boletos, mapas y series antes de salir; el resto del plan es offline.",
    "fuente": "Loews (oficial)"
  },
  "freestyle": {
    "parque": [
      "Coca-Cola Freestyle de parques: $19.99 + impuesto el primer vaso · $17.99 c/u si compras 2 (baja algo más comprando 3+) — Orlando Informer.",
      "El vaso activa su chip RFID en el primer uso y da recargas ilimitadas GRATIS ese día en cualquier estación Freestyle de los 4 parques.",
      "Días extra: $12.99 + impuesto por día; no tienen que ser consecutivos.",
      "Las máquinas aplican 10 minutos de espera entre recargas del mismo vaso.",
      "Agua gratis en las estaciones Freestyle con cualquier vaso (es agua de grifo).",
      "No hay estaciones Freestyle dentro de Hogsmeade/Diagon Alley, Fast Food Blvd (Simpsons) ni en restaurantes de servicio completo."
    ],
    "hotel": [
      "El vaso de parques NO se recarga en el hotel: Universal no tiene máquinas Freestyle asociadas al programa de parques en sus hoteles (Orlando Informer).",
      "Los hoteles con programa propio de refrescos venden vasos que sirven SOLO en ese hotel. En Dockside se compra en Pier 8 Market: preguntar precio y condiciones al llegar (no publicado).",
      "El vaso clásico de souvenir de los parques ($1.69 por recarga en mostradores participantes) sí sirve en varios días."
    ],
    "promos": "No hay promo multi-día publicada de Freestyle: lo que existe es el descuento por volumen (2 vasos a $17.99 c/u) y los días extra a $12.99.",
    "tip": "Para el grupo: 2 vasos ($35.98 + impuesto) permiten llenar de a dos y evitan pagar $4–5 por refresco. Si el día es corto o fresco, no conviene.",
    "fuente": "Orlando Informer (consulta 27-dic-2026); precios de referencia fechada, no tarifa garantizada"
  },
  "roomservice": {
    "tipo": "No hay room service de restaurante completo: la opción es pizza/pollo a la habitación.",
    "detalle": "Loews confirma que se puede pedir pizza a la habitación; Orlando Informer detalla pizza recién hecha + pollo frito, con especial familiar (pizza 10\" + entrada + postre + 2 bebidas de 20 oz por menos de $12 por persona).",
    "horas": "Horario de entrega no publicado por el operador.",
    "tip": "Perfecto para el 31-dic (llegada) o una noche de lluvia; se pide desde la habitación."
  },
  "tienda": {
    "name": "Universal Studios Store",
    "donde": "Lobby del hotel",
    "que": "Toallas, camisetas, juguetes, artículos de baño y souvenirs (Loews).",
    "horas": "Horario no publicado por el operador.",
    "tip": "Resolver olvidos (cepillo, protector solar, cargador) sin salir del resort."
  },
  "pendientes": [
    "Horarios diarios de outlets, piscina, gimnasio y game room no publicados en la web del operador; se muestran solo las referencias fechadas disponibles.",
    "Precio y condiciones del vaso de refrescos del hotel no publicados; no se calcula un ahorro como si estuvieran confirmados.",
    "La operación de los 2 pool bars (Oasis / Wave Maker's) no está publicada por día; no se promete apertura simultánea.",
    "El horario de referencia del bus incluido llega hasta 2:00 AM; para EPCOT se usa Uber, no el bus de Universal."
  ]
};
