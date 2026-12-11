
const translations = {
  uz: {
    home:"Bosh sahifa",explore:"Koinot",planets:"Sayyoralar",missions:"Missiyalar",
    eyebrow:"CHEKSIZLIK SARI SAYOHAT",
    heroTitle:"KOINOTNING CHEKSIZ OLAMI",
    heroText:"Sayyoralar, yulduzlar, galaktikalar va insoniyat hali to‘liq kashf etmagan sirli olam bilan tanishing.",
    discover:"Sayohatni boshlash →",heroBottom:"KOINOTNI KASHF ETING",
    stat1:"Quyosh tizimidagi sayyoralar",stat2:"Somon Yo‘lidagi yulduzlar (taxminan)",
    stat3:"Koinot yoshi (yil)",stat4:"Kashf etilmagan sirlar",
    exploreTitle:"Koinot olamini o‘rganing",exploreText:"O‘zingiz qiziqqan kosmik obyektni tanlang.",
    search:"Koinotdan qidirish...",all:"Barchasi",stars:"Yulduzlar",
    galaxies:"Galaktikalar",objects:"Kosmik obyektlar",
    planetTitle:"Quyosh tizimi",planetText:"Quyosh atrofida aylanadigan sakkizta sayyora.",
    planetNote:"Sayyoralar haqida batafsil ma’lumot olish uchun yuqoridagi kartalarni bosing.",
    missionTitle:"Insoniyatning koinot sari qadamlari",
    missionText:"Kosmik tadqiqotlar insoniyatga Oy, Mars va uzoq olamlarni o‘rganish imkonini bermoqda.",
    missionButton:"Missiyalarni o‘rganish →",
    aboutTitle:"Koinot — cheksiz bilimlar olami",
    aboutText:"SPACE WORLD — sayyoralar, yulduzlar, galaktikalar va kosmik tadqiqotlar haqida ma’lumot beruvchi interaktiv bilim platformasi.",
    aboutButton:"Kashf etishda davom etish →",
    footer:"Koinotni kashf eting. Orzularingiz chegarasiz bo‘lsin.",
    read:"Batafsil ma’lumot →",distance:"Masofa",temperature:"Harorat",
    description:"Tavsif",fact:"Qiziqarli fakt",notFound:"Hech narsa topilmadi.",
    planetsCategory:"Sayyora",starsCategory:"Yulduz",
    galaxiesCategory:"Galaktika",objectsCategory:"Kosmik obyekt",
    missionsCategory:"Kosmik missiya"
  },
  ru: {
    home:"Главная",explore:"Космос",planets:"Планеты",missions:"Миссии",
    eyebrow:"ПУТЕШЕСТВИЕ К БЕСКОНЕЧНОСТИ",
    heroTitle:"БЕСКОНЕЧНАЯ ВСЕЛЕННАЯ",
    heroText:"Познакомьтесь с планетами, звёздами, галактиками и загадочным миром, который человечество ещё не полностью изучило.",
    discover:"Начать путешествие →",heroBottom:"ИССЛЕДУЙТЕ ВСЕЛЕННУЮ",
    stat1:"Планет в Солнечной системе",stat2:"Звёзд в Млечном Пути (примерно)",
    stat3:"Возраст Вселенной (лет)",stat4:"Неоткрытые тайны",
    exploreTitle:"Исследуйте Вселенную",exploreText:"Выберите интересующий вас космический объект.",
    search:"Поиск по космосу...",all:"Все",stars:"Звёзды",
    galaxies:"Галактики",objects:"Космические объекты",
    planetTitle:"Солнечная система",planetText:"Восемь планет, вращающихся вокруг Солнца.",
    planetNote:"Нажмите на карточки выше, чтобы узнать больше о планетах.",
    missionTitle:"Шаги человечества к космосу",
    missionText:"Космические исследования позволяют человечеству изучать Луну, Марс и далёкие миры.",
    missionButton:"Изучить миссии →",
    aboutTitle:"Вселенная — мир бесконечных знаний",
    aboutText:"SPACE WORLD — интерактивная образовательная платформа о планетах, звёздах, галактиках и космических исследованиях.",
    aboutButton:"Продолжить исследование →",
    footer:"Исследуйте Вселенную. Пусть ваши мечты не знают границ.",
    read:"Подробнее →",distance:"Расстояние",temperature:"Температура",
    description:"Описание",fact:"Интересный факт",notFound:"Ничего не найдено.",
    planetsCategory:"Планета",starsCategory:"Звезда",
    galaxiesCategory:"Галактика",objectsCategory:"Космический объект",
    missionsCategory:"Космическая миссия"
  },
  en: {
    home:"Home",explore:"Universe",planets:"Planets",missions:"Missions",
    eyebrow:"JOURNEY TO INFINITY",
    heroTitle:"THE INFINITE UNIVERSE",
    heroText:"Discover planets, stars, galaxies and the mysterious universe that humanity has yet to fully explore.",
    discover:"Start your journey →",heroBottom:"EXPLORE THE UNIVERSE",
    stat1:"Planets in the Solar System",stat2:"Stars in the Milky Way (approx.)",
    stat3:"Age of the universe (years)",stat4:"Undiscovered mysteries",
    exploreTitle:"Explore the universe",exploreText:"Choose a cosmic object that interests you.",
    search:"Search the universe...",all:"All",stars:"Stars",
    galaxies:"Galaxies",objects:"Space objects",
    planetTitle:"Solar System",planetText:"Eight planets orbiting the Sun.",
    planetNote:"Click the cards above to learn more about the planets.",
    missionTitle:"Humanity's journey into space",
    missionText:"Space exploration allows humanity to study the Moon, Mars and distant worlds.",
    missionButton:"Explore missions →",
    aboutTitle:"The universe is a world of endless knowledge",
    aboutText:"SPACE WORLD is an interactive educational platform about planets, stars, galaxies and space exploration.",
    aboutButton:"Continue exploring →",
    footer:"Explore the universe. Let your dreams have no limits.",
    read:"Read more →",distance:"Distance",temperature:"Temperature",
    description:"Description",fact:"Interesting fact",notFound:"Nothing found.",
    planetsCategory:"Planet",starsCategory:"Star",
    galaxiesCategory:"Galaxy",objectsCategory:"Space object",
    missionsCategory:"Space mission"
  }
};

