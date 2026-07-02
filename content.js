/* =============================================================================
   SCHOOL CONTENT  —  Genesis Vocational Institute (GVI)  —  BILINGUAL (ES / EN)
   =============================================================================

   SOURCE OF TRUTH: GENESIS_DATA.md  (verbatim from the official catalog,
   "Genesis Catalog 2026-2027 CRC", Volume XVIII, License #3805,
   effective 03/26/2026). Every price/date/hour below is verified.

   The app starts in SPANISH (defaultLang: "es") with a header toggle to English.

   HOW TO EDIT (no coding needed):
   - Each piece of text is an object with two languages: { es: "...", en: "..." }.
     Edit the text inside the quotes; keep the es/en keys and the commas.
   - Numbers, dates, prices and hours are the SAME in both languages.
   - To add a program: copy a "prog_*" block, give it a new id, edit both
     languages, and add the id to the "programs" node's options list.
   - MEDIA (videos / audio): none yet. When ready, add a "videos" and/or
     "audios" array to any node (see commented example near the bottom).

   Each node has:
     label    -> button text shown in the PARENT menu     { es, en }
     text     -> message shown when the button is tapped   { es, en }
     options  -> list of other node ids shown as buttons (optional)

   The conversation always starts at the node with id "main".
   ============================================================================= */

