/* ============================================================
   Contenido del portfolio (ES / EN)
   Todo el texto de la web vive acá. Para editar un proyecto,
   buscá su "slug". Cada texto tiene versión { es, en }.
   Vistas: all (todo), product, graphic, pm.
   ============================================================ */

window.PORTFOLIO = {
  person: {
    name: 'Carla Florencia García',
    first: 'Flor',
    email: 'carlaflorenciagarcia@gmail.com',
    linkedin: 'https://www.linkedin.com/in/carlaflorenciagarcia',
    behance: 'https://www.behance.net/carlaflore3cd4',
    location: { es: 'Mar del Plata, Argentina', en: 'Mar del Plata, Argentina' },
    photo: 'assets/me-portrait.webp'
  },

  /* ---------- textos de interfaz ---------- */
  ui: {
    nav: { home: { es: 'Home', en: 'Home' }, work: { es: 'Proyectos', en: 'Work' }, about: { es: 'Sobre mí', en: 'About' }, exp: { es: 'Experiencia', en: 'Experience' }, contact: { es: 'Contacto', en: 'Contact' } },
    skip: { es: 'Saltar al contenido', en: 'Skip to content' },
    available: { es: 'Disponible · Mar del Plata, Argentina', en: 'Available · Mar del Plata, Argentina' },
    backHome: { es: 'Volver a Home', en: 'Back to Home' },
    cvLabel: { es: 'Descargá mi CV:', en: 'Download my CV:' },
    profileTitle: { es: 'En este perfil', en: 'In this profile' },
    profileProjects: { es: 'Proyectos destacados', en: 'Featured projects' },
    toTop: { es: 'Volver arriba', en: 'Back to top' },
    lensLabel: { es: '¿Qué perfil estás buscando?', en: 'What are you hiring for?' },
    seeWork: { es: 'Ver proyectos', en: 'See my work' },
    cv: { es: 'Descargar CV', en: 'Download CV' },
    cvShort: { es: 'CV', en: 'CV' },
    copyLink: { es: 'Copiar link de esta vista', en: 'Copy link to this view' },
    copied: { es: 'Link copiado', en: 'Link copied' },
    emailCopied: { es: 'Email copiado', en: 'Email copied' },
    workTitle: { es: 'Proyectos', en: 'Selected work' },
    projectsCount: { es: (n) => `${n} proyectos`, en: (n) => `${n} projects` },
    seeAll: { es: (n) => `Ver todos los proyectos (${n})`, en: (n) => `See all projects (${n})` },
    seeCase: { es: 'Ver caso', en: 'View case' },
    processTitle: { es: 'Mi <span class="hl">workflow</span> como diseñadora', en: 'My <span class="hl">workflow</span> as a designer' },
    processLede: {
      es: 'Un proceso claro, adaptado a cada proyecto.',
      en: 'A clear process, adapted to each project.'
    },
    aboutTitle: { es: 'Hola, soy <span class="hl">Flor</span>', en: 'Hi, I\'m <span class="hl">Flor</span>' },
    skills: { es: 'Lo que hago', en: 'What I do' },
    tools: { es: 'Herramientas', en: 'Tools' },
    languages: { es: 'Español nativo · Inglés profesional (B2)', en: 'Spanish (native) · English (professional, B2)' },
    expTitle: { es: 'Experiencia', en: 'Experience' },
    expLede: {
      es: 'Más de 9 años entre agencias, empresas, docencia y proyectos propios.',
      en: '9+ years across agencies, companies, teaching and my own projects.'
    },
    eduTitle: { es: 'Formación', en: 'Education' },
    contactEyebrow: { es: 'Contacto', en: 'Contact' },
    contactTitle: { es: '¿Hablamos?', en: 'Let\'s talk' },
    contactText: {
      es: 'Estoy buscando mi próximo desafío, en remoto o en Mar del Plata. Escribime y te respondo en el día.',
      en: 'I\'m looking for my next challenge, remote or in Mar del Plata, Argentina. Write to me and I\'ll get back to you within a day.'
    },
    writeMe: { es: 'Escribime', en: 'Email me' },
    copyEmail: { es: 'Copiar email', en: 'Copy email' },
    cvEs: { es: 'en español', en: 'in Spanish' },
    cvEn: { es: 'en inglés', en: 'in English' },
    footer: {
      es: 'Diseñado y desarrollado por mí, con Claude Code.',
      en: 'Designed and built by me, with Claude Code.'
    },
    alsoMade: { es: 'También hice', en: 'I also made' },
    back: { es: 'Volver', en: 'Back' },
    close: { es: 'Cerrar', en: 'Close' },
    prev: { es: 'Anterior', en: 'Previous' },
    next: { es: 'Siguiente', en: 'Next' },
    nextProject: { es: 'Siguiente proyecto', en: 'Next project' },
    role: { es: 'Rol', en: 'Role' },
    team: { es: 'Equipo', en: 'Team' },
    toolsMeta: { es: 'Herramientas', en: 'Tools' },
    client: { es: 'Cliente', en: 'Client' },
    year: { es: 'Año', en: 'Year' },
    gallery: { es: 'Imágenes del proyecto', en: 'Project images' },
    scrollHint: { es: 'Scrolleá dentro de la imagen', en: 'Scroll inside the image' },
    behance: { es: 'Ver en Behance', en: 'View on Behance' },
    clients: { es: 'Marcas', en: 'Brands' },
    live: { es: 'Ver el sitio en vivo', en: 'Visit the live site' },
    relevant: { es: 'Clave para este perfil', en: 'Key for this role' },
    finished: { es: 'Finalizado', en: 'Completed' },
    readLetter: { es: 'Leer la carta completa', en: 'Read the full letter' },
    hideLetter: { es: 'Cerrar la carta', en: 'Close the letter' },
    langName: { es: 'Español', en: 'English' }
  },

  /* ---------- vistas por perfil ---------- */
  views: {
    all: {
      label: { es: 'Home', en: 'Home' },
      role: { es: 'Product Designer & Diseñadora gráfica', en: 'Product Designer & Graphic Designer' },
      h1: {
        es: 'Diseño productos digitales <span class="hl">y los procesos detrás.</span>',
        en: 'I design digital products <span class="hl">and the processes behind them.</span>'
      },
      lede: {
        es: 'Soy Product Designer y diseñadora gráfica, con más de 9 años en diseño y un rol que evolucionó hacia la gestión de producto y proyectos. Investigo, diseño y ordeno el trabajo para que usuarios, negocio y desarrollo hablen el mismo idioma.',
        en: 'I\'m a Product Designer and graphic designer with 9+ years in design and a role that has grown into product and project management. I research, design and organize the work so users, business and engineering speak the same language.'
      },
      stats: [
        { n: '+9', l: { es: 'años de experiencia en diseño', en: 'years of design experience' } },
        { n: '6.500', l: { es: 'visitas en menos de un mes en Creativos Argentina, mi producto', en: 'visits in under a month on Creativos Argentina, my own product' } },
        { n: '20%', l: { es: 'de los usuarios Premium de Bilog pasó al nuevo plan Lite', en: 'of Bilog\'s Premium users moved to the new Lite plan' } }
      ],
      cv: 'product',
      order: ['creativos-argentina', 'crm-interno', 'plan-lite', 'rhp-funnel', 'take-action', 'global-ace', 'social-media', 'femitaxi', 'bds', 'florentina', 'monserrat', 'cielo-de-roma', 'dorka', 'don-juan'],
      process: [
        { t: { es: 'Investigar', en: 'Research' }, d: { es: 'Entrevistas, benchmarking y datos para entender el problema real.', en: 'Interviews, benchmarking and data to understand the real problem.' } },
        { t: { es: 'Definir', en: 'Define' }, d: { es: 'Insight, alcance y prioridades: qué resolvemos primero y por qué.', en: 'Insight, scope and priorities: what we solve first and why.' } },
        { t: { es: 'Diseñar', en: 'Design' }, d: { es: 'Flujos, arquitectura de información, interfaces y sistemas visuales.', en: 'Flows, information architecture, interfaces and visual systems.' } },
        { t: { es: 'Validar', en: 'Validate' }, d: { es: 'Pruebas con usuarios, evaluación heurística y QA antes de lanzar.', en: 'User testing, heuristic reviews and QA before launch.' } },
        { t: { es: 'Documentar', en: 'Document' }, d: { es: 'Decisiones, criterios y procesos claros para que los equipos trabajen de forma independiente.', en: 'Clear decisions, criteria and processes so teams can work independently.' } }
      ],
      about: {
        es: [
          'Empecé como diseñadora gráfica en 2016 y con el tiempo me especialicé en productos digitales: UX/UI, investigación con usuarios y organización de la información.',
          'En Bilog Software Odontológico diseñé un CRM interno y un nuevo plan comercial, y mi rol creció hacia la gestión: prioridades, plannings, criterios de aceptación y QA. En paralelo creé Creativos Argentina, una bolsa de trabajo para el sector creativo.',
          'Uso IA todos los días (Claude Code, agentes y skills) para investigar más rápido y automatizar tareas. Fui docente de UX/UI y Design Thinking en Media Chicas y en la Universidad Nacional de Mar del Plata.'
        ],
        en: [
          'I started as a graphic designer in 2016 and over time specialized in digital products: UX/UI, user research and information architecture.',
          'At Bilog (dental practice management SaaS) I designed an internal CRM and a new pricing plan, and my role grew into management: priorities, plannings, acceptance criteria and QA. On the side I built Creativos Argentina, a job board for creative roles.',
          'I use AI every day (Claude Code, agents and skills) to research faster and automate work. I also taught UX/UI and Design Thinking at Media Chicas and at Universidad Nacional de Mar del Plata.'
        ]
      },
      skills: {
        es: ['Product Design', 'UX Research', 'Product Discovery', 'UX/UI', 'Identidad visual', 'Diseño web', 'Priorización', 'Agile / Scrum', 'Diseño asistido por IA'],
        en: ['Product Design', 'UX Research', 'Product Discovery', 'UX/UI', 'Visual identity', 'Web design', 'Prioritization', 'Agile / Scrum', 'AI-assisted design']
      }
    },

    product: {
      label: { es: 'Product Design', en: 'Product Design' },
      role: { es: 'Product Designer', en: 'Product Designer' },
      h1: {
        es: 'Diseño productos digitales <span class="hl">que resuelven problemas reales.</span>',
        en: 'I design digital products <span class="hl">that solve real problems.</span>'
      },
      lede: {
        es: 'Product Designer con foco en UX Research y Product Discovery: entrevistas, encuestas, análisis de datos, mapas de empatía, user flows, arquitectura de información y pruebas de usabilidad. Diseñé un CRM interno y un nuevo plan para un SaaS odontológico, y creé Creativos Argentina, mi propio producto, de la idea al lanzamiento.',
        en: 'Product Designer focused on UX Research and Product Discovery: interviews, surveys, data analysis, empathy maps, user flows, information architecture and usability testing. I designed an internal CRM and a new pricing plan for a dental SaaS, and built Creativos Argentina, my own product, from idea to launch.'
      },
      stats: [
        { n: '20%', l: { es: 'de los usuarios Premium de Bilog pasó al nuevo plan Lite', en: 'of Bilog\'s Premium users moved to the new Lite plan' } },
        { n: '−10%', l: { es: 'en la tasa de abandono después del lanzamiento de Lite', en: 'churn rate after the Lite plan launched' } },
        { n: '6.500', l: { es: 'visitas en menos de un mes en Creativos Argentina', en: 'visits in under a month on Creativos Argentina' } }
      ],
      cv: 'product',
      order: ['plan-lite', 'crm-interno', 'creativos-argentina', 'femitaxi', 'bds', 'cielo-de-roma'],
      process: [
        { t: { es: 'Entender', en: 'Understand' }, d: { es: 'Entrevistas, benchmarking y análisis de lo que ya existe, antes de abrir Figma.', en: 'Interviews, benchmarking and a look at what exists, before opening Figma.' } },
        { t: { es: 'Definir', en: 'Define' }, d: { es: 'Insight, personas y alcance del MVP: qué entra primero y por qué.', en: 'Insight, personas and MVP scope: what goes first and why.' } },
        { t: { es: 'Diseñar', en: 'Design' }, d: { es: 'Flujos, arquitectura de información, wireframes y prototipos.', en: 'Flows, information architecture, wireframes and prototypes.' } },
        { t: { es: 'Validar', en: 'Validate' }, d: { es: 'Pruebas de usabilidad, heurísticas, criterios de aceptación y QA.', en: 'Usability tests, heuristics, acceptance criteria and QA.' } },
        { t: { es: 'Iterar', en: 'Iterate' }, d: { es: 'El producto evoluciona con nuevas necesidades: MVP, V1, V2.', en: 'The product evolves with new needs: MVP, V1, V2.' } }
      ],
      about: {
        es: [
          'Vengo del diseño gráfico y hace más de 2 años que diseño productos digitales. Lo que más me gusta es la parte de antes de la pantalla: entender cómo trabaja realmente la gente y encontrar dónde está el problema.',
          'En Bilog Software Odontológico (SaaS para clínicas y consultorios) participé en la evolución del producto comercializado y diseñé un sistema interno: entrevistas, discovery, arquitectura de información, diseño de interacción y seguimiento del desarrollo en Agile/Scrum hasta la puesta en producción.',
          'Además creé Creativos Argentina de punta a punta, y uso IA (Claude Code, agentes y skills) para prototipar, investigar y automatizar.'
        ],
        en: [
          'I come from graphic design and have been designing digital products for 2+ years. My favorite part happens before the screen: understanding how people really work and finding where the problem actually is.',
          'At Bilog (SaaS for dental clinics) I contributed to the commercial product and designed an internal system: interviews, discovery, information architecture, interaction design and development follow-up in Agile/Scrum all the way to production.',
          'I also built Creativos Argentina end to end, and I use AI (Claude Code, agents and skills) to prototype, research and automate.'
        ]
      },
      skills: {
        es: ['UX Research', 'Product Discovery', 'Arquitectura de información', 'Flujos de usuario', 'Wireframes y prototipos', 'Pruebas de usabilidad', 'Design systems', 'Criterios de aceptación', 'Agile / Scrum', 'Prototipado con IA'],
        en: ['UX Research', 'Product Discovery', 'Information architecture', 'User flows', 'Wireframes & prototypes', 'Usability testing', 'Design systems', 'Acceptance criteria', 'Agile / Scrum', 'AI prototyping']
      }
    },

    graphic: {
      label: { es: 'Diseño gráfico', en: 'Graphic Design' },
      role: { es: 'Diseñadora gráfica', en: 'Graphic Designer' },
      h1: {
        es: 'Marcas y piezas que <span class="hl">comunican a primera vista.</span>',
        en: 'Brands and visuals that <span class="hl">communicate at first glance.</span>'
      },
      lede: {
        es: 'Diseñadora gráfica con más de 9 años en identidad visual, redes, campañas, editorial y diseño web, en agencias, empresas y como cofundadora de Cherry Digital. Mi formación en UX suma criterio de usabilidad a cada pieza digital.',
        en: 'Graphic designer with 9+ years in visual identity, social media, campaigns, editorial and web design, at agencies, companies and as co-founder of Cherry Digital. My UX background adds usability thinking to every digital piece.'
      },
      stats: [
        { n: '9+', l: { es: 'años de diseño gráfico', en: 'years of graphic design' } },
        { n: '1', l: { es: 'AVA Award ganado con Take Action, la campaña cuyo concepto ideé', en: 'AVA Award won with Take Action, the campaign whose concept I came up with' } },
        { n: '2', l: { es: 'años como cofundadora de Cherry Digital', en: 'years as co-founder of Cherry Digital' } }
      ],
      cv: 'graphic',
      order: ['dorka', 'don-juan', 'take-action', 'social-media', 'global-ace', 'florentina', 'monserrat', 'creativos-argentina'],
      process: [
        { t: { es: 'Brief', en: 'Brief' }, d: { es: 'Escuchar a la marca y a su público: qué tiene que comunicar y a quién.', en: 'Listen to the brand and its audience: what it must say, and to whom.' } },
        { t: { es: 'Concepto', en: 'Concept' }, d: { es: 'Una idea simple y fuerte que ordene todas las decisiones visuales.', en: 'One simple, strong idea that drives every visual decision.' } },
        { t: { es: 'Sistema', en: 'System' }, d: { es: 'Logo, color, tipografía y reglas para que la marca sea consistente.', en: 'Logo, color, type and rules so the brand stays consistent.' } },
        { t: { es: 'Piezas', en: 'Assets' }, d: { es: 'Redes, campañas, web, editorial y presentaciones.', en: 'Social, campaigns, web, editorial and presentations.' } },
        { t: { es: 'Entrega', en: 'Delivery' }, d: { es: 'Archivos ordenados, listos para digital e imprenta.', en: 'Organized files, ready for digital and print.' } }
      ],
      about: {
        es: [
          'Estudié Diseño Gráfico en la Escuela de Artes Visuales Martín A. Malharro y trabajo como diseñadora desde 2016: identidad corporativa, papelería, redes, editorial, presentaciones, cartelería y diseño web.',
          'Trabajé para 3 Lopez Media, una agencia de marketing y publicidad de Estados Unidos con foco en diseño web, y cofundé Cherry Digital, donde diseñé identidades y gestioné proyectos creativos con clientes de punta a punta.',
          'Mi formación en UX/UI me da algo extra: pienso cada pieza también desde cómo se usa. Y trabajo con IA para acelerar los procesos sin perder criterio.'
        ],
        en: [
          'I studied Graphic Design at Escuela de Artes Visuales Martín A. Malharro and have worked as a designer since 2016: corporate identity, stationery, social media, editorial, presentations, signage and web design.',
          'I worked for 3 Lopez Media, a US marketing and advertising agency focused on web design, and co-founded Cherry Digital, where I designed visual identities and managed creative projects with clients end to end.',
          'My UX/UI training adds something extra: I think about how every piece is used, not just how it looks. And I work with AI to speed things up without losing judgment.'
        ]
      },
      skills: {
        es: ['Identidad visual', 'Branding', 'Redes sociales', 'Campañas', 'Diseño web', 'Editorial y ebooks', 'Presentaciones', 'Tipografía y color', 'Archivos para imprenta', 'Consistencia de marca'],
        en: ['Visual identity', 'Branding', 'Social media', 'Campaigns', 'Web design', 'Editorial & ebooks', 'Presentations', 'Typography & color', 'Print-ready files', 'Brand consistency']
      }
    },

    pm: {
      label: { es: 'Project Management', en: 'Project Management' },
      role: { es: 'Project Manager', en: 'Project Manager' },
      h1: {
        es: 'Ordeno proyectos para que <span class="hl">lleguen a buen puerto.</span>',
        en: 'I organize projects so they <span class="hl">actually ship.</span>'
      },
      lede: {
        es: 'Vengo del diseño de producto y evolucioné hacia la gestión: prioridades, planificación, QA y coordinación entre desarrollo, ventas y soporte. Tengo un posgrado en Gestión de Proyectos (UTN) y trabajo con Agile, Scrum y Kanban.',
        en: 'I come from product design and grew into management: priorities, planning, QA and coordination across engineering, sales and support. I hold a postgraduate degree in Project Management (UTN) and work with Agile, Scrum and Kanban.'
      },
      stats: [
        { n: '15', l: { es: 'entregables en un funnel completo, de la investigación a la automatización', en: 'deliverables in a full funnel, from research to automation' } },
        { n: '56', l: { es: 'ítems planificados en ClickUp: hitos, tareas y subtareas', en: 'work items planned in ClickUp: milestones, tasks, subtasks' } },
        { n: 'UTN', l: { es: 'Posgrado en Gestión de Proyectos (2026)', en: 'Postgraduate degree in Project Management (2026)' } }
      ],
      cv: 'pm',
      order: ['rhp-funnel', 'creativos-argentina', 'crm-interno', 'plan-lite', 'cielo-de-roma'],
      process: [
        { t: { es: 'Alcance', en: 'Scope' }, d: { es: 'Objetivos, entregables y criterios de éxito, acordados con todos.', en: 'Goals, deliverables and success criteria everyone agrees on.' } },
        { t: { es: 'Plan', en: 'Plan' }, d: { es: 'Fases, hitos, responsables y fechas: Gantt, ClickUp o Asana.', en: 'Phases, milestones, owners and dates: Gantt, ClickUp or Asana.' } },
        { t: { es: 'Seguimiento', en: 'Track' }, d: { es: 'Avance visible, bloqueos, riesgos y próximos pasos.', en: 'Visible progress, blockers, risks and next steps.' } },
        { t: { es: 'Calidad', en: 'Quality' }, d: { es: 'Criterios de aceptación y QA de cada camino antes de lanzar.', en: 'Acceptance criteria and QA of every path before launch.' } },
        { t: { es: 'Cierre', en: 'Close' }, d: { es: 'Documentación, SOP y retrospectiva para mejorar la próxima vez.', en: 'Documentation, SOP and a retro to do better next time.' } }
      ],
      about: {
        es: [
          'En Bilog Software Odontológico empecé como Product Designer y mi rol evolucionó hacia la gestión: pasé a coordinar iniciativas: plannings y Gantt, objetivos, entregables, fechas y responsables, estimaciones, bloqueos y riesgos, con visibilidad para todo el equipo.',
          'También definía criterios de aceptación y coordinaba el QA antes de cada lanzamiento, articulando producto, desarrollo, ventas y soporte, y promovía retrospectivas para mejorar la dinámica del equipo. Antes gestioné proyectos creativos con clientes como cofundadora de Cherry Digital.',
          'En 2026 terminé el Posgrado en Gestión de Proyectos de la UTN. Uso IA (Claude Code, agentes) para documentar, automatizar y ganar tiempo.'
        ],
        en: [
          'At Bilog (dental SaaS) I started as a Product Designer and my role evolved into management: I moved on to coordinating initiatives: plannings and Gantt charts, goals, deliverables, dates and owners, estimates, blockers and risks, with visibility for the whole team.',
          'I also defined acceptance criteria and coordinated QA before every release, aligning product, engineering, sales and support, and pushed for retrospectives to improve how the team worked. Before that I managed creative projects with clients as co-founder of Cherry Digital.',
          'In 2026 I completed a Postgraduate Degree in Project Management at UTN. I use AI (Claude Code, agents) to document, automate and save time.'
        ]
      },
      skills: {
        es: ['Planificación y Gantt', 'Agile / Scrum / Kanban', 'Priorización', 'Estimaciones', 'Riesgos y bloqueos', 'Gestión de stakeholders', 'QA y criterios de aceptación', 'Documentación y SOP', 'Retrospectivas', 'Automatizaciones'],
        en: ['Planning & Gantt', 'Agile / Scrum / Kanban', 'Prioritization', 'Estimates', 'Risks & blockers', 'Stakeholder management', 'QA & acceptance criteria', 'Documentation & SOPs', 'Retrospectives', 'Automations']
      }
    }
  },

  /* Cita de la carta de recomendación de Bilog (21/8/2026). En EN va traducida. */
  testimonial: {
    author: 'Celeste Fantini Ortiz',
    role: { es: 'Gerente general, Bilog', en: 'General Manager, Bilog' },
    note: { es: 'De su carta de recomendación', en: 'From her recommendation letter, translated from Spanish' },
    /* Carta completa (21/8/2026). Sin DNI ni email de quien firma. */
    letter: {
      date: { es: 'Buenos Aires, 21 de agosto de 2026', en: 'Buenos Aires, August 21, 2026' },
      note: { es: '', en: 'Translated from the original letter in Spanish.' },
      body: {
        es: [
          'A quien corresponda:',
          'Por medio de la presente, desde Bilog IT Solutions queremos recomendar a Carla Florencia García, quien formó parte de nuestro equipo desempeñando un rol transversal en las áreas de producto, diseño UX/UI, coordinación de iniciativas y comunicación.',
          'Durante su paso por la empresa, Florencia participó en el desarrollo integral de nuevas funcionalidades, interviniendo en todas las etapas del proceso: definición inicial, diseño, desarrollo, control de calidad y puesta en producción. Se destacó por su capacidad de organización y seguimiento, manteniendo una visión clara sobre el avance de las iniciativas, sus responsables, estimaciones, posibles bloqueos, riesgos y próximos pasos.',
          'Asimismo, colaboró activamente en la definición de criterios de aceptación y en la coordinación de los procesos de QA previos a cada lanzamiento. Su trabajo requirió una articulación permanente con las áreas de desarrollo, ventas y soporte, identificando a las personas involucradas y facilitando su participación en el momento adecuado.',
          'Además de sus responsabilidades vinculadas al producto, Florencia creó contenidos y piezas gráficas para redes sociales, entre ellos publicaciones, ebooks y otros materiales de comunicación, demostrando versatilidad y una mirada integral sobre las necesidades de la empresa.',
          'En el plano profesional, mantuvo una comunicación clara y asertiva con el equipo, promoviendo instancias de feedback y retrospectivas orientadas a mejorar la dinámica de trabajo. Valoramos especialmente su predisposición, su capacidad para trabajar de manera colaborativa y su compromiso con las tareas y proyectos a su cargo.',
          'La finalización de su vínculo laboral se produjo exclusivamente en el marco del proceso de reestructuración interna que atraviesa actualmente la empresa y no guarda relación con su desempeño, compromiso ni capacidades profesionales.',
          'Consideramos que Florencia cuenta con una valiosa combinación de conocimientos de diseño, producto, coordinación y comunicación, y confiamos en que podrá realizar un aporte significativo en los próximos desafíos profesionales que emprenda.',
          'Extendemos esta recomendación con total sinceridad y quedamos a disposición para brindar cualquier información adicional que resulte necesaria.'
        ],
        en: [
          'To whom it may concern:',
          'Bilog IT Solutions would like to recommend Carla Florencia García, who was part of our team in a cross-functional role spanning product, UX/UI design, initiative coordination and communication.',
          'During her time at the company, Florencia took part in the end-to-end development of new features, across every stage of the process: initial definition, design, development, quality control and release. She stood out for her organization and follow-through, keeping a clear view of each initiative\'s progress, owners, estimates, potential blockers, risks and next steps.',
          'She also actively helped define acceptance criteria and coordinate the QA processes before each launch. Her work required constant coordination with the development, sales and support teams, identifying the people involved and bringing them in at the right time.',
          'Beyond her product responsibilities, Florencia created content and graphic pieces for social media, including posts, ebooks and other communication materials, showing versatility and a broad view of the company\'s needs.',
          'Professionally, she communicated clearly and assertively with the team, promoting feedback sessions and retrospectives aimed at improving how we worked together. We especially value her willingness, her collaborative way of working and her commitment to the tasks and projects in her charge.',
          'Her employment ended solely as part of the internal restructuring the company is currently going through, and it is unrelated to her performance, commitment or professional skills.',
          'We believe Florencia brings a valuable combination of design, product, coordination and communication skills, and we are confident she will make a significant contribution to her next professional challenges.',
          'We sincerely extend this recommendation and remain available to provide any additional information that may be needed.'
        ]
      },
      sign: { es: 'Celeste Fantini Ortiz · Gerente general, Bilog SRL', en: 'Celeste Fantini Ortiz · General Manager, Bilog SRL' }
    },
    quote: {
      all: {
        es: 'Florencia cuenta con una valiosa combinación de conocimientos de diseño, producto, coordinación y comunicación.',
        en: 'Florencia brings a valuable combination of design, product, coordination and communication skills.'
      },
      pm: {
        es: 'Se destacó por su capacidad de organización y seguimiento, manteniendo una visión clara sobre el avance de las iniciativas, sus responsables, estimaciones, posibles bloqueos, riesgos y próximos pasos.',
        en: 'She stood out for her organization and follow-through, keeping a clear view of each initiative\'s progress, owners, estimates, potential blockers, risks and next steps.'
      },
      graphic: {
        es: 'Además de sus responsabilidades vinculadas al producto, creó contenidos y piezas gráficas para redes sociales, entre ellos publicaciones, ebooks y otros materiales de comunicación, demostrando versatilidad.',
        en: 'Beyond her product responsibilities, she created content and graphic pieces for social media, including posts, ebooks and other communication materials, showing real versatility.'
      }
    }
  },

  tools: ['Figma', 'Figma Make', 'Illustrator', 'Photoshop', 'Claude Code', 'ClickUp', 'Asana', 'GoHighLevel', 'Loom', 'diagrams.net', 'Google Docs'],

  cvs: {
    product: { es: 'assets/Carla_Florencia_Garcia_CV_Product_Designer_ES.pdf', en: 'assets/Carla_Florencia_Garcia_CV_Product_Designer_EN.pdf' },
    graphic: { es: 'assets/Carla_Florencia_Garcia_CV_Disenadora_Grafica_ES.pdf', en: 'assets/Carla_Florencia_Garcia_CV_Graphic_Designer_EN.pdf' },
    pm: { es: 'assets/Carla_Florencia_Garcia_CV_Project_Manager_ES.pdf', en: 'assets/Carla_Florencia_Garcia_CV_Project_Manager_EN.pdf' }
  },

  /* ---------- proyectos ---------- */
  projects: [
    /* ======================= DORKA ======================= */
    {
      slug: 'dorka',
      galleryLayout: 'stack',
      title: { es: 'Dorka · Identidad de marca', en: 'Dorka · Brand identity' },
      kind: { es: 'Branding · Medicina estética', en: 'Branding · Aesthetic medicine' },
      year: '2024',
      views: ['graphic'],
      cover: 'assets/dorka-cover.webp',
      tint: '#E9D3CF',
      summary: {
        es: 'Identidad completa para una profesional de la medicina estética en España que abría su clínica: feminidad, calma y belleza en una marca con ilustración floral y rosas pálidos.',
        en: 'A complete identity for an aesthetic medicine professional in Spain opening her clinic: femininity, calm and beauty in a brand built on floral illustration and pale pinks.'
      },
      tags: { es: ['Branding', 'Manual de marca', 'Redes sociales', 'Merch'], en: ['Branding', 'Brand guidelines', 'Social media', 'Merch'] },
      meta: {
        role: { es: 'Identidad de marca, manual, aplicaciones, redes sociales y merch', en: 'Brand identity, guidelines, applications, social media and merch' },
        team: { es: 'Diseño en solitario, junto a una copywriter para el discurso de marca', en: 'Design on my own, with a copywriter for the brand voice' },
        clients: { es: 'Profesional de la medicina estética (España), cliente de Cherry Digital', en: 'Aesthetic medicine professional (Spain), a Cherry Digital client' },
        tools: { es: 'Photoshop e Illustrator', en: 'Photoshop and Illustrator' }
      },
      sections: [
        {
          h: { es: 'Entender a la marca antes de dibujarla', en: 'Understand the brand before drawing it' },
          p: {
            es: ['Era una clienta de Cherry Digital, mi agencia de marketing y diseño, y mi primer proyecto en el rubro estético. Hice una <b>entrevista, armé el brief y analicé a la competencia y al público</b> antes de abrir Illustrator.'],
            en: ['She was a client of Cherry Digital, my marketing and design agency, and my first project in the aesthetics field. I ran an <b>interview, wrote the brief and analyzed the competition and the audience</b> before opening Illustrator.']
          }
        },
        {
          h: { es: 'Feminidad, calma y belleza', en: 'Femininity, calm and beauty' },
          p: {
            es: ['La marca tenía que transmitir <b>feminidad, calma y belleza</b>. La clienta quería una paleta de rosas pálidos, así que le presenté dos propuestas y eligió la que ves acá. El discurso de marca lo trabajé junto a una copywriter, para que la palabra y la imagen hablaran con la misma voz.'],
            en: ['The brand had to convey <b>femininity, calm and beauty</b>. The client wanted a palette of pale pinks, so I presented two proposals and she chose the one you see here. I developed the brand voice together with a copywriter, so words and visuals speak in the same voice.']
          }
        },
        {
          h: { es: 'Un sistema completo', en: 'A complete system' },
          p: {
            es: ['Logotipo principal y secundario, submarca, isotipo, paleta, tres tipografías y un set de ilustraciones de línea con motivos florales como activos de marca, todo reunido en un manual. Después lo llevé a las piezas: <b>historias destacadas, papelería, tote bag</b>, además de cartelería y credenciales.'],
            en: ['Primary and secondary logotype, sub-brand, symbol, palette, three typefaces and a set of floral line illustrations as brand assets, all gathered in a brand guide. Then I took it to the applications: <b>highlight covers, stationery, a tote bag</b>, plus signage and badges.']
          }
        },
        {
          h: { es: 'Resultado', en: 'Outcome' },
          p: {
            es: ['La clínica abrió y <b>hoy siguen usando la imagen de marca</b>. Todos los comentarios fueron positivos. Fue mi primer trabajo en el mundo de la estética y me resultó muy interesante entrar en un rubro nuevo.'],
            en: ['The clinic opened and <b>they still use the brand today</b>. All the feedback was positive. It was my first project in the aesthetics world and I found it fascinating to step into a new field.']
          }
        }
      ],
      gallery: [
        { src: 'assets/dorka-1.webp', kind: 'shot', cap: { es: 'Logotipos, submarca e isotipo', en: 'Logotypes, sub-brand and symbol' } },
        { src: 'assets/dorka-2.webp', kind: 'shot', cap: { es: 'Paleta de colores y activos de marca', en: 'Color palette and brand assets' } },
        { src: 'assets/dorka-3.webp', kind: 'shot', cap: { es: 'Tipografías', en: 'Typography' } },
        { src: 'assets/dorka-4.webp', kind: 'shot', cap: { es: 'Aplicaciones: cartelería y papelería', en: 'Applications: signage and stationery' } },
        { src: 'assets/dorka-5.webp', kind: 'shot', cap: { es: 'Aplicaciones: credenciales y tote bag', en: 'Applications: badges and tote bag' } }
      ],
      links: []
    },

    /* ======================= DON JUAN ======================= */
    {
      slug: 'don-juan',
      galleryLayout: 'stack',
      title: { es: 'Don Juan Mex Grill · Rebranding', en: 'Don Juan Mex Grill · Rebranding' },
      kind: { es: 'Rebranding · Identidad visual', en: 'Rebranding · Visual identity' },
      year: '2023',
      views: ['graphic'],
      cover: 'assets/donjuan-cover.webp',
      tint: '#F3E3C3',
      summary: {
        es: 'Rebranding de un restaurante mexicano de Estados Unidos con más de diez años: tradición con un estilo más moderno, colores y patrones propios de lo mexicano.',
        en: 'Rebranding for a US Mexican restaurant with over ten years in business: tradition with a more modern style, and colors and patterns drawn from Mexican culture.'
      },
      tags: { es: ['Rebranding', 'Identidad visual', 'Redes sociales'], en: ['Rebranding', 'Visual identity', 'Social media'] },
      meta: {
        role: { es: 'Rediseño de la identidad visual, como diseñadora en 3 Lopez Media', en: 'Visual identity redesign, as a designer at 3 Lopez Media' },
        team: { es: 'Diseño en solitario', en: 'Solo design' },
        clients: { es: 'Don Juan Mex Grill (Estados Unidos)', en: 'Don Juan Mex Grill (United States)' },
        tools: { es: 'Figma e Illustrator', en: 'Figma and Illustrator' }
      },
      sections: [
        {
          h: { es: 'Una marca que había quedado vieja', en: 'A brand that had aged' },
          p: {
            es: ['Don Juan es un cliente de Estados Unidos con <b>más de diez años</b> en el rubro. Su marca había quedado obsoleta y querían algo más moderno, sin perder lo que los hacía reconocibles.'],
            en: ['Don Juan is a US client with <b>more than ten years</b> in business. Its brand had become outdated and they wanted something more modern, without losing what made them recognizable.']
          }
        },
        {
          h: { es: 'Tradición, pero moderna', en: 'Tradition, made modern' },
          p: {
            es: ['El concepto fue <b>transmitir tradición con un estilo más moderno</b>. La paleta de amarillo, naranja y verde profundo se apoya en lo mexicano, y los íconos de línea (tacos, cóctel, cactus) le dan un sistema simple y reconocible.'],
            en: ['The concept was to <b>convey tradition in a more modern style</b>. The yellow, orange and deep green palette draws on Mexican culture, and the line icons (tacos, cocktail, cactus) give it a simple, recognizable system.']
          }
        },
        {
          h: { es: 'El sistema', en: 'The system' },
          p: {
            es: ['Logotipo, paleta, tipografías (Nunito y Olea Script), íconos y patrones, llevados a un feed de Instagram y a los destacados. Lo diseñé yo sola, con Figma e Illustrator, como diseñadora de 3 Lopez Media.'],
            en: ['Logo, palette, typefaces (Nunito and Olea Script), icons and patterns, applied to an Instagram feed and highlight covers. I designed it on my own, with Figma and Illustrator, as a designer at 3 Lopez Media.']
          }
        }
      ],
      gallery: [
        { src: 'assets/donjuan-1.webp', kind: 'shot', cap: { es: 'Logotipo, paleta y tipografías', en: 'Logo, palette and typefaces' } },
        { src: 'assets/donjuan-2.webp', kind: 'shot', cap: { es: 'Íconos y patrones', en: 'Icons and patterns' } },
        { src: 'assets/donjuan-3.webp', kind: 'shot', cap: { es: 'Aplicación de la marca', en: 'Brand in use' } },
        { src: 'assets/donjuan-4.webp', kind: 'shot', cap: { es: 'Feed de Instagram', en: 'Instagram feed' } },
        { src: 'assets/donjuan-5.webp', kind: 'shot', cap: { es: 'Destacados y publicación', en: 'Highlights and post' } }
      ],
      links: []
    },

    /* ======================= CREATIVOS ARGENTINA ======================= */
    {
      slug: 'creativos-argentina',
      title: { es: 'Creativos Argentina', en: 'Creativos Argentina' },
      kind: { es: 'Producto propio · De la idea al lanzamiento', en: 'Own product · From idea to launch' },
      year: { es: 'Nov 2026', en: 'Nov 2026' },
      badge: 'live',
      views: ['product', 'pm', 'graphic'],
      cover: 'assets/ca-cover.webp',
      tint: '#D3F36B',
      summary: {
        es: 'Una bolsa de trabajo con vacantes de áreas creativas de Argentina, todas en un solo lugar. Ideada, diseñada y lanzada por cuenta propia.',
        en: 'A job board with creative openings from Argentina, all in one place. Conceived, designed and launched on my own.'
      },
      tags: { es: ['Producto end to end', 'UX/UI', 'Identidad visual', 'Automatización con IA'], en: ['End-to-end product', 'UX/UI', 'Visual identity', 'AI automation'] },
      meta: {
        role: { es: 'Idea, estrategia, UX/UI, identidad visual, desarrollo con IA, lanzamiento y comunidad', en: 'Idea, strategy, UX/UI, visual identity, AI-assisted development, launch and community' },
        team: { es: 'Proyecto individual', en: 'Solo project' },
        tools: { es: 'Claude Code · HTML, CSS y JavaScript · GitHub Pages', en: 'Claude Code · HTML, CSS and JavaScript · GitHub Pages' }
      },
      numbers: [
        { i: 'users', n: '6.500', l: { es: 'visitas en menos de un mes desde el lanzamiento', en: 'visits in under a month since launch' } }
      ],
      sections: [
        {
          h: { es: 'El problema', en: 'The problem' },
          p: {
            es: ['Buscar laburo creativo es un caos. Hay plataformas con puestos de todos los rubros, y hasta en las especializadas en IT las áreas creativas quedan relegadas. Las búsquedas creativas se pierden entre miles de avisos que no tienen nada que ver con el perfil, y las alertas se llenan de ruido.'],
            en: ['Looking for creative work is chaos. Job platforms list every industry, and even on tech-focused boards creative roles get buried. Creative openings get lost among thousands of unrelated posts, and alerts fill up with noise.']
          }
        },
        {
          h: { es: 'De dónde salió la idea', en: 'Where the idea came from' },
          p: {
            es: ['<b>Nació en mi propia búsqueda laboral</b>. Las oportunidades estaban <b>dispersas en muchos portales diferentes</b>, y encontrar las que eran para mí llevaba horas de revisar avisos que no tenían nada que ver.'],
            en: ['<b>It came out of my own job search</b>. Openings were <b>scattered across many different job boards</b>, and finding the ones that fit me meant hours of scrolling through unrelated posts.']
          },
          callout: {
            es: 'El problema no era la falta de vacantes: <b>era el ruido</b>. Faltaba un lugar pensado solo para el lado creativo, donde filtrar rápido y llegar directo a la postulación.',
            en: 'The problem wasn\'t a lack of openings: <b>it was the noise</b>. There was no place built just for creative people, where you could filter fast and go straight to the application.'
          }
        },
        {
          h: { es: 'La solución', en: 'The solution' },
          list: {
            es: [
              '<b>Todo en un lugar:</b> vacantes de áreas creativas de todo el país.',
              '<b>Sin ruido:</b> filtros por área y por modalidad (remoto, híbrido o presencial), más un buscador.',
              '<b>Link directo:</b> cada vacante tiene una breve descripción y lleva a la postulación original.',
              '<b>Compartir una búsqueda:</b> el link abre esa vacante primera en la lista y resaltada.',
              '<b>Más búsquedas:</b> la misma búsqueda, ya filtrada, en otros portales.',
              '<b>Para empresas:</b> un canal para publicar búsquedas.'
            ],
            en: [
              '<b>All in one place:</b> creative openings from across Argentina.',
              '<b>No noise:</b> filters by field and work mode (remote, hybrid or on-site), plus search.',
              '<b>Direct link:</b> every opening has a short description and goes to the original application.',
              '<b>Share a job:</b> the link opens that opening first in the list, highlighted.',
              '<b>More searches:</b> the same search, already filtered, on other job boards.',
              '<b>For companies:</b> a channel to post openings.'
            ]
          }
        },
        {
          h: { es: 'Decisiones de diseño', en: 'Design decisions' },
          list: {
            es: [
              'Un sistema visual propio: gris claro, azul noche, lila y lima, con Lexend para títulos y DM Sans para texto.',
              'Bordes oscuros y sombra dura solo en botones, navegación, hero y lista: carácter sin sobrecargar la pantalla.',
              'El color del avatar indica la modalidad (lima remoto, lila presencial, azul noche híbrido): se entiende de un vistazo.',
              'Mobile first: en el celular los filtros se deslizan en una sola fila.',
              'Accesible: navegación por teclado, foco visible, textos para lectores de pantalla y respeto por la opción de reducir movimiento.'
            ],
            en: [
              'A custom visual system: light gray, midnight blue, lilac and lime, with Lexend for headings and DM Sans for text.',
              'Dark borders and hard shadows only on buttons, navigation, hero and the job list: personality without clutter.',
              'Avatar color shows the work mode (lime remote, lilac on-site, midnight blue hybrid), readable at a glance.',
              'Mobile first: on phones, filters scroll in a single row.',
              'Accessible: keyboard navigation, visible focus, screen reader labels and support for reduced motion.'
            ]
          }
        },
        {
          h: { es: 'Cómo lo construí', en: 'How I built it' },
          p: {
            es: ['Definí la propuesta, la experiencia, el sistema visual y los criterios de calidad, y <b>usé Claude Code como copiloto</b> para escribir, revisar y mejorar el código mucho más rápido. El sitio está publicado en GitHub Pages.', 'Las vacantes <b>se cargan de forma automatizada con IA y pasan por mi revisión antes de publicarse</b>: así el listado crece todos los días sin perder calidad.'],
            en: ['I defined the proposition, the experience, the visual system and the quality bar, and <b>used Claude Code as a copilot</b> to write, review and improve the code much faster. The site is hosted on GitHub Pages.', '<b>Openings are collected automatically with AI and go through my review</b> before they\'re published, so the list grows every day without losing quality.']
          }
        },
        {
          h: { es: 'Resultado', en: 'Outcome' },
          p: {
            es: ['Lo lancé en noviembre de 2026 y en <b>menos de un mes superó las 6.500 visitas</b>: la gente entra y se queda buscando vacantes.', 'Es la prueba de cómo trabajo: <b>detectar un problema real, diseñar una solución simple y llevarla a producción</b>.'],
            en: ['I launched it in November 2026 and in <b>under a month it passed 6,500 visits</b>: people come in and keep searching for roles.', 'It sums up how I work: <b>spot a real problem, design a simple solution and ship it</b>.']
          }
        },
        {
          h: { es: 'Mi rol', en: 'My role' },
          list: {
            es: ['Detección del problema y definición de la propuesta de valor.', 'Arquitectura de información y flujos: buscar → filtrar → postularse → compartir.', 'Diseño de interfaz e identidad visual.', 'Desarrollo asistido con IA y publicación.', 'Automatización de la carga de vacantes con IA y revisión antes de publicar.', 'Lanzamiento y comunidad en Instagram y LinkedIn.'],
            en: ['Problem discovery and value proposition.', 'Information architecture and flows: search → filter → apply → share.', 'Interface design and visual identity.', 'AI-assisted development and publishing.', 'AI-automated job intake, with review before publishing.', 'Launch and community on Instagram and LinkedIn.']
          }
        }
      ],
      gallery: [
        { src: 'assets/ca-hero.webp', kind: 'shot', cap: { es: 'Inicio del sitio', en: 'Home page' } },
        { src: 'assets/ca-list.webp', kind: 'shot', cap: { es: 'Listado de vacantes con filtros por área y modalidad', en: 'Job list with field and work-mode filters' } },
        { src: 'assets/ca-mobile.webp', kind: 'phone', cap: { es: 'Versión mobile', en: 'Mobile version' } },
        { src: 'assets/ca-rest.webp', kind: 'shot', cap: { es: 'Sobre el proyecto y sección para empresas', en: 'About the project and section for companies' } }
      ],
      links: [{ type: 'live', href: 'https://creativosargentina19-wq.github.io/creativosargentina/' }]
    },

    /* ======================= CRM INTERNO ======================= */
    {
      slug: 'crm-interno',
      galleryLayout: 'stack',
      title: { es: 'CRM interno para Bilog', en: 'Internal CRM for Bilog' },
      kind: { es: 'Product Design · SaaS B2B', en: 'Product Design · B2B SaaS' },
      client: 'Bilog Software Odontológico',
      year: '2025–2026',
      views: ['product', 'pm'],
      cover: 'assets/crm-cover.webp',
      tint: '#C9D6F5',
      summary: {
        es: 'De información dispersa a una única fuente de verdad: un sistema interno que conecta clientes, ventas y administración en un solo lugar.',
        en: 'From scattered data to a single source of truth: an internal system that connects clients, sales and admin in one place.'
      },
      tags: { es: ['UX Research', 'Product Discovery', 'Arquitectura de información', 'MVP', 'Agile'], en: ['UX Research', 'Product Discovery', 'Information architecture', 'MVP', 'Agile'] },
      meta: {
        role: { es: 'Product Designer: user research (entrevistas, encuestas y análisis de datos), mapas de empatía, user flows, arquitectura de información, diseño de interacción y pruebas de usabilidad', en: 'Product Designer: user research (interviews, surveys and data analysis), empathy maps, user flows, information architecture, interaction design and usability testing' },
        team: { es: 'Desarrollo y stakeholders de ventas, administración y capacitación', en: 'Engineering plus sales, admin and training stakeholders' },
        tools: { es: 'Figma', en: 'Figma' }
      },
      numbers: [
        { i: 'users', n: '3', l: { es: 'áreas conectadas: ventas, administración y capacitación', en: 'teams connected: sales, admin and training' } },
        { i: 'file', n: '1', l: { es: 'ficha de cliente como fuente única de información', en: 'client record as the single source of truth' } },
        { i: 'trend', n: 'MVP → V1', l: { es: 'de base de datos a espacio de trabajo diario', en: 'from database to daily workspace' } }
      ],
      sections: [
        {
          h: { es: 'El desafío', en: 'The challenge' },
          p: {
            es: ['La gestión de clientes de Bilog estaba <b>repartida entre varias plataformas</b>. La herramienta interna había quedado obsoleta, la información estaba duplicada y una consulta simple de un cliente podía implicar revisar distintos sistemas, pedirle datos a otra persona o hacer cálculos a mano.', 'El objetivo no era reemplazar una herramienta vieja: era crear un sistema que <b>centralizara los procesos clave de gestión de clientes y redujera el trabajo duplicado</b>.'],
            en: ['Bilog\'s client management was <b>spread across several platforms</b>. The internal tool was outdated, data was duplicated, and a simple client request could mean checking different systems, asking a colleague or doing math by hand.', 'The goal wasn\'t to replace an old tool. It was to build a system that <b>centralized the key client processes and cut duplicated work</b>.']
          }
        },
        {
          h: { es: 'Entender el problema', en: 'Understanding the problem' },
          p: {
            es: ['Antes de pensar en pantallas necesitaba entender cómo trabajaba realmente el equipo. <b>Hice entrevistas con personas de distintas áreas</b> para saber qué información consultaban a diario, qué herramientas usaban, dónde se duplicaba o perdía información y qué tareas eran innecesariamente manuales. También analicé el sistema existente e <b>hice un benchmarking de herramientas de gestión y CRM</b>.'],
            en: ['Before thinking about screens, I needed to understand how the team actually worked. <b>I interviewed people from different areas</b> to learn what information they checked daily, which tools they used, where data got duplicated or lost and which tasks were needlessly manual. I also audited the existing system and <b>benchmarked management and CRM tools</b>.']
          }
        },
        {
          h: { es: 'Lo que encontré', en: 'What I found' },
          list: {
            es: ['La información estaba dispersa y organizada de una forma que hacía difícil encontrarla.', 'Los servicios de un mismo cliente aparecían separados, en lugar de entenderse como parte de una misma relación.', 'No había un catálogo centralizado de productos y precios: para saber un precio había que abrir un PDF externo.', 'Consultar la facturación o encontrar una factura podía volverse un proceso de varios pasos y varias personas.'],
            en: ['Information was scattered and organized in a way that made it hard to find.', 'A client\'s services showed up separately instead of as one relationship.', 'There was no central catalog of products and prices: checking a price meant opening an external PDF.', 'Checking billing or finding an invoice could turn into a multi-step, multi-person process.']
          }
        },
        {
          h: { es: 'El insight', en: 'The insight' },
          callout: {
            es: 'El problema era más grande que un sistema desactualizado. El equipo necesitaba <b>CRM y gestión comercial en un mismo lugar</b>: encontrar un cliente → entender su situación → hacer una acción concreta, sin saltar entre plataformas.',
            en: 'The problem was bigger than an outdated system. The team needed <b>CRM and sales management in one place</b>: find a client → understand their situation → take action, without jumping between platforms.'
          }
        },
        {
          h: { es: 'Definir el MVP', en: 'Defining the MVP' },
          p: {
            es: ['En lugar de reconstruir todos los procesos de una vez, <b>priorizamos las áreas más críticas según la investigación: ventas y administración</b>.'],
            en: ['Instead of rebuilding every process at once, <b>we prioritized the most critical areas from research: sales and admin</b>.']
          },
          list: {
            es: ['<b>Ficha de cliente:</b> datos personales y de facturación, versión contratada y packs, estado del servicio, historial de interacciones y notas, y monto mensual total.', '<b>Gestión comercial:</b> embudo de ventas, productos y precios, cálculo automático de totales, búsqueda y filtros, y resúmenes comerciales para enviar a clientes.', '<b>Configuración:</b> productos, beneficios, usuarios y formas de pago, que después impactan en la ficha del cliente.'],
            en: ['<b>Client record:</b> personal and billing data, plan and add-ons, service status, interaction history and notes, and total monthly amount.', '<b>Sales management:</b> pipeline, products and prices, automatic totals, search and filters, and sales summaries to send to clients.', '<b>Settings:</b> products, benefits, users and payment methods, which then feed the client record.']
          }
        },
        {
          h: { es: 'Estructurar la experiencia', en: 'Structuring the experience' },
          p: {
            es: ['Entrevistas → personas → benchmarking → flujos de usuario → arquitectura de información → diseño de interacción → prototipado. El desafío no era diseñar cada funcionalidad por separado, sino una estructura donde la información se compartiera entre áreas sin perder contexto. <b>El cliente pasó a ser el objeto central del sistema</b>.'],
            en: ['Interviews → personas → benchmarking → user flows → information architecture → interaction design → prototyping. The hard part wasn\'t designing each feature on its own, but a structure where information could flow between teams without losing context. <b>The client became the central object of the system</b>.']
          }
        },
        {
          h: { es: 'V1: de CRM a espacio de trabajo', en: 'V1: from CRM to daily workspace' },
          p: {
            es: ['Después del MVP sumamos tareas y actividades (llamadas, reuniones y seguimientos) con responsable, fecha, prioridad y estado, y tratos para seguir cada oportunidad de venta por etapas. Clientes, tareas, actividades y tratos <b>convirtieron al CRM en parte del trabajo diario del equipo</b>, no en una simple base de datos. Para una V2 quedó planificado sumar métricas y estadísticas para la toma de decisiones.'],
            en: ['After the MVP we added tasks and activities (calls, meetings, follow-ups) with owner, date, priority and status, plus deals to track each sales opportunity by stage. Clients, tasks, activities and deals <b>turned the CRM into part of the team\'s daily work</b>, not just a database. A V2 was planned to add metrics and reporting for decision-making.']
          }
        },
        {
          h: { es: 'Mi rol', en: 'My role' },
          list: {
            es: ['Entrevistas con usuarios internos.', 'Identificación de problemas y oportunidades.', 'Benchmarking de herramientas de gestión y CRM.', 'Personas, flujos de usuario y arquitectura de información.', 'Definición del alcance del MVP.', 'Diseño de la experiencia y las interacciones.', 'Trabajo con desarrollo y stakeholders, e iteración del producto.'],
            en: ['Interviews with internal users.', 'Identifying problems and opportunities.', 'Benchmarking management and CRM tools.', 'Personas, user flows and information architecture.', 'Defining the MVP scope.', 'Experience and interaction design.', 'Working with engineering and stakeholders, and iterating the product.']
          }
        },
        {
          h: { es: 'Lo que me llevo', en: 'What I learned' },
          quote: {
            es: 'La mayor oportunidad no estaba en una pantalla, sino en las conexiones entre personas, información, procesos y sistemas. El resultado no fue solo una interfaz nueva: fue una nueva forma de trabajar con la información que el equipo ya tenía.',
            en: 'The biggest opportunity wasn\'t on any single screen, but in the connections between people, information, processes and systems. The result wasn\'t just a new interface: it was a new way of working with information the team already had.'
          }
        }
      ],
      gallery: [
        { src: 'assets/crm-ficha.webp', kind: 'shot', cap: { es: 'Ficha de cliente: datos personales, facturación, productos, historial y conexión en un solo lugar', en: 'Client record: personal data, billing, products, history and connection in one place' } },
        { src: 'assets/crm-agenda.webp', kind: 'shot', wide: true, cap: { es: 'Agenda semanal de actividades por responsable', en: 'Weekly activity schedule by owner' } },
        { src: 'assets/crm-mobile.webp', kind: 'phone', cap: { es: 'Carga de productos desde el celular', en: 'Adding products from a phone' } }
      ],
      links: []
    },

    /* ======================= PLAN LITE ======================= */
    {
      slug: 'plan-lite',
      title: { es: 'Plan Lite para Bilog', en: 'Lite plan for Bilog' },
      kind: { es: 'Product Strategy · SaaS B2B', en: 'Product Strategy · B2B SaaS' },
      client: 'Bilog Software Odontológico',
      year: '2026',
      views: ['product', 'pm'],
      cover: 'assets/lite-cover.webp',
      tint: '#FFFFFF',
      summary: {
        es: 'Un plan nuevo para los consultorios que quedaban en el medio: demasiado grandes para Freemium, todavía chicos para Premium. El 20% de los usuarios Premium pasó a Lite y el abandono bajó un 10%.',
        en: 'A new plan for the clinics caught in the middle: too big for Freemium, not ready for Premium. 20% of Premium users moved to Lite and churn dropped 10%.'
      },
      tags: { es: ['Product Strategy', 'User Research', 'Segmentación', 'Priorización'], en: ['Product strategy', 'User research', 'Segmentation', 'Prioritization'] },
      meta: {
        role: { es: 'Product Designer: user research (entrevistas, encuestas y análisis de datos), mapas de empatía, user flows, segmentación, priorización de funcionalidades y piezas de lanzamiento', en: 'Product Designer: user research (interviews, surveys and data analysis), empathy maps, user flows, segmentation, feature prioritization and launch assets' },
        team: { es: '2 diseñadoras (yo en desktop y Livist Lara en mobile), 3 desarrolladores y 2 stakeholders, junto a ventas y soporte', en: '2 designers (me on desktop, Livist Lara on mobile), 3 developers and 2 stakeholders, with sales and support' },
        tools: { es: 'Figma y Excel · Febrero a abril de 2026', en: 'Figma and Excel · February to April 2026' }
      },
      numbers: [
        { i: 'swap', n: '20%', l: { es: 'de los usuarios Premium migró al nuevo plan Lite', en: 'of Premium users moved to the new Lite plan' } },
        { i: 'down', n: '−10%', l: { es: 'en la tasa de abandono', en: 'in churn rate' } },
        { i: 'layers', n: '3', l: { es: 'planes redefinidos: Freemium, Lite y Premium', en: 'plans redefined: Freemium, Lite and Premium' } }
      ],
      sections: [
        {
          h: { es: 'El problema no era el producto', en: 'The product wasn\'t the problem' },
          p: {
            es: ['Bilog tenía dos planes: Freemium, para profesionales que daban sus primeros pasos, y Premium, para clínicas grandes con más pacientes y necesidades complejas. Con el crecimiento del producto <b>apareció un segmento que no encajaba en ninguno</b>: consultorios pequeños que estaban creciendo. Freemium ya no les alcanzaba, y Premium implicaba pagar por funcionalidades que todavía no necesitaban.'],
            en: ['Bilog had two plans: Freemium, for professionals just starting out, and Premium, for large clinics with more patients and complex needs. As the product grew, <b>a segment appeared that fit neither</b>: small, growing practices. Freemium was no longer enough, and Premium meant paying for features they didn\'t need yet.']
          }
        },
        {
          h: { es: 'Entender al usuario', en: 'Understanding the user' },
          p: {
            es: ['El desafío no era “crear un plan más barato”. La pregunta de fondo era: <b>¿qué necesita un consultorio pequeño en esta etapa de su evolución?</b> ¿Qué problemas empezaba a tener? ¿Qué funcionalidades de Premium todavía no necesitaba? ¿Qué valor lo haría pasar de un plan gratuito a uno pago? Y, al mismo tiempo, ¿qué debía seguir siendo exclusivo de Premium?'],
            en: ['The challenge wasn\'t “make a cheaper plan.” The real question was: <b>what does a small practice need at this stage of its growth?</b> What problems was it starting to have? Which Premium features did it not need yet? What value would make it move from free to paid? And, at the same time, what should stay exclusive to Premium?']
          }
        },
        {
          h: { es: 'Del perfil a la estrategia', en: 'From profile to strategy' },
          p: {
            es: ['Con datos de primera mano de los stakeholders y del equipo de soporte, <b>perfilamos la base de usuarios en tres personas</b> y armamos una matriz con cada funcionalidad y la experiencia que le daba a cada perfil. Después revisé cada funcionalidad con una sola pregunta: <b>¿quién necesita esto y en qué momento de su evolución?</b> Así dejamos de pensar en listas de funciones y empezamos a pensar en etapas del usuario.'],
            en: ['Using first-hand data from stakeholders and the support team, <b>we profiled the user base into three personas</b> and built a matrix of every feature and the experience it gave each profile. Then I reviewed each feature with one question: <b>who needs this, and at what point in their growth?</b> That moved us from feature lists to user stages.']
          },
          list: {
            es: ['<b>Esenciales:</b> necesarias para prácticamente cualquier usuario.', '<b>Orientadas al crecimiento:</b> ganan valor cuando el consultorio se vuelve más complejo.', '<b>Avanzadas:</b> relevantes sobre todo para clínicas grandes.'],
            en: ['<b>Essential:</b> needed by almost every user.', '<b>Growth-oriented:</b> gain value as the practice gets more complex.', '<b>Advanced:</b> mostly relevant for large clinics.']
          }
        },
        {
          h: { es: 'Los tres planes', en: 'The three plans' },
          list: {
            es: ['<b>Freemium, para empezar ordenado:</b> 1 profesional, 1 usuario y hasta 50 pacientes, con agenda diaria, odontograma, historia clínica, presupuestos y pagos. Una puerta de entrada útil y un camino natural hacia los planes pagos.', '<b>Lite, el plan nuevo para el consultorio que ya trabaja con equipo:</b> hasta 5 profesionales y pacientes ilimitados, agenda semanal, caja diaria, historia clínica con dictado por IA, recordatorios por WhatsApp y acceso inicial a administración, reportes y estadísticas. El nombre lo definimos junto al equipo comercial.', '<b>Premium, para clínicas que necesitan control completo:</b> profesionales y sucursales ilimitados, liquidación a profesionales y todos los módulos de gestión.', 'Así figuran hoy los tres planes en el sitio de Bilog: <b>los límites acompañan cada etapa de crecimiento</b> en lugar de recortar funciones al azar.'],
            en: ['<b>Freemium, to start organized:</b> 1 practitioner, 1 user and up to 50 patients, with daily scheduling, dental chart, clinical records, quotes and payments. A useful entry point and a natural path to paid plans.', '<b>Lite, the new plan for practices that already work as a team:</b> up to 5 practitioners and unlimited patients, weekly scheduling, daily cash register, AI-dictated clinical records, WhatsApp reminders and starter access to admin, reports and analytics. We chose the name together with the sales team.', '<b>Premium, for clinics that need full control:</b> unlimited practitioners and branches, practitioner payouts and every management module.', 'That\'s how the three plans appear on Bilog\'s website today: <b>limits follow each growth stage</b> instead of cutting features at random.']
          }
        },
        {
          h: { es: 'Resultado', en: 'Outcome' },
          p: {
            es: ['<b>El 20% de los usuarios Premium pasó al plan Lite y la tasa de abandono bajó un 10%</b>. ¿Por qué celebrar que alguien baje de plan? Porque el objetivo nunca fue venderles más, <b>sino segmentar mejor</b>: muchos de esos usuarios pagaban por funcionalidades que no usaban, y sin una opción intermedia probablemente se habrían ido a la competencia.'],
            en: ['<b>20% of Premium users moved to the Lite plan and churn dropped 10%</b>. Why celebrate users moving down a plan? Because the goal was never to upsell, <b>but to segment better</b>: many of those users were paying for features they didn\'t use, and without a middle option they would likely have left for a competitor.']
          }
        },
        {
          h: { es: 'Comunicar el cambio', en: 'Communicating the change' },
          p: {
            es: ['Crear Lite también implicaba explicarlo. Participé en el diseño de las piezas para el lanzamiento y la comercialización, traduciendo las diferencias entre planes en mensajes simples. La idea central: Bilog tiene ahora un plan pensado para el lugar en el que estás hoy.'],
            en: ['Launching Lite also meant explaining it. I helped design the launch and sales assets, turning the differences between plans into simple messages. The core idea: Bilog now has a plan built for where you are today.']
          }
        },
        {
          h: { es: 'Mi rol', en: 'My role' },
          list: {
            es: ['Investigación y discovery del nuevo segmento.', 'Definición del nuevo perfil de usuario y su nivel de madurez.', 'Revisión y priorización de funcionalidades en los tres planes.', 'Creación del plan Lite desde cero y redefinición de Freemium.', 'Decisiones de producto balanceando valor para el usuario y objetivos de negocio.', 'Piezas de comunicación para el lanzamiento.'],
            en: ['Research and discovery of the new segment.', 'Defining the new user profile and maturity level.', 'Reviewing and prioritizing features across the three plans.', 'Creating the Lite plan from scratch and redefining Freemium.', 'Product decisions balancing user value and business goals.', 'Launch communication assets.']
          }
        },
        {
          h: { es: 'Lo que me llevo', en: 'What I learned' },
          quote: {
            es: 'Lo que parecía un problema de pricing era, en realidad, un problema de segmentación. Freemium ayuda a empezar, Lite acompaña el crecimiento y Premium acompaña la escala. Las decisiones más importantes pasaron antes de abrir Figma.',
            en: 'What looked like a pricing problem was really a segmentation problem. Freemium helps you start, Lite supports growth and Premium supports scale. The most important decisions happened before opening Figma.'
          }
        }
      ],
      gallery: [
        { src: 'assets/lite-checkout.webp', kind: 'shot', cap: { es: 'Contratación con el nuevo plan Lite', en: 'Sign-up flow with the new Lite plan' } }
      ],
      links: []
    },

    /* ======================= RHP ======================= */
    {
      slug: 'rhp-funnel',
      title: { es: 'Del brief a un funnel en vivo', en: 'From brief to a live funnel' },
      kind: { es: 'Project Management · Generación de leads', en: 'Project Management · Lead generation' },
      client: 'Pareto Talent Bootcamp',
      year: '2026',
      badge: 'bootcamp',
      views: ['pm'],
      cover: 'assets/rhp-cover.webp',
      tint: '#0F1A14',
      summary: {
        es: 'Un funnel completo de generación de leads, de la investigación a la llamada de ventas: planificado en ClickUp, automatizado y documentado en un SOP que otra persona puede repetir.',
        en: 'A full lead generation funnel, from research to sales call: planned in ClickUp, automated and documented in an SOP that anyone can pick up and repeat.'
      },
      tags: { es: ['Planificación', 'ClickUp', 'Automatizaciones', 'QA', 'SOP'], en: ['Planning', 'ClickUp', 'Automations', 'QA', 'SOP'] },
      meta: {
        role: { es: 'Project manager y diseñadora', en: 'Project manager and designer' },
        team: { es: 'Yo, más un asistente de IA', en: 'Me, plus an AI assistant' },
        tools: { es: 'GoHighLevel, ClickUp, Google Drive y Docs, diagrams.net, Figma, Loom, Claude', en: 'GoHighLevel, ClickUp, Google Drive and Docs, diagrams.net, Figma, Loom, Claude' }
      },
      numbers: [
        { i: 'check', n: '15', l: { es: 'entregables, del research al Loom', en: 'deliverables, from research to a Loom' } },
        { i: 'list', n: '56', l: { es: 'ítems planificados en ClickUp', en: 'work items planned in ClickUp' } },
        { i: 'note', n: '18', l: { es: 'decisiones registradas con su porqué', en: 'logged decisions with reasons' } },
        { i: 'bolt', n: '4 + 9', l: { es: 'workflows y emails probados', en: 'workflows and emails, tested' } }
      ],
      note: {
        es: 'Proyecto final del bootcamp de Pareto Talent (octubre de 2026), aprobado con 19/25 puntos y certificado. Las páginas, anuncios y emails se hicieron para el bootcamp y no son materiales oficiales de Pareto Talent.',
        en: 'Capstone project for the Pareto Talent bootcamp (October 2026), passed with 19/25 points and a certificate. Pages, ads and emails were made for the bootcamp and are not official Pareto Talent materials.'
      },
      sections: [
        {
          h: { es: 'El brief', en: 'The brief' },
          p: {
            es: ['El desafío del bootcamp: llevar a más fundadores calificados a una llamada de ventas. Había que crear un recurso gratuito y su landing, un formulario que califique a quien lo pide con dos caminos (llamada para calificados; página de gracias y secuencia de nurturing para el resto), un pipeline de CRM con cuatro workflows automatizados y nueve emails, cinco anuncios, un mapa del negocio, un plan de proyecto, un SOP y un video de dos minutos. Todo en un PDF donde cada uno de los 24 links tenía que abrir de forma pública.'],
            en: ['The bootcamp challenge: get more qualified founders onto a sales call. It required a free resource and its landing page, a form that qualifies leads into two paths (a call for qualified founders; a thank-you page and nurture sequence for everyone else), a CRM pipeline with four automated workflows and nine emails, five ads, a business map, a project plan, an SOP and a two-minute video. All delivered in one PDF where each of 24 links had to open publicly.']
          }
        },
        {
          h: { es: 'Enfoque: siete fases', en: 'Approach: seven phases' },
          p: {
            es: ['Dividí el proyecto en <b>siete fases secuenciales</b>: investigación, idea, recurso, funnel, automatización, validación y entrega. Cada una tenía un objetivo, un entregable visible y un chequeo de “terminado cuando”. Esas mismas fases se convirtieron en el SOP para el próximo lanzamiento.'],
            en: ['I split the project into <b>seven sequential phases</b>: research, idea, resource, funnel, automation, validation and delivery. Each had a goal, a visible output and a “done when” check. The same seven phases became the SOP for the next launch.']
          }
        },
        {
          h: { es: 'Discovery', en: 'Discovery' },
          p: {
            es: ['Investigué como cliente: me suscribí a los lead magnets de tres competidores con una dirección de prueba y registré qué pasaba después. <b>Ninguno daba un resultado personalizado ni calificaba</b>: todos mandaban a todos a la misma llamada. Esa fue la oportunidad.', 'Armé un Second Brain con 35 archivos enlazados y un registro de fuentes, y definí un ICP y cinco personas con su nivel de evidencia. La persona con evidencia débil quedó fuera de cualquier promesa.'],
            en: ['I researched like a customer: I opted in to three competitors\' lead magnets with a test address and recorded what happened next. <b>None gave a personalized result or qualified leads</b>; they all sent everyone to the same call. That was my opening.', 'I built a Second Brain with 35 linked files and a source log, and defined an ICP and five personas, each with an evidence rating. The weak-evidence persona was kept out of any promise.']
          }
        },
        {
          h: { es: 'Estrategia', en: 'Strategy' },
          p: {
            es: ['Con un deadline ajustado <b>elegí el formato de menor riesgo</b>: un scorecard en PDF, listo apenas alguien se suscribe, en lugar de un quiz o una calculadora que podían romperse frente a un desconocido. La calificación quedó en el formulario.'],
            en: ['With a tight deadline <b>I chose the lowest-risk format</b>: a PDF scorecard, ready the moment someone opts in, instead of a quiz or calculator that could break for a stranger. Qualification stayed in the form.']
          },
          callout: {
            es: 'Todos reciben el scorecard. Los calificados van a la llamada; el resto recibe una página de gracias y nurturing. Nadie se va con las manos vacías.',
            en: 'Everyone gets the scorecard. Qualified founders go to a call; everyone else gets a thank-you page and nurturing. Nobody leaves empty-handed.'
          }
        },
        {
          h: { es: 'Planificación y documentación', en: 'Planning and documentation' },
          list: {
            es: ['<b>10 hitos, 37 tareas y 9 subtareas en ClickUp</b>, cada una con responsable, fechas, estado y prioridad.', 'Trabajo planificado hacia atrás desde la fecha de entrega.', 'Etiquetas y colores por parte del brief para leer el tablero de un vistazo.', 'Un SOP con las siete fases: objetivo, pasos numerados, evidencia a guardar, chequeo de terminado y los errores que realmente cometí.'],
            en: ['<b>10 milestones, 37 tasks and 9 subtasks in ClickUp</b>, each with owner, dates, status and priority.', 'Work scheduled backwards from the delivery date.', 'Tags and colors per part of the brief, so the board reads at a glance.', 'An SOP with the seven phases: goal, numbered steps, evidence to keep, a done-when check and the mistakes I actually made.']
          }
        },
        {
          h: { es: 'Diseño y construcción', en: 'Design and build' },
          p: {
            es: ['Una plataforma, tres páginas (landing, reserva y gracias) y un filtro que le cueste lo mínimo al usuario: formulario corto (nombre, email y tres preguntas) y sin pedir teléfono hasta el calendario. En la página, solo números con fuente y un bloque honesto de “todavía no es para vos”.'],
            en: ['One platform, three pages (landing, booking and thank-you) and a filter that costs the user as little as possible: a short form (name, email and three questions) and no phone field until the calendar. On the page, only sourced numbers and an honest “not yet, and that\'s okay” block.']
          }
        },
        {
          h: { es: 'Automatización y QA', en: 'Automation and QA' },
          p: {
            es: ['Pipeline de cinco etapas, cuatro workflows y nueve emails. <b>Probé cada camino</b>: envíos calificados y no calificados, una reserva de prueba y 5 de 5 tests de redirección, leyendo los logs de ejecución. Las secuencias corrieron con esperas de un minuto y después volvieron a los días reales. Guardé capturas de cada flujo como evidencia.'],
            en: ['A five-stage pipeline, four workflows and nine emails. <b>I tested every path</b>: qualified and unqualified submissions, a test booking and 5 of 5 redirect tests, reading the execution logs. Sequences ran once with one-minute waits, then went back to real days. I saved screenshots of every flow as evidence.']
          }
        },
        {
          h: { es: 'Resultado', en: 'Outcome' },
          p: {
            es: ['<b>Aprobado con 19/25 puntos y certificado obtenido</b>. Más allá de la nota, me quedó un sistema reutilizable: plan, SOP y mapa del negocio que otra persona puede ejecutar.'],
            en: ['<b>Passed with 19/25 points and a certificate earned</b>. Beyond the score, it left a reusable system: a plan, an SOP and a business map someone else can run.']
          }
        }
      ],
      gallery: [
        { src: 'assets/rhp-02.webp', kind: 'slide', cap: { es: 'El proyecto de un vistazo', en: 'The project at a glance' } },
        { src: 'assets/rhp-03.webp', kind: 'slide', cap: { es: 'Siete fases con chequeo de terminado', en: 'Seven phases with done-when checks' } },
        { src: 'assets/rhp-04.webp', kind: 'slide', cap: { es: 'Discovery', en: 'Discovery' } },
        { src: 'assets/rhp-05.webp', kind: 'slide', cap: { es: 'Estrategia y formato elegido', en: 'Strategy and chosen format' } },
        { src: 'assets/rhp-06.webp', kind: 'slide', cap: { es: 'Plan en ClickUp y SOP', en: 'ClickUp plan and SOP' } },
        { src: 'assets/rhp-07.webp', kind: 'slide', cap: { es: 'El funnel: landing, reserva y gracias', en: 'The funnel: landing, booking and thank-you' } },
        { src: 'assets/rhp-08.webp', kind: 'slide', cap: { es: 'Automatización y QA', en: 'Automation and QA' } },
        { src: 'assets/rhp-09.webp', kind: 'slide', cap: { es: 'Cinco anuncios, cinco personas', en: 'Five ads, five personas' } },
        { src: 'assets/rhp-10.webp', kind: 'slide', cap: { es: 'Mapa del negocio en una página', en: 'The business map on one page' } }
      ],
      links: []
    },

    /* ======================= TAKE ACTION ======================= */
    {
      slug: 'take-action',
      title: { es: 'Take Action 2023', en: 'Take Action 2023' },
      kind: { es: 'Campaña digital · Ganadora de un AVA Award', en: 'Digital campaign · AVA Award winner' },
      client: '3 Lopez Media',
      year: '2023',
      views: ['graphic'],
      cover: 'assets/takeaction-cover.webp',
      tint: '#2B2D33',
      summary: {
        es: 'La campaña anual de 3 Lopez Media (EE.UU.) que regala a una ONG un video valuado en USD 8.000. Para la edición 2023 ideé el concepto y diseñé las piezas: la campaña ganó un AVA Award.',
        en: '3 Lopez Media\'s (US) yearly campaign that gives a nonprofit a video valued at USD 8,000. For the 2023 edition I came up with the concept and designed the assets: the campaign won an AVA Award.'
      },
      tags: { es: ['Concepto creativo', 'Campaña', 'Redes sociales', 'Email', 'Ads'], en: ['Creative concept', 'Campaign', 'Social media', 'Email', 'Ads'] },
      meta: {
        role: { es: 'Idea y concepto de la campaña, y diseño gráfico de todas las piezas', en: 'Campaign idea and concept, plus graphic design of every asset' },
        team: { es: 'Equipo interdisciplinario de 3 Lopez Media', en: '3 Lopez Media interdisciplinary team' },
        tools: { es: 'Instagram, Facebook, LinkedIn, email y anuncios', en: 'Instagram, Facebook, LinkedIn, email and ads' }
      },
      numbers: [
        { i: 'trophy', n: '120', l: { es: 'nominaciones, +100% vs. el año anterior', en: 'nominations, +100% vs. the year before' } },
        { i: 'eye', n: '+34k', l: { es: 'impresiones en Google, Facebook y LinkedIn Ads', en: 'impressions on Google, Facebook and LinkedIn Ads' } },
        { i: 'mail', n: '53,6%', l: { es: 'CTR en el email a ONG preseleccionadas', en: 'CTR on the email to shortlisted nonprofits' } }
      ],
      sections: [
        {
          h: { es: 'La campaña', en: 'The campaign' },
          p: {
            es: ['Take Action nació en 2018 por el aniversario de 3 Lopez Media: cada año la agencia elige una organización sin fines de lucro y le produce un video profesional valuado en USD 8.000 para amplificar su misión.', 'Para la edición 2023 <b>propuse el concepto que terminó guiando toda la campaña</b>, simple y directo: no hace falta ser un superhéroe para ayudar a tu comunidad. Después lo bajé a un sistema visual y diseñé cada pieza.'],
            en: ['Take Action was born in 2018 for 3 Lopez Media\'s anniversary: every year the agency picks a nonprofit and produces a professional video valued at USD 8,000 to amplify its mission.', 'For the 2023 edition <b>I proposed the concept that ended up driving the whole campaign</b>, simple and direct: you don\'t need to be a superhero to help your community. Then I turned it into a visual system and designed every asset.']
          }
        },
        {
          h: { es: 'Etapa 1 · Alcanzar y reclutar', en: 'Stage 1 · Reach and recruit' },
          p: {
            es: ['Tres stories, dos posts de intriga y un post de lanzamiento en LinkedIn, Instagram y Facebook, más tres emails y una campaña de anuncios, para que la gente nomine a una ONG. Resultado: <b>120 nominaciones, el doble que el año anterior</b>.'],
            en: ['Three stories, two teaser posts and a launch post on LinkedIn, Instagram and Facebook, plus three emails and an ad campaign, to get people to nominate a nonprofit. Result: <b>120 nominations, twice the year before</b>.']
          }
        },
        {
          h: { es: 'Etapa 2 · Análisis y siguiente ronda', en: 'Stage 2 · Analysis and next round' },
          p: {
            es: ['De más de 100 ONG nominadas, 15 pasaron a la siguiente ronda según cinco criterios. Emails segmentados para preseleccionadas (<b>53,64% de CTR</b>) y no seleccionadas (13,79%), un recordatorio y un posteo de agradecimiento con más de 1.000 de alcance.'],
            en: ['Out of 100+ nominated nonprofits, 15 moved to the next round based on five criteria. Segmented emails to shortlisted (<b>53.64% CTR</b>) and non-selected organizations (13.79%), a reminder, and a thank-you post with 1,000+ reach.']
          }
        },
        {
          h: { es: 'Etapa 3 · La ganadora', en: 'Stage 3 · The winner' },
          p: {
            es: ['Cinco finalistas analizadas en profundidad. <b>Ganó ARTogether</b>, una organización que acompaña a comunidades refugiadas e inmigrantes a través del arte. El anuncio se comunicó por redes y por email a toda la base.'],
            en: ['Five finalists were reviewed in depth. <b>The winner was ARTogether</b>, a nonprofit that supports refugee and immigrant communities through art. The announcement went out on social media and by email to the whole database.']
          }
        },
        {
          h: { es: 'Sistema visual', en: 'Visual system' },
          p: {
            es: ['Superhéroes cotidianos: capas rojas, azul profundo, amarillo y tipografías de impacto, en un sistema que se adapta a stories, posts, emails y anuncios sin perder coherencia.'],
            en: ['Everyday superheroes: red capes, deep blue, yellow and bold type, in a system that adapts to stories, posts, emails and ads while staying consistent.']
          }
        }
      ],
      gallery: [
        { src: 'assets/takeaction-08.webp', kind: 'slide', cap: { es: 'Piezas para redes', en: 'Social media assets' } },
        { src: 'assets/takeaction-05.webp', kind: 'slide', cap: { es: 'Estrategia de campaña', en: 'Campaign strategy' } },
        { src: 'assets/takeaction-06.webp', kind: 'slide', cap: { es: 'Etapa 1: alcanzar y reclutar', en: 'Stage 1: reach and recruit' } },
        { src: 'assets/takeaction-07.webp', kind: 'slide', cap: { es: 'Resultados por canal', en: 'Results by channel' } },
        { src: 'assets/takeaction-09.webp', kind: 'slide', cap: { es: 'Etapa 2: análisis y siguiente ronda', en: 'Stage 2: analysis and next round' } },
        { src: 'assets/takeaction-11.webp', kind: 'slide', cap: { es: 'Anuncio de la ganadora', en: 'Winner announcement' } },
        { src: 'assets/takeaction-13.webp', kind: 'slide', cap: { es: 'Métricas de emails', en: 'Email metrics' } }
      ],
      links: []
    },

    /* ======================= GLOBAL ACE ======================= */
    {
      slug: 'global-ace',
      galleryLayout: 'stack',
      title: { es: 'Global Ace Construction', en: 'Global Ace Construction' },
      kind: { es: 'Diseño web · Cliente de EE.UU.', en: 'Web design · US client' },
      client: '3 Lopez Media',
      year: '2023',
      views: ['graphic'],
      cover: 'assets/globalace-cover.webp',
      tint: '#E7ECF5',
      summary: {
        es: 'Sitio para una constructora de Washington DC especializada en gestión de obra y carpintería: confianza, servicios claros y proyectos a la vista.',
        en: 'Website for a Washington DC construction firm specialized in construction management and carpentry: trust, clear services and projects front and center.'
      },
      tags: { es: ['Diseño web', 'UI', 'Landing'], en: ['Web design', 'UI', 'Landing page'] },
      meta: {
        role: { es: 'Diseño web', en: 'Web design' },
        tools: { es: 'Figma', en: 'Figma' }
      },
      sections: [
        {
          h: { es: 'El objetivo', en: 'The goal' },
          p: {
            es: ['Una constructora que trabaja para contratistas públicos y privados necesita <b>transmitir solidez antes que nada</b>. El sitio pone en primer plano la propuesta de valor, los servicios, los proyectos realizados, los premios y certificaciones, y los clientes que la respaldan.'],
            en: ['A contractor working for public and private clients needs to <b>convey reliability above all</b>. The site leads with the value proposition, services, completed projects, awards and certifications, and the clients that back it up.']
          }
        },
        {
          h: { es: 'Estructura', en: 'Structure' },
          list: {
            es: ['Hero con propuesta de valor y accesos rápidos.', 'Servicios en grilla con imagen y descripción.', 'Proyectos destacados y página de detalle por proyecto.', 'Premios, certificaciones y clientes.', 'Formulario de contacto con mapa.'],
            en: ['Hero with value proposition and quick links.', 'Services grid with image and description.', 'Featured projects and a detail page per project.', 'Awards, certifications and clients.', 'Contact form with map.']
          }
        }
      ],
      gallery: [
        { src: 'assets/globalace-1.webp', kind: 'shot', cap: { es: 'Home: propuesta de valor y accesos rápidos', en: 'Home: value proposition and quick links' } },
        { src: 'assets/globalace-2.webp', kind: 'shot', cap: { es: 'Quiénes somos y servicios', en: 'About and services' } },
        { src: 'assets/globalace-3.webp', kind: 'shot', cap: { es: 'Proyectos destacados', en: 'Featured projects' } },
        { src: 'assets/globalace-4.webp', kind: 'shot', cap: { es: 'Premios, certificaciones, clientes y contacto', en: 'Awards, certifications, clients and contact' } },
        { src: 'assets/globalace-5.webp', kind: 'shot', cap: { es: 'Página de proyecto en desktop y mobile', en: 'Project page on desktop and mobile' } }
      ],
      links: []
    },

    /* ======================= SOCIAL ======================= */
    {
      slug: 'social-media',
      galleryLayout: 'stack',
      title: { es: 'Redes sociales', en: 'Social media' },
      kind: { es: 'Selección de piezas · 5 marcas', en: 'Selected work · 5 brands' },
      year: '',
      views: ['graphic'],
      cover: 'assets/social-cover.webp',
      tint: '#FCD9C4',
      summary: {
        es: 'Piezas para redes de Bueno y Bonito, Tobyco Construcciones, Don Juan Mex Grill, Mixturas Construcciones y Natubel: alimentos, construcción, gastronomía y moda.',
        en: 'Social media assets for Bueno y Bonito, Tobyco Construcciones, Don Juan Mex Grill, Mixturas Construcciones and Natubel: food, construction, restaurants and fashion.'
      },
      tags: { es: ['Redes sociales', 'Publicidad', 'Contenido'], en: ['Social media', 'Advertising', 'Content'] },
      meta: {
        role: { es: 'Diseño de piezas para redes', en: 'Social media design' },
        clients: { es: 'Bueno y Bonito · Tobyco Construcciones · Don Juan Mex Grill · Mixturas Construcciones · Natubel', en: 'Bueno y Bonito · Tobyco Construcciones · Don Juan Mex Grill · Mixturas Construcciones · Natubel' }
      },
      sections: [
        {
          h: { es: 'Una sola regla: que se entienda en un scroll', en: 'One rule: it has to land in one scroll' },
          p: {
            es: ['Cada marca tiene su voz, pero en redes todas compiten por el mismo segundo de atención. Por eso trabajo con <b>jerarquías claras, poco texto y una identidad reconocible</b> en cada posteo, story o anuncio.'],
            en: ['Every brand has its own voice, but on social media they all compete for the same second of attention. So I work with <b>clear hierarchy, little text and a recognizable identity</b> in every post, story or ad.']
          }
        },
        {
          h: { es: 'Las marcas', en: 'The brands' },
          list: {
            es: ['<b>Bueno y Bonito:</b> productos importados (Pringles, Takis, Nutella B-ready y más), con piezas de producto y fechas especiales.', '<b>Tobyco Construcciones:</b> obras y refacciones, con reseñas de clientes, renders y el antes y después.', '<b>Don Juan Mex Grill:</b> gastronomía mexicana, con un sistema de color y patrones propios.', '<b>Mixturas Construcciones:</b> servicios de construcción, tips y obras realizadas.', '<b>Natubel:</b> lencería, con catálogo de productos y campaña para sumar revendedoras.'],
            en: ['<b>Bueno y Bonito:</b> imported products (Pringles, Takis, Nutella B-ready and more), with product posts and seasonal pieces.', '<b>Tobyco Construcciones:</b> construction and renovations, with client reviews, renders and before-and-afters.', '<b>Don Juan Mex Grill:</b> Mexican food, with its own color system and patterns.', '<b>Mixturas Construcciones:</b> construction services, tips and completed projects.', '<b>Natubel:</b> lingerie, with a product catalog and a campaign to recruit resellers.']
          }
        }
      ],
      gallery: [
        { src: 'assets/social-1.webp', kind: 'shot', cap: { es: 'Bueno y Bonito', en: 'Bueno y Bonito' } },
        { src: 'assets/social-2.webp', kind: 'shot', cap: { es: 'Tobyco Construcciones', en: 'Tobyco Construcciones' } },
        { src: 'assets/social-3.webp', kind: 'shot', cap: { es: 'Don Juan Mex Grill', en: 'Don Juan Mex Grill' } },
        { src: 'assets/social-4.webp', kind: 'shot', cap: { es: 'Mixturas Construcciones', en: 'Mixturas Construcciones' } },
        { src: 'assets/social-5.webp', kind: 'shot', cap: { es: 'Natubel', en: 'Natubel' } }
      ],
      links: []
    },

    /* ======================= FEMITAXI ======================= */
    {
      slug: 'femitaxi',
      title: { es: 'Femitaxi', en: 'Femitaxi' },
      kind: { es: 'UX/UI · App mobile', en: 'UX/UI · Mobile app' },
      year: '2021',
      badge: 'course',
      views: ['product'],
      cover: 'assets/femitaxi-cover.webp',
      tint: '#4E6E6A',
      summary: {
        es: 'Una app de traslados pensada para que las mujeres viajen seguras: saber de antemano quién maneja y en qué auto.',
        en: 'A ride app designed so women can travel safely: know in advance who is driving and in which car.'
      },
      tags: { es: ['UX Research', 'Card sorting', 'Prototipo', 'Usabilidad'], en: ['UX Research', 'Card sorting', 'Prototype', 'Usability'] },
      meta: {
        role: { es: 'UX/UI: research, arquitectura, diseño y pruebas', en: 'UX/UI: research, architecture, design and testing' },
        tools: { es: 'Figma, Illustrator y Photoshop', en: 'Figma, Illustrator and Photoshop' }
      },
      numbers: [
        { i: 'alert', n: '61%', l: { es: 'de las mujeres consultadas vivió acoso en un taxi o remis', en: 'of women surveyed had faced harassment in a taxi' } },
        { i: 'users', n: '16', l: { es: 'participantes en el card sorting', en: 'card sorting participants' } },
        { i: 'check', n: '100%', l: { es: 'completó las 3 tareas de la prueba de usabilidad', en: 'completed all 3 usability test tasks' } }
      ],
      sections: [
        {
          h: { es: 'El problema', en: 'The problem' },
          p: {
            es: ['Por los reiterados hechos de inseguridad, muchas mujeres no se sienten seguras al tomar un taxi o remis manejado por un hombre. El objetivo: un medio de transporte que inspire seguridad, tranquilidad y confianza, <b>mostrando con antelación quién maneja y en qué vehículo</b>.'],
            en: ['After repeated safety incidents, many women don\'t feel safe taking a taxi driven by a man. The goal: a ride service that inspires safety, calm and trust, <b>showing in advance who is driving and in which vehicle</b>.']
          }
        },
        {
          h: { es: 'Investigación', en: 'Research' },
          p: {
            es: ['Encuesta, benchmarking de apps de traslado locales y de Uber, y arquetipos de personas. El benchmarking mostró fortalezas (precios estimados, tiempos de espera) y debilidades claras: diseños antiguos que no daban confianza y no poder ver quién era el chofer.'],
            en: ['A survey, benchmarking of local ride apps and Uber, and persona archetypes. Benchmarking showed strengths (price estimates, wait times) and clear weaknesses: dated designs that didn\'t inspire trust and no way to see who the driver was.']
          }
        },
        {
          h: { es: 'Arquitectura y diseño', en: 'Architecture and design' },
          p: {
            es: ['Con un card sorting (16 participantes) armé la arquitectura de información y el user flow. Después, wireframes de baja, media y alta fidelidad, un UI kit propio y un prototipo navegable. La identidad buscó transmitir confianza, tranquilidad y feminidad.'],
            en: ['A card sort (16 participants) shaped the information architecture and user flow. Then low, mid and high-fidelity wireframes, a custom UI kit and a clickable prototype. The visual identity aimed to convey trust, calm and femininity.']
          }
        },
        {
          h: { es: 'Validación', en: 'Validation' },
          p: {
            es: ['Pruebas de usabilidad con cinco participantes: <b>el 100% completó las tres tareas</b> (pedir un auto, encontrar y eliminar cupones, encontrar y eliminar el historial). Tres participantes buscaron el historial primero en el perfil porque no asociaban el ícono del auto con “historial”, <b>así que iteré el diseño</b>. También sumé mejoras a partir de una evaluación heurística.'],
            en: ['Usability tests with five participants: <b>100% completed all three tasks</b> (request a ride, find and delete coupons, find and delete history). Three looked for history in the profile first because they didn\'t associate the car icon with “history,” <b>so I iterated the design</b>. I also made improvements based on a heuristic evaluation.']
          }
        }
      ],
      gallery: [
        { src: 'assets/femitaxi-23.webp', kind: 'slide', cap: { es: 'Prototipo', en: 'Prototype' } },
        { src: 'assets/femitaxi-02.webp', kind: 'slide', cap: { es: 'El dato que dio origen al proyecto', en: 'The data point that started it' } },
        { src: 'assets/femitaxi-09.webp', kind: 'slide', cap: { es: 'Card sorting', en: 'Card sorting' } },
        { src: 'assets/femitaxi-11.webp', kind: 'slide', cap: { es: 'Arquitectura de información', en: 'Information architecture' } },
        { src: 'assets/femitaxi-14.webp', kind: 'slide', cap: { es: 'Evolución de wireframes', en: 'Wireframe evolution' } },
        { src: 'assets/femitaxi-16.webp', kind: 'slide', cap: { es: 'Alta fidelidad', en: 'High fidelity' } },
        { src: 'assets/femitaxi-18.webp', kind: 'slide', cap: { es: 'Pruebas de usabilidad', en: 'Usability testing' } },
        { src: 'assets/femitaxi-22.webp', kind: 'slide', cap: { es: 'UI kit', en: 'UI kit' } }
      ],
      links: []
    },

    /* ======================= BDS ======================= */
    {
      slug: 'bds',
      title: { es: 'BDS · Estudio contable', en: 'BDS · Accounting firm' },
      kind: { es: 'UX/UI · Sitio web', en: 'UX/UI · Website' },
      year: '2022',
      badge: 'course',
      views: ['product'],
      cover: 'assets/bds-cover.webp',
      tint: '#DCDDE3',
      summary: {
        es: 'Un sitio para un outsourcing contable que crecía solo por recomendación y necesitaba un canal digital para conseguir clientes nuevos.',
        en: 'A website for an outsourced accounting firm that grew only through referrals and needed a digital channel to win new clients.'
      },
      tags: { es: ['Entrevistas', 'Benchmarking', 'Heurísticas', 'Usabilidad'], en: ['Interviews', 'Benchmarking', 'Heuristics', 'Usability'] },
      meta: {
        role: { es: 'UX/UI, en dupla con Ayelén Gonzalez', en: 'UX/UI, paired with Ayelén Gonzalez' },
        tools: { es: 'Figma', en: 'Figma' }
      },
      numbers: [
        { i: 'chart', n: '80%', l: { es: 'quería acceder a información contable simple desde la web de su contador', en: 'wanted simple accounting info on their accountant\'s website' } },
        { i: 'chart', n: '20%', l: { es: 'confiaría más al ver antes la experiencia del equipo', en: 'would trust more after seeing the team\'s experience' } }
      ],
      sections: [
        {
          h: { es: 'Contexto', en: 'Context' },
          p: {
            es: ['BDS es un outsourcing contable fundado en 2018 que creció por el boca a boca, sin ningún canal digital para captar clientes. El desafío: un sitio de estructura sólida, interfaz limpia e intuitiva y diseño moderno, apoyado en research.'],
            en: ['BDS is an outsourced accounting firm founded in 2018 that grew by word of mouth, with no digital channel to win clients. The challenge: a solid, clean, intuitive and modern website, grounded in research.']
          }
        },
        {
          h: { es: 'Research', en: 'Research' },
          p: {
            es: ['Entrevistas semiestructuradas, benchmarking de la competencia y personas. Queríamos saber qué esperan encontrar los usuarios en la web de un estudio contable, si conocer al contador en un medio digital aumentaría su confianza y cómo llegan hoy a contratarlo.'],
            en: ['Semi-structured interviews, competitive benchmarking and personas. We wanted to know what people expect from an accounting firm\'s website, whether meeting the accountant online would build trust, and how they hire one today.']
          }
        },
        {
          h: { es: 'Insight', en: 'Insight' },
          callout: {
            es: '<b>Las recomendaciones siguen siendo la base de las contrataciones</b>. La web no reemplaza el boca a boca: lo acompaña con información clara, útil y sin tecnicismos.',
            en: '<b>Referrals are still how people hire</b>. The website doesn\'t replace word of mouth: it supports it with clear, useful, jargon-free information.'
          }
        },
        {
          h: { es: 'Validación', en: 'Validation' },
          p: {
            es: ['Evaluación heurística y pruebas de usabilidad: todos los participantes navegaron el sitio y enviaron el formulario de contacto. Ajustes a partir de los hallazgos: tipografía más grande y alineación del footer.'],
            en: ['Heuristic review and usability tests: every participant navigated the site and sent the contact form. Changes based on findings: larger type and footer alignment.']
          }
        }
      ],
      gallery: [
        { src: 'assets/bds-01.webp', kind: 'shot', cap: { es: 'Contexto y desafío', en: 'Context and challenge' } },
        { src: 'assets/bds-02.webp', kind: 'shot', cap: { es: 'Research y personas', en: 'Research and personas' } },
        { src: 'assets/bds-04.webp', kind: 'shot', cap: { es: 'Diseño del sitio', en: 'Site design' } },
        { src: 'assets/bds-05.webp', kind: 'shot', cap: { es: 'Heurísticas y pruebas de usabilidad', en: 'Heuristics and usability testing' } }
      ],
      links: []
    },

    /* ======================= FLORENTINA ======================= */
    {
      slug: 'florentina',
      galleryLayout: 'stack',
      title: { es: 'Florentina', en: 'Florentina' },
      kind: { es: 'E-commerce · Diseño web', en: 'E-commerce · Web design' },
      year: '2022',
      badge: 'concept',
      views: ['graphic'],
      cover: 'assets/florentina-cover.webp',
      tint: '#EBD8CB',
      summary: {
        es: 'Tienda online para una marca de moda femenina, con estética cálida y editorial: home, colección, producto y checkout.',
        en: 'Online store for a women\'s fashion brand with a warm, editorial look: home, collection, product and checkout.'
      },
      tags: { es: ['E-commerce', 'UI', 'Responsive'], en: ['E-commerce', 'UI', 'Responsive'] },
      meta: {
        role: { es: 'Diseño web y UI', en: 'Web and UI design' },
        tools: { es: 'Figma', en: 'Figma' }
      },
      sections: [
        {
          h: { es: 'El recorrido completo de compra', en: 'The whole shopping journey' },
          p: {
            es: ['<b>Diseñé el flujo de punta a punta</b>: una home editorial con novedades y colecciones, la grilla de colección, la ficha de producto con talles y colores, y un checkout en pasos claros (carrito, datos, envío y pago).'],
            en: ['<b>I designed the full flow</b>: an editorial home with new arrivals and collections, the collection grid, a product page with sizes and colors, and a checkout in clear steps (cart, information, shipping and payment).']
          }
        }
      ],
      gallery: [
        { src: 'assets/florentina-1.webp', kind: 'shot', cap: { es: 'Home: portada y novedades', en: 'Home: hero and new arrivals' } },
        { src: 'assets/florentina-2.webp', kind: 'shot', cap: { es: 'Home: carteras, newsletter y footer', en: 'Home: bags, newsletter and footer' } },
        { src: 'assets/florentina-3.webp', kind: 'shot', cap: { es: 'Versión mobile', en: 'Mobile version' } },
        { src: 'assets/florentina-4.webp', kind: 'shot', cap: { es: 'Colección', en: 'Collection' } },
        { src: 'assets/florentina-5.webp', kind: 'shot', cap: { es: 'Ficha de producto', en: 'Product page' } },
        { src: 'assets/florentina-6.webp', kind: 'shot', cap: { es: 'Checkout', en: 'Checkout' } }
      ],
      links: []
    },

    /* ======================= MONSERRAT ======================= */
    {
      slug: 'monserrat',
      galleryLayout: 'stack',
      title: { es: 'Monserrat Furniture', en: 'Monserrat Furniture' },
      kind: { es: 'E-commerce · Diseño web', en: 'E-commerce · Web design' },
      year: '2022',
      badge: 'concept',
      views: ['graphic'],
      cover: 'assets/monserrat-cover.webp',
      tint: '#E4E0D8',
      summary: {
        es: 'Tienda online de muebles de diseño: colecciones, ficha de producto con variantes de color, reseñas y fotos de clientes.',
        en: 'Online store for design furniture: collections, a product page with color variants, reviews and customer photos.'
      },
      tags: { es: ['E-commerce', 'UI', 'Diseño web'], en: ['E-commerce', 'UI', 'Web design'] },
      meta: {
        role: { es: 'Diseño web y UI', en: 'Web and UI design' },
        tools: { es: 'Figma y Photoshop', en: 'Figma and Photoshop' }
      },
      sections: [
        {
          h: { es: 'Que el producto sea el protagonista', en: 'Let the product lead' },
          p: {
            es: ['Una paleta neutra y verde oliva, mucho aire y fotos grandes <b>para que los muebles hablen por sí solos</b>. La ficha de producto muestra variantes de color, materiales y cuidados, y la prueba social (reseñas y fotos de clientes) ayuda a decidir.'],
            en: ['A neutral and olive palette, generous white space and big photos <b>so the furniture speaks for itself</b>. The product page shows color variants, materials and care, while social proof (reviews and customer photos) helps people decide.']
          }
        }
      ],
      gallery: [
        { src: 'assets/monserrat-1.webp', kind: 'shot', cap: { es: 'Home: portada y por qué elegirnos', en: 'Home: hero and why choose us' } },
        { src: 'assets/monserrat-2.webp', kind: 'shot', cap: { es: 'Colecciones', en: 'Collections' } },
        { src: 'assets/monserrat-3.webp', kind: 'shot', cap: { es: 'Reseñas, fotos de clientes y footer', en: 'Reviews, customer photos and footer' } },
        { src: 'assets/monserrat-4.webp', kind: 'shot', cap: { es: 'Versión mobile', en: 'Mobile version' } },
        { src: 'assets/monserrat-5.webp', kind: 'shot', cap: { es: 'Página de colección', en: 'Collection page' } },
        { src: 'assets/monserrat-6.webp', kind: 'shot', cap: { es: 'Ficha de producto con variantes', en: 'Product page with variants' } }
      ],
      links: []
    },

    /* ======================= EL CIELO DE ROMA ======================= */
    {
      slug: 'cielo-de-roma',
      title: { es: 'El cielo de Roma', en: 'El cielo de Roma' },
      kind: { es: 'Product Management · Servicio y web', en: 'Product Management · Service and website' },
      year: '2022',
      badge: 'course',
      views: ['product', 'pm'],
      cover: 'assets/cieloroma-cover.webp',
      tint: '#D9C5E6',
      summary: {
        es: 'Un servicio de cremación de mascotas para familias sin espacio para despedirlas: de la investigación y el modelo de negocio a la web.',
        en: 'A pet cremation service for families with no space to say goodbye: from research and business model to the website.'
      },
      tags: { es: ['Encuesta', 'Journey map', 'FODA', 'Objetivos SMART'], en: ['Survey', 'Journey map', 'SWOT', 'SMART goals'] },
      meta: {
        role: { es: 'Product management, UX y diseño web', en: 'Product management, UX and web design' },
        tools: { es: 'Figma, Illustrator y Photoshop', en: 'Figma, Illustrator and Photoshop' }
      },
      numbers: [
        { i: 'heart', n: '58,7%', l: { es: 'recomendaría la cremación a un amigo', en: 'would recommend cremation to a friend' } },
        { i: 'layers', n: '3', l: { es: 'etapas de servicio: retiro, cremación y entrega', en: 'service stages: pickup, cremation and delivery' } }
      ],
      sections: [
        {
          h: { es: 'El problema', en: 'The problem' },
          p: {
            es: ['En las ciudades donde predominan los departamentos sin patio, <b>muchas familias no tienen espacio</b> para darle a su mascota la despedida que merece, y eso hace el duelo más doloroso. La propuesta: un servicio de cremación que acompañe con respeto.'],
            en: ['In cities full of apartments without yards, <b>many families have no space</b> to give their pet the goodbye it deserves, which makes grief harder. The proposal: a cremation service that supports them with respect.']
          }
        },
        {
          h: { es: 'Investigación', en: 'Research' },
          p: {
            es: ['Encuesta para validar si la cremación era una opción viable y conocer las alternativas actuales, personas (un tutor sin espacio y una veterinaria que quiere ofrecer el servicio) y un mapa de trayectoria para detectar los puntos débiles de la experiencia.'],
            en: ['A survey to validate cremation as a viable option and learn current alternatives, personas (a pet owner without space and a vet who wants to offer the service) and a journey map to spot the experience\'s pain points.']
          }
        },
        {
          h: { es: 'Producto y negocio', en: 'Product and business' },
          list: {
            es: ['Servicio en tres etapas: retiro de los restos, cremación y entrega en urna.', 'Roadmap: cremación grupal y una opción individual con urna biodegradable y una semilla para plantar un árbol.', 'Análisis FODA, mapa perceptual de competidores y estimación del mercado en Mar del Plata.', 'Objetivos SMART para el lanzamiento y el crecimiento.'],
            en: ['A three-stage service: pickup, cremation and delivery in an urn.', 'Roadmap: group cremation and an individual option with a biodegradable urn and a seed to plant a tree.', 'SWOT analysis, competitor perceptual map and market sizing for Mar del Plata.', 'SMART goals for launch and growth.']
          }
        },
        {
          h: { es: 'La web', en: 'The website' },
          p: {
            es: ['Un sitio responsive con la información clave y un contacto directo y simple, más una landing para veterinarios interesados en ofrecer el servicio.'],
            en: ['A responsive website with key information and simple, direct contact, plus a landing page for vets interested in offering the service.']
          }
        }
      ],
      gallery: [
        { src: 'assets/cieloroma-01.webp', kind: 'shot', cap: { es: 'Problema e investigación', en: 'Problem and research' } },
        { src: 'assets/cieloroma-02.webp', kind: 'shot', cap: { es: 'Personas y mapa de trayectoria', en: 'Personas and journey map' } },
        { src: 'assets/cieloroma-04.webp', kind: 'shot', cap: { es: 'FODA y mercado', en: 'SWOT and market' } },
        { src: 'assets/cieloroma-05.webp', kind: 'shot', cap: { es: 'Producto y web', en: 'Product and website' } }
      ],
      links: []
    }
  ],

  /* ---------- experiencia (orden cronológico inverso) ---------- */
  experience: [
    {
      company: 'Bilog Software Odontológico',
      dates: { es: 'Jun 2025 – Ago 2026', en: 'Jun 2025 – Aug 2026' },
      views: ['product', 'pm', 'graphic'],
      title: {
        all: { es: 'Product Designer SSR', en: 'Product Designer (Mid-Senior)' },
        graphic: { es: 'Product Designer y diseño gráfico', en: 'Graphic & Product Designer' },
        pm: { es: 'Product Designer SSR, con evolución a Product / Project Management', en: 'Product Designer, evolving into Product / Project Management' }
      },
      text: {
        all: {
          es: 'SaaS que simplifica la gestión diaria de clínicas odontológicas (agenda, turnos online, liquidaciones, reportes). Diseñé un sistema interno y participé en la evolución del producto: research, discovery, diseño, criterios de aceptación y QA en Agile/Scrum. Detecté funcionalidades valiosas poco conocidas e ideé una nueva estrategia de comunicación con usuarios y potenciales usuarios para mejorar su adopción.',
          en: 'SaaS that simplifies daily dental clinic management (scheduling, online booking, settlements, reports). Designed an internal system and contributed to the product: research, discovery, design, acceptance criteria and QA in Agile/Scrum. Spotted valuable but little-known features and devised a new communication strategy for users and potential users to drive adoption.'
        },
        graphic: {
          es: 'Contenidos y piezas para redes, ebooks y la comunicación del lanzamiento del plan Lite, además del diseño de producto.',
          en: 'Social media content, ebooks and launch communication for the Lite plan, alongside product design.'
        },
        pm: {
          es: 'Plannings y Gantt, objetivos, entregables, fechas y responsables; estimaciones, bloqueos y riesgos; criterios de aceptación y QA articulando desarrollo, ventas y soporte.',
          en: 'Plannings and Gantt charts, goals, deliverables, dates and owners; estimates, blockers and risks; acceptance criteria and QA across engineering, sales and support.'
        }
      }
    },
    {
      company: 'Cherry Digital',
      dates: { es: 'Feb 2024 – Ene 2026', en: 'Feb 2024 – Jan 2026' },
      views: ['graphic', 'pm'],
      title: { all: { es: 'Cofundadora y diseñadora gráfica', en: 'Co-founder & Graphic Designer' } },
      text: {
        all: {
          es: 'Identidades visuales y soluciones de comunicación para marcas y proyectos digitales, con gestión de cada proyecto de punta a punta junto a los clientes.',
          en: 'Visual identities and communication for brands and digital projects, managing each project end to end with clients.'
        }
      }
    },
    {
      company: 'Media Chicas',
      dates: { es: 'May 2022 – Ago 2025', en: 'May 2022 – Aug 2025' },
      views: ['product'],
      title: { all: { es: 'Tutora y docente de UX/UI y Diseño de Producto', en: 'UX/UI & Product Design Tutor and Instructor' } },
      text: {
        all: {
          es: 'Tutora de cursos UX/UI (incluido Codear, para mujeres de Latinoamérica) y docente del módulo de Design Thinking y Diseño de Producto.',
          en: 'Tutor for UX/UI courses (including Codear, for women in Latin America) and instructor of the Design Thinking and Product Design module.'
        }
      }
    },
    {
      company: 'Universidad Nacional de Mar del Plata',
      dates: { es: 'Oct 2024 – Jun 2025', en: 'Oct 2024 – Jun 2025' },
      views: ['product', 'graphic'],
      title: { all: { es: 'Docente de diseño', en: 'Design Instructor' } },
      text: {
        all: {
          es: 'Creé y dicté los cursos de Design Thinking y de Diseño Gráfico Nivel I.',
          en: 'Created and taught the Design Thinking and Graphic Design Level I courses.'
        }
      }
    },
    {
      company: 'Taller de Inversiones',
      dates: { es: 'Jun 2024 – Jun 2025', en: 'Jun 2024 – Jun 2025' },
      views: ['graphic'],
      title: { all: { es: 'Diseñadora gráfica', en: 'Graphic Designer' } },
      text: {
        all: {
          es: 'Piezas para cursos de educación financiera y campañas de venta, soporte visual para clases en YouTube y contenido para redes.',
          en: 'Assets for financial education courses and sales campaigns, visual support for YouTube classes and social content.'
        }
      }
    },
    {
      company: '3 Lopez Media',
      dates: { es: 'May 2022 – Mar 2024', en: 'May 2022 – Mar 2024' },
      views: ['graphic'],
      title: { all: { es: 'Diseñadora gráfica', en: 'Graphic Designer' } },
      text: {
        all: {
          es: 'Agencia de marketing y publicidad de EE.UU. Diseño web, redes, branding y piezas para producciones audiovisuales.',
          en: 'US marketing and advertising agency. Web design, social media, branding and assets for video productions.'
        }
      }
    },
    {
      company: 'Agronomía Luro',
      dates: { es: 'Dic 2016 – Ene 2022', en: 'Dec 2016 – Jan 2022' },
      views: ['graphic'],
      title: { all: { es: 'Diseñadora gráfica', en: 'Graphic Designer' } },
      text: {
        all: {
          es: 'Identidad corporativa, papelería, presentaciones, web, redes, merchandising y eventos corporativos.',
          en: 'Corporate identity, stationery, presentations, web, social media, merchandising and corporate events.'
        }
      }
    },
    {
      company: 'Relieve',
      dates: { es: 'Dic 2019 – Mar 2020', en: 'Dec 2019 – Mar 2020' },
      views: ['graphic'],
      title: { all: { es: 'Diseñadora gráfica', en: 'Graphic Designer' } },
      text: {
        all: {
          es: 'Branding, editorial, cartelería, redes y folletería.',
          en: 'Branding, editorial, signage, social media and printed collateral.'
        }
      }
    }
  ],

  education: [
    { t: { es: 'Posgrado en Gestión de Proyectos', en: 'Postgraduate Degree in Project Management' }, s: 'UTN', y: '2026', views: ['pm', 'product'] },
    { t: { es: 'Diplomatura en Relaciones Públicas, Imagen Corporativa y Comunicación Institucional', en: 'Diploma in Public Relations, Corporate Image and Institutional Communication' }, s: 'UTN', y: '2024', views: ['graphic'] },
    { t: { es: 'Product Manager', en: 'Product Manager' }, s: 'Coderhouse', y: '2022', views: ['pm', 'product'] },
    { t: { es: 'UX Research', en: 'UX Research' }, s: 'Coderhouse', y: '2022', views: ['product'] },
    { t: { es: 'Diseño UX/UI Avanzado', en: 'Advanced UX/UI Design' }, s: 'Coderhouse', y: '2021', views: ['product', 'graphic'] },
    { t: { es: 'Diseño Gráfico', en: 'Graphic Design' }, s: { es: 'Escuela de Artes Visuales Martín A. Malharro', en: 'Martín A. Malharro School of Visual Arts' }, y: '2014–2019', views: ['graphic', 'product'] }
  ]
};
