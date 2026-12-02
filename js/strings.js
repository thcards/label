/* ============================================================
   nvx — strings.js
   All page-level copy localised for 4 languages.
   Leaves a global LOCAL dict keyed by i18n key.
   ============================================================ */

const LOCAL = {
  appTitle: {
    pt: 'nvx — Roupas para quem não segue o padrão',
    en: 'nvx — Clothes for those who do not follow the pattern',
    es: 'nvx — Ropa para quienes no siguen el patrón',
    de: 'nvx — Kleidung für die, die dem Muster nicht folgen',
  },
  desc: {
    pt: 'nvx — roupas para quem enxerga além do óbvio. Coleções limitadas de streetwear para cultura eletrônica e alternativa.',
    en: 'nvx — clothes for those who see beyond the obvious. Limited streetwear collections for electronic and alternative culture.',
    es: 'nvx — ropa para quienes ven más allá de lo obvio. Colecciones limitadas de streetwear para cultura electrónica y alternativa.',
    de: 'nvx — Kleidung für die, die über das Offensichtliche hinaussehen. Limitierte Streetwear-Kollektionen für elektronische und alternative Kultur.',
  },

  nav_colecoes: { pt: 'COLEÇÕES', en: 'COLLECTIONS', es: 'COLECCIONES', de: 'KOLLEKTIONEN' },
  nav_loja:     { pt: 'LOJA', en: 'SHOP', es: 'TIENDA', de: 'SHOP' },
  nav_sobre:    { pt: 'SOBRE', en: 'ABOUT', es: 'SOBRE', de: 'ÜBER' },
  nav_contato:  { pt: 'CONTATO', en: 'CONTACT', es: 'CONTACTO', de: 'KONTAKT' },

  hero_meta: {
    pt: 'NVX — Roupas para cultura eletrônica — EST. 2026',
    en: 'NVX — Clothes for electronic culture — EST. 2026',
    es: 'NVX — Ropa para cultura electrónica — EST. 2026',
    de: 'NVX — Kleidung für elektronische Kultur — EST. 2026',
  },
  hero_sub_1: {
    pt: 'Para quem enxerga além do óbvio.',
    en: 'For those who see beyond the obvious.',
    es: 'Para quienes ven más allá de lo obvio.',
    de: 'Für die, die über das Offensichtliche hinaussehen.',
  },
  hero_sub_2: {
    pt: 'Coleções para quem não segue o padrão.',
    en: 'Collections for those who do not follow the pattern.',
    es: 'Colecciones para quienes no siguen el patrón.',
    de: 'Kollektionen für die, die dem Muster nicht folgen.',
  },
  hero_cta: { pt: 'Ver Coleções', en: 'View Collections', es: 'Ver Colecciones', de: 'Kollektionen ansehen' },
  hero_hint: { pt: 'SCROLL —', en: 'SCROLL —', es: 'SCROLL —', de: 'SCROLL —' },

  colecoes_meta: { pt: 'DROPS LIMITADOS', en: 'LIMITED DROPS', es: 'DROPS LIMITADOS', de: 'LIMITIERTE DROPS' },
  count_suffix: { pt: ' ITENS', en: ' ITEMS', es: ' ITENS', de: ' TEILE' },
  sec_colecoes: { pt: 'COLEÇÕES', en: 'COLLECTIONS', es: 'COLECCIONES', de: 'KOLLEKTIONEN' },

  feat_tag: { pt: 'DROP DE LANÇAMENTO', en: 'LAUNCH DROP', es: 'LANZAMIENTO', de: 'LAUNCH DROP' },
  feat_title: { pt: 'COLEÇÃO ZERO', en: 'COLLECTION ZERO', es: 'COLECCIÓN CERO', de: 'KOLLEKTION NULL' },
  feat_sub: { pt: 'n.001 — esgotada', en: 'n.001 — sold out', es: 'n.001 — agotado', de: 'n.001 — ausverkauft' },
  feat_p: {
    pt: 'A primeira jornada. Peças feitas para quem questiona o padrão. Quando acabou, nunca mais foi produzida.',
    en: 'The first journey. Pieces made for those who question the pattern. When it ended, it was never produced again.',
    es: 'El primer viaje. Piezas hechas para quienes cuestionan el patrón. Cuando terminó, nunca más se produjo.',
    de: 'Die erste Reise. Stücke für die, die das Muster hinterfragen. Wenn es endete, wurde es nie wieder produziert.',
  },
  feat_cta: { pt: 'Ver itens disponíveis', en: 'View available items', es: 'Ver ítems disponibles', de: 'Verfügbare Artikel ansehen' },

  sobre_meta: { pt: 'MARCA — FILOSOFIA', en: 'BRAND — PHILOSOPHY', es: 'MARCA — FILOSOFÍA', de: 'MARKE — PHILOSOPHIE' },
  sobre_p: {
    pt: 'A maioria das pessoas passa a vida inteira seguindo caminhos que foram escolhidos por outros. As mesmas roupas. As mesmas opiniões. Os mesmos sonhos.<br><br>Mas algumas pessoas enxergam o mundo de forma diferente. Elas questionam. Elas criam. Elas exploram.<br><br>Cada coleção representa uma nova jornada, uma nova ideia ou um novo universo. Nenhuma peça é feita para agradar todo mundo. Ela é feita para quem se identifica com a história por trás dela.',
    en: 'Most people spend their whole lives following paths chosen by others. The same clothes. The same opinions. The same dreams.<br><br>But some people see the world differently. They question. They create. They explore.<br><br>Each collection represents a new journey, a new idea or a new universe. No piece is made to please everyone. It is made for those who identify with the story behind it.',
    es: 'La mayoría de la gente pasa toda su vida siguiendo caminos elegidos por otros. La misma ropa. Las mismas opiniones. Los mismos sueños.<br><br>Pero algunas personas ven el mundo de manera diferente. Cuestionan. Crean. Exploran.<br><br>Cada colección representa un nuevo viaje, una nueva idea o un nuevo universo. Ninguna prenda está hecha para complacer a todos. Está hecha para quienes se identifican con la historia detrás de ella.',
    de: 'Die meisten Menschen verbringen ihr ganzes Leben damit, Pfade zu gehen, die von anderen für sie gewählt wurden. Die gleiche Kleidung. Die gleichen Meinungen. Die gleichen Träume.<br><br>Aber manche Menschen sehen die Welt anders. Sie hinterfragen. Sie erschaffen. Sie erkunden.<br><br>Jede Kollektion repräsentiert eine neue Reise, eine neue Idee oder ein neues Universum. Kein Stück ist gemacht, um allen zu gefallen. Es ist gemacht für die, die sich mit der Geschichte dahinter identifizieren.',
  },
  stat_publico_k: { pt: 'PÚBLICO', en: 'AUDIENCE', es: 'PÚBLICO', de: 'ZIELGRUPPE' },
  stat_publico_v: { pt: '18 — 35 ANOS', en: '18 — 35 YEARS', es: '18 — 35 AÑOS', de: '18 — 35 JAHRE' },
  stat_tribo_k: { pt: 'TRIBOS', en: 'TRIBES', es: 'TRIBUS', de: 'SZENEN' },
  stat_tribo_v: { pt: 'ARTE / MÚSICA / DESIGN', en: 'ART / MUSIC / DESIGN', es: 'ARTE / MÚSICA / DISEÑO', de: 'KUNST / MUSIK / DESIGN' },
  stat_edicao_k: { pt: 'EDIÇÃO', en: 'EDITION', es: 'EDICIÓN', de: 'AUSGABE' },
  stat_edicao_v: { pt: 'LIMITADA / ÚNICA', en: 'LIMITED / UNIQUE', es: 'LIMITADA / ÚNICA', de: 'LIMITIERT / EINZIGARTIG' },

  contact_meta: { pt: 'ENCOMENDAS & COLLABS', en: 'ORDERS & COLLABS', es: 'ENCARGOS & COLLABS', de: 'BESTELLUNGEN & COLLABS' },
  link_whats: { pt: 'WHATSAPP', en: 'WHATSAPP', es: 'WHATSAPP', de: 'WHATSAPP' },
  link_email: { pt: 'EMAIL', en: 'EMAIL', es: 'EMAIL', de: 'E-MAIL' },
  link_ig:    { pt: 'INSTAGRAM', en: 'INSTAGRAM', es: 'INSTAGRAM', de: 'INSTAGRAM' },
  link_sc:   { pt: 'SOUNDCLOUD', en: 'SOUNDCLOUD', es: 'SOUNDCLOUD', de: 'SOUNDCLOUD' },

  footer_note: { pt: 'FEITO COM HTML / CSS / JS', en: 'BUILT WITH HTML / CSS / JS', es: 'HECHO CON HTML / CSS / JS', de: 'MIT HTML / CSS / JS' },
  back_top: { pt: 'VOLTAR AO TOPO', en: 'BACK TO TOP', es: 'VOLVER ARRIBA', de: 'NACH OBEN' },

  shop_meta: { pt: 'PEÇAS — EDIÇÃO LIMITADA', en: 'PIECES — LIMITED EDITION', es: 'PRENDAS — EDICIÓN LIMITADA', de: 'STÜCKE — LIMITIERTE AUFLAGE' },
  shop_note: {
    pt: 'Cada coleção representa uma nova jornada. Quando acaba, vira passado e nunca mais é produzida. Compre pelo WhatsApp.',
    en: 'Each collection represents a new journey. When it ends, it becomes past and is never produced again. Buy via WhatsApp.',
    es: 'Cada colección representa un nuevo viaje. Cuando termina, se vuelve pasado y nunca más se produce. Compra por WhatsApp.',
    de: 'Jede Kollektion repräsentiert eine neue Reise. Wenn sie endet, wird sie zur Vergangenheit und wird nie wieder produziert. Kaufen Sie über WhatsApp.',
  },
  buy_btn: { pt: 'COMPRAR', en: 'BUY', es: 'COMPRAR', de: 'KAUFEN' },
  wa_short: { pt: 'WHATSAPP', en: 'WHATSAPP', es: 'WHATSAPP', de: 'WHATSAPP' },
  wa_msg: {
    pt: 'Gostaria de comprar a peça',
    en: 'Hi! I would like to buy the piece',
    es: '¡Hola! Me gustaría comprar la prenda',
    de: 'Hallo! Ich möchte das Stück kaufen',
  },

  shop_audio_tag: { pt: 'SOM / PRODUÇÃO', en: 'SOUND / PRODUCTION', es: 'SONIDO / PRODUCCIÓN', de: 'KLANG / PRODUKTION' },
  shop_audio_title: { pt: 'TRILHA ELETRÔNICA NVX', en: 'NVX ELECTRONIC TRACK', es: 'PISTA ELECTRÓNICA NVX', de: 'NVX ELEKTRONISCHER TRACK' },
  shop_audio_p: {
    pt: 'Música eletrônica feita para acompanhar cada coleção. Ouça enquanto navega pelas peças.',
    en: 'Electronic music made to accompany each collection. Listen while browsing the pieces.',
    es: 'Música electrónica hecha para acompañar cada colección. Escucha mientras navegas por las prendas.',
    de: 'Elektronische Musik, gemacht um jede Kollektion zu begleiten. Hören Sie zu, während Sie durch die Stücke stöbern.',
  },
};