const items = [
  {
    id:1,category:"planets",emoji:"🌍",
    image:"https://images.unsplash.com/photo-1614730321146-b6fa6a46bcb4?w=900",
    name:{uz:"Yer",ru:"Земля",en:"Earth"},
    description:{
      uz:"Yer — Quyosh tizimidagi hayot mavjudligi ma’lum bo‘lgan yagona sayyora.",
      ru:"Земля — единственная известная планета Солнечной системы, на которой существует жизнь.",
      en:"Earth is the only known planet in the Solar System that supports life."
    },
    distance:{
      uz:"Quyoshdan o‘rtacha 149,6 million km.",
      ru:"В среднем 149,6 миллиона км от Солнца.",
      en:"An average of 149.6 million km from the Sun."
    },
    temperature:{
      uz:"Global o‘rtacha sirt harorati taxminan 15°C.",
      ru:"Средняя глобальная температура поверхности около 15°C.",
      en:"Global average surface temperature is about 15°C."
    },
    fact:{
      uz:"Yer yuzasining taxminan 71 foizini suv qoplaydi.",
      ru:"Около 71 процента поверхности Земли покрыто водой.",
      en:"About 71 percent of Earth's surface is covered by water."
    }
  },
  {
    id:2,category:"planets",emoji:"🔴",
    image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQtOab2rvoXDmd1dug8LqIZbClwJLvW2_llOjkV-85b2g&s=10",
    name:{uz:"Mars",ru:"Марс",en:"Mars"},
    description:{
      uz:"Mars qizil sayyora deb ataladi. Uning yuzasida qadimgi daryo izlari mavjud.",
      ru:"Марс называют Красной планетой. На его поверхности есть следы древних рек.",
      en:"Mars is called the Red Planet. Its surface contains traces of ancient rivers."
    },
    distance:{
      uz:"Quyoshdan o‘rtacha 228 million km.",
      ru:"В среднем 228 миллионов км от Солнца.",
      en:"An average of 228 million km from the Sun."
    },
    temperature:{
      uz:"O‘rtacha taxminan −65°C.",
      ru:"В среднем около −65°C.",
      en:"An average of about −65°C."
    },
    fact:{
      uz:"Marsda Quyosh tizimidagi eng baland vulqon — Olympus Mons joylashgan.",
      ru:"На Марсе находится Олимп — самый высокий вулкан Солнечной системы.",
      en:"Mars is home to Olympus Mons, the tallest volcano in the Solar System."
    }
  },
  {
    id:3,category:"planets",emoji:"🪐",
    image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSTIBicTDBU_W1qIZT-QMmxQ_iY54QpB8p1DfmVsJbUgQ&s=10",
    name:{uz:"Saturn",ru:"Сатурн",en:"Saturn"},
    description:{
      uz:"Saturn o‘zining ulkan va yorqin halqalari bilan mashhur gaz gigantidir.",
      ru:"Сатурн — газовый гигант, известный своими большими яркими кольцами.",
      en:"Saturn is a gas giant famous for its large and bright rings."
    },
    distance:{
      uz:"Quyoshdan o‘rtacha 1,43 milliard km.",
      ru:"В среднем 1,43 миллиарда км от Солнца.",
      en:"An average of 1.43 billion km from the Sun."
    },
    temperature:{
      uz:"Bulutlar tepasida taxminan −140°C.",
      ru:"Около −140°C на уровне верхних облаков.",
      en:"About −140°C at the upper cloud level."
    },
    fact:{
      uz:"Saturn halqalari asosan muz va tosh bo‘laklaridan iborat.",
      ru:"Кольца Сатурна состоят в основном из льда и каменных частиц.",
      en:"Saturn's rings are made mostly of ice and rocky particles."
    }
  },
  {
    id:4,category:"planets",emoji:"🟠",
    image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTrat4_cW_tjgF6mm5LMHyU3CG8wn6SAUdgsyZEL3RnEw&s=10",
    name:{uz:"Yupiter",ru:"Юпитер",en:"Jupiter"},
    description:{
      uz:"Yupiter Quyosh tizimidagi eng katta sayyora hisoblanadi.",
      ru:"Юпитер — самая большая планета Солнечной системы.",
      en:"Jupiter is the largest planet in the Solar System."
    },
    distance:{
      uz:"Quyoshdan o‘rtacha 778 million km.",
      ru:"В среднем 778 миллионов км от Солнца.",
      en:"An average of 778 million km from the Sun."
    },
    temperature:{
      uz:"Bulutlar tepasida taxminan −110°C.",
      ru:"Около −110°C на уровне верхних облаков.",
      en:"About −110°C at the upper cloud level."
    },
    fact:{
      uz:"Yupiterdagi Buyuk Qizil Dog‘ ulkan atmosfera bo‘ronidir.",
      ru:"Большое Красное Пятно на Юпитере — гигантский атмосферный шторм.",
      en:"Jupiter's Great Red Spot is a giant atmospheric storm."
    }
  },
  {
    id:5,category:"planets",emoji:"☿️",
    image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRZ9D6bbCBSzS5u22rrHBPKPf7dGpK2zZL9b6ks__LC4A&s=10",
    name:{uz:"Merkuriy",ru:"Меркурий",en:"Mercury"},
    description:{
      uz:"Merkuriy Quyoshga eng yaqin va Quyosh tizimidagi eng kichik sayyoradir.",
      ru:"Меркурий — ближайшая к Солнцу и самая маленькая планета Солнечной системы.",
      en:"Mercury is the closest planet to the Sun and the smallest in the Solar System."
    },
    distance:{
      uz:"Quyoshdan o‘rtacha 57,9 million km.",
      ru:"В среднем 57,9 миллиона км от Солнца.",
      en:"An average of 57.9 million km from the Sun."
    },
    temperature:{
      uz:"Kunduzi 430°C gacha, kechasi −180°C gacha.",
      ru:"До 430°C днём и до −180°C ночью.",
      en:"Up to 430°C by day and down to −180°C at night."
    },
    fact:{
      uz:"Merkuriyda atmosfera juda siyrak.",
      ru:"У Меркурия крайне разреженная экзосфера.",
      en:"Mercury has an extremely thin exosphere."
    }
  },
  {
    id:6,category:"planets",emoji:"🟡",
    image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQV_ATepwQk_3RuxEHFfcZGPRjHOkC9VMpoWrQysnG_2Q&s=10",
    name:{uz:"Venera",ru:"Венера",en:"Venus"},
    description:{
      uz:"Venera juda zich atmosferaga ega va Quyosh tizimidagi eng issiq sayyoradir.",
      ru:"Венера обладает очень плотной атмосферой и является самой горячей планетой Солнечной системы.",
      en:"Venus has a very dense atmosphere and is the hottest planet in the Solar System."
    },
    distance:{
      uz:"Quyoshdan o‘rtacha 108,2 million km.",
      ru:"В среднем 108,2 миллиона км от Солнца.",
      en:"An average of 108.2 million km from the Sun."
    },
    temperature:{
      uz:"Sirtida taxminan 465°C.",
      ru:"На поверхности около 465°C.",
      en:"About 465°C at the surface."
    },
    fact:{
      uz:"Venera o‘z o‘qi atrofida ko‘pchilik sayyoralarga teskari yo‘nalishda aylanadi.",
      ru:"Венера вращается вокруг своей оси в направлении, противоположном большинству планет.",
      en:"Venus rotates in the opposite direction to most planets."
    }
  },
  {
    id:7,category:"planets",emoji:"🔵",
    image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQLyi7LgzRZjfQ8DRQXizpdDwOBxXpWazc0DPCxPkBlyA&s=10",
    name:{uz:"Uran",ru:"Уран",en:"Uranus"},
    description:{
      uz:"Uran muz gigantidir. Uning aylanish o‘qi juda katta burchakka og‘gan.",
      ru:"Уран — ледяной гигант с сильно наклонённой осью вращения.",
      en:"Uranus is an ice giant with an extremely tilted rotation axis."
    },
    distance:{
      uz:"Quyoshdan o‘rtacha 2,87 milliard km.",
      ru:"В среднем 2,87 миллиарда км от Солнца.",
      en:"An average of 2.87 billion km from the Sun."
    },
    temperature:{
      uz:"Atmosferasining yuqori qismida taxminan −195°C.",
      ru:"Около −195°C в верхних слоях атмосферы.",
      en:"About −195°C in the upper atmosphere."
    },
    fact:{
      uz:"Uran deyarli yonboshlab aylanadi.",
      ru:"Уран вращается почти лёжа на боку.",
      en:"Uranus essentially rotates on its side."
    }
  },
  {
    id:8,category:"planets",emoji:"🔷",
    image:"data:image/jpeg;base64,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",
    name:{uz:"Neptun",ru:"Нептун",en:"Neptune"},
    description:{
      uz:"Neptun Quyosh tizimidagi eng uzoq joylashgan sayyoradir.",
      ru:"Нептун — самая удалённая от Солнца планета Солнечной системы.",
      en:"Neptune is the most distant planet from the Sun."
    },
    distance:{
      uz:"Quyoshdan o‘rtacha 4,5 milliard km.",
      ru:"В среднем 4,5 миллиарда км от Солнца.",
      en:"An average of 4.5 billion km from the Sun."
    },
    temperature:{
      uz:"Atmosferasining yuqori qismida taxminan −200°C.",
      ru:"Около −200°C в верхних слоях атмосферы.",
      en:"About −200°C in the upper atmosphere."
    },
    fact:{
      uz:"Neptunda Quyosh tizimidagi eng tez shamollardan ayrimlari kuzatiladi.",
      ru:"На Нептуне наблюдаются одни из самых быстрых ветров в Солнечной системе.",
      en:"Some of the fastest winds in the Solar System occur on Neptune."
    }
  },
  {
    id:9,category:"stars",emoji:"☀️",
    image:"https://images.unsplash.com/photo-1506318137071-a8e063b4bec0?w=900",
    name:{uz:"Quyosh",ru:"Солнце",en:"The Sun"},
    description:{
      uz:"Quyosh — Quyosh tizimining markazidagi yulduz va Yer uchun asosiy energiya manbai.",
      ru:"Солнце — звезда в центре Солнечной системы и главный источник энергии для Земли.",
      en:"The Sun is the star at the center of our Solar System and Earth's main energy source."
    },
    distance:{
      uz:"Yerdan o‘rtacha 149,6 million km.",
      ru:"В среднем 149,6 миллиона км от Земли.",
      en:"An average of 149.6 million km from Earth."
    },
    temperature:{
      uz:"Yuzasi taxminan 5 500°C.",
      ru:"Температура поверхности около 5 500°C.",
      en:"Surface temperature is about 5,500°C."
    },
    fact:{
      uz:"Quyosh nuri Yerga taxminan 8 daqiqa 20 soniyada yetib keladi.",
      ru:"Солнечный свет достигает Земли примерно за 8 минут 20 секунд.",
      en:"Sunlight takes about 8 minutes and 20 seconds to reach Earth."
    }
  },
  {
    id:10,category:"galaxies",emoji:"🌌",
    image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQCbKOx5VrHLG-Dx-KFB18OeQ2wZCPs6uD9vzhhclQnbw&s=10",
    name:{uz:"Somon Yo‘li",ru:"Млечный Путь",en:"Milky Way"},
    description:{
      uz:"Somon Yo‘li — Quyosh tizimi joylashgan spiral galaktika.",
      ru:"Млечный Путь — спиральная галактика, в которой находится Солнечная система.",
      en:"The Milky Way is the spiral galaxy that contains our Solar System."
    },
    distance:{
      uz:"Galaktika diametri taxminan 100 000 yorug‘lik yili.",
      ru:"Диаметр галактики — около 100 000 световых лет.",
      en:"The galaxy is about 100,000 light-years across."
    },
    temperature:{
      uz:"Galaktikada turli haroratdagi yulduzlar va gazlar mavjud.",
      ru:"В галактике есть звёзды и газ с разной температурой.",
      en:"The galaxy contains stars and gas at many different temperatures."
    },
    fact:{
      uz:"Somon Yo‘lida yuzlab milliard yulduzlar bor deb hisoblanadi.",
      ru:"Считается, что в Млечном Пути сотни миллиардов звёзд.",
      en:"The Milky Way is thought to contain hundreds of billions of stars."
    }
  },
  {
    id:11,category:"objects",emoji:"🕳️",
    image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRo4wC8WEzqQjsa4JuXb_hYUwXigH3valxRIMQwgMjopg&s=10",
    name:{uz:"Qora tuynuk",ru:"Чёрная дыра",en:"Black hole"},
    description:{
      uz:"Qora tuynuk tortishish kuchi nihoyatda kuchli bo‘lgan kosmik obyekt.",
      ru:"Чёрная дыра — космический объект с чрезвычайно сильной гравитацией.",
      en:"A black hole is a cosmic object with extremely strong gravity."
    },
    distance:{
      uz:"Turli galaktikalarda turli masofalarda joylashadi.",
      ru:"Находится на разных расстояниях в различных галактиках.",
      en:"Found at different distances in different galaxies."
    },
    temperature:{
      uz:"Harorati qora tuynuk massasiga bog‘liq.",
      ru:"Температура зависит от массы чёрной дыры.",
      en:"Its temperature depends on the black hole's mass."
    },
    fact:{
      uz:"Hatto yorug‘lik ham hodisalar gorizontidan tashqariga chiqa olmaydi.",
      ru:"Даже свет не может выйти за пределы горизонта событий.",
      en:"Even light cannot escape from inside the event horizon."
    }
  },
  {
    id:12,category:"objects",emoji:"☄️",
    image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRmqJDfaAuNeX-2LO9ygaUhH2DU1wWT2RA9Px8KUXy0Jg&s=10",
    name:{uz:"Kometa",ru:"Комета",en:"Comet"},
    description:{
      uz:"Kometa muz, chang va toshlardan tashkil topgan kichik Quyosh tizimi jismidir.",
      ru:"Комета — небольшое тело Солнечной системы из льда, пыли и камня.",
      en:"A comet is a small Solar System body made of ice, dust and rock."
    },
    distance:{
      uz:"Quyosh atrofida cho‘zilgan orbitalarda harakatlanadi.",
      ru:"Движется по вытянутой орбите вокруг Солнца.",
      en:"Travels around the Sun in an elongated orbit."
    },
    temperature:{
      uz:"Quyoshga yaqinlashganda yuzasi qiziydi va gaz ajraladi.",
      ru:"При приближении к Солнцу поверхность нагревается и выделяет газ.",
      en:"Its surface warms and releases gas as it approaches the Sun."
    },
    fact:{
      uz:"Kometa Quyoshga yaqinlashganda yorqin dum hosil qilishi mumkin.",
      ru:"При приближении к Солнцу у кометы может появиться яркий хвост.",
      en:"A comet can develop a bright tail as it approaches the Sun."
    }
  },
  {
    id:13,category:"missions",emoji:"🚀",
    image:"https://images.unsplash.com/photo-1517976487492-5750f3195933?w=900",
    name:{uz:"Apollo 11",ru:"Аполлон-11",en:"Apollo 11"},
    description:{
      uz:"Apollo 11 — 1969-yilda insonlarni ilk bor Oy yuzasiga olib borgan missiya.",
      ru:"Аполлон-11 — миссия, которая впервые доставила людей на поверхность Луны в 1969 году.",
      en:"Apollo 11 was the mission that first landed humans on the Moon in 1969."
    },
    distance:{
      uz:"Yer va Oy oralig‘idagi masofa taxminan 384 400 km.",
      ru:"Среднее расстояние между Землёй и Луной — около 384 400 км.",
      en:"The average distance between Earth and the Moon is about 384,400 km."
    },
    temperature:{
      uz:"Oy sirtidagi harorat hudud va vaqtga qarab keskin o‘zgaradi.",
      ru:"Температура на поверхности Луны сильно меняется в зависимости от места и времени.",
      en:"Lunar surface temperatures vary greatly by location and time."
    },
    fact:{
      uz:"Apollo 11 missiyasi Neil Armstrong va Buzz Aldrinni Oyga olib borgan.",
      ru:"Миссия доставила Нила Армстронга и Базза Олдрина на Луну.",
      en:"The mission carried Neil Armstrong and Buzz Aldrin to the Moon."
    }
  },
  {
    id:14,category:"missions",emoji:"🔭",
    image:"https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=900",
    name:{uz:"James Webb teleskopi",ru:"Телескоп Джеймса Уэбба",en:"James Webb Space Telescope"},
    description:{
      uz:"James Webb — koinotni infraqizil nurda kuzatadigan kosmik teleskop.",
      ru:"James Webb — космический телескоп, наблюдающий Вселенную в инфракрасном диапазоне.",
      en:"James Webb is a space telescope that observes the universe in infrared light."
    },
    distance:{
      uz:"Yerga nisbatan taxminan 1,5 million km uzoqlikdagi L2 hududida ishlaydi.",
      ru:"Работает в области L2 примерно в 1,5 миллиона км от Земли.",
      en:"Operates near the L2 region, about 1.5 million km from Earth."
    },
    temperature:{
      uz:"Infraqizil kuzatuvlar uchun uning asboblari juda sovuq saqlanadi.",
      ru:"Для инфракрасных наблюдений его приборы поддерживаются очень холодными.",
      en:"Its instruments are kept extremely cold for infrared observations."
    },
    fact:{
      uz:"Teleskop juda uzoqdagi galaktikalarni kuzatishga yordam beradi.",
      ru:"Телескоп помогает наблюдать очень далёкие галактики.",
      en:"The telescope helps scientists observe very distant galaxies."
    }
  }
];