const CONTENT = {

  defaultLang: "es",   // app opens in Spanish; toggle switches to English

  // ---- School identity & contact details -------------------------------------
  school: {
    name:         "Genesis Vocational Institute",
    phone:        "+13052230506",           // Call button — official school line (catalog)
    phoneDisplay: "(305) 223-0506",
    email:        "info@gvi.edu",
    whatsapp:     "",                        // No WhatsApp number — button hidden (funnels to Call/Email)
    address:      "12851 SW 42 Street, 2nd Floor, Suite #131, Miami, FL 33175",
    mapsUrl:      "https://www.google.com/maps/search/?api=1&query=" +
                  "12851+SW+42+Street+Suite+131+Miami+FL+33175",
    website:      "https://www.gvi.edu"
  },

  // ---- Interface strings (buttons, bars, labels) -----------------------------
  ui: {
    status:     { es: "En línea", en: "Online" },
    back:       { es: "⬅ Atrás",          en: "⬅ Back" },
    mainMenu:   { es: "🏠 Menú Principal", en: "🏠 Main Menu" },
    langToggle: { es: "🌐 EN",             en: "🌐 ES" },   // compact; shows the language you switch TO
    contact: {
      call:       { es: "Llamar",      en: "Call" },
      email:      { es: "Correo",      en: "Email" },
      whatsapp:   { es: "WhatsApp",    en: "WhatsApp" },
      directions: { es: "Cómo llegar", en: "Directions" },
      website:    { es: "Sitio web",   en: "Website" }
    },
    emailSubject: { es: "Pregunta sobre ",                 en: "Question about " },
    waText:       { es: "¡Hola! Tengo una pregunta sobre ", en: "Hi! I have a question about " },
    mediaClose:   { es: "Cerrar",                          en: "Close" }
  },

  // ---- First message the student sees ----------------------------------------
  welcome: {
    es: "👋 ¡Bienvenido a Genesis Vocational Institute!\n\n"
      + "Puedo ayudarte a conocer nuestros programas, costos, calendario, ubicación "
      + "y horarios — y conectarte con nuestro equipo de admisiones. Toca un botón "
      + "para comenzar. Puedes volver a este menú en cualquier momento.",
    en: "👋 Welcome to Genesis Vocational Institute!\n\n"
      + "I can help you learn about our programs, costs, schedule, location, and hours — "
      + "and connect you with our admissions team. Tap a button below to begin. "
      + "You can return to this menu anytime."
  },

  // ---- The menu tree ---------------------------------------------------------
  nodes: {

    // ===== MAIN MENU ==========================================================
    main: {
      label: { es: "🏠 Menú Principal", en: "🏠 Main Menu" },
      text:  { es: "¿Qué te gustaría saber?", en: "What would you like to know about?" },
      options: ["programs", "schedule", "location", "hours", "accreditation", "enroll"]
    },

    // ===== PROGRAMS ===========================================================
    programs: {
      label: { es: "📚 Programas y Precios", en: "📚 Programs & Pricing" },
      text:  { es: "¿Qué programa te interesa? Toca uno y te muestro los detalles y el costo:",
               en: "Which program are you interested in? Tap one and I'll show you the details and cost:" },
      options: [
        "prog_hha", "prog_phlebotomy", "prog_na", "prog_ekg",
        "prog_pct", "prog_ma", "prog_mbc"
      ]
    },

    prog_hha: {
      label: { es: "Asistente de Salud en el Hogar (HHA)", en: "Home Health Aide (HHA)" },
      text: {
        es: "🏠 Asistente de Salud en el Hogar (HHA)\n\n"
          + "• Credencial: Diploma\n• Total de horas: 75\n\n"
          + "💲 Desglose de costos:\n"
          + "• Colegiatura: $460.00\n• Cuota de inscripción: $100.00\n"
          + "• Libros, materiales y kit: $10.00\n• Costo total del programa: $570.00\n\n"
          + "💡 Especial: si te inscribes en HHA y Asistente de Enfermería (Nursing Assistant) "
          + "en el mismo año, obtienes ambos por $1,090.00 (ahorras $270.00).\n\n"
          + "Toca abajo para ver opciones de pago o para inscribirte.",
        en: "🏠 Home Health Aide (HHA)\n\n"
          + "• Credential: Diploma\n• Total program hours: 75\n\n"
          + "💲 Cost breakdown:\n"
          + "• Tuition: $460.00\n• Registration fee: $100.00\n"
          + "• Books, materials & kit: $10.00\n• Total program cost: $570.00\n\n"
          + "💡 Special: enroll in both HHA and Nursing Assistant in the same calendar year "
          + "and get both for $1,090.00 (save $270.00).\n\n"
          + "Tap below for payment options or to enroll."
      },
      audios: [
        { label: { es: "🎧 Escuchar Audio del Programa", en: "🎧 Listen to Program Audio" },
          src:   { es: "assets/audio/hha-es.mp3",        en: "assets/audio/hha-eng.mp3" } }
      ],
      options: ["payment", "enroll"]
    },
    prog_phlebotomy: {
      label: { es: "Técnico de Flebotomía (Phlebotomy)", en: "Phlebotomy Technician" },
      text: {
        es: "🩸 Técnico de Flebotomía\n\n"
          + "• Credencial: Diploma\n• Total de horas: 165\n\n"
          + "💲 Desglose de costos:\n"
          + "• Colegiatura: $515.00\n• Cuota de inscripción: $100.00\n"
          + "• Libros, materiales y kit: $35.00\n• Costo total del programa: $650.00\n\n"
          + "Cuotas opcionales no incluidas (certificación nacional):\n"
          + "• Medca: $149.00\n• NHA: $129.00\n\n"
          + "Toca abajo para ver opciones de pago o para inscribirte.",
        en: "🩸 Phlebotomy Technician\n\n"
          + "• Credential: Diploma\n• Total program hours: 165\n\n"
          + "💲 Cost breakdown:\n"
          + "• Tuition: $515.00\n• Registration fee: $100.00\n"
          + "• Books, materials & kit: $35.00\n• Total program cost: $650.00\n\n"
          + "Optional fees not included (national certification):\n"
          + "• Medca: $149.00\n• NHA: $129.00\n\n"
          + "Tap below for payment options or to enroll."
      },
      audios: [
        { label: { es: "🎧 Escuchar Audio del Programa", en: "🎧 Listen to Program Audio" },
          src:   { es: "assets/audio/phlebotomy-es.mp3", en: "assets/audio/phlebotomy-eng.mp3" } }
      ],
      options: ["payment", "enroll"]
    },
    prog_na: {
      label: { es: "Asistente de Enfermería (Nursing Assistant)", en: "Nursing Assistant" },
      text: {
        es: "🩺 Asistente de Enfermería\n\n"
          + "• Credencial: Diploma\n• Total de horas: 120 (incluye 40 horas de práctica/externship)\n\n"
          + "💲 Desglose de costos:\n"
          + "• Colegiatura: $560.00\n• Cuota de inscripción: $100.00\n"
          + "• Libros, materiales y kit: $130.00\n• Costo total del programa: $790.00\n\n"
          + "Cuotas opcionales no incluidas (examen de competencia):\n"
          + "• Escrito: $35.00\n• Habilidades clínicas: $120.00\n"
          + "• Verificación FBI: varía según el proveedor\n\n"
          + "💡 Especial: HHA + Asistente de Enfermería en el mismo año por $1,090.00 (ahorras $270.00).\n\n"
          + "Toca abajo para ver opciones de pago o para inscribirte.",
        en: "🩺 Nursing Assistant\n\n"
          + "• Credential: Diploma\n• Total program hours: 120 (includes 40 externship hours)\n\n"
          + "💲 Cost breakdown:\n"
          + "• Tuition: $560.00\n• Registration fee: $100.00\n"
          + "• Books, materials & kit: $130.00\n• Total program cost: $790.00\n\n"
          + "Optional fees not included (competency exam):\n"
          + "• Written: $35.00\n• Clinical skills: $120.00\n"
          + "• FBI screening: varies by vendor\n\n"
          + "💡 Special: HHA + Nursing Assistant in the same calendar year for $1,090.00 (save $270.00).\n\n"
          + "Tap below for payment options or to enroll."
      },
      audios: [
        { label: { es: "🎧 Escuchar Audio del Programa", en: "🎧 Listen to Program Audio" },
          src:   { es: "assets/audio/na-es.mp3",         en: "assets/audio/na-eng.mp3" } }
      ],
      options: ["payment", "enroll"]
    },
    prog_ekg: {
      label: { es: "Técnico de Electrocardiografía (EKG)", en: "Electrocardiograph (EKG) Technician" },
      text: {
        es: "❤️ Técnico de Electrocardiografía (EKG)\n\n"
          + "• Credencial: Diploma\n• Total de horas: 165\n\n"
          + "💲 Desglose de costos:\n"
          + "• Colegiatura: $515.00\n• Cuota de inscripción: $100.00\n"
          + "• Libros, materiales y kit: $35.00\n• Costo total del programa: $650.00\n\n"
          + "Cuotas opcionales no incluidas (certificación nacional):\n"
          + "• Medca: $149.00\n• NHA: $129.00\n\n"
          + "Toca abajo para ver opciones de pago o para inscribirte.",
        en: "❤️ Electrocardiograph (EKG) Technician\n\n"
          + "• Credential: Diploma\n• Total program hours: 165\n\n"
          + "💲 Cost breakdown:\n"
          + "• Tuition: $515.00\n• Registration fee: $100.00\n"
          + "• Books, materials & kit: $35.00\n• Total program cost: $650.00\n\n"
          + "Optional fees not included (national certification):\n"
          + "• Medca: $149.00\n• NHA: $129.00\n\n"
          + "Tap below for payment options or to enroll."
      },
      audios: [
        { label: { es: "🎧 Escuchar Audio del Programa", en: "🎧 Listen to Program Audio" },
          src:   { es: "assets/audio/ekg-es.mp3",        en: "assets/audio/ekg-eng.mp3" } }
      ],
      options: ["payment", "enroll"]
    },
    prog_pct: {
      label: { es: "Técnico de Atención al Paciente (PCT)", en: "Patient Care Technician (PCT)" },
      text: {
        es: "🩺 Técnico de Atención al Paciente (PCT)\n\n"
          + "• Credencial: Diploma\n• Total de horas: 600 (incluye 40 horas de práctica/externship)\n\n"
          + "💲 Desglose de costos:\n"
          + "• Colegiatura: $3,400.00\n• Cuota de inscripción: $100.00\n"
          + "• Libros, materiales y kit: $205.00\n• Costo total del programa: $3,705.00\n\n"
          + "Cuotas opcionales no incluidas:\n"
          + "• Certificación Medca: $140.00\n• Certificación NHA: $165.00\n"
          + "• Examen de competencia de Asistente de Enfermería: $155.00 (escrito + clínico) o $35.00 (solo escrito)\n\n"
          + "Toca abajo para ver opciones de pago o para inscribirte.",
        en: "🩺 Patient Care Technician (PCT)\n\n"
          + "• Credential: Diploma\n• Total program hours: 600 (includes 40 externship hours)\n\n"
          + "💲 Cost breakdown:\n"
          + "• Tuition: $3,400.00\n• Registration fee: $100.00\n"
          + "• Books, materials & kit: $205.00\n• Total program cost: $3,705.00\n\n"
          + "Optional fees not included:\n"
          + "• Medca certification: $140.00\n• NHA certification: $165.00\n"
          + "• Nursing Assistant competency exam: $155.00 (written + clinical) or $35.00 (written only)\n\n"
          + "Tap below for payment options or to enroll."
      },
      audios: [
        { label: { es: "🎧 Escuchar Audio del Programa", en: "🎧 Listen to Program Audio" },
          src:   { es: "assets/audio/pct-es.mp3",        en: "assets/audio/pct-eng.mp3" } }
      ],
      options: ["payment", "enroll"]
    },
    prog_ma: {
      label: { es: "Asistente Médico (Medical Assistant)", en: "Medical Assistant" },
      text: {
        es: "🩺 Asistente Médico\n\n"
          + "• Credencial: Diploma\n• Total de horas: 936 (incluye 140 horas de práctica/externship)\n\n"
          + "💲 Desglose de costos:\n"
          + "• Colegiatura: $4,355.00\n• Cuota de inscripción: $100.00\n"
          + "• Libros, materiales y kit: $170.00\n• Costo total del programa: $4,626.00\n\n"
          + "Cuotas opcionales no incluidas (certificación nacional):\n"
          + "• Medca: $149.00\n• NHA: $165.00\n\n"
          + "Toca abajo para ver opciones de pago o para inscribirte.",
        en: "🩺 Medical Assistant\n\n"
          + "• Credential: Diploma\n• Total program hours: 936 (includes 140 externship hours)\n\n"
          + "💲 Cost breakdown:\n"
          + "• Tuition: $4,355.00\n• Registration fee: $100.00\n"
          + "• Books, materials & kit: $170.00\n• Total program cost: $4,626.00\n\n"
          + "Optional fees not included (national certification):\n"
          + "• Medca: $149.00\n• NHA: $165.00\n\n"
          + "Tap below for payment options or to enroll."
      },
      audios: [
        { label: { es: "🎧 Escuchar Audio del Programa", en: "🎧 Listen to Program Audio" },
          src:   { es: "assets/audio/ma-es.mp3",         en: "assets/audio/ma-eng.mp3" } }
      ],
      options: ["payment", "enroll"]
    },
    prog_mbc: {
      label: { es: "Facturación y Codificación Médica", en: "Medical Billing & Coding" },
      text: {
        es: "💻 Facturación y Codificación Médica\n\n"
          + "• Credencial: Diploma\n• Total de horas: 1,000 (incluye 120 horas de práctica/externship)\n\n"
          + "💲 Desglose de costos:\n"
          + "• Colegiatura: $3,900.00\n• Cuota de inscripción: $100.00\n"
          + "• Libros, materiales y kit: $260.00\n• Costo total del programa: $4,260.00\n\n"
          + "Cuotas opcionales no incluidas (certificación nacional):\n"
          + "• Medca: $149.00\n• NHA: $129.00\n\n"
          + "Toca abajo para ver opciones de pago o para inscribirte.",
        en: "💻 Medical Billing & Coding\n\n"
          + "• Credential: Diploma\n• Total program hours: 1,000 (includes 120 externship hours)\n\n"
          + "💲 Cost breakdown:\n"
          + "• Tuition: $3,900.00\n• Registration fee: $100.00\n"
          + "• Books, materials & kit: $260.00\n• Total program cost: $4,260.00\n\n"
          + "Optional fees not included (national certification):\n"
          + "• Medca: $149.00\n• NHA: $129.00\n\n"
          + "Tap below for payment options or to enroll."
      },
      audios: [
        { label: { es: "🎧 Escuchar Audio del Programa", en: "🎧 Listen to Program Audio" },
          src:   { es: "assets/audio/mbc-es.mp3",        en: "assets/audio/mbc-eng.mp3" } }
      ],
      options: ["payment", "enroll"]
    },

    // ===== PAYMENT OPTIONS ====================================================
    payment: {
      label: { es: "💳 Opciones de Pago", en: "💳 Payment Options" },
      text: {
        es: "💳 Cómo pagar tu programa\n\n"
          + "La escuela es privada y no participa en el programa federal Title IV. "
          + "No hay cargos por intereses ni cargos de servicio.\n\n"
          + "Opciones de pago:\n"
          + "• Pago total en o antes del primer día de clase.\n"
          + "• Planes de cuotas mensuales según tu capacidad de pago, con un pago inicial "
          + "mínimo en o antes del primer día de clase.\n"
          + "• Préstamos privados para estudiantes.\n"
          + "• Reembolso por parte del empleador (consulta con tu trabajo).\n\n"
          + "Genesis también es aceptado por Vocational Rehabilitation y Centro Campesino "
          + "Farmworkers Center Inc. para estudiantes que califiquen.\n\n"
          + "Formas de pago: efectivo, money order, MasterCard, Visa u otras tarjetas de "
          + "crédito principales.\n"
          + "La cuota de inscripción se paga al firmar el Acuerdo de Inscripción. Los pagos "
          + "mensuales vencen entre el día 1 y el 10 de cada mes.\n\n"
          + "Política de cancelación / reembolso:\n"
          + "• Reembolso completo si la escuela no acepta al solicitante, o si cancelas "
          + "dentro de 3 días hábiles de firmar el acuerdo y hacer el pago inicial.\n"
          + "• Cancelación después del 3er día hábil pero antes de la primera clase: "
          + "reembolso de todo lo pagado excepto la inscripción de $100.\n"
          + "• Después de comenzar y hasta el 40% del programa: reembolso prorrateado.\n"
          + "• Después del 40%: sin reembolso.\n\n"
          + "Contacta a nuestro equipo de admisiones para un plan personalizado.",
        en: "💳 Paying for your program\n\n"
          + "The school is private and does not participate in the federal Title IV program. "
          + "There are no carrying, interest, or service charges.\n\n"
          + "Payment options:\n"
          + "• Pay in full on or before the first day of class.\n"
          + "• Monthly installment plans based on your ability to pay, with a minimum down "
          + "payment on or before the first day of class.\n"
          + "• Private student loans.\n"
          + "• Employer reimbursement (check with your workplace).\n\n"
          + "Genesis is also accepted by Vocational Rehabilitation and Centro Campesino "
          + "Farmworkers Center Inc. for students who qualify.\n\n"
          + "Accepted methods: cash, money order, MasterCard, Visa, or other major credit "
          + "cards.\nThe registration fee is due at signing of the Enrollment Agreement. "
          + "Monthly payments are due between the 1st and 10th of each month.\n\n"
          + "Cancellation / refund policy:\n"
          + "• Full refund if the school does not accept you, or if you cancel within 3 "
          + "business days of signing the agreement and making the initial payment.\n"
          + "• Cancellation after the 3rd business day but before the first class: refund of "
          + "all monies paid except the $100 registration fee.\n"
          + "• After attendance begins through 40% of the program: pro-rata refund.\n"
          + "• After 40%: no refund.\n\n"
          + "Contact our admissions team for a personalized plan."
      },
      options: ["enroll"]
    },

    // ===== SCHEDULE, CALENDAR & HOLIDAYS ======================================
    schedule: {
      label: { es: "📅 Fechas de Inicio y Calendario", en: "📅 Start Dates & Calendar" },
      text: {
        es: "📅 Fechas de inicio (cohortes 2026–2027)\n\n"
          + "Cada programa tiene fechas de inicio programadas. Estas son las fechas de "
          + "INICIO; pregúntanos la fecha de finalización exacta de tu programa.\n\n"
          + "🏠 Asistente de Salud en el Hogar (HHA):\n"
          + "2026: 13 de julio · 17 de agosto · 14 de septiembre · "
          + "12 de octubre · 9 de noviembre · 7 de diciembre\n"
          + "2027: 18 de enero · 15 de febrero · 15 de marzo · 19 de abril · 17 de mayo · 14 de junio\n\n"
          + "🩺 Asistente de Enfermería (Nursing Assistant):\n"
          + "2026: 2 de julio · 6 de julio · 21 de septiembre · "
          + "1 de octubre · 30 de noviembre\n"
          + "2027: 7 de enero · 22 de febrero · 8 de abril · 10 de mayo\n\n"
          + "🩸 Técnico de Flebotomía:\n"
          + "2026: 23 de julio · 8 de octubre\n"
          + "2027: 7 de enero · 18 de marzo · 3 de junio\n\n"
          + "❤️ Técnico de Electrocardiografía (EKG):\n"
          + "2026: 21 de julio · 6 de octubre\n"
          + "2027: 5 de enero · 16 de marzo · 1 de junio\n\n"
          + "🩺 Técnico de Atención al Paciente (PCT):\n"
          + "2026: 21 de julio · 6 de octubre\n"
          + "2027: 5 de enero\n\n"
          + "🩺 Asistente Médico (Medical Assistant):\n"
          + "2026: 21 de julio · 6 de octubre\n"
          + "2027: 5 de enero · 16 de marzo · 1 de junio\n\n"
          + "💻 Facturación y Codificación Médica:\n"
          + "2026: 6 de julio\n\n"
          + "Pregúntanos qué fecha de inicio es mejor para ti.",
        en: "📅 Start Dates (2026–2027 cohorts)\n\n"
          + "Each program has scheduled start dates. These are the START dates; ask us for "
          + "the exact end date of your program.\n\n"
          + "🏠 Home Health Aide (HHA):\n"
          + "2026: July 13 · August 17 · September 14 · October 12 · "
          + "November 9 · December 7\n"
          + "2027: January 18 · February 15 · March 15 · April 19 · May 17 · June 14\n\n"
          + "🩺 Nursing Assistant:\n"
          + "2026: July 2 · July 6 · September 21 · October 1 · November 30\n"
          + "2027: January 7 · February 22 · April 8 · May 10\n\n"
          + "🩸 Phlebotomy Technician:\n"
          + "2026: July 23 · October 8\n"
          + "2027: January 7 · March 18 · June 3\n\n"
          + "❤️ Electrocardiograph (EKG) Technician:\n"
          + "2026: July 21 · October 6\n"
          + "2027: January 5 · March 16 · June 1\n\n"
          + "🩺 Patient Care Technician (PCT):\n"
          + "2026: July 21 · October 6\n"
          + "2027: January 5\n\n"
          + "🩺 Medical Assistant:\n"
          + "2026: July 21 · October 6\n"
          + "2027: January 5 · March 16 · June 1\n\n"
          + "💻 Medical Billing & Coding:\n"
          + "2026: July 6\n\n"
          + "Ask us which start date fits you best."
      },
      options: ["holidays", "hours", "enroll"]
    },

    holidays: {
      label: { es: "🎉 Días Festivos / Cierres", en: "🎉 Holidays / Closures" },
      text: {
        es: "🎉 La escuela permanece cerrada en:\n\n"
          + "• Día de Martin Luther King\n• Día de los Presidentes\n• Viernes Santo\n"
          + "• Día de los Caídos (Memorial Day)\n• Día de la Independencia\n"
          + "• Día del Trabajo (Labor Day)\n• Día de los Veteranos\n"
          + "• Día de Acción de Gracias y el día siguiente\n"
          + "• Desde Navidad hasta Año Nuevo\n"
          + "• Spring Break: 30 de marzo – 3 de abril de 2026",
        en: "🎉 The school is closed on:\n\n"
          + "• Martin Luther King Day\n• Presidents Day\n• Good Friday\n"
          + "• Memorial Day\n• Independence Day\n• Labor Day\n• Veterans Day\n"
          + "• Thanksgiving Day and the day after\n"
          + "• Christmas Day through New Year's Day\n"
          + "• Spring Break: March 30 – April 3, 2026"
      },
      options: ["schedule", "main"]
    },

    // ===== LOCATION ===========================================================
    location: {
      label: { es: "📍 Ubicación", en: "📍 Location" },
      text: {
        es: "📍 Dónde estamos\n\n"
          + "12851 SW 42 Street, 2nd Floor, Suite #131\nMiami, FL 33175\n\n"
          + "Estacionamiento: los estudiantes deben estacionarse en el segundo piso del "
          + "edificio (no en el primer piso).\n\n"
          + "Toca “Cómo llegar” en la barra de abajo para abrir el mapa.",
        en: "📍 Where we are\n\n"
          + "12851 SW 42 Street, 2nd Floor, Suite #131\nMiami, FL 33175\n\n"
          + "Parking: students must park on the second floor of the building (not the "
          + "first floor).\n\n"
          + "Tap “Directions” in the bar below to open the map."
      },
      options: ["hours", "enroll"]
    },

    // ===== HOURS OF OPERATION =================================================
    hours: {
      label: { es: "🕒 Horario de Atención", en: "🕒 Hours of Operation" },
      text: {
        es: "🕒 Horario\n\n"
          + "Oficina administrativa:\n"
          + "• Lunes a viernes: 9:30 AM – 6:30 PM\n"
          + "• Almuerzo: 1:30 PM – 2:30 PM\n\n"
          + "Clases:\n"
          + "• Lunes a viernes: 9:00 AM – 9:00 PM\n"
          + "• Sábado: 9:00 AM – 2:30 PM",
        en: "🕒 Hours\n\n"
          + "Administrative Office:\n"
          + "• Monday–Friday: 9:30 AM – 6:30 PM\n"
          + "• Lunch: 1:30 PM – 2:30 PM\n\n"
          + "Classes:\n"
          + "• Monday–Friday: 9:00 AM – 9:00 PM\n"
          + "• Saturday: 9:00 AM – 2:30 PM"
      },
      options: ["location", "enroll"]
    },

    // ===== ACCREDITATION ======================================================
    accreditation: {
      label: { es: "🎓 Acreditación", en: "🎓 Accreditation" },
      text: {
        es: "🎓 Acreditación\n\n"
          + "Genesis Vocational Institute está acreditado por la Accrediting Commission of "
          + "Career Schools and Colleges (ACCSC), una agencia de acreditación reconocida "
          + "a nivel nacional.\n\n"
          + "La escuela renovó su acreditación en 2026 por un período de 5 años.\n\n"
          + "ACCSC\n"
          + "2101 Wilson Blvd, Suite 302, Arlington, VA 22201\n"
          + "(703) 247-4212 · www.accsc.org",
        en: "🎓 Accreditation\n\n"
          + "Genesis Vocational Institute is accredited by the Accrediting Commission of "
          + "Career Schools and Colleges (ACCSC), a nationally recognized accrediting "
          + "agency.\n\n"
          + "The school renewed its accreditation in 2026 for a 5-year term.\n\n"
          + "ACCSC\n"
          + "2101 Wilson Blvd, Suite 302, Arlington, VA 22201\n"
          + "(703) 247-4212 · www.accsc.org"
      },
      options: ["enroll", "main"]
    },

    // ===== ENROLL / CONTACT / TOUR ============================================
    enroll: {
      label: { es: "✅ Inscríbete / Visita la Escuela", en: "✅ Enroll / Take a Tour" },
      text: {
        es: "✅ ¿Listo para el siguiente paso?\n\n"
          + "La mejor manera de inscribirte o agendar una visita al campus es "
          + "comunicarte directamente con nuestro equipo de admisiones:\n\n"
          + "• 📞 Llama: (305) 223-0506\n"
          + "• ✉️ Correo: info@gvi.edu\n"
          + "• 🌐 Sitio web: www.gvi.edu\n"
          + "• 🏫 Visítanos: 12851 SW 42 Street, 2nd Floor, Suite #131, Miami, FL 33175\n\n"
          + "Usa la barra de contacto al final de la pantalla. ¡Nos encantaría saber de ti!",
        en: "✅ Ready for the next step?\n\n"
          + "The best way to enroll or schedule a campus tour is to reach our "
          + "admissions team directly:\n\n"
          + "• 📞 Call: (305) 223-0506\n"
          + "• ✉️ Email: info@gvi.edu\n"
          + "• 🌐 Website: www.gvi.edu\n"
          + "• 🏫 Visit: 12851 SW 42 Street, 2nd Floor, Suite #131, Miami, FL 33175\n\n"
          + "Use the contact bar at the bottom of the screen — we'd love to hear from you!"
      },
      options: ["main"]
    }

    // ===== HOW TO ADD MEDIA LATER (no media yet) ==============================
    // To add video/audio to ANY node (the main menu or a specific program),
    // add a "videos" and/or an "audios" array to that node:
    //   videos: [ { label: { es: "🎬 Ver Video", en: "🎬 Watch Video" }, youtube: "<id>" } ]
    //   audios: [ { label: { es: "🎧 Escuchar", en: "🎧 Listen" }, src: "assets/audio/<file>.mp3" } ]
    // Drop audio files in assets/audio/. Each item opens in an in-app player and
    // closing it returns the student to the exact screen they were on.

  }
};
