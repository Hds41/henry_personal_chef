
document.addEventListener("DOMContentLoaded", () => {

  // =====================================
  // 1. TRADUCCIONES COMPLETAS
  // =====================================

  const translations = {

    pt: {
      nav1: "Experiências",
      nav2: "Oficinas",
      nav3: "Sobre",
      nav4: "Contato",

      heroIdentity: "GENRI DÍAZ SHAPIAMA · HENRY DÍAZ",
      heroTitle: "O QUE VAMOS COZINHAR JUNTOS HOJE?",
      heroHook1: "Já imaginou ter uma das melhores gastronomias do mundo preparada especialmente para você, na sua casa?",
      heroHook2: "Eu levo a experiência da gastronomia peruana até você, com um menu personalizado e preparado no conforto do seu lar.",
      discover: "DESCUBRA AS EXPERIÊNCIAS",

      introLabel: "UMA NOVA FORMA DE VIVER A GASTRONOMIA",
      introTitle: "Sabores que atravessam fronteiras. Experiências que chegam até você.",
      introText: "A riqueza da gastronomia peruana e a criatividade da cozinha Nikkei em experiências pensadas para compartilhar, descobrir e aproveitar.",

      chefLabel: "01 / PERSONAL CHEF",
      chefTitle: "Uma experiência gastronômica no conforto da sua casa.",
      chefText: "Menus personalizados, sabores surpreendentes e uma experiência privada preparada especialmente para você e seus convidados.",
      chefDetails: "Jantares privados · Celebrações · Ocasiões especiais",

      slogan: "VOCÊ ESCOLHE A OCASIÃO. NÓS CRIAMOS A EXPERIÊNCIA.",
      talk: "FALE COMIGO",

      foodLabel: "UMA GASTRONOMIA, MUITAS DESCOBERTAS",
      foodTitle: "O universo de sabores do Peru.",
      foodText: "Tradição, identidade e criatividade em cada preparação.",

      workLabel: "02 / OFICINAS CULINÁRIAS",
      workTitle: "Que tal colocar a mão na massa e descobrir novos sabores?",
      workText: "Muito além de uma aula de cozinha, uma experiência para aprender, experimentar e compartilhar os sabores da gastronomia peruana e Nikkei.",
      workDetails: "Casais · Amigos · Aniversários · Empresas",

      momentsLabel: "MOMENTOS PARA COMPARTILHAR",
      momentsTitle: "Uma experiência para cada ocasião.",
      moment1: "Encontros especiais",
      moment2: "Celebrações",
      moment3: "Experiências em grupo",

      aboutLabel: "UM POUCO SOBRE MIM",
      aboutTitle: "A cozinha é minha maneira de conectar culturas.",
      aboutIdentity: "Sou Genri Díaz Shapiama, conhecido profissionalmente como Henry Díaz, cozinheiro peruano apaixonado pela diversidade de sabores, ingredientes e histórias que a gastronomia pode proporcionar.",
      aboutText2: "Minha cozinha tem raízes peruanas e encontra na criatividade novas maneiras de surpreender.",

      closingLabel: "BALNEÁRIO CAMBORIÚ · BLUMENAU",
      closingTitle: "Sua próxima experiência começa aqui.",
      closingText: "Vamos criar juntos um momento especial?"
    },

    es: {
      nav1: "Experiencias",
      nav2: "Talleres",
      nav3: "Sobre mí",
      nav4: "Contacto",

      heroIdentity: "GENRI DÍAZ SHAPIAMA · HENRY DÍAZ",
      heroTitle: "¿QUÉ VAMOS A COCINAR JUNTOS HOY?",
      heroHook1: "¿Te imaginas disfrutar de una de las mejores gastronomías del mundo, preparada especialmente para ti, en tu propia casa?",
      heroHook2: "Llevo hasta ti la experiencia de la gastronomía peruana, con un menú personalizado y preparado en la comodidad de tu hogar.",
      discover: "DESCUBRE LAS EXPERIENCIAS",

      introLabel: "UNA NUEVA FORMA DE VIVIR LA GASTRONOMÍA",
      introTitle: "Sabores que cruzan fronteras. Experiencias que llegan hasta ti.",
      introText: "La riqueza de la gastronomía peruana y la creatividad de la cocina Nikkei en experiencias pensadas para compartir, descubrir y disfrutar.",

      chefLabel: "01 / PERSONAL CHEF",
      chefTitle: "Una experiencia gastronómica en la comodidad de tu hogar.",
      chefText: "Menús personalizados, sabores sorprendentes y una experiencia privada preparada especialmente para ti y tus invitados.",
      chefDetails: "Cenas privadas · Celebraciones · Ocasiones especiales",

      slogan: "TÚ ELIGES LA OCASIÓN. NOSOTROS CREAMOS LA EXPERIENCIA.",
      talk: "HABLA CONMIGO",

      foodLabel: "UNA GASTRONOMÍA, MUCHOS DESCUBRIMIENTOS",
      foodTitle: "El universo de sabores del Perú.",
      foodText: "Tradición, identidad y creatividad en cada preparación.",

      workLabel: "02 / TALLERES CULINARIOS",
      workTitle: "¿Qué tal ponerse manos a la obra y descubrir nuevos sabores?",
      workText: "Mucho más que una clase de cocina: una experiencia para aprender, experimentar y compartir los sabores de la gastronomía peruana y Nikkei.",
      workDetails: "Parejas · Amigos · Cumpleaños · Empresas",

      momentsLabel: "MOMENTOS PARA COMPARTIR",
      momentsTitle: "Una experiencia para cada ocasión.",
      moment1: "Encuentros especiales",
      moment2: "Celebraciones",
      moment3: "Experiencias en grupo",

      aboutLabel: "UN POCO SOBRE MÍ",
      aboutTitle: "La cocina es mi manera de conectar culturas.",
      aboutIdentity: "Soy Genri Díaz Shapiama, conocido profesionalmente como Henry Díaz, cocinero peruano apasionado por la diversidad de sabores, ingredientes e historias que la gastronomía puede ofrecer.",
      aboutText2: "Mi cocina tiene raíces peruanas y encuentra en la creatividad nuevas formas de sorprender.",

      closingLabel: "BALNEÁRIO CAMBORIÚ · BLUMENAU",
      closingTitle: "Tu próxima experiencia comienza aquí.",
      closingText: "¿Creamos juntos un momento especial?"
    },

    en: {
      nav1: "Experiences",
      nav2: "Workshops",
      nav3: "About",
      nav4: "Contact",

      heroIdentity: "GENRI DÍAZ SHAPIAMA · HENRY DÍAZ",
      heroTitle: "WHAT SHALL WE COOK TOGETHER TODAY?",
      heroHook1: "Have you ever imagined enjoying one of the world's finest cuisines, prepared especially for you, in your own home?",
      heroHook2: "I bring the experience of Peruvian gastronomy to you, with a personalized menu prepared in the comfort of your home.",
      discover: "DISCOVER THE EXPERIENCES",

      introLabel: "A NEW WAY TO EXPERIENCE GASTRONOMY",
      introTitle: "Flavours that cross borders. Experiences brought to you.",
      introText: "The richness of Peruvian gastronomy and the creativity of Nikkei cuisine come together in experiences designed to be shared, discovered and enjoyed.",

      chefLabel: "01 / PERSONAL CHEF",
      chefTitle: "A gastronomic experience in the comfort of your home.",
      chefText: "Personalized menus, surprising flavours and a private dining experience prepared especially for you and your guests.",
      chefDetails: "Private dinners · Celebrations · Special occasions",

      slogan: "YOU CHOOSE THE OCCASION. WE CREATE THE EXPERIENCE.",
      talk: "GET IN TOUCH",

      foodLabel: "ONE CUISINE, MANY DISCOVERIES",
      foodTitle: "The world of Peruvian flavours.",
      foodText: "Tradition, identity and creativity in every preparation.",

      workLabel: "02 / CULINARY WORKSHOPS",
      workTitle: "Why not get hands-on and discover new flavours?",
      workText: "More than just a cooking class: an experience to learn, explore and share the flavours of Peruvian and Nikkei gastronomy.",
      workDetails: "Couples · Friends · Birthdays · Companies",

      momentsLabel: "MOMENTS TO SHARE",
      momentsTitle: "An experience for every occasion.",
      moment1: "Special gatherings",
      moment2: "Celebrations",
      moment3: "Group experiences",

      aboutLabel: "A LITTLE ABOUT ME",
      aboutTitle: "Cooking is my way of connecting cultures.",
      aboutIdentity: "I am Genri Díaz Shapiama, professionally known as Henry Díaz, a Peruvian cook passionate about the diversity of flavours, ingredients and stories that gastronomy can offer.",
      aboutText2: "My cooking has Peruvian roots and uses creativity to find new ways to surprise.",

      closingLabel: "BALNEÁRIO CAMBORIÚ · BLUMENAU",
      closingTitle: "Your next experience starts here.",
      closingText: "Shall we create a special moment together?"
    }
  };

  // =====================================
  // 2. ELEMENTOS DEL SELECTOR DE IDIOMA
  // =====================================

  const languageToggle = document.getElementById("languageToggle");
  const languageOptions = document.getElementById("languageOptions");
  const currentLanguage = document.getElementById("currentLanguage");

  const languageNames = {
    pt: "pt-BR",
    es: "es",
    en: "en"
  };

  // =====================================
  // 3. TRADUCIR TODA LA PÁGINA
  // =====================================

  function changeLanguage(language) {

    if (!translations[language]) return;

    document.documentElement.lang = languageNames[language];

    document.querySelectorAll("[data-i18n]").forEach((element) => {
      const key = element.dataset.i18n;

      if (translations[language][key]) {
        element.textContent = translations[language][key];
      }
    });

    if (currentLanguage) {
      currentLanguage.textContent = language.toUpperCase();
    }

    // Traducir textos inferiores de portada
    const heroBottom = document.querySelectorAll(".hero-bottom span");

    const bottomTranslations = {
      pt: ["GASTRONOMIA PERUANA · NIKKEI", "SC · BRASIL"],
      es: ["GASTRONOMÍA PERUANA · NIKKEI", "SC · BRASIL"],
      en: ["PERUVIAN CUISINE · NIKKEI", "SC · BRAZIL"]
    };

    heroBottom.forEach((element, index) => {
      if (bottomTranslations[language][index]) {
        element.textContent = bottomTranslations[language][index];
      }
    });

    // Traducir título y descripción del navegador
    const descriptions = {
      pt: "Experiências privadas de gastronomia peruana e Nikkei em Balneário Camboriú e Blumenau.",
      es: "Experiencias privadas de gastronomía peruana y Nikkei en Balneário Camboriú y Blumenau.",
      en: "Private Peruvian and Nikkei dining experiences in Balneário Camboriú and Blumenau."
    };

    document.title = "Henry Díaz | Personal Chef";

    const metaDescription = document.querySelector('meta[name="description"]');

    if (metaDescription) {
      metaDescription.setAttribute("content", descriptions[language]);
    }

    // Traducir textos alternativos de las fotografías
    const altTranslations = {
      pt: [
        "Henry Díaz, conhecido profissionalmente como Genri Díaz Shapiama",
        "Experiência gastronômica privada",
        "Ceviche amazônico",
        "Tiradito peruano",
        "Causa peruana",
        "Niguiri",
        "Arroz com frutos do mar",
        "Oficina culinária Nikkei",
        "Experiência gastronômica",
        "Cozinha peruana",
        "Experiência Nikkei",
        "Genri Díaz Shapiama, Henry Díaz",
        "Balneário Camboriú, Santa Catarina"
      ],
      es: [
        "Henry Díaz, conocido profesionalmente como Genri Díaz Shapiama",
        "Experiencia gastronómica privada",
        "Ceviche amazónico",
        "Tiradito peruano",
        "Causa peruana",
        "Nigiri",
        "Arroz con mariscos",
        "Taller culinario Nikkei",
        "Experiencia gastronómica",
        "Cocina peruana",
        "Experiencia Nikkei",
        "Genri Díaz Shapiama, Henry Díaz",
        "Balneário Camboriú, Santa Catarina"
      ],
      en: [
        "Henry Díaz, professionally known as Genri Díaz Shapiama",
        "Private dining experience",
        "Amazonian ceviche",
        "Peruvian tiradito",
        "Peruvian causa",
        "Nigiri",
        "Seafood rice",
        "Nikkei culinary workshop",
        "Gastronomic experience",
        "Peruvian cuisine",
        "Nikkei experience",
        "Genri Díaz Shapiama, Henry Díaz",
        "Balneário Camboriú, Santa Catarina"
      ]
    };

    const imageAlts = document.querySelectorAll("img");

    imageAlts.forEach((img, index) => {
      if (altTranslations[language][index]) {
        img.alt = altTranslations[language][index];
      }
    });

    // Actualizar botones accesibles
    if (languageToggle) {
      const labels = {
        pt: "Selecionar idioma",
        es: "Seleccionar idioma",
        en: "Select language"
      };

      languageToggle.setAttribute("aria-label", labels[language]);
    }

    // Cerrar selector después de elegir
    if (languageOptions) {
      languageOptions.classList.remove("active");
    }

    // Guardar idioma seleccionado
    try {
      localStorage.setItem("henryLanguage", language);
    } catch (error) {
      // La página sigue funcionando aunque el almacenamiento esté bloqueado.
    }
  }

  // =====================================
  // 4. ABRIR Y CERRAR SELECTOR
  // =====================================

  if (languageToggle && languageOptions) {

    languageToggle.addEventListener("click", (event) => {
      event.stopPropagation();

      languageOptions.classList.toggle("active");
    });

    languageOptions.querySelectorAll("[data-lang]").forEach((button) => {

      button.addEventListener("click", () => {
        changeLanguage(button.dataset.lang);
      });

    });

    document.addEventListener("click", (event) => {
      if (!event.target.closest(".language")) {
        languageOptions.classList.remove("active");
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        languageOptions.classList.remove("active");
      }
    });
  }

  // =====================================
  // 5. RECORDAR IDIOMA ANTERIOR
  // =====================================

  let savedLanguage = "pt";

  try {
    const storedLanguage = localStorage.getItem("henryLanguage");

    if (storedLanguage && translations[storedLanguage]) {
      savedLanguage = storedLanguage;
    }
  } catch (error) {
    savedLanguage = "pt";
  }

  changeLanguage(savedLanguage);

  // =====================================
  // 6. ANIMACIONES DE ENTRADA
  // =====================================

  const elements = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver((entries) => {

      entries.forEach((entry) => {

        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }

      });

    }, {
      threshold: 0.08
    });

    elements.forEach((element) => {
      observer.observe(element);
    });

  } else {

    elements.forEach((element) => {
      element.classList.add("visible");
    });

  }

  // =====================================
  // 7. ENCABEZADO AL DESPLAZARSE
  // =====================================

  const header = document.getElementById("header");

  window.addEventListener("scroll", () => {

    if (header) {
      header.classList.toggle("scrolled", window.scrollY > 40);
    }

  });

  // =====================================
  // 8. MENÚ PARA MÓVILES
  // =====================================

  const menuToggle = document.getElementById("menuToggle");
  const navigation = document.getElementById("navigation");

  if (menuToggle && navigation) {

    menuToggle.addEventListener("click", () => {
      navigation.classList.toggle("active");
    });

    navigation.querySelectorAll("a").forEach((link) => {

      link.addEventListener("click", () => {
        navigation.classList.remove("active");
      });

    });

  }

});

