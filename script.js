// === ПРЕЛОАДЕР ===
window.addEventListener("load", () => {
    setTimeout(() => {
        document.getElementById("preloader").classList.add("hidden");
    }, 650);
});

// === ПЕРЕКЛЮЧЕНИЕ ЯЗЫКА (RU / EN) ===
const i18n = {
    ru: {
        nav_overview: "Обзор",
        nav_story: "История",
        nav_regions: "Регионы",
        nav_atmosphere: "Атмосфера",
        nav_timeline: "Хронология",
        hero_eyebrow: "Штат Леонида · Grand Theft Auto",
        hero_title: "Золотой закат<br>новой эры",
        hero_lead: "Тропический зной, бесконечные шоссе над океаном и самый живой открытый мир, созданный с вниманием к каждой детали.",
        hero_btn_start: "Начать путешествие",
        hero_btn_map: "Изучить штат",
        scroll_down: "Листайте вниз",
        overview_label: "01 / Масштаб",
        overview_title: "Больше, чем просто город",
        overview_text: "Штат Леонида объединяет шумные проспекты Вайс-Сити, тихие мангровые заводи, прибрежные городки и длинные мосты, уходящие прямо в горизонт Атлантики.",
        stat_1: "Крупных регионов",
        stat_2: "Главных героя",
        stat_3: "Часа живой смены погоды",
        stat_4: "Деталей на каждом квартале",
        story_label: "02 / Персонажи",
        story_title: "Две судьбы под одним солнцем",
        lucia_role: "Характер · Решимость",
        lucia_desc: "Она не ждёт подходящего момента — она создаёт его сама. Её история строится на доверии, риске и стремлении изменить правила игры.",
        jason_role: "Характер · Хладнокровие",
        jason_desc: "Спокойный и наблюдательный напарник, для которого важен не только успех, но и верность тем, кто идёт рядом в самые трудные дни.",
        regions_label: "03 / География",
        regions_title: "Четыре лица Леониды",
        r1_tag: "Мегаполис",
        r1_desc: "Белоснежные отели в стиле ар-деко, пальмовые бульвары и шумная набережная с утренними пробежками.",
        r2_tag: "Заповедник",
        r2_desc: "Туманные рассветы над болотами, деревянные пирсы, аэролодки и нетронутая природа юга.",
        r3_tag: "Архипелаг",
        r3_desc: "Тёплый бриз, бирюзовые проливы и длинная цепь мостов, соединяющих тихие острова.",
        r4_tag: "Пригород",
        r4_desc: "Провинциальное спокойствие, старые мотели, придорожные кафе и закаты над заливом.",
        atmo_label: "04 / Погружение",
        atmo_title: "Живой мир в деталях",
        f1_title: "Естественный свет и погода",
        f1_desc: "Тёплые утренние лучи сквозь жалюзи, тяжёлые тропические тучи и реалистичные отражения мокрого асфальта после дождя.",
        f2_title: "Жизнь улиц и ритм города",
        f2_desc: "У каждого района свой темп: утренние рынки, дневные пробки, вечерние прогулки у воды и живые диалоги прохожих.",
        f3_title: "Транспорт и простор",
        f3_desc: "От классических кабриолетов до прогулочных катеров и гидросамолётов — каждое средство передвижения ощущается по-своему.",
        time_label: "05 / Путь серии",
        time_title: "От классики к современности",
        t1_title: "Vice City",
        t1_desc: "Рождение легендарного прибрежного города и эпохи 80-х.",
        t2_title: "Grand Theft Auto V",
        t2_desc: "Три героя и новый стандарт открытых миров на целое поколение.",
        t3_title: "Grand Theft Auto VI",
        t3_desc: "Возвращение в солнечный Вайс-Сити и просторы штата Леонида.",
        quote_text: "«В этом городе каждый закат выглядит так, будто он создан специально для тех, кто готов начать сначала.»",
        footer_copy: "Информационный фан-проект. Все права на бренд принадлежат их владельцам."
    },
    en: {
        nav_overview: "Overview",
        nav_story: "Story",
        nav_regions: "Regions",
        nav_atmosphere: "Atmosphere",
        nav_timeline: "Timeline",
        hero_eyebrow: "State of Leonida · Grand Theft Auto",
        hero_title: "Golden sunset<br>of a new era",
        hero_lead: "Tropical heat, endless ocean highways, and the most living open world crafted with care for every detail.",
        hero_btn_start: "Start the journey",
        hero_btn_map: "Explore the state",
        scroll_down: "Scroll down",
        overview_label: "01 / Scale",
        overview_title: "More than just a city",
        overview_text: "The State of Leonida brings together Vice City avenues, quiet mangrove backwaters, coastal towns, and long bridges reaching into the Atlantic horizon.",
        stat_1: "Major regions",
        stat_2: "Main characters",
        stat_3: "Hours of dynamic weather",
        stat_4: "Details on every block",
        story_label: "02 / Characters",
        story_title: "Two paths under one sun",
        lucia_role: "Trait · Determination",
        lucia_desc: "She does not wait for the right moment — she creates it herself. Her story is built on trust, risk, and changing the rules.",
        jason_role: "Trait · Composure",
        jason_desc: "A calm and observant partner who values loyalty just as much as success when things get difficult.",
        regions_label: "03 / Geography",
        regions_title: "Four faces of Leonida",
        r1_tag: "Metropolis",
        r1_desc: "White art-deco hotels, palm boulevards, and a lively boardwalk filled with morning joggers.",
        r2_tag: "Wildlands",
        r2_desc: "Misty sunrises over the wetlands, wooden piers, airboats, and untouched southern nature.",
        r3_tag: "Archipelago",
        r3_desc: "Warm ocean breeze, turquoise channels, and a long chain of bridges linking quiet islands.",
        r4_tag: "Coastline",
        r4_desc: "Small-town calm, vintage motels, roadside diners, and golden sunsets over the bay.",
        atmo_label: "04 / Immersion",
        atmo_title: "A living world in detail",
        f1_title: "Natural light and weather",
        f1_desc: "Warm morning rays through blinds, heavy tropical clouds, and soft reflections on wet asphalt after rain.",
        f2_title: "Street life and rhythm",
        f2_desc: "Every district moves at its own pace: morning markets, daytime traffic, evening walks by the water, and lively street chatter.",
        f3_title: "Vehicles and freedom",
        f3_desc: "From classic convertibles to cruisers and seaplanes — every ride carries its own weight and character.",
        time_label: "05 / Legacy",
        time_title: "From classic to modern",
        t1_title: "Vice City",
        t1_desc: "The birth of the iconic coastal city and its unforgettable 80s vibe.",
        t2_title: "Grand Theft Auto V",
        t2_desc: "Three protagonists setting a new open-world benchmark for a generation.",
        t3_title: "Grand Theft Auto VI",
        t3_desc: "A return to sunny Vice City and the wide horizons of Leonida.",
        quote_text: "“In this city, every sunset looks like it was made for those ready to start over.”",
        footer_copy: "Fan informational project. All brand rights belong to their respective owners."
    }
};

