(function () {
    'use strict';

    var PLUGIN_ID = 'lampa_suite';
    var PLUGIN_VERSION = '2.0.0';
    var STYLE_ID = 'lampa-suite-styles';
    var DIMMER_ID = 'lampa-suite-dimmer';
    var FPS_ID = 'lampa-suite-fps';

    var STORAGE_BLACKLIST = 'lampa_suite_blacklist';
    var STORAGE_FOLDERS = 'lampa_suite_folders';
    var STORAGE_NOTES = 'lampa_suite_notes';
    var STORAGE_STATS = 'lampa_suite_stats';

    var DEFAULT_FOLDERS = ['С друзьями', 'На выходные', 'Пересмотреть', 'Жду'];

    var DEFAULTS = {
        // Главные переключатели модулей
        suite_mod_ui: true,
        suite_mod_collections: true,
        suite_mod_games: true,
        suite_mod_card_info: true,
        suite_mod_personal: true,
        suite_mod_tools: true,

        // Модуль 1: Интерфейс и темы
        suite_theme: 'default',
        suite_accent: 'default',
        suite_custom_accent: '',
        suite_radius: '12',
        suite_focus_style: 'glow',
        suite_font_scale: '100',
        suite_glass_ui: false,
        suite_zen_mode: false,
        suite_hide_card_meta: false,
        suite_hide_clock: false,
        suite_reduce_motion: false,
        suite_dimmer: '0',
        suite_auto_night: false,
        suite_custom_css: '',
        suite_hide_menu_releases: false,
        suite_hide_menu_person: false,
        suite_hide_menu_feed: false,

        // Модуль 4: Карточка фильма 2.0
        suite_show_finish_time: true,
        suite_show_smart_badges: true,
        suite_show_logos: true,
        suite_ambient_card: true,
        suite_antispoiler: false,

        // Модуль 5: Персональное
        suite_radar_on_start: true,

        // Модуль 6: Инструменты
        suite_binge_limit: '0',
        suite_show_fps: false
    };

    var ACCENTS = {
        default: '',
        blue: '#3b82f6',
        red: '#e50914',
        emerald: '#10b981',
        amber: '#f59e0b',
        purple: '#a855f7',
        cyan: '#06b6d4',
        white: '#ffffff'
    };

    function getTodayIso() {
        var d = new Date();
        var m = d.getMonth() + 1;
        var day = d.getDate();
        return d.getFullYear() + '-' + (m < 10 ? '0' : '') + m + '-' + (day < 10 ? '0' : '') + day;
    }

    function getCurrentYear() {
        return new Date().getFullYear();
    }

    // =========================================================================
    // КАТАЛОГИ ПОДБОРОК (КАТАСТРОФЫ, АНИМЕ, ДОРАМЫ, СТРАНЫ, ТЕМЫ, СТУДИИ)
    // =========================================================================
    function getCollections() {
        var today = getTodayIso();
        var year = getCurrentYear();
        return [
            // --- КАТАСТРОФЫ И ВЫЖИВАНИЕ ---
            {
                group: '🔥 Катастрофы и выживание',
                title: '🔥 Лучшие фильмы-катастрофы',
                subtitle: 'Высокий рейтинг, масштабные бедствия',
                media: 'movie',
                url: 'discover/movie?with_keywords=10596|10685|10349&vote_average.gte=6.4&vote_count.gte=250&sort_by=vote_average.desc'
            },
            {
                group: '🔥 Катастрофы и выживание',
                title: '🌋 Все фильмы-катастрофы',
                subtitle: 'По популярности',
                media: 'movie',
                url: 'discover/movie?with_keywords=10596|10685&vote_count.gte=80&sort_by=popularity.desc'
            },
            {
                group: '🔥 Катастрофы и выживание',
                title: '☢️ Постапокалипсис и выживание',
                subtitle: 'Выживание в экстремальных условиях',
                media: 'movie',
                url: 'discover/movie?with_keywords=4458|10349&vote_average.gte=6.2&vote_count.gte=200&sort_by=popularity.desc'
            },

            // --- АНИМЕ ---
            {
                group: '🎌 Аниме',
                title: '🆕 Новинки аниме-сериалов (Новые → Старые)',
                subtitle: 'Свежие японские аниме-сериалы',
                media: 'tv',
                url: 'discover/tv?with_genres=16&with_origin_country=JP&first_air_date.lte=' + today + '&vote_count.gte=15&sort_by=first_air_date.desc'
            },
            {
                group: '🎌 Аниме',
                title: '🔥 Популярные аниме-сериалы',
                subtitle: 'Хиты и культовые сериалы',
                media: 'tv',
                url: 'discover/tv?with_genres=16&with_origin_country=JP&vote_count.gte=100&sort_by=popularity.desc'
            },
            {
                group: '🎌 Аниме',
                title: '⭐ Топ аниме-сериалов по рейтингу',
                subtitle: 'Шедевры с оценкой 8.0+',
                media: 'tv',
                url: 'discover/tv?with_genres=16&with_origin_country=JP&vote_average.gte=8.0&vote_count.gte=200&sort_by=vote_average.desc'
            },
            {
                group: '🎌 Аниме',
                title: '📡 Аниме-онгоинги (' + year + ')',
                subtitle: 'Выходящие сейчас новинки',
                media: 'tv',
                url: 'discover/tv?with_genres=16&with_origin_country=JP&first_air_date.gte=' + (year - 1) + '-01-01&first_air_date.lte=' + today + '&sort_by=popularity.desc'
            },
            {
                group: '🎌 Аниме',
                title: '🎬 Полнометражное аниме (Новые → Старые)',
                subtitle: 'Аниме-фильмы от свежих к классике',
                media: 'movie',
                url: 'discover/movie?with_genres=16&with_origin_country=JP&primary_release_date.lte=' + today + '&vote_count.gte=40&sort_by=primary_release_date.desc'
            },
            {
                group: '🎌 Аниме',
                title: '⚔️ Исекай и Фэнтези-аниме',
                subtitle: 'Магия, приключения и другие миры',
                media: 'tv',
                url: 'discover/tv?with_genres=16,10765&with_origin_country=JP&vote_average.gte=7.2&vote_count.gte=60&sort_by=popularity.desc'
            },
            {
                group: '🎌 Аниме',
                title: '🤖 Киберпанк и Sci-Fi аниме',
                subtitle: 'Технологии, меха и мрачное будущее',
                media: 'tv',
                url: 'discover/tv?with_genres=16&with_origin_country=JP&with_keywords=12190|4565|9882&vote_count.gte=30&sort_by=vote_average.desc'
            },
            {
                group: '🎌 Аниме',
                title: '🩸 Мрачный сэйнэн / Триллеры',
                subtitle: 'Серьёзное аниме для взрослой аудитории',
                media: 'tv',
                url: 'discover/tv?with_genres=16,9648&with_origin_country=JP&vote_average.gte=7.4&vote_count.gte=50&sort_by=vote_average.desc'
            },
            {
                group: '🎌 Аниме',
                title: '🌿 Studio Ghibli (Миядзаки и студия)',
                subtitle: 'Все полнометражные шедевры Ghibli',
                media: 'movie',
                url: 'discover/movie?with_companies=10342&sort_by=vote_average.desc'
            },

            // --- ДОРАМЫ ---
            {
                group: '🫰 Дорамы',
                title: '🆕 Новые корейские дорамы (Новые → Старые)',
                subtitle: 'Свежие K-Drama по дате выхода',
                media: 'tv',
                url: 'discover/tv?with_origin_country=KR&without_genres=16&first_air_date.lte=' + today + '&vote_count.gte=10&sort_by=first_air_date.desc'
            },
            {
                group: '🫰 Дорамы',
                title: '🔥 Хиты K-Drama (Корея)',
                subtitle: 'Самые популярные корейские дорамы',
                media: 'tv',
                url: 'discover/tv?with_origin_country=KR&without_genres=16&vote_average.gte=7.2&vote_count.gte=60&sort_by=popularity.desc'
            },
            {
                group: '🫰 Дорамы',
                title: '⭐ Топ корейских дорам по рейтингу',
                subtitle: 'Лучшие K-Drama всех времён',
                media: 'tv',
                url: 'discover/tv?with_origin_country=KR&without_genres=16&vote_average.gte=8.0&vote_count.gte=80&sort_by=vote_average.desc'
            },
            {
                group: '🫰 Дорамы',
                title: '🇨🇳 Китайские дорамы (C-Drama)',
                subtitle: 'Фэнтези, исторические и современные C-Drama',
                media: 'tv',
                url: 'discover/tv?with_origin_country=CN&without_genres=16&first_air_date.lte=' + today + '&vote_count.gte=15&sort_by=popularity.desc'
            },
            {
                group: '🫰 Дорамы',
                title: '🇯🇵 Японские дорамы (J-Drama)',
                subtitle: 'Японские сериалы без аниме',
                media: 'tv',
                url: 'discover/tv?with_origin_country=JP&without_genres=16&first_air_date.lte=' + today + '&vote_count.gte=20&sort_by=popularity.desc'
            },
            {
                group: '🫰 Дорамы',
                title: '🔪 Дорамы: Триллеры и детективы',
                subtitle: 'Напряжённые корейские и азиатские детективы',
                media: 'tv',
                url: 'discover/tv?with_origin_country=KR|JP&without_genres=16&with_genres=80,9648&vote_average.gte=7.3&vote_count.gte=30&sort_by=vote_average.desc'
            },
            {
                group: '🫰 Дорамы',
                title: '💖 Романтические дорамы',
                subtitle: 'Лёгкие и трогательные истории любви',
                media: 'tv',
                url: 'discover/tv?with_origin_country=KR|CN&without_genres=16&with_genres=18,35&vote_average.gte=7.5&vote_count.gte=40&sort_by=popularity.desc'
            },
            {
                group: '🫰 Дорамы',
                title: '🐉 Фэнтези и исторические дорамы',
                subtitle: 'Магия, династии и эпические сюжеты',
                media: 'tv',
                url: 'discover/tv?with_origin_country=KR|CN&without_genres=16&with_genres=10765&vote_average.gte=7.4&vote_count.gte=30&sort_by=popularity.desc'
            },

            // --- ПО СТРАНАМ ---
            {
                group: '🌍 По странам',
                title: '🇰🇷 Южная Корея — Лучшее кино',
                subtitle: 'Триллеры, драмы и хиты K-Cinema',
                media: 'movie',
                url: 'discover/movie?with_origin_country=KR&vote_average.gte=7.0&vote_count.gte=150&sort_by=popularity.desc'
            },
            {
                group: '🌍 По странам',
                title: '🇯🇵 Япония — Художественное кино',
                subtitle: 'Японские фильмы (без аниме)',
                media: 'movie',
                url: 'discover/movie?with_origin_country=JP&without_genres=16&vote_average.gte=7.0&vote_count.gte=100&sort_by=popularity.desc'
            },
            {
                group: '🌍 По странам',
                title: '🇫🇷 Французское кино',
                subtitle: 'Комедии, драмы и детективы',
                media: 'movie',
                url: 'discover/movie?with_origin_country=FR&vote_average.gte=6.8&vote_count.gte=200&sort_by=popularity.desc'
            },
            {
                group: '🌍 По странам',
                title: '🇬🇧 Великобритания',
                subtitle: 'Британские фильмы и детективы',
                media: 'movie',
                url: 'discover/movie?with_origin_country=GB&vote_average.gte=7.0&vote_count.gte=250&sort_by=popularity.desc'
            },
            {
                group: '🌍 По странам',
                title: '🇪🇸 Испания — Триллеры и кино',
                subtitle: 'Остросюжетное испанское кино',
                media: 'movie',
                url: 'discover/movie?with_origin_country=ES&vote_average.gte=6.8&vote_count.gte=150&sort_by=popularity.desc'
            },
            {
                group: '🌍 По странам',
                title: '❄️ Скандинавия (Швеция, Норвегия, Дания)',
                subtitle: 'Атмосферное северное кино и нуар',
                media: 'movie',
                url: 'discover/movie?with_origin_country=SE|NO|DK|FI&vote_average.gte=6.8&vote_count.gte=100&sort_by=popularity.desc'
            },
            {
                group: '🌍 По странам',
                title: '🎞️ Классика СССР',
                subtitle: 'Золотой фонд советского кино',
                media: 'movie',
                url: 'discover/movie?with_origin_country=SU&vote_average.gte=7.0&vote_count.gte=40&sort_by=vote_count.desc'
            },

            // --- ПО ТЕМАМ И НАСТРОЕНИЮ ---
            {
                group: '🎬 По темам и настроению',
                title: '🚀 Космос и научная фантастика',
                subtitle: 'Космические путешествия и будущее',
                media: 'movie',
                url: 'discover/movie?with_genres=878&with_keywords=9882|3801&vote_average.gte=6.5&vote_count.gte=200&sort_by=popularity.desc'
            },
            {
                group: '🎬 По темам и настроению',
                title: '🤖 Киберпанк и антиутопия',
                subtitle: 'Мрачное будущее и технологии',
                media: 'movie',
                url: 'discover/movie?with_keywords=12190|4565&vote_average.gte=6.5&vote_count.gte=200&sort_by=popularity.desc'
            },
            {
                group: '🎬 По темам и настроению',
                title: '⏳ Петля времени и путешествия во времени',
                subtitle: 'Запутанные сюжеты со временем',
                media: 'movie',
                url: 'discover/movie?with_keywords=4379|10854&vote_average.gte=6.6&vote_count.gte=200&sort_by=vote_average.desc'
            },
            {
                group: '🎬 По темам и настроению',
                title: '💰 Ограбления и гениальные аферы',
                subtitle: 'Динамичные фильмы про ограбления',
                media: 'movie',
                url: 'discover/movie?with_keywords=10051|642&vote_average.gte=6.7&vote_count.gte=250&sort_by=popularity.desc'
            },
            {
                group: '🎬 По темам и настроению',
                title: '🤯 Неожиданный финал (Plot Twist)',
                subtitle: 'Фильмы, которые взрывают мозг в конце',
                media: 'movie',
                url: 'discover/movie?with_keywords=207268|10183&vote_average.gte=7.0&vote_count.gte=300&sort_by=vote_average.desc'
            },
            {
                group: '🎬 По темам и настроению',
                title: '📜 Основано на реальных событиях',
                subtitle: 'Сильные истории из реальной жизни',
                media: 'movie',
                url: 'discover/movie?with_keywords=9672&vote_average.gte=7.2&vote_count.gte=300&sort_by=vote_average.desc'
            },
            {
                group: '🎬 По темам и настроению',
                title: '⏱️ На один вечер (до 95 минут)',
                subtitle: 'Короткие, но сильные фильмы 7.0+',
                media: 'movie',
                url: 'discover/movie?with_runtime.lte=95&with_runtime.gte=65&vote_average.gte=7.0&vote_count.gte=300&sort_by=popularity.desc'
            },
            {
                group: '🎬 По темам и настроению',
                title: '💎 Скрытые жемчужины',
                subtitle: 'Высокий рейтинг, но малоизвестные',
                media: 'movie',
                url: 'discover/movie?vote_average.gte=7.6&vote_count.gte=150&vote_count.lte=1500&sort_by=vote_average.desc'
            },
            {
                group: '🎬 По темам и настроению',
                title: '📼 Классика 80-х и 90-х',
                subtitle: 'Легендарные фильмы 1980–1999',
                media: 'movie',
                url: 'discover/movie?primary_release_date.gte=1980-01-01&primary_release_date.lte=1999-12-31&vote_average.gte=7.3&vote_count.gte=800&sort_by=vote_average.desc'
            },
            {
                group: '🎬 По темам и настроению',
                title: '🌍 Документальное кино',
                subtitle: 'Лучшие документальные фильмы',
                media: 'movie',
                url: 'discover/movie?with_genres=99&vote_average.gte=7.4&vote_count.gte=150&sort_by=vote_average.desc'
            },

            // --- СТУДИИ И ПЛАТФОРМЫ ---
            {
                group: '🏆 Студии и платформы',
                title: '🎬 Студия A24',
                subtitle: 'Авторское кино и культовые хиты',
                media: 'movie',
                url: 'discover/movie?with_companies=41077&vote_count.gte=100&sort_by=popularity.desc'
            },
            {
                group: '🏆 Студии и платформы',
                title: '✨ Pixar',
                subtitle: 'Лучшие мультфильмы Pixar',
                media: 'movie',
                url: 'discover/movie?with_companies=3&vote_count.gte=200&sort_by=vote_average.desc'
            },
            {
                group: '🏆 Студии и платформы',
                title: '📺 Сериалы HBO',
                subtitle: 'Топовые сериалы HBO',
                media: 'tv',
                url: 'discover/tv?with_networks=49&vote_average.gte=7.3&vote_count.gte=150&sort_by=popularity.desc'
            },
            {
                group: '🏆 Студии и платформы',
                title: '🍏 Сериалы Apple TV+',
                subtitle: 'Высокобюджетные сериалы Apple',
                media: 'tv',
                url: 'discover/tv?with_networks=2552&vote_average.gte=7.0&vote_count.gte=80&sort_by=popularity.desc'
            }
        ];
    }

    var MOOD_PRESETS = [
        {
            title: '🛋️ Отключить мозг после работы',
            subtitle: 'Лёгкий экшен и комедия без груза',
            media: 'movie',
            url: 'discover/movie?with_genres=28,35&vote_average.gte=6.6&vote_count.gte=400&sort_by=popularity.desc'
        },
        {
            title: '🧠 Поломать голову',
            subtitle: 'Загадки, детективы и твисты',
            media: 'movie',
            url: 'discover/movie?with_genres=53,9648&vote_average.gte=7.3&vote_count.gte=500&sort_by=vote_average.desc'
        },
        {
            title: '🖥️ Красивая картинка для 4K ТВ',
            subtitle: 'Визуальные блокбастеры, Sci-Fi и природа',
            media: 'movie',
            url: 'discover/movie?with_genres=878,12&primary_release_date.gte=2015-01-01&vote_average.gte=7.0&vote_count.gte=800&sort_by=popularity.desc'
        },
        {
            title: '😱 Мурашки и саспенс',
            subtitle: 'Атмосферные хорроры с высоким рейтингом',
            media: 'movie',
            url: 'discover/movie?with_genres=27,53&vote_average.gte=6.7&vote_count.gte=400&sort_by=vote_average.desc'
        },
        {
            title: '🔥 Вдохновиться',
            subtitle: 'Сильные драмы, спорт и биографии',
            media: 'movie',
            url: 'discover/movie?with_genres=18&with_keywords=9672|6075&vote_average.gte=7.4&vote_count.gte=300&sort_by=vote_average.desc'
        }
    ];

    var ROULETTE_MODES = [
        {
            title: '🎲 Случайный хит (7.3+)',
            subtitle: 'Проверенный фильм с высоким рейтингом',
            media: 'movie',
            url: 'discover/movie?vote_average.gte=7.3&vote_count.gte=600&sort_by=popularity.desc'
        },
        {
            title: '🌋 Случайная катастрофа / выживание',
            subtitle: 'Напряжённый фильм-катастрофа',
            media: 'movie',
            url: 'discover/movie?with_keywords=10596|10685|10349&vote_average.gte=6.2&vote_count.gte=150&sort_by=popularity.desc'
        },
        {
            title: '🎌 Случайное аниме',
            subtitle: 'Высокооценённый аниме-сериал',
            media: 'tv',
            url: 'discover/tv?with_genres=16&with_origin_country=JP&vote_average.gte=7.5&vote_count.gte=100&sort_by=popularity.desc'
        },
        {
            title: '🫰 Случайная дорама',
            subtitle: 'Популярная корейская дорама',
            media: 'tv',
            url: 'discover/tv?with_origin_country=KR&without_genres=16&vote_average.gte=7.4&vote_count.gte=50&sort_by=popularity.desc'
        },
        {
            title: '😂 Случайная комедия',
            subtitle: 'Чтобы поднять настроение',
            media: 'movie',
            url: 'discover/movie?with_genres=35&vote_average.gte=6.8&vote_count.gte=400&sort_by=popularity.desc'
        },
        {
            title: '🚀 Случайная фантастика',
            subtitle: 'Sci-Fi и космос',
            media: 'movie',
            url: 'discover/movie?with_genres=878&vote_average.gte=6.8&vote_count.gte=400&sort_by=popularity.desc'
        },
        {
            title: '⏱️ Короткий фильм на вечер (до 95 мин)',
            subtitle: 'Быстрый и интересный вариант',
            media: 'movie',
            url: 'discover/movie?with_runtime.lte=95&with_runtime.gte=65&vote_average.gte=6.9&vote_count.gte=250&sort_by=popularity.desc'
        },
        {
            title: '⭐ Из моего Избранного / Позже',
            subtitle: 'Выбрать случайный из ваших закладок',
            from_favorite: true
        }
    ];

    // Состояние таймера сна, марафона и FPS
    var sleepTimerId = null;
    var sleepWarnId = null;
    var sleepEndAt = 0;
    var sessionPlayCount = 0;
    var fpsRafId = null;

    // =========================================================================
    // БАЗОВЫЕ ХЕЛПЕРЫ И ХРАНИЛИЩЕ
    // =========================================================================
    function getSetting(key) {
        return Lampa.Storage.get(key, DEFAULTS[key]);
    }

    function initStorageDefaults() {
        Object.keys(DEFAULTS).forEach(function (key) {
            if (Lampa.Storage.get(key, '__unset__') === '__unset__') {
                Lampa.Storage.set(key, DEFAULTS[key]);
            }
        });
    }

    function notify(text) {
        if (Lampa.Noty && Lampa.Noty.show) {
            Lampa.Noty.show(text);
        }
    }

    function isNightTime() {
        var h = new Date().getHours();
        return h >= 22 || h < 7;
    }

    function getBlacklist() {
        var list = Lampa.Storage.get(STORAGE_BLACKLIST, []);
        return Array.isArray(list) ? list : [];
    }

    function isBlacklisted(id) {
        return getBlacklist().indexOf(id) !== -1;
    }

    function toggleBlacklist(id, title) {
        var list = getBlacklist();
        var idx = list.indexOf(id);
        if (idx === -1) {
            list.push(id);
            Lampa.Storage.set(STORAGE_BLACKLIST, list);
            notify('🚫 «' + title + '» добавлен в Чёрный список');
        } else {
            list.splice(idx, 1);
            Lampa.Storage.set(STORAGE_BLACKLIST, list);
            notify('✅ «' + title + '» убран из Чёрного списка');
        }
    }

    function getFolders() {
        var data = Lampa.Storage.get(STORAGE_FOLDERS, null);
        if (!data || typeof data !== 'object') {
            data = {};
            DEFAULT_FOLDERS.forEach(function (name) {
                data[name] = [];
            });
            Lampa.Storage.set(STORAGE_FOLDERS, data);
        }
        return data;
    }

    function toggleMovieInFolder(folderName, movie) {
        var folders = getFolders();
        if (!folders[folderName]) folders[folderName] = [];
        var arr = folders[folderName];
        var foundIdx = -1;
        for (var i = 0; i < arr.length; i++) {
            if (arr[i].id === movie.id) {
                foundIdx = i;
                break;
            }
        }
        var title = movie.title || movie.name || 'Без названия';
        if (foundIdx === -1) {
            arr.push({
                id: movie.id,
                title: movie.title || '',
                name: movie.name || '',
                poster_path: movie.poster_path || '',
                backdrop_path: movie.backdrop_path || '',
                vote_average: movie.vote_average || 0,
                release_date: movie.release_date || '',
                first_air_date: movie.first_air_date || '',
                overview: movie.overview || '',
                media: movie.name && !movie.title ? 'tv' : 'movie'
            });
            Lampa.Storage.set(STORAGE_FOLDERS, folders);
            notify('📂 Добавлено в «' + folderName + '»: ' + title);
        } else {
            arr.splice(foundIdx, 1);
            Lampa.Storage.set(STORAGE_FOLDERS, folders);
            notify('🗑️ Убрано из «' + folderName + '»: ' + title);
        }
    }

    function getNotes() {
        var data = Lampa.Storage.get(STORAGE_NOTES, {});
        return (data && typeof data === 'object') ? data : {};
    }

    function setMovieNote(id, text) {
        var notes = getNotes();
        if (!text || !text.trim()) {
            delete notes[id];
        } else {
            notes[id] = text.trim();
        }
        Lampa.Storage.set(STORAGE_NOTES, notes);
    }

    function getStats() {
        var st = Lampa.Storage.get(STORAGE_STATS, null);
        if (!st || typeof st !== 'object') {
            st = { roulette: 0, battles: 0, blind: 0, tinder: 0, plays: 0, nightPlays: 0 };
        }
        return st;
    }

    function bumpStat(field) {
        var st = getStats();
        st[field] = (st[field] || 0) + 1;
        Lampa.Storage.set(STORAGE_STATS, st);
    }

    function fetchTmdb(endpoint, page, onSuccess, onError) {
        if (!Lampa.TMDB || !Lampa.TMDB.api || !Lampa.TMDB.key) {
            if (onError) onError('no_tmdb');
            return;
        }
        var network = new Lampa.Reguest();
        var lang = Lampa.Storage.get('language', 'ru');
        var sep = endpoint.indexOf('?') === -1 ? '?' : '&';
        var fullEndpoint = endpoint + sep + 'api_key=' + Lampa.TMDB.key() + '&language=' + lang;
        if (page) {
            fullEndpoint += '&page=' + page;
        }
        var apiUrl = Lampa.TMDB.api(fullEndpoint);

        network.silent(
            apiUrl,
            function (data) {
                if (onSuccess) onSuccess(data);
            },
            function (a, c) {
                if (window.console && console.error) {
                    console.error('Lampa Suite TMDB error:', a, c, apiUrl);
                }
                if (onError) onError(a, c);
            }
        );
    }

    function openCardDirectly(movie, methodOverride) {
        if (!movie || !movie.id) {
            notify('Не удалось открыть карточку');
            return;
        }
        var method = methodOverride || movie.media || (movie.name && !movie.title ? 'tv' : 'movie');
        Lampa.Activity.push({
            url: '',
            component: 'full',
            id: movie.id,
            method: method,
            card: movie,
            source: 'tmdb'
        });
    }

    function filterOutBlacklisted(list) {
        var bl = getBlacklist();
        if (!bl.length) return list;
        return list.filter(function (item) {
            return bl.indexOf(item.id) === -1;
        });
    }

    // =========================================================================
    // МОДУЛЬ 1: ИНТЕРФЕЙС, ТЕМЫ, ДИММЕР, ZEN, РЕДАКТОР МЕНЮ И FPS
    // =========================================================================
    function buildCss() {
        var css = [];

        // Базовые стили элементов плагина
        css.push('.lampa-suite-badge { display: inline-block; padding: 0.22em 0.65em; margin-right: 0.45em; margin-bottom: 0.35em; border-radius: 6px; font-size: 0.85em; font-weight: 600; vertical-align: middle; }');
        css.push('.lampa-suite-badge--time { background: rgba(255, 255, 255, 0.14); color: #fff; }');
        css.push('.lampa-suite-badge--top { background: linear-gradient(135deg, #f59e0b, #d97706); color: #000; }');
        css.push('.lampa-suite-badge--new { background: linear-gradient(135deg, #10b981, #059669); color: #fff; }');
        css.push('.lampa-suite-badge--status { background: rgba(59, 130, 246, 0.25); color: #93c5fd; border: 1px solid rgba(59, 130, 246, 0.45); }');
        css.push('.lampa-suite-badge--note { background: rgba(168, 85, 247, 0.25); color: #e9d5ff; border: 1px solid rgba(168, 85, 247, 0.45); }');
        css.push('.lampa-suite-sleep-active svg { color: #f59e0b !important; }');
        css.push('.lampa-suite-logo-img { max-height: 4.5em; max-width: 18em; object-fit: contain; display: block; margin-bottom: 0.4em; filter: drop-shadow(0 4px 12px rgba(0,0,0,0.65)); }');
        css.push('.lampa-suite-ambient { background: radial-gradient(circle at 20% 20%, rgba(59, 130, 246, 0.22), transparent 55%), radial-gradient(circle at 85% 30%, rgba(168, 85, 247, 0.18), transparent 55%) !important; }');

        // Антиспойлер для сериалов
        if (getSetting('suite_mod_card_info') && getSetting('suite_antispoiler')) {
            css.push('.full-episode__overview { filter: blur(6px); transition: filter 0.2s; }');
            css.push('.full-episode.focus .full-episode__overview, .full-episode:hover .full-episode__overview { filter: none; }');
            css.push('.full-episode__img img { filter: blur(8px); transition: filter 0.2s; }');
            css.push('.full-episode.focus .full-episode__img img { filter: none; }');
        }

        if (!getSetting('suite_mod_ui')) {
            return css.join('\n');
        }

        var autoNight = !!getSetting('suite_auto_night') && isNightTime();
        var theme = autoNight ? 'oled' : getSetting('suite_theme');
        var customAccent = (getSetting('suite_custom_accent') || '').trim();
        var accentKey = getSetting('suite_accent');
        var accent = (/^#[0-9a-fA-F]{3,6}$/.test(customAccent)) ? customAccent : (ACCENTS[accentKey] || '');
        var radius = getSetting('suite_radius');
        var focusStyle = getSetting('suite_focus_style');
        var fontScale = parseInt(getSetting('suite_font_scale'), 10) || 100;
        var glassUi = !!getSetting('suite_glass_ui');
        var zenMode = !!getSetting('suite_zen_mode');
        var hideCardMeta = !!getSetting('suite_hide_card_meta');
        var hideClock = !!getSetting('suite_hide_clock');
        var reduceMotion = !!getSetting('suite_reduce_motion');

        // Темы фона
        if (theme === 'oled') {
            css.push('body, .background, .settings__content, .selectbox__content, .modal__content { background-color: #000000 !important; }');
            css.push('.menu, .navigation-bar__body { background-color: #050505 !important; }');
        } else if (theme === 'graphite') {
            css.push('body, .background { background-color: #0d1117 !important; }');
            css.push('.settings__content, .selectbox__content, .modal__content { background-color: #161b22 !important; }');
            css.push('.menu, .navigation-bar__body { background-color: #0b0f14 !important; }');
        } else if (theme === 'midnight') {
            css.push('body, .background { background: linear-gradient(160deg, #0b1020 0%, #111827 55%, #090d16 100%) !important; }');
            css.push('.settings__content, .selectbox__content, .modal__content { background-color: #111827 !important; }');
        }

        // Glass UI
        if (glassUi) {
            css.push('.head, .menu, .settings__content, .selectbox__content, .modal__content { backdrop-filter: blur(14px) !important; -webkit-backdrop-filter: blur(14px) !important; }');
            css.push('.head { background: rgba(15, 18, 25, 0.65) !important; }');
            css.push('.menu { background: rgba(15, 18, 25, 0.72) !important; }');
        }

        // Скругление
        if (radius !== 'default') {
            var r = parseInt(radius, 10);
            if (!isNaN(r)) {
                css.push('.card__view, .card__img, .card__view::after, .card__promo { border-radius: ' + r + 'px !important; }');
                css.push('.full-start__button, .simple-button, .settings-param, .menu__item { border-radius: ' + Math.min(r, 14) + 'px !important; }');
            }
        }

        // Акцентный цвет
        if (accent) {
            var textColor = accent.toLowerCase() === '#ffffff' || accent.toLowerCase() === '#fff' ? '#000000' : '#ffffff';
            css.push('.card.focus .card__view::after, .card.hover .card__view::after { border-color: ' + accent + ' !important; }');
            css.push('.menu__item.focus, .menu__item.traverse, .menu__item.hover { background-color: ' + accent + ' !important; color: ' + textColor + ' !important; }');
            css.push('.settings-param.focus, .selectbox-item.focus, .simple-button.focus, .full-start__button.focus { background-color: ' + accent + ' !important; color: ' + textColor + ' !important; }');
            css.push('.head__action.focus, .head__action.hover { background-color: ' + accent + ' !important; color: ' + textColor + ' !important; }');
            css.push('.card__vote { border-left: 3px solid ' + accent + ' !important; }');
        }

        // Эффект фокуса
        if (focusStyle === 'glow') {
            var glowColor = accent || 'rgba(255, 255, 255, 0.55)';
            css.push('.card.focus .card__view, .card.hover .card__view { transform: scale(1.05); box-shadow: 0 10px 28px rgba(0, 0, 0, 0.55), 0 0 18px ' + glowColor + ' !important; transition: transform 0.2s ease, box-shadow 0.2s ease; }');
        } else if (focusStyle === 'zoom') {
            css.push('.card.focus .card__view, .card.hover .card__view { transform: scale(1.07); transition: transform 0.2s ease; }');
        } else if (focusStyle === 'minimal') {
            css.push('.card.focus .card__view, .card.hover .card__view { transform: none !important; box-shadow: none !important; }');
        }

        // Масштаб шрифта
        if (fontScale !== 100) {
            css.push('html { font-size: ' + fontScale + '% !important; }');
        }

        // Zen-режим (Чистый экран)
        if (zenMode) {
            css.push('.head__time, .head__markers, .notice--icon, .open--premium, .open--feed, .card__age, .card__type { display: none !important; }');
        }

        // Скрытие элементов
        if (hideCardMeta) {
            css.push('.card__vote, .card__age, .card__type, .card__quality { display: none !important; }');
        }
        if (hideClock) {
            css.push('.head__time { display: none !important; }');
        }

        // Редактор левого меню (скрытие стандартных пунктов)
        if (getSetting('suite_hide_menu_releases')) {
            css.push('.menu__item[data-action="relise"] { display: none !important; }');
        }
        if (getSetting('suite_hide_menu_person')) {
            css.push('.menu__item[data-action="person"], .menu__item[data-action="subscribes"] { display: none !important; }');
        }
        if (getSetting('suite_hide_menu_feed')) {
            css.push('.menu__item[data-action="feed"], .menu__item[data-action="mytorrents"] { display: none !important; }');
        }

        // Без анимаций
        if (reduceMotion) {
            css.push('*, *::before, *::after { animation-duration: 0.001ms !important; animation-iteration-count: 1 !important; transition-duration: 0.001ms !important; }');
        }

        // Произвольный пользовательский CSS
        var customCss = (getSetting('suite_custom_css') || '').trim();
        if (customCss) {
            css.push(customCss);
        }

        return css.join('\n');
    }

    function applyDimmer() {
        var dimmerEl = document.getElementById(DIMMER_ID);
        var enabled = !!getSetting('suite_mod_ui');
        var level = parseInt(getSetting('suite_dimmer'), 10) || 0;
        var autoNight = !!getSetting('suite_auto_night') && isNightTime();

        if (enabled && autoNight && level < 20) {
            level = 20;
        }

        if (!enabled || level <= 0) {
            if (dimmerEl && dimmerEl.parentNode) {
                dimmerEl.parentNode.removeChild(dimmerEl);
            }
            return;
        }

        if (!dimmerEl) {
            dimmerEl = document.createElement('div');
            dimmerEl.id = DIMMER_ID;
            dimmerEl.style.position = 'fixed';
            dimmerEl.style.top = '0';
            dimmerEl.style.left = '0';
            dimmerEl.style.width = '100%';
            dimmerEl.style.height = '100%';
            dimmerEl.style.pointerEvents = 'none';
            dimmerEl.style.zIndex = '99998';
            document.body.appendChild(dimmerEl);
        }
        dimmerEl.style.backgroundColor = 'rgba(0, 0, 0, ' + (level / 100) + ')';
    }

    function applyFpsCounter() {
        var el = document.getElementById(FPS_ID);
        var show = !!getSetting('suite_mod_tools') && !!getSetting('suite_show_fps');

        if (!show) {
            if (fpsRafId) {
                cancelAnimationFrame(fpsRafId);
                fpsRafId = null;
            }
            if (el && el.parentNode) el.parentNode.removeChild(el);
            return;
        }

        if (!el) {
            el = document.createElement('div');
            el.id = FPS_ID;
            el.style.position = 'fixed';
            el.style.bottom = '10px';
            el.style.right = '14px';
            el.style.padding = '3px 8px';
            el.style.borderRadius = '6px';
            el.style.background = 'rgba(0,0,0,0.65)';
            el.style.color = '#10b981';
            el.style.fontSize = '12px';
            el.style.fontFamily = 'monospace';
            el.style.zIndex = '99999';
            el.style.pointerEvents = 'none';
            el.textContent = 'FPS: --';
            document.body.appendChild(el);
        }

        if (fpsRafId) return;
        var frames = 0;
        var lastTime = Date.now();

        function loop() {
            frames++;
            var now = Date.now();
            if (now - lastTime >= 1000) {
                var fps = Math.round((frames * 1000) / (now - lastTime));
                el.textContent = 'FPS: ' + fps;
                el.style.color = fps >= 45 ? '#10b981' : (fps >= 25 ? '#f59e0b' : '#ef4444');
                frames = 0;
                lastTime = now;
            }
            fpsRafId = requestAnimationFrame(loop);
        }
        fpsRafId = requestAnimationFrame(loop);
    }

    function applyStyles() {
        var existing = document.getElementById(STYLE_ID);
        if (!existing) {
            existing = document.createElement('style');
            existing.id = STYLE_ID;
            existing.type = 'text/css';
            document.head.appendChild(existing);
        }
        existing.textContent = buildCss();
        applyDimmer();
        applyFpsCounter();
    }

    // =========================================================================
    // МОДУЛЬ 2: ПОДБОРКИ + АНИМЕ + ДОРАМЫ + СОРТИРОВКА + НАСТРОЕНИЕ + КОНСТРУКТОР
    // =========================================================================
    function replaceSortInUrl(url, media, sortMode) {
        var today = getTodayIso();
        var dateField = media === 'tv' ? 'first_air_date' : 'primary_release_date';
        var cleaned = url.replace(/([?&])sort_by=[^&]*/g, '$1').replace(/&&+/g, '&').replace(/\?&/, '?').replace(/[?&]$/, '');
        var sep = cleaned.indexOf('?') === -1 ? '?' : '&';

        if (sortMode === 'newest') {
            var extra = cleaned.indexOf(dateField + '.lte=') === -1 ? '&' + dateField + '.lte=' + today : '';
            return cleaned + sep + 'sort_by=' + dateField + '.desc' + extra;
        }
        if (sortMode === 'oldest') {
            var extraOld = cleaned.indexOf(dateField + '.gte=') === -1 ? '&' + dateField + '.gte=1950-01-01' : '';
            return cleaned + sep + 'sort_by=' + dateField + '.asc' + extraOld;
        }
        if (sortMode === 'rating') {
            return cleaned + sep + 'sort_by=vote_average.desc';
        }
        if (sortMode === 'popular') {
            return cleaned + sep + 'sort_by=popularity.desc';
        }
        return url;
    }

    function openCollectionWithSort(col, sortMode) {
        var finalUrl = sortMode === 'default' ? col.url : replaceSortInUrl(col.url, col.media || 'movie', sortMode);
        Lampa.Activity.push({
            url: finalUrl,
            title: col.title,
            component: 'category_full',
            source: 'tmdb',
            card_type: true,
            page: 1
        });
    }

    function askSortAndOpenCollection(col, backFn) {
        Lampa.Select.show({
            title: col.title + ' — Сортировка',
            items: [
                { title: '✨ По умолчанию (оптимально)', mode: 'default' },
                { title: '🆕 От новых к старым', mode: 'newest' },
                { title: '🕰️ От старых к новым', mode: 'oldest' },
                { title: '⭐ По рейтингу (высокий → низкий)', mode: 'rating' },
                { title: '🔥 По популярности', mode: 'popular' }
            ],
            onSelect: function (sel) {
                openCollectionWithSort(col, sel.mode);
            },
            onBack: function () {
                if (backFn) backFn();
                else Lampa.Controller.toggle('menu');
            }
        });
    }

    function openMoodPicker() {
        Lampa.Select.show({
            title: '🎭 Подбор по настроению',
            items: MOOD_PRESETS,
            onSelect: function (preset) {
                askSortAndOpenCollection(preset, openMoodPicker);
            },
            onBack: openCollectionsMenu
        });
    }

    function openCustomBuilder() {
        var cfg = { media: 'movie', country: '', genre: '', year: '', rating: '6.5', sort: 'popular' };

        function stepSort() {
            Lampa.Select.show({
                title: 'Конструктор (5/5): Сортировка',
                items: [
                    { title: '🆕 От новых к старым', val: 'newest' },
                    { title: '🔥 По популярности', val: 'popular' },
                    { title: '⭐ По рейтингу', val: 'rating' },
                    { title: '🕰️ От старых к новым', val: 'oldest' }
                ],
                onSelect: function (s) {
                    cfg.sort = s.val;
                    var params = ['vote_average.gte=' + cfg.rating, 'vote_count.gte=25'];
                    if (cfg.country) params.push('with_origin_country=' + cfg.country);
                    if (cfg.genre) params.push('with_genres=' + cfg.genre);
                    if (cfg.year) {
                        var df = cfg.media === 'tv' ? 'first_air_date' : 'primary_release_date';
                        params.push(df + '.gte=' + cfg.year + '-01-01');
                    }
                    var baseUrl = 'discover/' + cfg.media + '?' + params.join('&');
                    openCollectionWithSort({
                        title: '🛠️ Своя подборка',
                        media: cfg.media,
                        url: baseUrl
                    }, cfg.sort);
                },
                onBack: stepRating
            });
        }

        function stepRating() {
            Lampa.Select.show({
                title: 'Конструктор (4/5): Минимальный рейтинг',
                items: [
                    { title: 'Любой (5.0+)', val: '5.0' },
                    { title: 'Хорошие (6.5+)', val: '6.5' },
                    { title: 'Высокий (7.2+)', val: '7.2' },
                    { title: 'Только шедевры (7.8+)', val: '7.8' }
                ],
                onSelect: function (s) {
                    cfg.rating = s.val;
                    stepSort();
                },
                onBack: stepGenre
            });
        }

        function stepGenre() {
            var genres = cfg.media === 'tv'
                ? [
                    { title: 'Любой жанр', val: '' },
                    { title: 'Аниме / Анимация', val: '16' },
                    { title: 'Драма', val: '18' },
                    { title: 'Фантастика и Фэнтези', val: '10765' },
                    { title: 'Детектив / Криминал', val: '80,9648' },
                    { title: 'Комедия', val: '35' }
                ]
                : [
                    { title: 'Любой жанр', val: '' },
                    { title: 'Боевик', val: '28' },
                    { title: 'Фантастика', val: '878' },
                    { title: 'Триллер / Детектив', val: '53,9648' },
                    { title: 'Комедия', val: '35' },
                    { title: 'Ужасы', val: '27' },
                    { title: 'Драма', val: '18' },
                    { title: 'Анимация / Аниме', val: '16' }
                ];

            Lampa.Select.show({
                title: 'Конструктор (3/5): Жанр',
                items: genres,
                onSelect: function (s) {
                    cfg.genre = s.val;
                    stepRating();
                },
                onBack: stepCountry
            });
        }

        function stepCountry() {
            Lampa.Select.show({
                title: 'Конструктор (2/5): Страна',
                items: [
                    { title: 'Любая страна', val: '' },
                    { title: '🇺🇸 США', val: 'US' },
                    { title: '🇰🇷 Южная Корея', val: 'KR' },
                    { title: '🇯🇵 Япония', val: 'JP' },
                    { title: '🇨🇳 Китай', val: 'CN' },
                    { title: '🇬🇧 Великобритания', val: 'GB' },
                    { title: '🇫🇷 Франция', val: 'FR' },
                    { title: '🇪🇸 Испания', val: 'ES' },
                    { title: '❄️ Скандинавия', val: 'SE|NO|DK|FI' }
                ],
                onSelect: function (s) {
                    cfg.country = s.val;
                    stepGenre();
                },
                onBack: stepMedia
            });
        }

        function stepMedia() {
            Lampa.Select.show({
                title: 'Конструктор (1/5): Что ищем?',
                items: [
                    { title: '🎬 Фильмы', val: 'movie' },
                    { title: '📺 Сериалы / Аниме / Дорамы', val: 'tv' }
                ],
                onSelect: function (s) {
                    cfg.media = s.val;
                    stepCountry();
                },
                onBack: openCollectionsMenu
            });
        }

        stepMedia();
    }

    function openCollectionsMenu() {
        var allCols = getCollections();
        var groups = [];
        var groupMap = {};

        allCols.forEach(function (col) {
            if (!groupMap[col.group]) {
                groupMap[col.group] = [];
                groups.push(col.group);
            }
            groupMap[col.group].push(col);
        });

        var items = [
            { title: '🎭 Подбор по настроению (Mood Picker)', subtitle: 'Живые сценарии на вечер', special: 'mood' },
            { title: '🛠️ Конструктор своей подборки', subtitle: 'Страна + Жанр + Рейтинг + Сортировка', special: 'builder' }
        ];

        groups.forEach(function (g) {
            items.push({
                title: g,
                subtitle: 'Подборок: ' + groupMap[g].length,
                groupName: g
            });
        });

        Lampa.Select.show({
            title: 'Подборки (Lampa Suite)',
            items: items,
            onSelect: function (selected) {
                if (selected.special === 'mood') {
                    openMoodPicker();
                    return;
                }
                if (selected.special === 'builder') {
                    openCustomBuilder();
                    return;
                }
                var subItems = groupMap[selected.groupName].map(function (col) {
                    return {
                        title: col.title,
                        subtitle: col.subtitle,
                        collection: col
                    };
                });

                function showGroup() {
                    Lampa.Select.show({
                        title: selected.groupName,
                        items: subItems,
                        onSelect: function (selectedCol) {
                            askSortAndOpenCollection(selectedCol.collection, showGroup);
                        },
                        onBack: openCollectionsMenu
                    });
                }
                showGroup();
            },
            onBack: function () {
                Lampa.Controller.toggle('menu');
            }
        });
    }

    // =========================================================================
    // МОДУЛЬ 3: КИНО-РУЛЕТКА, ФИЛЬМ ДНЯ, СЛЕПОЙ ВЫБОР, ТИНДЕР И КИНО-БАТТЛ
    // =========================================================================
    function spinFromFavorites() {
        var fav = Lampa.Storage.get('favorite', {});
        var pool = [];

        if (fav && fav.card && fav.card.length) {
            var targetIds = [];
            if (fav.wath && fav.wath.length) targetIds = targetIds.concat(fav.wath);
            if (fav.book && fav.book.length) targetIds = targetIds.concat(fav.book);
            if (!targetIds.length && fav.like && fav.like.length) targetIds = targetIds.concat(fav.like);

            if (targetIds.length) {
                fav.card.forEach(function (c) {
                    if (targetIds.indexOf(c.id) !== -1) pool.push(c);
                });
            }
            if (!pool.length) pool = fav.card;
        }

        pool = filterOutBlacklisted(pool);
        if (!pool.length) {
            notify('В Избранном пока нет подходящих фильмов');
            return;
        }

        bumpStat('roulette');
        var picked = pool[Math.floor(Math.random() * pool.length)];
        notify('🎲 Выпал фильм: ' + (picked.title || picked.name));
        openCardDirectly(picked);
    }

    function spinRoulette(mode) {
        if (mode.from_favorite) {
            spinFromFavorites();
            return;
        }
        notify('🎲 Крутим рулетку...');
        var randomPage = Math.floor(Math.random() * 5) + 1;

        fetchTmdb(
            mode.url,
            randomPage,
            function (data) {
                var results = filterOutBlacklisted((data && data.results) ? data.results : []);
                if (!results.length) {
                    fetchTmdb(
                        mode.url,
                        1,
                        function (fb) {
                            var list = filterOutBlacklisted((fb && fb.results) ? fb.results : []);
                            if (!list.length) {
                                notify('Ничего не найдено, попробуйте другой режим');
                                return;
                            }
                            bumpStat('roulette');
                            var picked = list[Math.floor(Math.random() * list.length)];
                            notify('🎲 Выпал: ' + (picked.title || picked.name));
                            openCardDirectly(picked, mode.media);
                        },
                        function () {
                            notify('Ошибка TMDB (проверьте TMDB Proxy)');
                        }
                    );
                    return;
                }
                bumpStat('roulette');
                var picked = results[Math.floor(Math.random() * results.length)];
                notify('🎲 Выпал: ' + (picked.title || picked.name));
                openCardDirectly(picked, mode.media);
            },
            function () {
                notify('Ошибка подключения к TMDB');
            }
        );
    }

    function openMovieOfTheDay() {
        notify('🌟 Загружаем Фильм дня...');
        var d = new Date();
        var seed = d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate();
        var page = (seed % 5) + 1;

        fetchTmdb(
            'discover/movie?vote_average.gte=7.5&vote_count.gte=1200&sort_by=popularity.desc',
            page,
            function (data) {
                var list = (data && data.results) ? data.results : [];
                if (!list.length) {
                    notify('Не удалось загрузить Фильм дня');
                    return;
                }
                var idx = seed % list.length;
                var movie = list[idx];
                notify('🌟 Фильм дня: ' + (movie.title || movie.name));
                openCardDirectly(movie, 'movie');
            },
            function () {
                notify('Ошибка подключения к TMDB');
            }
        );
    }

    // --- СЛЕПОЙ ВЫБОР (BLIND DATE WITH A MOVIE) ---
    function openBlindDate() {
        notify('🙈 Готовим фильм вслепую...');
        var page = Math.floor(Math.random() * 6) + 1;

        fetchTmdb(
            'discover/movie?vote_average.gte=7.1&vote_count.gte=500&sort_by=popularity.desc',
            page,
            function (data) {
                var list = filterOutBlacklisted((data && data.results) ? data.results : []).filter(function (m) {
                    return m.overview && m.overview.length > 30;
                });
                if (!list.length) {
                    notify('Не удалось подобрать фильм, попробуйте снова');
                    return;
                }

                function showCandidate(idx) {
                    var m = list[idx % list.length];
                    var year = (m.release_date || '').slice(0, 4) || '????';
                    var rating = m.vote_average ? m.vote_average.toFixed(1) : '?';
                    var shortDesc = m.overview.length > 160 ? m.overview.slice(0, 157) + '...' : m.overview;

                    Lampa.Select.show({
                        title: '🙈 Слепой выбор (★ ' + rating + ' • ' + year + ')',
                        items: [
                            { title: '📖 Описание (без названия):', subtitle: shortDesc, noop: true },
                            { title: '🎁 Раскрыть и открыть фильм!', action: 'open' },
                            { title: '🔄 Показать другой вариант', action: 'next' }
                        ],
                        onSelect: function (sel) {
                            if (sel.action === 'open') {
                                bumpStat('blind');
                                notify('🎁 Это оказался: ' + (m.title || m.name));
                                openCardDirectly(m, 'movie');
                            } else if (sel.action === 'next') {
                                showCandidate(idx + 1);
                            } else {
                                showCandidate(idx);
                            }
                        },
                        onBack: function () {
                            Lampa.Controller.toggle('content');
                        }
                    });
                }

                showCandidate(Math.floor(Math.random() * list.length));
            },
            function () {
                notify('Ошибка подключения к TMDB');
            }
        );
    }

    // --- ВЫБИРАЕМ ВДВОЁМ (КИНО-ТИНДЕР) ---
    function openMovieTinder() {
        notify('💘 Загружаем раунд из 8 фильмов...');
        var page = Math.floor(Math.random() * 5) + 1;

        fetchTmdb(
            'discover/movie?vote_average.gte=7.0&vote_count.gte=500&sort_by=popularity.desc',
            page,
            function (data) {
                var raw = filterOutBlacklisted((data && data.results) ? data.results : []);
                if (raw.length < 4) {
                    notify('Мало фильмов для раунда, попробуйте ещё раз');
                    return;
                }
                // Перемешиваем и берём 8
                raw.sort(function () { return Math.random() - 0.5; });
                var deck = raw.slice(0, 8);
                var liked = [];

                function nextCard(i) {
                    if (i >= deck.length) {
                        bumpStat('tinder');
                        if (!liked.length) {
                            notify('Вы пропустили все фильмы — попробуйте новый раунд!');
                            return;
                        }
                        var resItems = liked.map(function (m) {
                            var yr = (m.release_date || '').slice(0, 4);
                            return {
                                title: '❤️ ' + (m.title || m.name) + (yr ? ' (' + yr + ')' : ''),
                                subtitle: '★ ' + (m.vote_average ? m.vote_average.toFixed(1) : '?') + ' — ' + (m.overview || '').slice(0, 80),
                                movie: m
                            };
                        });
                        Lampa.Select.show({
                            title: '💘 Ваши совпадения (' + liked.length + ')',
                            items: resItems,
                            onSelect: function (sel) {
                                openCardDirectly(sel.movie, 'movie');
                            },
                            onBack: function () {
                                Lampa.Controller.toggle('content');
                            }
                        });
                        return;
                    }

                    var m = deck[i];
                    var yr = (m.release_date || '').slice(0, 4);
                    var rate = m.vote_average ? m.vote_average.toFixed(1) : '?';

                    Lampa.Select.show({
                        title: '💘 Раунд ' + (i + 1) + '/' + deck.length + ': ' + (m.title || m.name),
                        items: [
                            { title: 'ℹ️ ' + (yr || '') + ' • ★ ' + rate, subtitle: (m.overview || 'Без описания').slice(0, 140), noop: true },
                            { title: '👍 Хочу посмотреть!', act: 'yes' },
                            { title: '👎 Мимо, следующий', act: 'no' }
                        ],
                        onSelect: function (sel) {
                            if (sel.act === 'yes') {
                                liked.push(m);
                                nextCard(i + 1);
                            } else if (sel.act === 'no') {
                                nextCard(i + 1);
                            } else {
                                nextCard(i);
                            }
                        },
                        onBack: function () {
                            Lampa.Controller.toggle('content');
                        }
                    });
                }

                nextCard(0);
            },
            function () {
                notify('Ошибка подключения к TMDB');
            }
        );
    }

    // --- КИНО-БАТТЛ (ТУРНИР НА ВЫБЫВАНИЕ 8 ФИЛЬМОВ) ---
    function openMovieBattle() {
        notify('🏆 Формируем турнирную сетку (8 фильмов)...');
        var page = Math.floor(Math.random() * 5) + 1;

        fetchTmdb(
            'discover/movie?vote_average.gte=7.2&vote_count.gte=700&sort_by=popularity.desc',
            page,
            function (data) {
                var raw = filterOutBlacklisted((data && data.results) ? data.results : []);
                if (raw.length < 8) {
                    notify('Недостаточно фильмов для турнира');
                    return;
                }
                raw.sort(function () { return Math.random() - 0.5; });
                var currentRound = raw.slice(0, 8);
                var nextRound = [];
                var pairIndex = 0;

                function roundLabel(count) {
                    if (count === 8) return '1/4 финала';
                    if (count === 4) return 'Полуфинал';
                    if (count === 2) return '🏆 ФИНАЛ';
                    return 'Раунд';
                }

                function playMatch() {
                    if (currentRound.length === 1) {
                        bumpStat('battles');
                        var champ = currentRound[0];
                        notify('🏆 Чемпион вечера: ' + (champ.title || champ.name) + '!');
                        openCardDirectly(champ, 'movie');
                        return;
                    }

                    var a = currentRound[pairIndex * 2];
                    var b = currentRound[pairIndex * 2 + 1];
                    var label = roundLabel(currentRound.length);
                    var matchNum = (pairIndex + 1) + '/' + (currentRound.length / 2);

                    function fmt(m) {
                        var yr = (m.release_date || '').slice(0, 4);
                        var r = m.vote_average ? m.vote_average.toFixed(1) : '?';
                        return (m.title || m.name) + (yr ? ' (' + yr + ')' : '') + ' • ★ ' + r;
                    }

                    Lampa.Select.show({
                        title: '🏆 ' + label + ' — Матч ' + matchNum,
                        items: [
                            { title: '🅰️ ' + fmt(a), subtitle: (a.overview || '').slice(0, 110), winner: a },
                            { title: '🅱️ ' + fmt(b), subtitle: (b.overview || '').slice(0, 110), winner: b }
                        ],
                        onSelect: function (sel) {
                            nextRound.push(sel.winner);
                            pairIndex++;
                            if (pairIndex * 2 >= currentRound.length) {
                                currentRound = nextRound;
                                nextRound = [];
                                pairIndex = 0;
                            }
                            playMatch();
                        },
                        onBack: function () {
                            Lampa.Controller.toggle('content');
                        }
                    });
                }

                playMatch();
            },
            function () {
                notify('Ошибка подключения к TMDB');
            }
        );
    }

    function openGamesHub() {
        Lampa.Select.show({
            title: '🎲 Кино-рулетка и Игры',
            items: [
                { title: '🌟 Фильм дня', subtitle: 'Ежедневная топовая рекомендация', act: 'day' },
                { title: '🎲 Кино-рулетка (по жанрам и Избранному)', subtitle: 'Мгновенный случайный фильм', act: 'roulette' },
                { title: '🏆 Кино-Баттл (Турнир 8 фильмов)', subtitle: 'Сетка 1-на-1 до чемпиона вечера', act: 'battle' },
                { title: '💘 Выбираем вдвоём (Кино-Тиндер)', subtitle: '8 карточек «👍 Да / 👎 Мимо»', act: 'tinder' },
                { title: '🙈 Слепой выбор (Blind Date)', subtitle: 'Выбор по описанию без названия и постера', act: 'blind' }
            ],
            onSelect: function (sel) {
                if (sel.act === 'day') openMovieOfTheDay();
                else if (sel.act === 'battle') openMovieBattle();
                else if (sel.act === 'tinder') openMovieTinder();
                else if (sel.act === 'blind') openBlindDate();
                else if (sel.act === 'roulette') {
                    Lampa.Select.show({
                        title: '🎲 Выберите режим рулетки',
                        items: ROULETTE_MODES,
                        onSelect: spinRoulette,
                        onBack: openGamesHub
                    });
                }
            },
            onBack: function () {
                Lampa.Controller.toggle('menu');
            }
        });
    }

    // =========================================================================
    // МОДУЛЬ 4: УМНАЯ КАРТОЧКА 2.0 (ЛОГОТИПЫ, КОМПАС, ПАПКИ, ЗАМЕТКИ, QR)
    // =========================================================================
    function formatFinishTime(runtimeMinutes) {
        if (!runtimeMinutes || runtimeMinutes <= 0) return '';
        var end = new Date(Date.now() + runtimeMinutes * 60000);
        var hh = end.getHours();
        var mm = end.getMinutes();
        return (hh < 10 ? '0' : '') + hh + ':' + (mm < 10 ? '0' : '') + mm;
    }

    function translateStatus(status) {
        var map = {
            'Returning Series': 'Идёт',
            'Ended': 'Завершён',
            'Canceled': 'Отменён',
            'In Production': 'В производстве',
            'Planned': 'Запланирован',
            'Pilot': 'Пилот'
        };
        return map[status] || '';
    }

    function openFranchiseCollection(collectionId, collectionName) {
        notify('🎬 Загружаем все части франшизы...');
        fetchTmdb(
            'collection/' + collectionId,
            null,
            function (data) {
                var parts = (data && data.parts) ? data.parts : [];
                if (!parts.length) {
                    notify('Части коллекции не найдены');
                    return;
                }
                parts.sort(function (a, b) {
                    return (a.release_date || '9999').localeCompare(b.release_date || '9999');
                });
                var items = parts.map(function (p, idx) {
                    var yr = (p.release_date || '').slice(0, 4) || 'Скоро';
                    var r = p.vote_average ? ' • ★ ' + p.vote_average.toFixed(1) : '';
                    return {
                        title: (idx + 1) + '. ' + (p.title || p.original_title) + ' (' + yr + ')' + r,
                        subtitle: (p.overview || '').slice(0, 90),
                        movie: p
                    };
                });
                Lampa.Select.show({
                    title: '🎬 Киномарафон: ' + collectionName,
                    items: items,
                    onSelect: function (sel) {
                        openCardDirectly(sel.movie, 'movie');
                    },
                    onBack: function () {
                        Lampa.Controller.toggle('content');
                    }
                });
            },
            function () {
                notify('Не удалось загрузить франшизу');
            }
        );
    }

    function openMovieCompass(movie, isTv) {
        var items = [];
        if (movie.belongs_to_collection && movie.belongs_to_collection.id) {
            items.push({
                title: '🎬 Все части франшизы («Киномарафон»)',
                subtitle: movie.belongs_to_collection.name,
                act: 'franchise'
            });
        }
        items.push({
            title: '🎯 Похожие по-настоящему (Рекомендации)',
            subtitle: 'Умный список рекомендаций TMDB',
            act: 'recs'
        });
        items.push({
            title: '🎥 Лучшее от режиссёра / создателя',
            subtitle: 'Все работы автора по рейтингу',
            act: 'director'
        });

        Lampa.Select.show({
            title: '🧭 Кино-компас',
            items: items,
            onSelect: function (sel) {
                if (sel.act === 'franchise') {
                    openFranchiseCollection(movie.belongs_to_collection.id, movie.belongs_to_collection.name);
                } else if (sel.act === 'recs') {
                    Lampa.Activity.push({
                        url: (isTv ? 'tv/' : 'movie/') + movie.id + '/recommendations',
                        title: 'Похожие на: ' + (movie.title || movie.name),
                        component: 'category_full',
                        source: 'tmdb',
                        card_type: true,
                        page: 1
                    });
                } else if (sel.act === 'director') {
                    fetchTmdb(
                        (isTv ? 'tv/' : 'movie/') + movie.id + '/credits',
                        null,
                        function (cred) {
                            var crew = (cred && cred.crew) ? cred.crew : [];
                            var director = null;
                            for (var i = 0; i < crew.length; i++) {
                                if (crew[i].job === 'Director' || crew[i].job === 'Executive Producer') {
                                    director = crew[i];
                                    if (crew[i].job === 'Director') break;
                                }
                            }
                            if (!director) {
                                notify('Режиссёр не найден в TMDB');
                                return;
                            }
                            Lampa.Activity.push({
                                url: 'discover/movie?with_crew=' + director.id + '&sort_by=vote_average.desc&vote_count.gte=50',
                                title: '🎥 Режиссёр: ' + director.name,
                                component: 'category_full',
                                source: 'tmdb',
                                card_type: true,
                                page: 1
                            });
                        },
                        function () {
                            notify('Ошибка загрузки съёмочной группы');
                        }
                    );
                }
            },
            onBack: function () {
                Lampa.Controller.toggle('content');
            }
        });
    }

    function openQrModal(movie, isTv) {
        var url = 'https://www.themoviedb.org/' + (isTv ? 'tv/' : 'movie/') + movie.id;
        var qrImg = 'https://api.qrserver.com/v1/create-qr-code/?size=240x240&data=' + encodeURIComponent(url);
        var title = movie.title || movie.name || 'Фильм';

        var html = $(
            '<div style="text-align:center; padding: 1em;">' +
                '<div style="margin-bottom: 1em; font-size: 1.1em;">Отсканируйте камерой телефона, чтобы открыть «' + title + '» или отправить другу:</div>' +
                '<img src="' + qrImg + '" style="width:220px; height:220px; border-radius:12px; background:#fff; padding:10px;" />' +
                '<div style="margin-top: 0.8em; font-size: 0.85em; opacity: 0.7;">' + url + '</div>' +
            '</div>'
        );

        if (Lampa.Modal && Lampa.Modal.open) {
            Lampa.Modal.open({
                title: '📱 QR-код фильма',
                html: html,
                size: 'small',
                onBack: function () {
                    Lampa.Modal.close();
                    Lampa.Controller.toggle('content');
                }
            });
        } else {
            notify(url);
        }
    }

    function openCardSuiteMenu(movie, render) {
        var isTv = !!(movie.name && !movie.title);
        var title = movie.title || movie.name || 'Без названия';
        var blText = isBlacklisted(movie.id) ? '✅ Убрать из Чёрного списка' : '🚫 В Чёрный список (Не предлагать)';
        var existingNote = getNotes()[movie.id] || '';

        Lampa.Select.show({
            title: '⚡ Lampa Suite — ' + title,
            items: [
                { title: '🧭 Кино-компас (Франшиза, Режиссёр, Похожие)', act: 'compass' },
                { title: '📂 Добавить / убрать в Мои папки', act: 'folders' },
                { title: '📝 Личная заметка', subtitle: existingNote ? 'Текущая: ' + existingNote : 'Добавить пометку к фильму', act: 'note' },
                { title: blText, act: 'blacklist' },
                { title: '📱 QR-код для телефона', subtitle: 'Открыть на телефоне или скинуть другу', act: 'qr' }
            ],
            onSelect: function (sel) {
                if (sel.act === 'compass') {
                    openMovieCompass(movie, isTv);
                } else if (sel.act === 'folders') {
                    var folders = getFolders();
                    var fItems = Object.keys(folders).map(function (fName) {
                        var has = folders[fName].some(function (c) { return c.id === movie.id; });
                        return {
                            title: (has ? '✅ ' : '➕ ') + fName,
                            subtitle: 'Фильмов в папке: ' + folders[fName].length,
                            fName: fName
                        };
                    });
                    Lampa.Select.show({
                        title: '📂 Выберите папку',
                        items: fItems,
                        onSelect: function (fs) {
                            toggleMovieInFolder(fs.fName, movie);
                        },
                        onBack: function () {
                            openCardSuiteMenu(movie, render);
                        }
                    });
                } else if (sel.act === 'note') {
                    if (Lampa.Input && Lampa.Input.edit) {
                        Lampa.Input.edit({
                            title: 'Личная заметка к фильму',
                            value: existingNote,
                            free: true,
                            nosave: true
                        }, function (newVal) {
                            setMovieNote(movie.id, newVal);
                            notify(newVal ? '📝 Заметка сохранена' : '🗑️ Заметка удалена');
                            renderCardBadges(movie, render);
                        });
                    } else {
                        notify('Ввод текста недоступен в этой версии Lampa');
                    }
                } else if (sel.act === 'blacklist') {
                    toggleBlacklist(movie.id, title);
                } else if (sel.act === 'qr') {
                    openQrModal(movie, isTv);
                }
            },
            onBack: function () {
                Lampa.Controller.toggle('content');
            }
        });
    }

    function renderCardBadges(movie, render) {
        if (!render || !render.length) return;
        render.find('.lampa-suite-card-bar').remove();

        var badges = [];

        if (getSetting('suite_show_finish_time')) {
            var runtime = movie.runtime || (movie.episode_run_time && movie.episode_run_time[0]) || 0;
            if (runtime > 0) {
                var finishStr = formatFinishTime(runtime);
                var label = movie.runtime ? 'Закончится в ' + finishStr : 'Серия до ' + finishStr;
                badges.push('<span class="lampa-suite-badge lampa-suite-badge--time">⏱ ' + label + '</span>');
            }
        }

        if (getSetting('suite_show_smart_badges')) {
            if (movie.vote_average && movie.vote_average >= 8.0) {
                badges.push('<span class="lampa-suite-badge lampa-suite-badge--top">★ ТОП ' + movie.vote_average.toFixed(1) + '</span>');
            }
            var relYear = parseInt((movie.release_date || movie.first_air_date || '').slice(0, 4), 10);
            if (relYear && relYear >= getCurrentYear()) {
                badges.push('<span class="lampa-suite-badge lampa-suite-badge--new">НОВИНКА</span>');
            }
            if (movie.status) {
                var ruStatus = translateStatus(movie.status);
                if (ruStatus) {
                    badges.push('<span class="lampa-suite-badge lampa-suite-badge--status">' + ruStatus + '</span>');
                }
            }
        }

        var note = getNotes()[movie.id];
        if (note) {
            badges.push('<span class="lampa-suite-badge lampa-suite-badge--note">📝 ' + note + '</span>');
        }

        if (!badges.length) return;

        var barHtml = '<div class="lampa-suite-card-bar" style="margin-top: 0.6em; margin-bottom: 0.4em;">' + badges.join('') + '</div>';
        var target = render.find('.full-start-new__details, .full-start__details').first();
        if (target.length) {
            target.after(barHtml);
        }
    }

    function loadCardLogo(movie, render) {
        if (!getSetting('suite_show_logos')) return;
        var isTv = !!(movie.name && !movie.title);
        var endpoint = (isTv ? 'tv/' : 'movie/') + movie.id + '/images?include_image_language=ru,en,null';

        fetchTmdb(endpoint, null, function (data) {
            var logos = (data && data.logos) ? data.logos : [];
            if (!logos.length) return;
            var picked = null;
            for (var i = 0; i < logos.length; i++) {
                if (logos[i].iso_639_1 === 'ru') { picked = logos[i]; break; }
            }
            if (!picked) {
                for (var j = 0; j < logos.length; j++) {
                    if (logos[j].iso_639_1 === 'en') { picked = logos[j]; break; }
                }
            }
            if (!picked) picked = logos[0];
            if (!picked || !picked.file_path) return;

            var imgUrl = Lampa.TMDB.image('t/p/w500' + picked.file_path);
            var titleEl = render.find('.full-start-new__title, .full-start__title').first();
            if (titleEl.length && !titleEl.find('.lampa-suite-logo-img').length) {
                titleEl.html('<img class="lampa-suite-logo-img" src="' + imgUrl + '" alt="" />');
            }
        });
    }

    function initCardEnhancer() {
        Lampa.Listener.follow('full', function (e) {
            if (e.type !== 'complite' && e.type !== 'complete') return;
            if (!getSetting('suite_mod_card_info')) return;
            if (!e.data || !e.data.movie || !e.object || !e.object.activity) return;

            var movie = e.data.movie;
            var render = e.object.activity.render();
            if (!render || !render.length) return;

            // Бейджи + время окончания + заметка
            renderCardBadges(movie, render);

            // Логотип вместо текстового заголовка
            loadCardLogo(movie, render);

            // Ambient-подсветка карточки
            if (getSetting('suite_ambient_card')) {
                render.find('.full-start-new__body, .full-start__body').addClass('lampa-suite-ambient');
            }

            // Кнопка Lampa Suite в карточке фильма
            var btnContainer = render.find('.full-start-new__buttons, .full-start__buttons').first();
            if (btnContainer.length && !btnContainer.find('.lampa-suite-card-btn').length) {
                var suiteBtn = $(
                    '<div class="full-start__button selector lampa-suite-card-btn">' +
                        '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
                            '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>' +
                        '</svg>' +
                        '<span>Suite</span>' +
                    '</div>'
                );
                suiteBtn.on('hover:enter', function () {
                    openCardSuiteMenu(movie, render);
                });
                btnContainer.append(suiteBtn);
            }
        });
    }

    // =========================================================================
    // МОДУЛЬ 5: МОИ ПАПКИ, КАЛЕНДАРЬ СЕРИЙ + РАДАР, СТАТИСТИКА И АЧИВКИ
    // =========================================================================
    function openMyFoldersMenu() {
        var folders = getFolders();
        var items = Object.keys(folders).map(function (name) {
            return {
                title: '📂 ' + name,
                subtitle: 'Фильмов: ' + folders[name].length,
                fName: name
            };
        });

        Lampa.Select.show({
            title: '📂 Мои папки (Lampa Suite)',
            items: items,
            onSelect: function (sel) {
                var list = folders[sel.fName] || [];
                if (!list.length) {
                    notify('Папка «' + sel.fName + '» пока пуста. Добавляйте фильмы через кнопку Suite в карточке.');
                    return;
                }
                var mItems = list.map(function (m) {
                    var yr = (m.release_date || m.first_air_date || '').slice(0, 4);
                    return {
                        title: (m.title || m.name) + (yr ? ' (' + yr + ')' : ''),
                        subtitle: '★ ' + (m.vote_average ? m.vote_average.toFixed(1) : '?'),
                        movie: m
                    };
                });
                Lampa.Select.show({
                    title: '📂 ' + sel.fName,
                    items: mItems,
                    onSelect: function (ms) {
                        openCardDirectly(ms.movie);
                    },
                    onBack: openMyFoldersMenu
                });
            },
            onBack: function () {
                Lampa.Controller.toggle('menu');
            }
        });
    }

    function openSeriesCalendar(silentRadar) {
        var fav = Lampa.Storage.get('favorite', {});
        var cards = (fav && fav.card) ? fav.card : [];
        var tvList = cards.filter(function (c) {
            return !!(c.name && !c.title) || c.first_air_date;
        }).slice(0, 12);

        if (!tvList.length) {
            if (!silentRadar) notify('В Избранном нет сериалов для календаря');
            return;
        }

        if (!silentRadar) notify('📅 Проверяем даты выхода серий (' + tvList.length + ' сериалов)...');

        var upcoming = [];
        var doneCount = 0;
        var today = getTodayIso();

        tvList.forEach(function (tv) {
            fetchTmdb(
                'tv/' + tv.id,
                null,
                function (info) {
                    if (info && info.next_episode_to_air && info.next_episode_to_air.air_date) {
                        upcoming.push({
                            tv: info,
                            ep: info.next_episode_to_air,
                            date: info.next_episode_to_air.air_date
                        });
                    }
                    finishOne();
                },
                function () {
                    finishOne();
                }
            );
        });

        function finishOne() {
            doneCount++;
            if (doneCount < tvList.length) return;

            upcoming.sort(function (a, b) {
                return a.date.localeCompare(b.date);
            });

            if (silentRadar) {
                var todayShows = upcoming.filter(function (u) { return u.date === today; });
                if (todayShows.length) {
                    notify('📡 Радар: сегодня выходит новая серия «' + todayShows[0].tv.name + '»!');
                }
                return;
            }

            if (!upcoming.length) {
                notify('Ближайших анонсированных серий по вашему Избранному нет');
                return;
            }

            var items = upcoming.map(function (u) {
                var tag = u.date === today ? '🔥 СЕГОДНЯ' : u.date;
                return {
                    title: tag + ' — ' + u.tv.name,
                    subtitle: 'S' + u.ep.season_number + 'E' + u.ep.episode_number + (u.ep.name ? ': ' + u.ep.name : ''),
                    tv: u.tv
                };
            });

            Lampa.Select.show({
                title: '📅 Календарь выхода серий',
                items: items,
                onSelect: function (sel) {
                    openCardDirectly(sel.tv, 'tv');
                },
                onBack: function () {
                    Lampa.Controller.toggle('content');
                }
            });
        }
    }

    function openStatsAndAchievements() {
        var st = getStats();
        var fav = Lampa.Storage.get('favorite', {});
        var favCount = (fav && fav.card) ? fav.card.length : 0;
        var blCount = getBlacklist().length;
        var notesCount = Object.keys(getNotes()).length;
        var score = favCount + (st.plays || 0) * 2 + (st.roulette || 0) + (st.battles || 0) * 3;

        var rank = '🎬 Зритель';
        if (score >= 150) rank = '👑 Легенда Кинотеатра';
        else if (score >= 70) rank = '🏆 Главный Киноман';
        else if (score >= 25) rank = '🍿 Ценитель Кино';

        var achievements = [];
        if (favCount >= 10) achievements.push('✅ Коллекционер (10+ в Избранном)');
        if ((st.roulette || 0) >= 3) achievements.push('✅ Игрок удачи (3+ запуска рулетки)');
        if ((st.battles || 0) >= 1) achievements.push('✅ Судья Кино-Баттла (проведён турнир)');
        if ((st.blind || 0) >= 1) achievements.push('✅ Любитель интриги (Слепой выбор)');
        if ((st.nightPlays || 0) >= 1) achievements.push('✅ Ночной совёнок (просмотр ночью)');
        if (!achievements.length) achievements.push('🔒 Пока нет — покрутите рулетку или проведите Кино-Баттл!');

        var items = [
            { title: 'Ранг: ' + rank, subtitle: 'Очков активности: ' + score, noop: true },
            { title: '⭐ В Избранном: ' + favCount, subtitle: 'Заметок: ' + notesCount + ' • В Чёрном списке: ' + blCount, noop: true },
            { title: '🎲 Активность Suite', subtitle: 'Рулетка: ' + (st.roulette || 0) + ' • Баттлы: ' + (st.battles || 0) + ' • Тиндер: ' + (st.tinder || 0) + ' • Слепой выбор: ' + (st.blind || 0), noop: true }
        ];
        achievements.forEach(function (a) {
            items.push({ title: a, noop: true });
        });

        Lampa.Select.show({
            title: '🏅 Кино-статистика и Ачивки',
            items: items,
            onSelect: function () {
                Lampa.Controller.toggle('content');
            },
            onBack: function () {
                Lampa.Controller.toggle('content');
            }
        });
    }

    // =========================================================================
    // МОДУЛЬ 6: ТАЙМЕР СНА, КОНТРОЛЬ МАРАФОНА, БЭКАП И ⚡ QUICK HUB
    // =========================================================================
    function updateSleepIconState() {
        var btn = $('.lampa-suite-sleep-btn');
        if (!btn.length) return;
        if (sleepTimerId) btn.addClass('lampa-suite-sleep-active');
        else btn.removeClass('lampa-suite-sleep-active');
    }

    function cancelSleepTimer(silent) {
        if (sleepTimerId) { clearTimeout(sleepTimerId); sleepTimerId = null; }
        if (sleepWarnId) { clearTimeout(sleepWarnId); sleepWarnId = null; }
        sleepEndAt = 0;
        updateSleepIconState();
        if (!silent) notify('🌙 Таймер сна отключён');
    }

    function startSleepTimer(minutes) {
        cancelSleepTimer(true);
        var ms = minutes * 60000;
        sleepEndAt = Date.now() + ms;

        if (minutes > 1) {
            sleepWarnId = setTimeout(function () {
                notify('🌙 Таймер сна: пауза через 1 минуту');
            }, ms - 60000);
        }

        sleepTimerId = setTimeout(function () {
            sleepTimerId = null;
            sleepWarnId = null;
            sleepEndAt = 0;
            updateSleepIconState();
            try {
                var videos = document.querySelectorAll('video');
                for (var i = 0; i < videos.length; i++) videos[i].pause();
                if (Lampa.Player && Lampa.Player.close) Lampa.Player.close();
            } catch (err) {}
            notify('🌙 Таймер сна сработал. Спокойной ночи!');
        }, ms);

        updateSleepIconState();
        notify('🌙 Таймер сна установлен на ' + minutes + ' мин.');
    }

    function openSleepTimerMenu() {
        var statusSubtitle = '';
        if (sleepTimerId && sleepEndAt > Date.now()) {
            var minsLeft = Math.max(1, Math.ceil((sleepEndAt - Date.now()) / 60000));
            statusSubtitle = 'Осталось примерно ' + minsLeft + ' мин.';
        }

        var items = [
            { title: '15 минут', minutes: 15 },
            { title: '30 минут', minutes: 30 },
            { title: '45 минут', minutes: 45 },
            { title: '60 минут (1 час)', minutes: 60 },
            { title: '90 минут (1.5 часа)', minutes: 90 }
        ];
        if (sleepTimerId) {
            items.unshift({ title: '❌ Отключить таймер сна', subtitle: statusSubtitle, cancel: true });
        }

        Lampa.Select.show({
            title: '🌙 Таймер сна',
            items: items,
            onSelect: function (item) {
                if (item.cancel) cancelSleepTimer(false);
                else startSleepTimer(item.minutes);
            },
            onBack: function () {
                Lampa.Controller.toggle('content');
            }
        });
    }

    function initBingeGuard() {
        if (!Lampa.Player || !Lampa.Player.listener) return;
        Lampa.Player.listener.follow('start', function () {
            bumpStat('plays');
            if (isNightTime()) bumpStat('nightPlays');

            if (!getSetting('suite_mod_tools')) return;
            var limit = parseInt(getSetting('suite_binge_limit'), 10) || 0;
            if (limit <= 0) return;

            sessionPlayCount++;
            if (sessionPlayCount > limit) {
                notify('🛑 Контроль марафона: вы уже запустили ' + sessionPlayCount + ' видео за вечер! Не забудьте про сон.');
            }
        });
    }

    function exportBackup() {
        var payload = {
            version: PLUGIN_VERSION,
            settings: {},
            blacklist: getBlacklist(),
            folders: getFolders(),
            notes: getNotes()
        };
        Object.keys(DEFAULTS).forEach(function (k) {
            payload.settings[k] = getSetting(k);
        });
        var json = JSON.stringify(payload);
        if (Lampa.Input && Lampa.Input.edit) {
            Lampa.Input.edit({
                title: 'Экспорт бэкапа (скопируйте текст JSON)',
                value: json,
                free: true,
                nosave: true
            }, function () {});
        } else {
            notify('Экспорт доступен только с полем ввода');
        }
    }

    function importBackup() {
        if (!Lampa.Input || !Lampa.Input.edit) return;
        Lampa.Input.edit({
            title: 'Импорт бэкапа (вставьте JSON)',
            value: '',
            free: true,
            nosave: true
        }, function (raw) {
            if (!raw || !raw.trim()) return;
            try {
                var parsed = JSON.parse(raw.trim());
                if (parsed.settings) {
                    Object.keys(parsed.settings).forEach(function (k) {
                        if (DEFAULTS.hasOwnProperty(k)) Lampa.Storage.set(k, parsed.settings[k]);
                    });
                }
                if (Array.isArray(parsed.blacklist)) Lampa.Storage.set(STORAGE_BLACKLIST, parsed.blacklist);
                if (parsed.folders && typeof parsed.folders === 'object') Lampa.Storage.set(STORAGE_FOLDERS, parsed.folders);
                if (parsed.notes && typeof parsed.notes === 'object') Lampa.Storage.set(STORAGE_NOTES, parsed.notes);
                applyStyles();
                syncMenuAndHeader();
                notify('✅ Бэкап Lampa Suite успешно импортирован!');
            } catch (e) {
                notify('❌ Ошибка JSON — проверьте формат бэкапа');
            }
        });
    }

    function openQuickHub() {
        var isOled = getSetting('suite_theme') === 'oled';
        var isZen = !!getSetting('suite_zen_mode');

        Lampa.Select.show({
            title: '⚡ Quick Hub — Lampa Suite v' + PLUGIN_VERSION,
            items: [
                { title: '🌟 Фильм дня', subtitle: 'Топовая рекомендация на сегодня', act: 'day' },
                { title: '🎲 Кино-рулетка и Игры (Баттл, Тиндер, Слепой)', subtitle: 'Выбрать фильм на вечер', act: 'games' },
                { title: '🎬 Подборки (Аниме, Дорамы, Катастрофы, Страны)', subtitle: 'Каталоги с сортировкой', act: 'cols' },
                { title: '🌙 Таймер сна', subtitle: sleepTimerId ? 'Таймер активен' : 'Автостоп плеера', act: 'sleep' },
                { title: isOled ? '☀️ Тема: Вернуть стандартную' : '🖤 Тема: Включить чёрную (OLED)', act: 'oled' },
                { title: isZen ? '👁️ Zen-режим: Выключить' : '🧘 Zen-режим: Чистый экран', act: 'zen' },
                { title: '📂 Мои папки', subtitle: 'Ваши личные списки фильмов', act: 'folders' },
                { title: '📅 Календарь выхода серий', subtitle: 'Ближайшие эпизоды из Избранного', act: 'calendar' },
                { title: '🏅 Статистика и Ачивки', subtitle: 'Ваш киноманский ранг', act: 'stats' }
            ],
            onSelect: function (sel) {
                if (sel.act === 'day') openMovieOfTheDay();
                else if (sel.act === 'games') openGamesHub();
                else if (sel.act === 'cols') openCollectionsMenu();
                else if (sel.act === 'sleep') openSleepTimerMenu();
                else if (sel.act === 'oled') {
                    Lampa.Storage.set('suite_theme', isOled ? 'default' : 'oled');
                    applyStyles();
                    notify(isOled ? '☀️ Стандартная тема включена' : '🖤 OLED-тема включена');
                } else if (sel.act === 'zen') {
                    Lampa.Storage.set('suite_zen_mode', !isZen);
                    applyStyles();
                    notify(!isZen ? '🧘 Zen-режим включён' : '👁️ Zen-режим выключен');
                } else if (sel.act === 'folders') openMyFoldersMenu();
                else if (sel.act === 'calendar') openSeriesCalendar(false);
                else if (sel.act === 'stats') openStatsAndAchievements();
            },
            onBack: function () {
                Lampa.Controller.toggle('content');
            }
        });
    }

    // =========================================================================
    // МЕНЮ И ШАПКА LAMPA
    // =========================================================================
    function syncMenuAndHeader() {
        $('.menu .menu__item.lampa-suite-menu-item').remove();
        $('.head__actions .lampa-suite-head-btn').remove();

        var menuList = $('.menu .menu__list').eq(0);

        if (menuList.length) {
            if (getSetting('suite_mod_collections')) {
                var colItem = $(
                    '<li class="menu__item selector lampa-suite-menu-item" data-action="lampa_suite_collections">' +
                        '<div class="menu__ico">' +
                            '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
                                '<rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect>' +
                                '<rect x="14" y="14" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect>' +
                            '</svg>' +
                        '</div>' +
                        '<div class="menu__text">Подборки</div>' +
                    '</li>'
                );
                colItem.on('hover:enter', openCollectionsMenu);
                menuList.append(colItem);
            }

            if (getSetting('suite_mod_games')) {
                var gamesItem = $(
                    '<li class="menu__item selector lampa-suite-menu-item" data-action="lampa_suite_games">' +
                        '<div class="menu__ico">' +
                            '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
                                '<rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>' +
                                '<circle cx="8" cy="8" r="1.5" fill="currentColor"></circle>' +
                                '<circle cx="16" cy="8" r="1.5" fill="currentColor"></circle>' +
                                '<circle cx="12" cy="12" r="1.5" fill="currentColor"></circle>' +
                                '<circle cx="8" cy="16" r="1.5" fill="currentColor"></circle>' +
                                '<circle cx="16" cy="16" r="1.5" fill="currentColor"></circle>' +
                            '</svg>' +
                        '</div>' +
                        '<div class="menu__text">Кино-рулетка</div>' +
                    '</li>'
                );
                gamesItem.on('hover:enter', openGamesHub);
                menuList.append(gamesItem);
            }

            if (getSetting('suite_mod_personal')) {
                var foldersItem = $(
                    '<li class="menu__item selector lampa-suite-menu-item" data-action="lampa_suite_folders">' +
                        '<div class="menu__ico">' +
                            '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
                                '<path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path>' +
                            '</svg>' +
                        '</div>' +
                        '<div class="menu__text">Мои папки</div>' +
                    '</li>'
                );
                foldersItem.on('hover:enter', openMyFoldersMenu);
                menuList.append(foldersItem);
            }
        }

        var headActions = $('.head__actions');
        if (headActions.length && getSetting('suite_mod_tools')) {
            var sleepBtn = $(
                '<div class="head__action selector lampa-suite-head-btn lampa-suite-sleep-btn" title="Таймер сна">' +
                    '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
                        '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>' +
                    '</svg>' +
                '</div>'
            );
            sleepBtn.on('hover:enter', openSleepTimerMenu);

            var hubBtn = $(
                '<div class="head__action selector lampa-suite-head-btn" title="Quick Hub (Lampa Suite)">' +
                    '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
                        '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>' +
                    '</svg>' +
                '</div>'
            );
            hubBtn.on('hover:enter', openQuickHub);

            headActions.prepend(sleepBtn);
            headActions.prepend(hubBtn);
            updateSleepIconState();
        }
    }

    function resetAllSettings() {
        cancelSleepTimer(true);
        Object.keys(DEFAULTS).forEach(function (key) {
            Lampa.Storage.set(key, DEFAULTS[key]);
        });
        applyStyles();
        syncMenuAndHeader();
        if (Lampa.Settings && Lampa.Settings.update) {
            Lampa.Settings.update();
        }
        notify('Все настройки Lampa Suite сброшены');
    }

    // =========================================================================
    // НАСТРОЙКИ В LAMPA
    // =========================================================================
    function addSettings() {
        if (!Lampa.SettingsApi || !Lampa.SettingsApi.addComponent) return;

        Lampa.SettingsApi.addComponent({
            component: PLUGIN_ID,
            name: 'Lampa Suite v' + PLUGIN_VERSION,
            icon: '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>'
        });

        // --- МОДУЛИ ---
        Lampa.SettingsApi.addParam({
            component: PLUGIN_ID,
            param: { name: 'suite_mod_ui', type: 'trigger', default: DEFAULTS.suite_mod_ui },
            field: { name: 'Модуль 1: Интерфейс, темы и Zen-режим', description: 'Темы, акценты, диммер, редактор меню и свой CSS' },
            onChange: applyStyles
        });

        Lampa.SettingsApi.addParam({
            component: PLUGIN_ID,
            param: { name: 'suite_mod_collections', type: 'trigger', default: DEFAULTS.suite_mod_collections },
            field: { name: 'Модуль 2: Подборки (Аниме, Дорамы, Катастрофы, Страны)', description: 'Раздел «Подборки» + сортировки + Mood Picker + Конструктор' },
            onChange: syncMenuAndHeader
        });

        Lampa.SettingsApi.addParam({
            component: PLUGIN_ID,
            param: { name: 'suite_mod_games', type: 'trigger', default: DEFAULTS.suite_mod_games },
            field: { name: 'Модуль 3: Кино-рулетка, Баттл, Тиндер и Слепой выбор', description: 'Раздел «Кино-рулетка» в левом меню + Фильм дня' },
            onChange: syncMenuAndHeader
        });

        Lampa.SettingsApi.addParam({
            component: PLUGIN_ID,
            param: { name: 'suite_mod_card_info', type: 'trigger', default: DEFAULTS.suite_mod_card_info },
            field: { name: 'Модуль 4: Умная карточка 2.0', description: 'Логотипы, время окончания, Компас, заметки, QR, антиспойлер' }
        });

        Lampa.SettingsApi.addParam({
            component: PLUGIN_ID,
            param: { name: 'suite_mod_personal', type: 'trigger', default: DEFAULTS.suite_mod_personal },
            field: { name: 'Модуль 5: Мои папки, Календарь, Радар и Ачивки', description: 'Пользовательские списки, выход серий и статистика' },
            onChange: syncMenuAndHeader
        });

        Lampa.SettingsApi.addParam({
            component: PLUGIN_ID,
            param: { name: 'suite_mod_tools', type: 'trigger', default: DEFAULTS.suite_mod_tools },
            field: { name: 'Модуль 6: Quick Hub, Таймер сна и Бэкап', description: 'Кнопки молнии и луны в шапке, контроль марафона, FPS' },
            onChange: function () { syncMenuAndHeader(); applyFpsCounter(); }
        });

        // --- НАСТРОЙКИ ИНТЕРФЕЙСА ---
        Lampa.SettingsApi.addParam({
            component: PLUGIN_ID,
            param: {
                name: 'suite_theme',
                type: 'select',
                values: { default: 'Стандартная', oled: 'Чёрная (OLED)', graphite: 'Графит', midnight: 'Полуночный синий' },
                default: DEFAULTS.suite_theme
            },
            field: { name: 'Тема фона', description: 'Основная цветовая схема интерфейса' },
            onChange: applyStyles
        });

        Lampa.SettingsApi.addParam({
            component: PLUGIN_ID,
            param: {
                name: 'suite_accent',
                type: 'select',
                values: { default: 'Стандартный', blue: 'Синий', red: 'Кино-красный', emerald: 'Изумрудный', amber: 'Золотой', purple: 'Фиолетовый', cyan: 'Бирюзовый', white: 'Белый' },
                default: DEFAULTS.suite_accent
            },
            field: { name: 'Акцентный цвет', description: 'Цвет фокуса карточек, меню и кнопок' },
            onChange: applyStyles
        });

        Lampa.SettingsApi.addParam({
            component: PLUGIN_ID,
            param: { name: 'suite_custom_accent', type: 'input', values: '', default: DEFAULTS.suite_custom_accent },
            field: { name: 'Свой HEX-цвет акцента', description: 'Например #ff5500 (оставьте пустым для пресета выше)' },
            onChange: applyStyles
        });

        Lampa.SettingsApi.addParam({
            component: PLUGIN_ID,
            param: {
                name: 'suite_radius',
                type: 'select',
                values: { default: 'Стандартное', '0': '0px (Острые)', '6': '6px', '12': '12px', '20': '20px' },
                default: DEFAULTS.suite_radius
            },
            field: { name: 'Скругление карточек', description: 'Радиус углов постеров и кнопок' },
            onChange: applyStyles
        });

        Lampa.SettingsApi.addParam({
            component: PLUGIN_ID,
            param: {
                name: 'suite_focus_style',
                type: 'select',
                values: { default: 'Стандартный', glow: 'Увеличение + свечение', zoom: 'Только увеличение', minimal: 'Минимализм' },
                default: DEFAULTS.suite_focus_style
            },
            field: { name: 'Эффект фокуса карточки', description: 'Подсветка выбранного постера' },
            onChange: applyStyles
        });

        Lampa.SettingsApi.addParam({
            component: PLUGIN_ID,
            param: {
                name: 'suite_font_scale',
                type: 'select',
                values: { '90': '90%', '100': '100% (Стандарт)', '110': '110%', '120': '120%' },
                default: DEFAULTS.suite_font_scale
            },
            field: { name: 'Масштаб шрифта', description: 'Общий размер текста интерфейса' },
            onChange: applyStyles
        });

        Lampa.SettingsApi.addParam({
            component: PLUGIN_ID,
            param: {
                name: 'suite_dimmer',
                type: 'select',
                values: { '0': 'Выключен', '15': 'Лёгкий (15%)', '30': 'Средний (30%)', '45': 'Сильный (45%)' },
                default: DEFAULTS.suite_dimmer
            },
            field: { name: 'Ночной диммер экрана', description: 'Мягкое затемнение экрана в тёмной комнате' },
            onChange: applyStyles
        });

        Lampa.SettingsApi.addParam({
            component: PLUGIN_ID,
            param: { name: 'suite_auto_night', type: 'trigger', default: DEFAULTS.suite_auto_night },
            field: { name: 'Авто-ночной режим (22:00–07:00)', description: 'Автоматически включает OLED-тему и мягкий диммер ночью' },
            onChange: applyStyles
        });

        Lampa.SettingsApi.addParam({
            component: PLUGIN_ID,
            param: { name: 'suite_glass_ui', type: 'trigger', default: DEFAULTS.suite_glass_ui },
            field: { name: 'Эффект стекла (Glass UI)', description: 'Полупрозрачные шапка, меню и окна настроек' },
            onChange: applyStyles
        });

        Lampa.SettingsApi.addParam({
            component: PLUGIN_ID,
            param: { name: 'suite_zen_mode', type: 'trigger', default: DEFAULTS.suite_zen_mode },
            field: { name: 'Zen-режим (Чистый экран)', description: 'Убирает лишние иконки шапки, часы и мелкие метки' },
            onChange: applyStyles
        });

        Lampa.SettingsApi.addParam({
            component: PLUGIN_ID,
            param: { name: 'suite_hide_card_meta', type: 'trigger', default: DEFAULTS.suite_hide_card_meta },
            field: { name: 'Скрыть метки на постерах', description: 'Убирает рейтинг, возраст и тип с карточек' },
            onChange: applyStyles
        });

        Lampa.SettingsApi.addParam({
            component: PLUGIN_ID,
            param: { name: 'suite_hide_clock', type: 'trigger', default: DEFAULTS.suite_hide_clock },
            field: { name: 'Скрыть часы в шапке', description: 'Убирает отображение времени в правом верхнем углу' },
            onChange: applyStyles
        });

        Lampa.SettingsApi.addParam({
            component: PLUGIN_ID,
            param: { name: 'suite_reduce_motion', type: 'trigger', default: DEFAULTS.suite_reduce_motion },
            field: { name: 'Режим без анимаций', description: 'Ускоряет отклик на слабых ТВ-приставках' },
            onChange: applyStyles
        });

        Lampa.SettingsApi.addParam({
            component: PLUGIN_ID,
            param: { name: 'suite_hide_menu_releases', type: 'trigger', default: DEFAULTS.suite_hide_menu_releases },
            field: { name: 'Меню: скрыть «Релизы»', description: 'Убирает пункт Релизы из левого меню' },
            onChange: applyStyles
        });

        Lampa.SettingsApi.addParam({
            component: PLUGIN_ID,
            param: { name: 'suite_hide_menu_person', type: 'trigger', default: DEFAULTS.suite_hide_menu_person },
            field: { name: 'Меню: скрыть «Персоны / Подписки»', description: 'Убирает Персоны и Подписки из левого меню' },
            onChange: applyStyles
        });

        Lampa.SettingsApi.addParam({
            component: PLUGIN_ID,
            param: { name: 'suite_hide_menu_feed', type: 'trigger', default: DEFAULTS.suite_hide_menu_feed },
            field: { name: 'Меню: скрыть «Лента / Торренты»', description: 'Убирает Ленту и Торренты из левого меню' },
            onChange: applyStyles
        });

        Lampa.SettingsApi.addParam({
            component: PLUGIN_ID,
            param: { name: 'suite_custom_css', type: 'input', values: '', default: DEFAULTS.suite_custom_css },
            field: { name: 'Произвольный CSS', description: 'Свои CSS-правила поверх интерфейса Lampa' },
            onChange: applyStyles
        });

        // --- НАСТРОЙКИ КАРТОЧЕК И РАДАРА ---
        Lampa.SettingsApi.addParam({
            component: PLUGIN_ID,
            param: { name: 'suite_show_finish_time', type: 'trigger', default: DEFAULTS.suite_show_finish_time },
            field: { name: 'Карточка: время окончания фильма', description: 'Показывать «Закончится в ЧЧ:ММ»' }
        });

        Lampa.SettingsApi.addParam({
            component: PLUGIN_ID,
            param: { name: 'suite_show_smart_badges', type: 'trigger', default: DEFAULTS.suite_show_smart_badges },
            field: { name: 'Карточка: умные бейджи (ТОП, Новинка, Статус)', description: 'Золотой бейдж 8.0+, Новинка и статус сериала' }
        });

        Lampa.SettingsApi.addParam({
            component: PLUGIN_ID,
            param: { name: 'suite_show_logos', type: 'trigger', default: DEFAULTS.suite_show_logos },
            field: { name: 'Карточка: PNG-логотипы фильмов (TMDB)', description: 'Подгружает официальный логотип вместо текстового названия' }
        });

        Lampa.SettingsApi.addParam({
            component: PLUGIN_ID,
            param: { name: 'suite_ambient_card', type: 'trigger', default: DEFAULTS.suite_ambient_card },
            field: { name: 'Карточка: мягкая Ambient-подсветка', description: 'Кинотеатральный цветовой градиент на фоне карточки' }
        });

        Lampa.SettingsApi.addParam({
            component: PLUGIN_ID,
            param: { name: 'suite_antispoiler', type: 'trigger', default: DEFAULTS.suite_antispoiler },
            field: { name: 'Карточка: антиспойлер для сериалов', description: 'Размывает описания и кадры серий до наведения' },
            onChange: applyStyles
        });

        Lampa.SettingsApi.addParam({
            component: PLUGIN_ID,
            param: { name: 'suite_radar_on_start', type: 'trigger', default: DEFAULTS.suite_radar_on_start },
            field: { name: 'Радар новинок при запуске', description: 'Уведомлять, если сегодня вышла новая серия сериала из Избранного' }
        });

        Lampa.SettingsApi.addParam({
            component: PLUGIN_ID,
            param: {
                name: 'suite_binge_limit',
                type: 'select',
                values: { '0': 'Выключен', '2': '2 видео за вечер', '3': '3 видео за вечер', '4': '4 видео за вечер' },
                default: DEFAULTS.suite_binge_limit
            },
            field: { name: 'Контроль марафона (Binge Guard)', description: 'Мягкое напоминание при превышении лимита серий за вечер' }
        });

        Lampa.SettingsApi.addParam({
            component: PLUGIN_ID,
            param: { name: 'suite_show_fps', type: 'trigger', default: DEFAULTS.suite_show_fps },
            field: { name: 'Индикатор FPS (отладка на ТВ)', description: 'Показывает счётчик кадров в правом нижнем углу' },
            onChange: applyFpsCounter
        });

        // --- КНОПКИ ДЕЙСТВИЙ ---
        Lampa.SettingsApi.addParam({
            component: PLUGIN_ID,
            param: { name: 'suite_btn_hub', type: 'button' },
            field: { name: '⚡ Открыть Quick Hub', description: 'Быстрый доступ ко всем функциям Lampa Suite' },
            onChange: openQuickHub
        });

        Lampa.SettingsApi.addParam({
            component: PLUGIN_ID,
            param: { name: 'suite_btn_export', type: 'button' },
            field: { name: '💾 Экспорт бэкапа (JSON)', description: 'Сохранить настройки, папки, заметки и чёрный список' },
            onChange: exportBackup
        });

        Lampa.SettingsApi.addParam({
            component: PLUGIN_ID,
            param: { name: 'suite_btn_import', type: 'button' },
            field: { name: '📥 Импорт бэкапа (JSON)', description: 'Восстановить настройки Lampa Suite с другого устройства' },
            onChange: importBackup
        });

        Lampa.SettingsApi.addParam({
            component: PLUGIN_ID,
            param: { name: 'suite_btn_clear_bl', type: 'button' },
            field: { name: '🧹 Очистить Чёрный список', description: 'Разрешить всем скрытым фильмам снова выпадать в рулетке' },
            onChange: function () {
                Lampa.Storage.set(STORAGE_BLACKLIST, []);
                notify('🧹 Чёрный список очищен');
            }
        });

        Lampa.SettingsApi.addParam({
            component: PLUGIN_ID,
            param: { name: 'suite_reset_all', type: 'button' },
            field: { name: 'Сбросить все настройки', description: 'Вернуть все параметры Lampa Suite к стандартным' },
            onChange: resetAllSettings
        });
    }

    function startPlugin() {
        if (window[PLUGIN_ID + '_loaded']) return;
        window[PLUGIN_ID + '_loaded'] = true;

        initStorageDefaults();
        addSettings();
        applyStyles();
        initCardEnhancer();
        initBingeGuard();
        syncMenuAndHeader();

        // Радар новинок при запуске (через 6 секунд после старта, чтобы не тормозить загрузку)
        if (getSetting('suite_mod_personal') && getSetting('suite_radar_on_start')) {
            setTimeout(function () {
                openSeriesCalendar(true);
            }, 6000);
        }

        // Проверка авто-ночного режима каждые 5 минут
        setInterval(function () {
            if (getSetting('suite_mod_ui') && getSetting('suite_auto_night')) {
                applyStyles();
            }
        }, 300000);
    }

    if (window.appready) {
        startPlugin();
    } else {
        Lampa.Listener.follow('app', function (e) {
            if (e.type === 'ready') {
                startPlugin();
            }
        });
    }
})();