let currentLanguage = "uz";
let currentCategory = "all";

const cards = document.getElementById("cards");
const search = document.getElementById("search");
const language = document.getElementById("language");
const modal = document.getElementById("modal");
const modalBody = document.getElementById("modalBody");

function renderCards() {
  const query = search.value.toLowerCase().trim();

  const filtered = items.filter(item => {
    const categoryMatch =
      currentCategory === "all" || item.category === currentCategory;

    const text = [
      item.name[currentLanguage],
      item.description[currentLanguage],
      item.distance[currentLanguage],
      item.fact[currentLanguage]
    ].join(" ").toLowerCase();

    return categoryMatch && text.includes(query);
  });

  cards.innerHTML = "";

  if (!filtered.length) {
    cards.innerHTML = `<p class="empty">${translations[currentLanguage].notFound}</p>`;
    return;
  }

  filtered.forEach(item => {
    const card = document.createElement("article");
    card.className = "card";

    const categoryLabel =
      translations[currentLanguage][item.category + "Category"];

    card.innerHTML = `
      <div class="card-image">
        <img src="${item.image}" alt="${item.name[currentLanguage]}" loading="lazy">
        <span class="card-category">${categoryLabel}</span>
      </div>

      <div class="card-info">
        <h3>${item.emoji} ${item.name[currentLanguage]}</h3>
        <p>${item.description[currentLanguage]}</p>
        <span class="read-more">${translations[currentLanguage].read}</span>
      </div>
    `;

    card.addEventListener("click", () => openModal(item));
    cards.appendChild(card);
  });
}