let currentLang = "ru";
const langBtn = document.getElementById("langToggle");

langBtn.addEventListener("click", () => {
    currentLang = currentLang === "ru" ? "en" : "ru";
    document.documentElement.lang = currentLang;
    document.querySelectorAll("[data-i18n]").forEach(el => {
        const key = el.getAttribute("data-i18n");
        if (i18n[currentLang][key]) {
            el.innerHTML = i18n[currentLang][key];
        }
    });
    langBtn.textContent = currentLang === "ru" ? "EN" : "RU";
});

// === СКРОЛЛ: ПРОГРЕСС-БАР, НАВБАР И ПАРАЛЛАКС ===
const navbar = document.getElementById("navbar");
const progressBar = document.getElementById("scrollProgress");
const heroBg = document.getElementById("heroBg");
const heroContent = document.getElementById("heroContent");

window.addEventListener("scroll", () => {
    const y = window.scrollY;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    progressBar.style.width = `${(y / maxScroll) * 100}%`;

    navbar.classList.toggle("scrolled", y > 60);

    if (y < window.innerHeight) {
        heroBg.style.transform = `translateY(${y * 0.28}px) scale(1.04)`;
        heroContent.style.transform = `translateY(${y * 0.16}px)`;
        heroContent.style.opacity = `${Math.max(0, 1 - y / 650)}`;
    }
}, { passive: true });

// === ПОЯВЛЕНИЕ ЭЛЕМЕНТОВ ПРИ СКРОЛЛЕ ===
const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.16 });

document.querySelectorAll(".reveal").forEach(el => revealObserver.observe(el));

// === АНИМИРОВАННЫЕ СЧЁТЧИКИ ===
const counters = document.querySelectorAll(".stat-number");
const counterObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = Number(el.getAttribute("data-target"));
        let current = 0;
        const step = Math.max(1, Math.ceil(target / 40));

        const timer = setInterval(() => {
            current += step;
            if (current >= target) {
                el.textContent = target === 100 ? "100%" : target;
                clearInterval(timer);
            } else {
                el.textContent = current;
            }
        }, 30);

        counterObserver.unobserve(el);
    });
}, { threshold: 0.5 });

counters.forEach(c => counterObserver.observe(c));

// === 3D НАКЛОН КАРТОЧЕК ПРИ НАВЕДЕНИИ ===
document.querySelectorAll(".tilt-card").forEach(card => {
    card.addEventListener("mousemove", e => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `perspective(900px) rotateX(${-y * 6}deg) rotateY(${x * 6}deg) translateY(-4px)`;
    });

    card.addEventListener("mouseleave", () => {
        card.style.transform = "";
    });
});