// lang.js
(() => {
  const translations = {
    es: {
      nav: {
        home: "Inicio",
        about: "Acerca de",
        skills: "Habilidades",
        experience: "Experiencia",
        projects: "Proyectos",
        contact: "Contacto",
        games: "Juegos",
        music: "Música",
        travel: "Viajes",
        motorcycle: "Motociclismo",
        podiatry: "Podología",
        cars: "Autos"
      },

      hero: { role: "Desarrollador Web Front-End" },

      about: {
        title: "Acerca de mí",
        p1: "Soy Desarrollador Web Front-End enfocado en la creación de interfaces modernas, responsivas y centradas en la experiencia del usuario. Tengo experiencia desarrollando sitios web utilizando HTML, CSS y JavaScript, realizando maquetaciones web precisas con enfoque en Pixel Perfect Design, cuidando cada detalle visual para que el diseño final coincida fielmente con el prototipo.",
        p2: "Utilizo herramientas de Inteligencia Artificial como apoyo para mejorar la productividad, optimizar procesos y acelerar la resolución de problemas, manteniendo siempre un enfoque crítico y asegurando la calidad del código y del resultado final.",
        p3: "Me caracterizo por ser una persona creativa, autodidacta y comprometida, con facilidad para trabajar en equipo y aprender nuevas tecnologías. Busco formar parte de un equipo donde pueda aportar mis habilidades y seguir creciendo profesionalmente en el área del desarrollo web."
      },

      aboutExtra: {
        personal: {
          title: "Detalles personales",
          phoneLabel: "Teléfono:",
          addressLabel: "Dirección:",
          address: "Rio Usumacinta #426, colonia dos rios, Guadalupe, Nuevo Leon, México",
          emailLabel: "Correo:",
          availabilityLabel: "Disponibilidad:",
          availability: "Tiempo completo/Disponible",
          websiteLabel: "Website:",
          birthLabel: "Fecha de nacimiento:",
          birth: "28/04/1998 (27 años)"
        },
        map: { title: "Mi Domicilio" },
        interests: {
          title: "Intereses",
          games: "Juegos",
          music: "Música",
          travel: "Viajes",
          motorcycle: "Motociclismo",
          podology: "Podología",
          cars: "Autos"
        }
      },

      cv: { download: "Descargar CV" },

      skills: {
        title: "Habilidades",
        technical: "Habilidades Técnicas",
        professional: "Habilidades Profesionales",
        communication: "Comunicación",
        teamwork: "Trabajo en equipo",
        creativity: "Creatividad",
        dedication: "Dedicación"
      },

      experience: {
        title: "Experiencia",
        date: "2020 – Presente",
        subtitle: "Experiencia y Formación en Programación Web",
        context: "Universidad · Bootcamp · Proyectos Independientes",
        p1: "Mi primer acercamiento al mundo de la programación se dio en el año 2020, cuando ingresé a la Universidad Tecnológica de Nuevo León, donde cursé cinco semestres de la carrera ING en sistemas computacionales, adquiriendo bases importantes en lógica de programación y pensamiento estructurado. Por motivos personales, mi formación universitaria quedó inconclusa.",
        p2: "Posteriormente, a finales de 2022, retomé formalmente mi camino en el desarrollo web al ingresar a un bootcamp de programación en la Academia X. Durante esta etapa fortalecí mis conocimientos en HTML y CSS, completando satisfactoriamente los módulos correspondientes y obteniendo mis certificados.",
        p3: "A lo largo del periodo comprendido entre 2023 y 2025, he trabajado en diversos proyectos web para amigos y familiares, desarrollando sitios para sus negocios virtuales.",
        p4: "Actualmente, he retomado mi formación con mayor enfoque y compromiso, con el objetivo de obtener mi certificación en JavaScript.",
        university: "Universidad Tecnológica de Nuevo León"
      },

      certificates: {
        title: "Certificados",
        completed: "Curso concluido satisfactoriamente",
        dateHtml: "Enero del 2023",
        dateCss: "Enero del 2023",
        comingSoon: "Próximamente"
      },

      projects: {
        title: "Proyectos Destacados",
        rc: {
          left: "RC Asesorias",
          right: "y Capacitacion Industrial",
          title: "Empresa de Servicios Industriales",
          description: "Desarrollo de sitio web corporativo para una empresa dedicada a la capacitación de personal en el área de seguridad industrial. La plataforma fue diseñada para presentar de manera clara los servicios ofrecidos, los programas de capacitación disponibles y la obtención de certificaciones oficiales, priorizando una navegación intuitiva, diseño responsivo y una experiencia de usuario profesional."
        },
        personal: {
          left: "Mi proyecto personal",
          right: "como desarrollador freelancer",
          title: "Portafolio Web Freelance",
          description: "Desarrollo de mi sitio web personal como freelancer, enfocado en ofrecer servicios de desarrollo web Front-End. El proyecto fue diseñado para presentar mis habilidades, experiencia y proyectos, destacando un diseño moderno, responsivo y orientado a la experiencia del usuario, con el objetivo de atraer clientes y mostrar mi propuesta de valor profesional."
        },
        soon: {
          left: "PAGINA EN PROCESO",
          right: "PROXIMAMENTE",
          title: "Proyecto Web en proceso",
          description: "Próximamente"
        }
      },

      gamesPage: {
        title: "Mis videojuegos favoritos",
        subtitle: "Estos son mis juegos favoritos, enlaces oficiales y una breve descripción de por qué me gustan.",
        available: "Disponible en:",
        download: "Descargar",
        card1: {
          platforms: "Android, iOS y Steam.",
          desc: "Battle Nations de Madrona es un juego de estrategia y construcción donde gestionas una ciudad y lideras ejércitos únicos (desde soldados clásicos hasta criaturas exóticas) para conquistar territorios y derrotar enemigos. Me encanta porque combina estrategia profunda, batallas emocionantes, un mundo con personajes carismáticos y la sensación de ver crecer tu imperio mientras avanzas y mejoras."
        },
        card2: {
          platforms: "Android, iOS y Steam.",
          desc: "Un juego de combate naval moderno donde manejas flotas de barcos de guerra realistas y participas en batallas tácticas en alta mar. Me encanta porque es acción estratégica intensa, sensaciones reales de guerra marítima y personalización de barcos."
        },
        card3: {
          platforms: "Steam, Xbox y PlayStation.",
          desc: "Un shooter cooperativo donde trabajas con amigos para defender a la humanidad de hordas alienígenas en planetas extremos. Me encanta porque hay caos cooperativo, mucha adrenalina y una gran sensación de camaradería con tu equipo."
        },
        card4: {
          platforms: "Steam, Xbox y PlayStation.",
          desc: "Un juego de supervivencia en un mundo lleno de dinosaurios, donde debes recolectar recursos, construir bases y domar criaturas gigantes. Me encanta porque tiene exploración libre, domado épico de dinos y un desafío constante."
        },
        card5: {
          platforms: "Steam, Xbox y PlayStation.",
          desc: "Un shooter bélico en primera persona con grandes mapas, vehículos masivos y combates épicos entre equipos. Me gusta por las batallas a gran escala, gráficos inmersivos y momentos cinematográficos de guerra."
        },
        card6: {
          platforms: "Steam, Xbox y PlayStation.",
          desc: "Un simulador militar realista centrado en tácticas y precisión, con grandes mapas y combate auténtico. Me gusta por el realismo extremo, la libertad táctica y la satisfacción de ejecutar operaciones cuidadosamente planeadas."
        }
      },

      musicPage: {
        title: "Mi música favorita",
        subtitle: "Una selección de canciones que escucho seguido.",
        playerTitle: "Reproductor",
        hint: "Tip: puedes darle play aquí mismo o abrirlo en YouTube."
      },

      travelPage: {
        title: "Mis viajes",
        subtitle: "Una línea del tiempo con algunos lugares que he visitado y momentos que me marcaron.",
        items: {
          cancun: {
            place: "Cancún, México",
            date: "2023",
            desc: "Playa, atardeceres increíbles y desconexión total para recargar energía."
          },
          veracruz: {
            place: "Veracruz, MX",
            date: "2022",
            desc: "Ruta, montaña y fotos bien buenas. Ideal para salir de la rutina."
          },
          cdmx: {
            place: "CDMX",
            date: "2021",
            desc: "Mucha vibra urbana, comida brutal y caminatas largas por la ciudad."
          }
        }
      },

      motorcyclePage: {
        title: "Mi gusto por las motos",
        subtitle: "Un espacio donde comparto lo que me gusta del motociclismo y las motos que he tenido.",
        posts: {
          gsxr: {
            title: "Suzuki GSX-R600 2009",
            text: "Una deportiva equilibrada y agresiva, reconocida por su precisión, potencia controlada y excelente respuesta en altas revoluciones. Ideal tanto para carretera como para conducción deportiva, transmite confianza y adrenalina en cada aceleración."
          },
          zx6r: {
            title: "Kawasaki Ninja ZX-6R 2008",
            text: "Una moto con carácter fuerte y diseño imponente, destacada por su motor contundente y su estabilidad a altas velocidades. Su manejo firme y sonido característico la convierten en una experiencia intensa y emocionante al conducir."
          },
          r6: {
            title: "Yamaha YZF-R6 2004",
            text: "Una auténtica superdeportiva de alma racing, famosa por su ligereza, agilidad y desempeño en altas RPM. Exigente pero gratificante, es una moto que premia la técnica y ofrece sensaciones puras de pista en cada trayecto."
          }
        }
      },

      podiatryPage: {
        title: "Podología",
        subtitle: "Una parte importante de mi camino: aprendizaje, disciplina y atención al detalle.",
        school: {
          title: "¿Dónde aprendí podología?",
          text: "Mi formación en podología comenzó en el Instituto IPDS, una institución enfocada en la enseñanza teórica y práctica del cuidado integral del pie. Como becario, tuve la oportunidad de aprender en un entorno profesional que fomentaba la disciplina, la ética y la responsabilidad en el área de la salud. El instituto me brindó bases sólidas, combinando conocimientos académicos con prácticas supervisadas, lo que me permitió desarrollar habilidades desde una perspectiva real y orientada al paciente."
        },
        posts: {
          precision: {
            title: "Precisión",
            text: "Durante mi formación, aprendí a identificar, manejar y cuidar correctamente el instrumental podológico básico. Esto incluyó el uso adecuado de herramientas esenciales para la atención preventiva, siempre bajo estrictas normas de higiene y esterilización. Comprender la función de cada instrumento y su correcta aplicación fue clave para garantizar procedimientos seguros, eficientes y profesionales, reforzando la importancia de la precisión y el cuidado en cada consulta."
          },
          attention: {
            title: "Atención",
            text: "En el instituto adquirí los conocimientos necesarios para brindar consultas podológicas enfocadas exclusivamente en la prevención. Aprendí a realizar evaluaciones básicas del pie, identificar factores de riesgo y aplicar cuidados preventivos que ayudan a evitar futuras complicaciones. Esta etapa fue fundamental para entender la importancia de la educación al paciente, promoviendo hábitos de cuidado, higiene y prevención como base de una buena salud podológica."
          },
          care: {
            title: "Cuidado",
            text: "Otro aprendizaje clave fue la identificación y el diagnóstico inicial de diversas afecciones de la piel en el pie. Aprendí a observar cambios visibles, reconocer signos clínicos y diferenciar alteraciones comunes, lo que me permitió desarrollar una visión analítica y responsable. Este conocimiento fue esencial para saber cuándo actuar de forma preventiva y cuándo canalizar al paciente con un especialista, siempre priorizando su bienestar y seguridad."
          }
        }
      },

      carsPage: {
        title: "Mi gusto por los autos",
        subtitle:
          "Me encanta el mundo automotriz: diseño, sonido, modificaciones y el detalle detrás de cada máquina, actualmente mi auto es un Kia Forte 2024.",
        posts: {
          design: {
            title: "Diseño",
            text: "Me encanta el diseño interior de mi Kia Forte 2024 porque logra un equilibrio perfecto entre estética, comodidad y funcionalidad. Cada detalle del habitáculo transmite una sensación de modernidad y orden, desde los materiales hasta la distribución de los controles, lo que hace que cada trayecto sea cómodo y agradable, incluso en viajes largos. La ergonomía está claramente pensada para el conductor y los pasajeros, creando una experiencia envolvente que invita a disfrutar el camino."
          },
          engineering: {
            title: "Ingeniería",
            text: "Su ingeniería es otro aspecto que valoro profundamente. El desempeño del motor, la estabilidad en carretera y la respuesta al conducir me han demostrado que es un vehículo confiable y bien diseñado. Ya sea en ciudad, autopista o carretera, el auto responde con suavidad y seguridad, lo que genera confianza en todo momento y hace que manejarlo sea una experiencia placentera."
          },
          experience: {
            title: "Experiencia",
            text: "Además, las experiencias que he vivido viajando por la República Mexicana con este vehículo han reforzado ese vínculo especial. Cada viaje ha sido sinónimo de libertad, descubrimiento y momentos memorables, recorriendo distintos paisajes, climas y caminos sin preocupaciones. El confort, la eficiencia y la sensación de control han convertido cada trayecto en algo más que un simple traslado: en una parte esencial de la experiencia de viajar."
          }
        }
      },

      footer: {
        about:
          "Desarrollador Web Front-End enfocado en crear experiencias digitales modernas, funcionales y visualmente atractivas.",
        navigation: "Navegación",
        contact: "Contacto",
        button: "Contáctame",
        rights: "© 2025 Christian Martinez · Todos los derechos reservados"
      }
    },

    en: {
      nav: {
        home: "Home",
        about: "About",
        skills: "Skills",
        experience: "Experience",
        projects: "Projects",
        contact: "Contact",
        games: "Games",
        music: "Music",
        travel: "Travel",
        motorcycle: "Motorcycling",
        podiatry: "Podiatry",
        cars: "Cars"
      },

      hero: { role: "Front-End Web Developer" },

      about: {
        title: "About Me",
        p1: "I'm a Front-End Web Developer focused on creating modern, responsive interfaces centered on the user experience. I have experience building websites using HTML, CSS, and JavaScript, implementing precise web layouts with Pixel Perfect Design, ensuring the final design matches the prototype.",
        p2: "I use Artificial Intelligence tools to improve productivity, optimize processes, and speed up problem solving, always maintaining a critical approach and ensuring code quality and final results.",
        p3: "I am creative, self-taught, and committed, with the ability to work in a team and learn new technologies. I aim to join a team where I can contribute my skills and continue growing professionally in web development."
      },

      aboutExtra: {
        personal: {
          title: "Personal Details",
          phoneLabel: "Phone:",
          addressLabel: "Address:",
          address: "Rio Usumacinta #426, Dos Ríos, Guadalupe, Nuevo León, Mexico",
          emailLabel: "Email:",
          availabilityLabel: "Availability:",
          availability: "Full-time/Available",
          websiteLabel: "Website:",
          birthLabel: "Birth Date:",
          birth: "28/04/1998 (27 years)"
        },
        map: { title: "My Location" },
        interests: {
          title: "Interests",
          games: "Games",
          music: "Music",
          travel: "Travel",
          motorcycle: "Motorcycling",
          podology: "Podiatry",
          cars: "Cars"
        }
      },

      cv: { download: "Download CV" },

      skills: {
        title: "Skills",
        technical: "Technical Skills",
        professional: "Professional Skills",
        communication: "Communication",
        teamwork: "Teamwork",
        creativity: "Creativity",
        dedication: "Dedication"
      },

      experience: {
        title: "Experience",
        date: "2020 – Present",
        subtitle: "Web Programming Experience and Training",
        context: "University · Bootcamp · Independent Projects",
        p1: "My first approach to the world of programming was in 2020, when I enrolled at the Technological University of Nuevo León, where I completed five semesters in the Computer Systems Engineering program, gaining a solid foundation in programming logic and structured thinking. For personal reasons, my university studies remained unfinished.",
        p2: "Later, at the end of 2022, I formally resumed my path in web development by joining a programming bootcamp at Academia X. During this stage, I strengthened my knowledge in HTML and CSS, successfully completing the corresponding modules and obtaining my certificates.",
        p3: "Throughout the period from 2023 to 2025, I have worked on various web projects for friends and family, developing websites for their online businesses.",
        p4: "Currently, I have resumed my training with greater focus and commitment, with the goal of obtaining my JavaScript certification.",
        university: "Technological University of Nuevo León"
      },

      certificates: {
        title: "Certificates",
        completed: "Course completed successfully",
        dateHtml: "January 2023",
        dateCss: "January 2023",
        comingSoon: "Coming Soon"
      },

      projects: {
        title: "Featured Projects",
        rc: {
          left: "RC Consultancies",
          right: "and Industrial Training",
          title: "Industrial Services Company",
          description: "Development of a corporate website for a company dedicated to training personnel in the field of industrial safety. The platform was designed to clearly present the services offered, the available training programs, and the process of obtaining official certifications, prioritizing intuitive navigation, responsive design, and a professional user experience."
        },
        personal: {
          left: "My Personal Project",
          right: "as a freelance developer",
          title: "Freelance Web Portfolio",
          description: "Development of my personal website as a freelancer, focused on offering Front-End web development services. The project was designed to showcase my skills, experience, and projects, highlighting a modern, responsive design oriented toward user experience, with the goal of attracting clients and presenting my professional value proposition."
        },
        soon: {
          left: "PAGE IN PROGRESS",
          right: "COMING SOON",
          title: "Web Project in Progress",
          description: "Coming soon"
        }
      },

      gamesPage: {
        title: "My favorite video games",
        subtitle: "These are my favorite games, official links, and a brief description of why I like them.",
        available: "Available on:",
        download: "Download",
        card1: {
          platforms: "Android, iOS, and Steam.",
          desc: "Battle Nations by Madrona is a strategy and city-building game where you manage a town and lead unique armies (from classic soldiers to exotic creatures) to conquer territories and defeat enemies. I love it because it combines deep strategy, exciting battles, a world full of charismatic characters, and the feeling of watching your empire grow as you progress and upgrade."
        },
        card2: {
          platforms: "Android, iOS, and Steam.",
          desc: "A modern naval combat game where you command realistic warship fleets and take part in tactical battles at sea. I love it because it delivers intense strategic action, a genuine sense of maritime warfare, and plenty of ship customization."
        },
        card3: {
          platforms: "Steam, Xbox, and PlayStation.",
          desc: "A cooperative shooter where you team up with friends to defend humanity from alien hordes across extreme planets. I love it because it’s chaotic co-op fun, packed with adrenaline, and gives a strong sense of teamwork."
        },
        card4: {
          platforms: "Steam, Xbox, and PlayStation.",
          desc: "A survival game in a world full of dinosaurs, where you gather resources, build bases, and tame massive creatures. I love it for the freedom to explore, epic dino taming, and the constant challenge."
        },
        card5: {
          platforms: "Steam, Xbox, and PlayStation.",
          desc: "A first-person war shooter with large maps, massive vehicles, and epic team-based battles. I like it for the large-scale warfare, immersive graphics, and cinematic war moments."
        },
        card6: {
          platforms: "Steam, Xbox, and PlayStation.",
          desc: "A realistic military simulator focused on tactics and precision, with large maps and authentic combat. I like it for the extreme realism, tactical freedom, and the satisfaction of carrying out carefully planned operations."
        }
      },

      musicPage: {
        title: "My favorite music",
        subtitle: "A selection of songs I listen to often.",
        playerTitle: "Player",
        hint: "Tip: you can press play here or open it on YouTube."
      },

      travelPage: {
        title: "My travels",
        subtitle: "A timeline with some places I’ve visited and moments that left a mark.",
        items: {
          cancun: {
            place: "Cancún, Mexico",
            date: "2023",
            desc: "Beach, incredible sunsets, and a full reset to recharge."
          },
          // ✅ FIX: antes estaba como santiago; ahora coincide con tu HTML: travelPage.items.veracruz.*
          veracruz: {
            place: "Veracruz, MX",
            date: "2022",
            desc: "Road trip, mountains, and great photos. Perfect to break the routine."
          },
          cdmx: {
            place: "Mexico City",
            date: "2021",
            desc: "Urban vibes, amazing food, and long walks around the city."
          }
        }
      },

      motorcyclePage: {
        title: "My love for motorcycles",
        subtitle: "A space where I share what I like about motorcycling and the bikes I’ve owned.",
        posts: {
          gsxr: {
            title: "Suzuki GSX-R600 2009",
            text: "A balanced yet aggressive sport bike, known for its precision, controlled power, and excellent response at high revs. Great for both highway and spirited riding—it delivers confidence and adrenaline with every pull."
          },
          zx6r: {
            title: "Kawasaki Ninja ZX-6R 2008",
            text: "A bike with strong character and an imposing design, highlighted by a punchy engine and great stability at high speeds. Its firm handling and signature sound make every ride intense and exciting."
          },
          r6: {
            title: "Yamaha YZF-R6 2004",
            text: "A true race-bred supersport, famous for its lightness, agility, and high-RPM performance. Demanding but rewarding, it’s a bike that rewards technique and delivers pure track-like feelings on every ride."
          }
        }
      },

      podiatryPage: {
        title: "Podiatry",
        subtitle: "An important part of my journey: learning, discipline, and attention to detail.",
        school: {
          title: "Where did I learn podiatry?",
          text: "My podiatry training began at the IPDS Institute, an institution focused on both theory and hands-on practice for comprehensive foot care. As a scholarship student, I had the opportunity to learn in a professional environment that promoted discipline, ethics, and responsibility in healthcare. The institute gave me solid foundations, combining academic knowledge with supervised practice, which helped me develop skills from a real, patient-centered perspective."
        },
        posts: {
          precision: {
            title: "Precision",
            text: "During my training, I learned to identify, handle, and properly care for basic podiatry instruments. This included using essential tools for preventive care, always under strict hygiene and sterilization standards. Understanding the purpose of each instrument and applying it correctly was key to ensuring safe, efficient, and professional procedures—reinforcing the importance of precision and care in every appointment."
          },
          attention: {
            title: "Care",
            text: "At the institute, I gained the knowledge needed to provide podiatry appointments focused exclusively on prevention. I learned to perform basic foot evaluations, identify risk factors, and apply preventive care that helps avoid future complications. This stage was essential to understanding the importance of patient education—promoting habits of care, hygiene, and prevention as the foundation of good foot health."
          },
          care: {
            title: "Well-being",
            text: "Another key learning was the identification and initial assessment of different skin conditions on the foot. I learned to observe visible changes, recognize clinical signs, and distinguish common issues, which helped me develop an analytical and responsible mindset. This knowledge was essential to know when to act preventively and when to refer a patient to a specialist—always prioritizing their well-being and safety."
          }
        }
      },

      carsPage: {
        title: "My love for cars",
        subtitle:
          "I love the automotive world: design, sound, modifications, and the detail behind every machine. Right now, my car is a 2024 Kia Forte.",
        posts: {
          design: {
            title: "Design",
            text: "I love the interior design of my 2024 Kia Forte because it strikes a perfect balance between aesthetics, comfort, and functionality. Every detail inside feels modern and well-organized—from materials to the layout of controls—making every trip comfortable and enjoyable, even on long drives. The ergonomics are clearly designed for both driver and passengers, creating an immersive experience that invites you to enjoy the road."
          },
          engineering: {
            title: "Engineering",
            text: "Its engineering is another aspect I truly appreciate. The engine performance, road stability, and driving response have proven it’s a reliable and well-designed vehicle. Whether in the city, on the highway, or on backroads, it responds smoothly and safely—building confidence at all times and making driving a genuinely pleasant experience."
          },
          experience: {
            title: "Experience",
            text: "And the experiences I’ve had traveling across Mexico in this car have strengthened that special bond. Each trip has meant freedom, discovery, and memorable moments—crossing different landscapes, climates, and roads without worries. The comfort, efficiency, and sense of control have turned every drive into more than transportation—into an essential part of the travel experience."
          }
        }
      },

      footer: {
        about:
          "Front-End Web Developer focused on creating modern, functional, and visually attractive digital experiences.",
        navigation: "Navigation",
        contact: "Contact",
        button: "Contact Me",
        rights: "© 2025 Christian Martinez · All rights reserved"
      }
    }
  };

  function getTranslation(lang, keyPath) {
    let text = translations[lang];
    for (const k of keyPath) {
      if (text && Object.prototype.hasOwnProperty.call(text, k)) text = text[k];
      else return null;
    }
    return text;
  }

  function applyLanguage(lang) {
    document.querySelectorAll("[data-i18n]").forEach(el => {
      const keyPath = el.getAttribute("data-i18n").split(".");
      const text = getTranslation(lang, keyPath);
      if (!text) return;

      // ✅ Typewriter: guardamos el texto traducido para que typewriter.js lo anime
      if (el.classList.contains("type-loop")) {
        el.setAttribute("data-typed-text", text);
        return;
      }

      // ✅ Default: texto normal
      el.textContent = text;
    });

    document.querySelectorAll(".lang-switcher button").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.lang === lang);
    });

    localStorage.setItem("language", lang);

    // ✅ Avisar a typewriter.js (reinicia animación con el nuevo idioma)
    document.dispatchEvent(new CustomEvent("languageChanged", { detail: { lang } }));
  }

  function getSavedLang() {
    return localStorage.getItem("language") || "es";
  }

  // ✅ Listener global: funciona aunque el header/footer se inyecten después
  document.addEventListener("click", (e) => {
    const btn = e.target.closest(".lang-switcher button");
    if (!btn) return;

    const lang = btn.dataset.lang;
    if (!lang) return;

    applyLanguage(lang);
  });

  // ✅ Aplicar idioma al cargar DOM
  document.addEventListener("DOMContentLoaded", () => {
    applyLanguage(getSavedLang());
  });

  // ✅ Aplicar idioma cuando terminen de inyectarse componentes
  document.addEventListener("componentsLoaded", () => {
    applyLanguage(getSavedLang());
  });

  // ✅ Extra: por si tu components.js dispara el otro nombre
  document.addEventListener("components:loaded", () => {
    applyLanguage(getSavedLang());
  });
})();