function openModal(item) {
  const t = translations[currentLanguage];

  modalBody.innerHTML = `
    <img src="${item.image}" alt="${item.name[currentLanguage]}">

    <h2>${item.emoji} ${item.name[currentLanguage]}</h2>

    <h3>${t.description}</h3>
    <p>${item.description[currentLanguage]}</p>

    <h3>${t.distance}</h3>
    <p>${item.distance[currentLanguage]}</p>

    <h3>${t.temperature}</h3>
    <p>${item.temperature[currentLanguage]}</p>

    <h3>${t.fact}</h3>
    <p>${item.fact[currentLanguage]}</p>
  `;

  modal.classList.add("show");
}

function updateLanguage(lang) {
  currentLanguage = lang;
  document.documentElement.lang = lang;

  document.querySelectorAll("[data-i18n]").forEach(element => {
    const key = element.dataset.i18n;
    const value = translations[lang][key];

    if (value) element.textContent = value;
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach(element => {
    const key = element.dataset.i18nPlaceholder;
    if (translations[lang][key]) {
      element.placeholder = translations[lang][key];
    }
  });

  renderCards();
}

language.addEventListener("change", event => {
  updateLanguage(event.target.value);
});

search.addEventListener("input", renderCards);

document.querySelectorAll(".filter").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelector(".filter.active")?.classList.remove("active");
    button.classList.add("active");
    currentCategory = button.dataset.category;
    renderCards();
  });
});

document.getElementById("themeBtn").addEventListener("click", () => {
  document.body.classList.toggle("light");

  const light = document.body.classList.contains("light");
  document.getElementById("themeBtn").textContent = light ? "🌙" : "☀️";

  localStorage.setItem("space-world-theme", light ? "light" : "dark");
});

if (localStorage.getItem("space-world-theme") === "light") {
  document.body.classList.add("light");
  document.getElementById("themeBtn").textContent = "🌙";
}

document.getElementById("closeModal").addEventListener("click", () => {
  modal.classList.remove("show");
});

modal.addEventListener("click", event => {
  if (event.target === modal) modal.classList.remove("show");
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") modal.classList.remove("show");
});

updateLanguage("uz");
