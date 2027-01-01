(function () {
    'use strict';

    var PLUGIN_ID = 'lampa_suite';
    var PLUGIN_VERSION = '6.1.0';
    var STYLE_ID = 'lampa-suite-styles';

    var STORAGE_BLACKLIST = 'lampa_suite_blacklist';
    var STORAGE_FOLDERS = 'lampa_suite_folders';
    var STORAGE_KW_CACHE = 'lampa_suite_kw_cache_v1';
    var STORAGE_BG_POOL = 'lampa_suite_bg_pool_v3';
    var STORAGE_CUSTOM_BG_SHOWS = 'lampa_suite_custom_bg_v2';
    var STORAGE_BG_BLOCKED = 'lampa_suite_bg_blocked_v1';
    var STORAGE_LIBRARY = 'lampa_suite_library_v1';
    var STORAGE_ANILIST_CACHE = 'lampa_suite_anilist_cache_v1';
    var STORAGE_SEASON_CHECK = 'lampa_suite_season_check_ts';
    var STORAGE_AI_SHOWCASES = 'lampa_suite_ai_showcases_v1';
    var STORAGE_QUIZ_RECORD = 'lampa_suite_quiz_record_v1';
    var STORAGE_QUIZ_SEEN = 'lampa_suite_quiz_seen_v1';
    var MAOMAO_WINTER_BG_URL = 'https://wabaka69.github.io/lampa-suite/bg-maomao-winter.jpg';

    var ANIME_BG_SHOWS = [
        { key: 'maomao', name: 'Монолог фармацевта', tvId: 220542 },
        { key: 'deathnote', name: 'Тетрадь смерти', tvId: 13916 },
        { key: 'naruto', name: 'Наруто', tvId: 31910 },
        { key: 'eminence', name: 'Восхождение в тени', tvId: 119495 },
        { key: 'sao', name: 'SAO (Мастера меча онлайн)', tvId: 45782 },
        { key: 'solo', name: 'Поднятие уровня в одиночку', tvId: 127532 },
        { key: 'frieren', name: 'Фрирен', tvId: 209867 }
    ];

    var DEFAULT_FOLDERS = ['С друзьями', 'На выходные', 'Пересмотреть', 'Жду'];

    var DEFAULTS = {
        suite_mod_ui: true,
        suite_mod_collections: true,
        suite_mod_card_info: true,
        suite_mod_personal: true,

        // ARCTIC AURORA 4 — Nordic Starlight
        suite_tokyo_skin: true,
        suite_season_decor: 'winter',
        suite_deep_lite: true,
        suite_clean_menu: true,
        suite_clean_header: true,
        suite_compact_cards: true,
        suite_force_tmdb: true,
        suite_hide_mods_tv_home: true,
        suite_clean_home_rows: true,
        suite_mods_tv_action: '',
        suite_bg_pack: 'all_winter',
        suite_bg_interval: '60',
        suite_bg_dim: 'mid',
        suite_custom_bg_url: '',
        suite_rating_traffic: true,
        suite_ongoing_badges: true,
        suite_font_scale: '100',
        suite_hide_card_meta: false,
        suite_hide_clock: false,
        suite_custom_css: '',

        // Карточка фильма
        suite_show_finish_time: true,
        suite_show_smart_badges: true,
        suite_card_verdict: true,
        suite_anilist_catalog: true,
        suite_clean_card_buttons: true,

        // Персональное, пульт и ИИ
        suite_radar_on_start: true,
        suite_color_keys: true,
        suite_gemini_key: ''
    };

    var playerActiveFlag = false;
    var lastOpenedMovie = null;
    var remoteKeyTestUntil = 0;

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
            // --- СВЕЖЕЕ В ЦИФРЕ (БЕЗ ЭКРАНОК) ---
            {
                group: '💿 Свежее в цифре (WEB-DL)',
                title: '💿 Новинки в цифре (последние 35 дней)',
                subtitle: 'Только официальный цифровой релиз (без экранок)',
                media: 'movie',
                url: 'discover/movie?region=US&with_release_type=4&release_date.gte=' + getDaysAgoIso(60) + '&release_date.lte=' + today + '&vote_count.gte=5&sort_by=popularity.desc'
            },
            {
                group: '💿 Свежее в цифре (WEB-DL)',
                title: '⭐ Лучшие цифровые релизы года',
                subtitle: 'Рейтинг 6.8+, качество WEB-DL / 4K',
                media: 'movie',
                url: 'discover/movie?with_release_type=4&primary_release_year=' + year + '&vote_average.gte=6.8&vote_count.gte=60&sort_by=vote_average.desc'
            },
            // --- КАТАСТРОФЫ И ВЫЖИВАНИЕ ---
            {
                group: '🔥 Катастрофы и выживание',
                title: '🔥 Лучшие фильмы-катастрофы',
                subtitle: 'Высокий рейтинг, масштабные бедствия',
                media: 'movie',
                kwTerms: ['disaster', 'natural disaster'],
                url: 'discover/movie?vote_average.gte=6.2&vote_count.gte=200&sort_by=vote_average.desc'
            },
            {
                group: '🔥 Катастрофы и выживание',
                title: '🌋 Все фильмы-катастрофы',
                subtitle: 'По популярности',
                media: 'movie',
                kwTerms: ['disaster', 'natural disaster'],
                url: 'discover/movie?vote_count.gte=60&sort_by=popularity.desc'
            },
            {
                group: '🔥 Катастрофы и выживание',
                title: '☢️ Постапокалипсис и выживание',
                subtitle: 'Выживание в экстремальных условиях',
                media: 'movie',
                kwTerms: ['post-apocalyptic', 'apocalypse'],
                url: 'discover/movie?vote_average.gte=6.2&vote_count.gte=150&sort_by=popularity.desc'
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
                title: '⚔️ Исекай (Другой мир)',
                subtitle: 'Попаданцы, магия и приключения',
                media: 'tv',
                kwTerms: ['isekai'],
                url: 'discover/tv?with_genres=16&with_origin_country=JP&sort_by=popularity.desc'
            },
            {
                group: '🎌 Аниме',
                title: '🔥 Этти и Гарем',
                subtitle: 'Отборное этти и гарем-аниме',
                media: 'tv',
                kwTerms: ['ecchi', 'harem'],
                url: 'discover/tv?with_genres=16&with_origin_country=JP&sort_by=popularity.desc'
            },
            {
                group: '🎌 Аниме',
                title: '🤖 Киберпанк и Sci-Fi аниме',
                subtitle: 'Технологии, меха и мрачное будущее',
                media: 'tv',
                kwTerms: ['cyberpunk', 'mecha'],
                url: 'discover/tv?with_genres=16&with_origin_country=JP&sort_by=popularity.desc'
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
                kwTerms: ['space', 'space travel'],
                url: 'discover/movie?with_genres=878&vote_average.gte=6.5&vote_count.gte=200&sort_by=popularity.desc'
            },
            {
                group: '🎬 По темам и настроению',
                title: '🤖 Киберпанк и антиутопия',
                subtitle: 'Мрачное будущее и технологии',
                media: 'movie',
                kwTerms: ['cyberpunk', 'dystopia'],
                url: 'discover/movie?vote_average.gte=6.5&vote_count.gte=200&sort_by=popularity.desc'
            },
            {
                group: '🎬 По темам и настроению',
                title: '⏳ Петля времени и путешествия во времени',
                subtitle: 'Запутанные сюжеты со временем',
                media: 'movie',
                kwTerms: ['time loop', 'time travel'],
                url: 'discover/movie?vote_average.gte=6.6&vote_count.gte=200&sort_by=vote_average.desc'
            },
            {
                group: '🎬 По темам и настроению',
                title: '💰 Ограбления и гениальные аферы',
                subtitle: 'Динамичные фильмы про ограбления',
                media: 'movie',
                kwTerms: ['heist'],
                url: 'discover/movie?vote_average.gte=6.7&vote_count.gte=250&sort_by=popularity.desc'
            },
            {
                group: '🎬 По темам и настроению',
                title: '🤯 Неожиданный финал (Plot Twist)',
                subtitle: 'Фильмы, которые взрывают мозг в конце',
                media: 'movie',
                kwTerms: ['plot twist', 'twist ending'],
                url: 'discover/movie?vote_average.gte=7.0&vote_count.gte=300&sort_by=vote_average.desc'
            },
            {
                group: '🎬 По темам и настроению',
                title: '📜 Основано на реальных событиях',
                subtitle: 'Сильные истории из реальной жизни',
                media: 'movie',
                kwTerms: ['based on true story'],
                url: 'discover/movie?vote_average.gte=7.2&vote_count.gte=300&sort_by=vote_average.desc'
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
            kwTerms: ['based on true story', 'sports'],
            url: 'discover/movie?with_genres=18&vote_average.gte=7.3&vote_count.gte=250&sort_by=vote_average.desc'
        }
    ];
    // =========================================================================
    // БАЗОВЫЕ ХЕЛПЕРЫ И ХРАНИЛИЩЕ (IN-MEMORY CACHE ДЛЯ 60FPS НА VIDAA)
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
        if (getSetting('suite_clean_home_rows')) {
            syncHomeContentRowsStorage();
        }
    }

    function notify(text) {
        if (Lampa.Noty && Lampa.Noty.show) {
            Lampa.Noty.show(text);
        }
    }

    // Реальная проверка открытого модального окна/селекта (в Lampa .selectbox всегда в DOM)
    function isOverlayModalOpen() {
        try {
            if (window.Lampa && Lampa.Select && typeof Lampa.Select.opened === 'function' && Lampa.Select.opened()) return true;
            if (window.Lampa && Lampa.Modal && typeof Lampa.Modal.opened === 'function' && Lampa.Modal.opened()) return true;
        } catch (e) {}
        return !!($('body').hasClass('selectbox--open') || $('.modal:visible').length || $('.keyboard:visible, .simple-keyboard:visible').length);
    }

    function syncHomeContentRowsStorage() {
        var cleanHome = !!getSetting('suite_clean_home_rows');
        Lampa.Storage.set('shots_in_main', !cleanHome);
        Lampa.Storage.set('content_rows_shots_main', !cleanHome);
        Lampa.Storage.set('content_rows_continue_watch', !cleanHome);
    }

    function isBlockedHomeContentRow(rowName, rowTitle) {
        var cleanHome = !!getSetting('suite_clean_home_rows');
        var hideMods = !!getSetting('suite_hide_mods_tv_home');
        var idStr = String(rowName || '') + ' ' + String(rowTitle || '');
        if (cleanHome && (rowName === 'shots_main' || rowName === 'continue_watch' || /shots|шотс|continue_watch|продолжить просмотр/i.test(idStr))) return true;
        if (hideMods && /mods.?s\s*tv|mods_tv|\biptv\b/i.test(idStr)) return true;
        return false;
    }

    function initHomeContentRowsGuard() {
        syncHomeContentRowsStorage();
        try {
            if (!window.Lampa || !Lampa.ContentRows) return;
            if (typeof Lampa.ContentRows.add === 'function' && !Lampa.ContentRows._suiteCrAddWrapped) {
                var origAdd = Lampa.ContentRows.add;
                Lampa.ContentRows._suiteCrAddWrapped = true;
                Lampa.ContentRows.add = function (row) {
                    if (row && (!row.screen || row.screen === 'main' || (Array.isArray(row.screen) && row.screen.indexOf('main') !== -1))) {
                        if (isBlockedHomeContentRow(row.name, row.title)) return;
                    }
                    return origAdd.apply(this, arguments);
                };
            }
            if (typeof Lampa.ContentRows.call === 'function' && !Lampa.ContentRows._suiteCrCallWrapped) {
                var origCall = Lampa.ContentRows.call;
                Lampa.ContentRows._suiteCrCallWrapped = true;
                Lampa.ContentRows.call = function (screen, params, calls) {
                    if (screen === 'main') syncHomeContentRowsStorage();
                    var res = origCall.apply(this, arguments);
                    if (screen === 'main' && Array.isArray(calls)) {
                        for (var i = calls.length - 1; i >= 0; i--) {
                            var item = calls[i];
                            if (item && isBlockedHomeContentRow(item.row_name, item.row_title)) {
                                calls.splice(i, 1);
                            }
                        }
                    }
                    return res;
                };
            }
        } catch (eCr) {}
    }

    var blacklistCache = null;
    var blacklistSetCache = null;
    var libraryMapCache = null;
    var sectionRowsCache = {};
    var lastRemoteKeyTs = 0;

    function markRemoteActivity() {
        lastRemoteKeyTs = Date.now();
    }

    function getBlacklist() {
        if (blacklistCache) return blacklistCache;
        var list = Lampa.Storage.get(STORAGE_BLACKLIST, []);
        blacklistCache = Array.isArray(list) ? list : [];
        blacklistSetCache = {};
        for (var bi = 0; bi < blacklistCache.length; bi++) {
            blacklistSetCache[String(blacklistCache[bi])] = true;
        }
        return blacklistCache;
    }

    function isBlacklisted(id) {
        if (!blacklistSetCache) getBlacklist();
        return !!(blacklistSetCache && blacklistSetCache[String(id)]);
    }

    function toggleBlacklist(id, title) {
        var list = getBlacklist().slice();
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
        blacklistCache = null;
        blacklistSetCache = null;
        sectionRowsCache = {};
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
            if (arr[i].id === movie.id) { foundIdx = i; break; }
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

    function fetchTmdb(endpoint, page, onSuccess, onError) {
        if (!Lampa.TMDB || !Lampa.TMDB.api || !Lampa.TMDB.key) {
            if (onError) onError('no_tmdb');
            return;
        }
        var network = new Lampa.Reguest();
        var lang = Lampa.Storage.get('language', 'ru');
        var sep = endpoint.indexOf('?') === -1 ? '?' : '&';
        var fullEndpoint = endpoint + sep + 'api_key=' + Lampa.TMDB.key() + '&language=' + lang;
        if (page) fullEndpoint += '&page=' + page;
        var apiUrl = Lampa.TMDB.api(fullEndpoint);
        network.silent(
            apiUrl,
            function (data) { if (onSuccess) onSuccess(data); },
            function (a, c) { if (onError) onError(a, c); }
        );
    }

    function openCardDirectly(movie, methodOverride) {
        if (!movie || !movie.id) return;
        var method = methodOverride || ((movie.name && !movie.title) ? 'tv' : 'movie');
        Lampa.Activity.push({
            url: '',
            component: 'full',
            id: movie.id,
            method: method,
            card: movie,
            source: 'tmdb'
        });
    }

    // =========================================================================
    // БИБЛИОТЕКА: СМОТРЮ / ПРОСМОТРЕНО / СКРЫТО
    // =========================================================================
    function getLibraryMap() {
        if (libraryMapCache) return libraryMapCache;
        var data = Lampa.Storage.get(STORAGE_LIBRARY, {});
        libraryMapCache = (data && typeof data === 'object' && !Array.isArray(data)) ? data : {};
        return libraryMapCache;
    }

    function saveLibraryMap(map) {
        libraryMapCache = map || {};
        sectionRowsCache = {};
        Lampa.Storage.set(STORAGE_LIBRARY, libraryMapCache);
    }

    function getLibraryItem(id) {
        if (!id) return null;
        var map = getLibraryMap();
        return map[String(id)] || null;
    }

    function getMovieStatus(id) {
        var item = getLibraryItem(id);
        return item && item.status ? item.status : '';
    }

    function isHiddenFromCatalog(id) {
        if (!id) return false;
        var st = getMovieStatus(id);
        if (st === 'watching' || st === 'watched' || st === 'ignored') return true;
        return isBlacklisted(id);
    }

    function inferLibCategory(movie) {
        if (!movie) return 'movies';
        if (typeof detectMovieCategory === 'function') {
            var cat = detectMovieCategory(movie);
            if (cat && cat.isAnime) return 'anime';
            if (cat && cat.isDorama) return 'dorama';
            if (cat && cat.isTv) return 'tv';
            return 'movies';
        }
        return (movie.first_air_date || (movie.name && !movie.title)) ? 'tv' : 'movies';
    }

    function setMovieStatus(movie, status, extra) {
        if (!movie || !movie.id) return;
        var map = getLibraryMap();
        var key = String(movie.id);
        var title = movie.title || movie.name || 'Без названия';
        if (!status) {
            delete map[key];
            saveLibraryMap(map);
            notify('↩️ «' + title + '» возвращено в каталоги');
            return;
        }
        var prev = map[key] || {};
        var isTv = !!(movie.first_air_date || movie.number_of_seasons || (movie.name && !movie.title) || prev.media === 'tv');
        var entry = {
            id: movie.id,
            media: isTv ? 'tv' : 'movie',
            cat: prev.cat || inferLibCategory(movie),
            title: movie.title || prev.title || movie.name || '',
            name: movie.name || prev.name || movie.title || '',
            original_title: movie.original_title || movie.original_name || prev.original_title || '',
            poster_path: movie.poster_path || prev.poster_path || '',
            backdrop_path: movie.backdrop_path || prev.backdrop_path || '',
            vote_average: movie.vote_average || prev.vote_average || 0,
            release_date: movie.release_date || prev.release_date || '',
            first_air_date: movie.first_air_date || prev.first_air_date || '',
            genre_ids: movie.genre_ids || prev.genre_ids || (Array.isArray(movie.genres) ? movie.genres.map(function (g) { return g.id; }) : []),
            runtime: movie.runtime || prev.runtime || (movie.episode_run_time && movie.episode_run_time[0]) || 0,
            seasons: movie.number_of_seasons || prev.seasons || 0,
            episodes: movie.number_of_episodes || prev.episodes || 0,
            status: status,
            voice: (extra && typeof extra.voice === 'string') ? extra.voice : (prev.voice || ''),
            hasNewEp: (extra && typeof extra.hasNewEp === 'boolean') ? extra.hasNewEp : (status === 'watching' ? !!prev.hasNewEp : false),
            hasNewSeason: (extra && typeof extra.hasNewSeason === 'boolean') ? extra.hasNewSeason : (status === 'watching' ? !!prev.hasNewSeason : false),
            lastSeasonWatched: prev.lastSeasonWatched || 0,
            lastEpWatched: prev.lastEpWatched || 0,
            watchedCount: prev.watchedCount || 0,
            promptedWatched: (extra && typeof extra.promptedWatched === 'boolean') ? extra.promptedWatched : !!prev.promptedWatched,
            updatedAt: Date.now()
        };
        map[key] = entry;
        saveLibraryMap(map);
        if (extra && extra.silent) return;
        if (status === 'watching') notify('▶️ «' + title + '» → в «Смотрю» (скрыто из подборок)');
        else if (status === 'watched') notify('✅ «' + title + '» → в «Просмотрено» (скрыто везде, кроме поиска)');
        else if (status === 'ignored') notify('🚫 «' + title + '» скрыто из всех подборок');
    }

    function formatEpisodeProgress(entry) {
        if (!entry) return '';
        if (entry.lastEpWatched > 0) {
            if (entry.lastSeasonWatched > 1) return 'S' + entry.lastSeasonWatched + 'E' + entry.lastEpWatched;
            if (entry.episodes > 0) return entry.lastEpWatched + ' из ' + entry.episodes;
            return 'Серия ' + entry.lastEpWatched;
        }
        if (entry.watchedCount > 0) {
            if (entry.episodes > 0) return entry.watchedCount + ' из ' + entry.episodes;
            return 'Серий: ' + entry.watchedCount;
        }
        return '';
    }

    function setMovieVoice(movie, voiceStr) {
        if (!movie || !movie.id) return;
        var cur = getLibraryItem(movie.id);
        var clean = String(voiceStr || '').trim();
        if (!cur) {
            setMovieStatus(movie, 'watching', { voice: clean, silent: true });
        } else {
            var map = getLibraryMap();
            map[String(movie.id)].voice = clean;
            saveLibraryMap(map);
        }
        notify(clean ? ('🎙️ Озвучка сохранена: ' + clean) : '🗑️ Озвучка убрана');
    }

    function getLibraryList(status, catFilter) {
        var map = getLibraryMap();
        var list = [];
        Object.keys(map).forEach(function (k) {
            var it = map[k];
            if (!it || it.status !== status) return;
            if (catFilter && catFilter !== 'all' && it.cat !== catFilter) return;
            list.push(it);
        });
        list.sort(function (a, b) {
            var aBoost = (a.hasNewSeason ? 2 : (a.hasNewEp ? 1 : 0));
            var bBoost = (b.hasNewSeason ? 2 : (b.hasNewEp ? 1 : 0));
            if (aBoost !== bBoost) return bBoost - aBoost;
            return (b.updatedAt || 0) - (a.updatedAt || 0);
        });
        return list;
    }

    function filterOutBlacklisted(list) {
        if (!Array.isArray(list) || !list.length) return [];
        return list.filter(function (item) {
            return item && !isHiddenFromCatalog(item.id);
        });
    }

    // Авто-догрузка страниц TMDB (до 3-й стр.), если много фильмов скрыто как просмотренные
    function fetchFilteredTmdb(resolvedUrl, minCount, callback) {
        var target = minCount || 12;
        var acc = [];
        var seen = {};
        var totalPages = 1;

        function pull(page) {
            fetchTmdb(
                resolvedUrl,
                page,
                function (json) {
                    if (page === 1 && json && json.total_pages) totalPages = json.total_pages;
                    var raw = (json && Array.isArray(json.results)) ? json.results : [];
                    for (var i = 0; i < raw.length; i++) {
                        var it = raw[i];
                        if (!it || !it.id || seen[it.id]) continue;
                        seen[it.id] = true;
                        if (!isHiddenFromCatalog(it.id)) {
                            acc.push(it);
                        }
                    }
                    if (acc.length < target && page < totalPages && page < 2) {
                        pull(page + 1);
                    } else {
                        callback(acc, totalPages);
                    }
                },
                function () {
                    callback(acc, totalPages);
                }
            );
        }
        pull(1);
    }

    // Быстрый поиск с историей и чипами (меньше набора с пульта)
    function fetchAniListAnimeRow(mode, fallbackUrl, callback) {
        if (!getSetting('suite_anilist_catalog')) {
            fetchFilteredTmdb(fallbackUrl, 12, callback);
            return;
        }
        var cache = Lampa.Storage.get(STORAGE_ANILIST_CACHE, {});
        if (cache && cache[mode] && cache[mode].ts && (Date.now() - cache[mode].ts < 24 * 3600000) && Array.isArray(cache[mode].items) && cache[mode].items.length >= 6) {
            callback(filterOutBlacklisted(cache[mode].items), 1);
            return;
        }

        var sortField = mode === 'ongoing_fresh' ? 'TRENDING_DESC' : 'POPULARITY_DESC';
        var query = 'query { Page(page: 1, perPage: 10) { media(type: ANIME, status: RELEASING, sort: ' + sortField + ') { id title { romaji english } } } }';
        var xhr = new XMLHttpRequest();
        xhr.open('POST', 'https://graphql.anilist.co', true);
        xhr.setRequestHeader('Content-Type', 'application/json');
        xhr.timeout = 8000;
        xhr.onreadystatechange = function () {
            if (xhr.readyState !== 4) return;
            if (xhr.status < 200 || xhr.status >= 300 || !xhr.responseText) {
                fetchFilteredTmdb(fallbackUrl, 12, callback);
                return;
            }
            try {
                var parsed = JSON.parse(xhr.responseText);
                var list = parsed && parsed.data && parsed.data.Page && parsed.data.Page.media ? parsed.data.Page.media : [];
                if (!list.length) {
                    fetchFilteredTmdb(fallbackUrl, 12, callback);
                    return;
                }
                var resolved = [];
                var seen = {};
                var pending = list.length;
                var nextIdx = 0;
                var active = 0;
                var finishedAll = false;
                function finishIfDone() {
                    if (finishedAll) return;
                    if (pending <= 0) {
                        finishedAll = true;
                        if (resolved.length >= 4) {
                            var c2 = Lampa.Storage.get(STORAGE_ANILIST_CACHE, {});
                            c2[mode] = { ts: Date.now(), items: resolved };
                            Lampa.Storage.set(STORAGE_ANILIST_CACHE, c2);
                            callback(filterOutBlacklisted(resolved), 1);
                        } else {
                            fetchFilteredTmdb(fallbackUrl, 12, callback);
                        }
                    }
                }
                function doneOne() {
                    pending--;
                    active--;
                    if (pending <= 0) finishIfDone();
                    else pump();
                }
                function pump() {
                    while (active < 3 && nextIdx < list.length) {
                        var al = list[nextIdx++];
                        var q = (al && al.title && (al.title.english || al.title.romaji)) || '';
                        if (!q) {
                            pending--;
                            continue;
                        }
                        active++;
                        fetchTmdb('search/tv?query=' + encodeURIComponent(q), 1, function (tr) {
                            var arr = (tr && Array.isArray(tr.results)) ? tr.results : [];
                            var picked = null;
                            for (var i = 0; i < arr.length; i++) {
                                if (arr[i] && Array.isArray(arr[i].genre_ids) && arr[i].genre_ids.indexOf(16) !== -1) {
                                    picked = arr[i];
                                    break;
                                }
                            }
                            if (!picked && arr.length) picked = arr[0];
                            if (picked && picked.id && !seen[picked.id]) {
                                seen[picked.id] = true;
                                resolved.push(picked);
                            }
                            doneOne();
                        }, doneOne);
                    }
                    if (pending <= 0) finishIfDone();
                }
                pump();
            } catch (e) {
                fetchFilteredTmdb(fallbackUrl, 12, callback);
            }
        };
        xhr.onerror = function () { fetchFilteredTmdb(fallbackUrl, 12, callback); };
        xhr.ontimeout = function () { fetchFilteredTmdb(fallbackUrl, 12, callback); };
        xhr.send(JSON.stringify({ query: query }));
    }

    // Поиск скрытого пункта IPTV / ТВ МОДС в нативном меню Lampa
    function findModsTvMenuItems() {
        var nativeActions = {
            main: 1, feed: 1, movie: 1, tv: 1, cartoon: 1, relise: 1, anime: 1,
            filter: 1, favorite: 1, subscribes: 1, timetable: 1, mytorrents: 1,
            person: 1, console: 1, about: 1, settings: 1
        };
        var matches = [];
        $('.menu .menu__item:not(.lampa-suite-menu-item)').each(function () {
            var el = $(this);
            var act = String(el.attr('data-action') || '').trim();
            var txt = String(el.find('.menu__text').text() || el.text() || '').trim();
            if (!txt && !act) return;
            var low = (act + ' ' + txt).toLowerCase();
            var isIptvLike = /iptv|mods.?s|тв\s*модс|модс\s*тв|телевиден|канал|live\s*tv/.test(low);
            if (isIptvLike || (!nativeActions[act] && act !== 'main')) {
                matches.push({ el: el, action: act, title: txt || act, score: isIptvLike ? 2 : 1 });
            }
        });
        matches.sort(function (a, b) { return b.score - a.score; });
        return matches;
    }

    function openModsTvIptv() {
        var savedAct = String(getSetting('suite_mods_tv_action') || '').trim();
        var items = findModsTvMenuItems();
        var target = null;
        if (savedAct) {
            for (var i = 0; i < items.length; i++) {
                if (items[i].action === savedAct || items[i].title === savedAct) {
                    target = items[i];
                    break;
                }
            }
        }
        if (!target && items.length) target = items[0];
        if (target && target.el && target.el.length) {
            try { target.el.trigger('hover:enter'); } catch (e) {}
            try { target.el.trigger('click'); } catch (e2) {}
            notify('📺 Открываем: ' + target.title);
        } else {
            notify('⚠️ Пункт ТВ МОДС ещё не загрузился — проверьте MODS\'s или привязку в Настройках');
        }
    }

    // Авто-возврат из «Просмотрено» в «Смотрю», если вышел новый сезон
    function checkWatchedNewSeasons() {
        var lastTs = Number(Lampa.Storage.get(STORAGE_SEASON_CHECK, 0)) || 0;
        if (Date.now() - lastTs < 12 * 3600000) return;
        Lampa.Storage.set(STORAGE_SEASON_CHECK, Date.now());

        var watchedTv = getLibraryList('watched', 'all').filter(function (x) {
            return x.media === 'tv' && x.seasons > 0;
        }).slice(0, 12);
        if (!watchedTv.length) return;

        var returned = [];
        var pending = watchedTv.length;
        function doneOne() {
            pending--;
            if (pending <= 0 && returned.length) {
                notify('🔥 Вышел новый сезон: «' + returned[0] + '»' + (returned.length > 1 ? ' и ещё ' + (returned.length - 1) : '') + ' — возвращено в «Смотрю»!');
            }
        }

        watchedTv.forEach(function (it) {
            fetchTmdb('tv/' + it.id, null, function (info) {
                if (info && info.number_of_seasons && info.number_of_seasons > (it.seasons || 1)) {
                    var lastEp = info.last_episode_to_air;
                    if (lastEp && lastEp.season_number >= info.number_of_seasons) {
                        setMovieStatus(info, 'watching', { hasNewSeason: true, silent: true });
                        returned.push(it.name || it.title || '');
                    }
                }
                doneOne();
            }, doneOne);
        });
    }

    // Мгновенное расширение только первых 2 видимых лент (до 7 шт.) — остальное грузится лениво для 60fps на VIDAA
    function expandVisibleLineCards(compInstance) {
        try {
            if (compInstance && Array.isArray(compInstance.items)) {
                for (var i = 0; i < compInstance.items.length && i < 2; i++) {
                    var line = compInstance.items[i];
                    if (!line) continue;
                    line.view = 7;
                    if (line.params) line.params.view = 7;
                    if (Array.isArray(line.items) && line.data && Array.isArray(line.data.results) && typeof line.append === 'function') {
                        var limit = Math.min(7, line.data.results.length);
                        var guard = 0;
                        while (line.items.length < limit && guard < 7) {
                            var beforeLen = line.items.length;
                            try { line.append(line.data.results[beforeLen]); } catch (eApp) { break; }
                            if (line.items.length === beforeLen) break;
                            guard++;
                        }
                    }
                    if (typeof line.visible === 'function') {
                        try { line.visible(); } catch (eLv) {}
                    }
                    if (Array.isArray(line.items)) {
                        for (var j = 0; j < line.items.length && j < 7; j++) {
                            var cardObj = line.items[j];
                            if (cardObj && typeof cardObj.visible === 'function') {
                                try { cardObj.visible(); } catch (eCv) {}
                            }
                        }
                    }
                }
            }
        } catch (e) {}

        // Дополнительно догружаем постеры только у первых 2 видимых лент (до 7 шт.)
        var activeWrap = document.querySelector('.activity--active') || document;
        var lines = activeWrap.querySelectorAll('.items-line:not([data-suite-expanded="1"])');
        for (var l = 0; l < lines.length && l < 2; l++) {
            var imgs = lines[l].querySelectorAll('.card img[data-src]');
            for (var m = 0; m < imgs.length && m < 7; m++) {
                var img = imgs[m];
                var dsrc = img.getAttribute('data-src');
                if (dsrc && (!img.getAttribute('src') || img.getAttribute('src').indexOf('data:image') === 0)) {
                    img.setAttribute('src', dsrc);
                }
            }
            if (imgs.length) lines[l].setAttribute('data-suite-expanded', '1');
        }
    }

    var lastDomFilterSig = '';

    // Скрытие отмеченных фильмов на Главной/category_full, очистка Shots/Продолжить + бейджи в поиске
    function applyDomCatalogFilters(forceRun) {
        if (playerActiveFlag) return;
        if (!forceRun && Date.now() - lastRemoteKeyTs < 500) return;
        var act = Lampa.Activity && Lampa.Activity.active ? Lampa.Activity.active() : null;
        var comp = act ? (act.component || '') : '';
        var isSearch = (comp === 'search' || (act && String(act.url || '').indexOf('search/') === 0));
        var isLibrary = (comp === 'lampa_suite_library' || comp === 'favorite' || comp === 'lampa_suite_quiz' || comp === 'lampa_suite_ai_grid' || comp === 'lampa_suite_pulse');
        if (isLibrary) return;

        var activeCardsCount = document.querySelectorAll('.activity--active .card').length;
        var activeLinesCount = comp === 'main' ? document.querySelectorAll('.activity--active .items-line').length : 0;
        var libSigLen = Object.keys(getLibraryMap()).length + getBlacklist().length;
        var sig = comp + ':' + activeCardsCount + ':' + activeLinesCount + ':' + libSigLen;

        var needRefocus = false;
        var removedTopRow = false;
        var removedAnyRow = false;
        var mainComp = (comp === 'main' && act && act.activity && typeof act.activity.component === 'function') ? act.activity.component() : null;

        // На Главной ВСЕГДА проверяем и нативно удаляем Shots / MODS TV / Продолжить просмотр (даже если сигнатура совпала)
        if (comp === 'main') {
            var cleanHome = !!getSetting('suite_clean_home_rows');
            var hideMods = !!getSetting('suite_hide_mods_tv_home');

            function shouldRemoveHomeRow(titleText, rowEl) {
                var t = String(titleText || '');
                if (hideMods && /MODS.?s\s*TV|MODS\s*TV|IPTV/i.test(t)) return true;
                if (cleanHome) {
                    if (/^\s*Shots\b|Шотс/i.test(t) || (rowEl && rowEl.find('use[href="#sprite-shots"], use[xlink\\:href="#sprite-shots"], .shots-card, [class*="shots"]').length)) return true;
                    if (/Продолжить просмотр/i.test(t)) return true;
                }
                return false;
            }

            if (mainComp && Array.isArray(mainComp.items)) {
                for (var ri = mainComp.items.length - 1; ri >= 0; ri--) {
                    var mItem = mainComp.items[ri];
                    var mRender = (mItem && typeof mItem.render === 'function') ? mItem.render() : null;
                    if (!mRender || !mRender.length) continue;
                    var mTitle = mRender.find('.items-line__title').text() || '';
                    if (shouldRemoveHomeRow(mTitle, mRender)) {
                        if (mRender.find('.focus').length) needRefocus = true;
                        if (ri <= 1) removedTopRow = true;
                        removedAnyRow = true;
                        mRender.find('.selector').removeClass('selector focus');
                        try { if (typeof mItem.destroy === 'function') mItem.destroy(); } catch (eD) {}
                        mRender.remove();
                        mainComp.items.splice(ri, 1);
                    }
                }
            }

            $('.activity--active .items-line').each(function (idx) {
                var rowEl = $(this);
                var t = String(rowEl.find('.items-line__title').text() || '');
                if (shouldRemoveHomeRow(t, rowEl)) {
                    if (rowEl.find('.focus').length) needRefocus = true;
                    if (idx <= 1) removedTopRow = true;
                    removedAnyRow = true;
                    rowEl.find('.selector').removeClass('selector focus');
                    rowEl.remove();
                }
            });
        }

        if (!forceRun && !removedAnyRow && sig === lastDomFilterSig && activeCardsCount > 0) return;
        lastDomFilterSig = sig;

        if (isLibrary) return;

        var cards = document.querySelectorAll('.activity--active .card:not(.lampa-suite-more-card):not(.lampa-suite-lib-card)');
        for (var i = 0; i < cards.length; i++) {
            var el = cards[i];
            var data = $(el).data('item') || el.card_data || null;
            if (!data || !data.id) continue;
            var st = getMovieStatus(data.id);

            if (isSearch) {
                if (st === 'watching' || st === 'watched') {
                    var view = el.querySelector('.card__view');
                    if (view && !view.querySelector('.lampa-suite-status-pill')) {
                        var pill = document.createElement('div');
                        pill.className = 'lampa-suite-status-pill lampa-suite-status-pill--' + st;
                        pill.textContent = st === 'watching' ? '▶ Смотрю' : '✓ Просмотрено';
                        view.appendChild(pill);
                    }
                }
                el.style.display = '';
            } else if (comp === 'main' || comp === 'category_full') {
                if (isHiddenFromCatalog(data.id)) {
                    if (el.classList.contains('focus')) needRefocus = true;
                    el.classList.remove('selector');
                    el.classList.remove('focus');
                    el.style.display = 'none';
                }
            }
        }

        if (comp === 'main') {
            expandVisibleLineCards(mainComp);

            var modalOpen = isOverlayModalOpen() || $('.menu.menu--open').length || $('body').hasClass('settings--open');
            var scrollBody = $('.activity--active .scroll__body').first();
            var trStr = scrollBody.length ? String(scrollBody.css('transform') || '') : '';
            var topShifted = !!(mainComp && (mainComp.active || 0) === 0 && trStr && trStr !== 'none' && !/matrix\(1,\s*0,\s*0,\s*1,\s*0,\s*0\)/.test(trStr) && !/translate3d\(0px,\s*0px,\s*0px\)/.test(trStr));
            if (!modalOpen && (removedTopRow || removedAnyRow || needRefocus || topShifted || !$('.activity--active .card.focus:visible').length)) {
                var shouldResetTop = removedTopRow || topShifted || ((removedAnyRow || !$('.activity--active .card.focus:visible').length) && (!mainComp || (mainComp.active || 0) <= 1));
                if (shouldResetTop && mainComp) {
                    mainComp.active = 0;
                    if (mainComp.scroll) {
                        try { if (typeof mainComp.scroll.reset === 'function') mainComp.scroll.reset(); } catch (eR) {}
                        try { if (typeof mainComp.scroll.scroll === 'function') mainComp.scroll.scroll(0); } catch (eSc) {}
                        try { if (mainComp.scroll.body && mainComp.scroll.body()) mainComp.scroll.body().css('transform', 'translate3d(0, 0, 0)'); } catch (eTr) {}
                    }
                    try { $('.activity--active .scroll__body').css('transform', 'translate3d(0, 0, 0)'); } catch (eTr2) {}
                    if (Array.isArray(mainComp.items) && mainComp.items[0] && typeof mainComp.items[0].toggle === 'function') {
                        try {
                            mainComp.items[0].toggle();
                            if (mainComp.scroll && typeof mainComp.scroll.update === 'function') {
                                mainComp.scroll.update(mainComp.items[0].render(), true);
                            }
                        } catch (eTg) {}
                    }
                }
                if (!$('.activity--active .card.focus:visible').length) {
                    var activeRender = (act && act.activity && typeof act.activity.render === 'function') ? act.activity.render() : $('.activity--active');
                    var firstCard = activeRender.find('.card.selector:visible').first();
                    if (firstCard.length && Lampa.Controller && Lampa.Controller.collectionFocus) {
                        try {
                            Lampa.Controller.collectionSet(activeRender);
                            Lampa.Controller.collectionFocus(firstCard[0], activeRender);
                        } catch (eFc) {}
                    }
                }
            }
        }
    }

    // =========================================================================
    // ЖИВОЙ РЕЗОЛВЕР КЛЮЧЕВЫХ СЛОВ TMDB (ТОЧНЫЕ ID ДЛЯ ЭТТИ, ГАРЕМ, ИСЕКАЙ И Т.Д.)
    // =========================================================================
    var kwMemCache = null;

    function getKwCache() {
        if (!kwMemCache) {
            var saved = Lampa.Storage.get(STORAGE_KW_CACHE, {});
            kwMemCache = (saved && typeof saved === 'object') ? saved : {};
        }
        return kwMemCache;
    }

    function saveKwCache() {
        if (kwMemCache) {
            Lampa.Storage.set(STORAGE_KW_CACHE, kwMemCache);
        }
    }

    function resolveKeywordIds(words, done) {
        var cache = getKwCache();
        var ids = [];
        var pending = 0;

        function finish() {
            // Убираем дубликаты
            var unique = [];
            ids.forEach(function (id) {
                if (id && unique.indexOf(id) === -1) unique.push(id);
            });
            done(unique);
        }

        if (!words || !words.length) {
            done([]);
            return;
        }

        words.forEach(function (w) {
            var key = w.toLowerCase().trim();
            if (cache[key] && cache[key].length) {
                ids = ids.concat(cache[key]);
                return;
            }
            pending++;
            fetchTmdb(
                'search/keyword?query=' + encodeURIComponent(key),
                1,
                function (res) {
                    var found = [];
                    var list = (res && res.results) ? res.results : [];
                    // 1. Сначала ищем точное совпадение имени ключевого слова
                    for (var i = 0; i < list.length; i++) {
                        var nm = (list[i].name || '').toLowerCase().trim();
                        if (nm === key) {
                            found.push(String(list[i].id));
                        }
                    }
                    // 2. Если точного нет — берём те, где название содержит искомую фразу (макс 2)
                    if (!found.length) {
                        for (var j = 0; j < list.length && found.length < 2; j++) {
                            var nm2 = (list[j].name || '').toLowerCase().trim();
                            if (nm2.indexOf(key) !== -1) {
                                found.push(String(list[j].id));
                            }
                        }
                    }
                    if (found.length) {
                        cache[key] = found;
                        saveKwCache();
                        ids = ids.concat(found);
                    }
                    pending--;
                    if (pending === 0) finish();
                },
                function () {
                    pending--;
                    if (pending === 0) finish();
                }
            );
        });

        if (pending === 0) finish();
    }

    function resolveUrlWithKeywords(url, kwTerms, callback) {
        if (!kwTerms || !kwTerms.length) {
            callback(url);
            return;
        }
        resolveKeywordIds(kwTerms, function (ids) {
            if (!ids.length) {
                callback(url);
                return;
            }
            var cleaned = url.replace(/([?&])with_keywords=[^&]*/g, '$1').replace(/&&+/g, '&').replace(/\?&/, '?').replace(/[?&]$/, '');
            var sep = cleaned.indexOf('?') === -1 ? '?' : '&';
            callback(cleaned + sep + 'with_keywords=' + ids.join('|'));
        });
    }

    // =========================================================================
    // МОДУЛЬ 1: ARCTIC AURORA 4 — NORDIC STARLIGHT + СЕЗОННОСТЬ (4 СЕЗОНА)
    // =========================================================================
    function buildAuroraStarlightCss() {
        var s = [];
        var activeGrad = 'linear-gradient(135deg, #38bdf8 0%, #0284c7 100%)';
        var season = String(getSetting('suite_season_decor') || 'winter');
        var hasDecor = season !== 'none';

        // База: глубокий сапфир, ледяной циан, звёздное золото, снежный белый
        s.push('body { background: #050d1a !important; color: #f8fafc !important; }');

        // Чистая верхняя шапка с отступом под сезонный декор
        var topPad = hasDecor ? '1.6em' : '0.65em';
        s.push('.head { position: relative !important; background: linear-gradient(180deg, rgba(5, 13, 26, 0.90) 0%, rgba(5, 13, 26, 0.35) 85%, transparent 100%) !important; padding: ' + topPad + ' 1.3em 0.45em 1.3em !important; z-index: 15 !important; }');
        s.push('.lampa-suite-brand-pill { display: inline-flex; align-items: center; gap: 0.38em; padding: 0.2em 0.72em; border-radius: 999px; background: rgba(5, 13, 26, 0.94); color: #f8fafc; border: 1.5px solid #38bdf8; letter-spacing: 0.1em; font-weight: 800; font-size: 0.86em; margin-right: 0.65em; }');
        s.push('.lampa-suite-brand-star { color: #f0c878; font-size: 1.02em; line-height: 1; }');
        s.push('.head__action { border-radius: 999px !important; background: rgba(8, 22, 42, 0.92) !important; border: 1px solid rgba(56, 189, 248, 0.42) !important; color: #f8fafc !important; }');
        s.push('.head__action.focus, .head__action.hover { background: ' + activeGrad + ' !important; color: #04101f !important; border-color: #f8fafc !important; }');
        s.push('.head__time { color: #f8fafc !important; }');
        s.push('.lampa-suite-season-btn { margin-right: 0.35em !important; }');

        // Плавающая узкая сапфировая капсула левого меню (БЕЗ банта)
        s.push('.wrap__left { overflow: visible !important; }');
        s.push('.wrap__content { padding-left: 0.65em !important; box-sizing: border-box !important; }');
        s.push('.menu { position: relative !important; overflow: visible !important; margin: 0.9em 0.25em 0.7em 0.25em !important; width: calc(100% - 0.5em) !important; max-width: 100% !important; border-radius: 26px !important; background: rgba(6, 16, 32, 0.94) !important; border: 1.5px solid rgba(56, 189, 248, 0.36) !important; padding: 0.52em 0.42em !important; }');
        s.push('.menu__item { border-radius: 14px !important; margin: 0.07em 0 !important; padding: 0.42em 0.65em !important; border: 1px solid transparent !important; color: #e2e8f0 !important; }');
        s.push('.menu__item.focus, .menu__item.traverse, .menu__item.hover { background: ' + activeGrad + ' !important; color: #04101f !important; border-color: #f0f9ff !important; transform: none !important; }');
        s.push('.menu__item.focus .menu__ico svg, .menu__item.traverse .menu__ico svg, .menu__item.hover .menu__ico svg { color: #04101f !important; }');

        // Статичная сезонная линия сверху (0% CPU/GPU анимации, без хвойных «сапог»!)
        s.push('#lampa-suite-season-bar { position: fixed; top: 0; left: 0; right: 0; height: 48px; pointer-events: none !important; z-index: 20 !important; overflow: hidden; }');
        s.push('#lampa-suite-season-bar svg { display: block; width: 100%; height: 100%; }');
        s.push('body.lampa-suite-player-on #lampa-suite-season-bar { display: none !important; }');

        // Заголовки лент с цианово-золотой вертикальной полоской
        s.push('.items-line__head { margin-bottom: 0.88em !important; padding-top: 0.22em !important; position: relative !important; z-index: 2 !important; }');
        s.push('.items-line__body { padding-top: 0.18em !important; }');
        s.push('.items-line__title { font-weight: 700 !important; color: #f8fafc !important; border-left: 3.5px solid #38bdf8 !important; padding-left: 0.5em !important; }');

        // Карточки: двойная бело-голубая рамка фокуса (без scale и box-shadow — 60fps!)
        s.push('.card__view, .card__img { border-radius: 14px !important; }');
        s.push('.card__view { box-shadow: none !important; }');
        s.push('.card__view::after { top: -2px !important; left: -2px !important; right: -2px !important; bottom: -2px !important; border-radius: 14px !important; border: 2px solid transparent !important; box-shadow: none !important; }');
        s.push('.card.focus .card__view, .card.hover .card__view { transform: none !important; box-shadow: none !important; }');
        s.push('.card.focus .card__view::after, .card.hover .card__view::after { border-color: #f8fafc !important; outline: 2px solid #38bdf8 !important; outline-offset: 2px !important; box-shadow: none !important; }');

        // Рейтинг слева вверху (звёздное золото), TV/Фильм справа вверху (арктический циан)
        s.push('.card__vote { position: absolute !important; top: 0.42em !important; left: 0.42em !important; right: auto !important; bottom: auto !important; margin: 0 !important; border-radius: 7px !important; background: rgba(5, 13, 26, 0.92) !important; color: #f0c878 !important; border: 1px solid #f0c878 !important; font-weight: 700 !important; padding: 0.12em 0.44em !important; z-index: 4 !important; line-height: 1.25 !important; }');
        s.push('.card__type { position: absolute !important; top: 0.42em !important; right: 0.42em !important; left: auto !important; bottom: auto !important; margin: 0 !important; border-radius: 7px !important; background: #0284c7 !important; color: #ffffff !important; border: 1px solid rgba(186, 230, 253, 0.45) !important; font-weight: 700 !important; padding: 0.12em 0.44em !important; z-index: 4 !important; line-height: 1.25 !important; }');
        s.push('.card__quality { border-radius: 7px !important; background: rgba(7, 89, 133, 0.92) !important; color: #f8fafc !important; border: 1px solid #38bdf8 !important; font-weight: 700 !important; }');
        s.push('.card__icons { top: 2.35em !important; }');
        s.push('.card__title { color: #f8fafc !important; }');

        // Кнопки карточки и модальные окна
        s.push('.full-start__button { border-radius: 999px !important; background: rgba(8, 22, 42, 0.92) !important; border: 1px solid rgba(56, 189, 248, 0.42) !important; padding: 0.62em 1.15em !important; font-weight: 600 !important; color: #f8fafc !important; }');
        s.push('.full-start__button.focus, .full-start__button.hover { background: ' + activeGrad + ' !important; color: #04101f !important; border-color: #f8fafc !important; }');
        s.push('.full-start__button.lampa-suite-bg-active { border-color: #f0c878 !important; color: #f0c878 !important; }');
        s.push('.simple-button { border-radius: 12px !important; background: rgba(8, 22, 42, 0.92) !important; border: 1px solid rgba(56, 189, 248, 0.34) !important; color: #f8fafc !important; }');
        s.push('.simple-button.focus, .simple-button.hover { background: ' + activeGrad + ' !important; color: #04101f !important; border-color: #f8fafc !important; }');
        s.push('.full-start-new__poster img, .full-start__poster img { border-radius: 16px !important; }');
        s.push('.settings__content, .selectbox__content, .modal__content { background: #071224 !important; border: 1px solid rgba(56, 189, 248, 0.40) !important; border-radius: 20px !important; }');
        s.push('.settings-param, .settings-folder, .selectbox-item { border-radius: 12px !important; margin-bottom: 0.2em !important; }');
        s.push('.settings-param.focus, .settings-folder.focus, .selectbox-item.focus { background: ' + activeGrad + ' !important; color: #04101f !important; }');
        return s.join('\n');
    }

    function applySkinBranding() {
        $('.head__title .lampa-suite-brand-pill').remove();
        if (!getSetting('suite_mod_ui') || !getSetting('suite_tokyo_skin')) return;
        var titleEl = $('.head__title');
        if (titleEl.length) {
            titleEl.prepend('<span class="lampa-suite-brand-pill"><span class="lampa-suite-brand-star">✦</span>AURORA+</span>');
        }
    }

    function getSeasonBtnSvg(season) {
        if (season === 'spring') {
            return '<circle cx="12" cy="12" r="2.2" fill="#f9a8d4"></circle><path d="M12 3c1.8 2.2 1.8 4.4 0 6-1.8-1.6-1.8-3.8 0-6zM21 12c-2.2 1.8-4.4 1.8-6 0 1.6-1.8 3.8-1.8 6 0zM12 21c-1.8-2.2-1.8-4.4 0-6 1.8 1.6 1.8 3.8 0 6zM3 12c2.2-1.8 4.4-1.8 6 0-1.6 1.8-3.8 1.8-6 0z" stroke="#f9a8d4" stroke-width="1.6" fill="none"></path>';
        }
        if (season === 'summer') {
            return '<circle cx="12" cy="12" r="4" stroke="#f0c878" stroke-width="2" fill="none"></circle><path d="M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1L7 17M17 7l2.1-2.1" stroke="#f0c878" stroke-width="1.8" stroke-linecap="round"></path>';
        }
        if (season === 'autumn') {
            return '<path d="M12 2l2.2 5.2L19 5.5l-2.2 4.8L21 12l-5.2 2.2 1.2 4.3-4-2.2V22h-2v-5.7l-4 2.2 1.2-4.3L3 12l4.2-1.7L5 5.5l4.8 1.7z" stroke="#fb923c" stroke-width="1.6" fill="none" stroke-linejoin="round"></path>';
        }
        if (season === 'none') {
            return '<path d="M12 3l2.1 6.2L20 12l-5.9 2.8L12 21l-2.1-6.2L4 12l5.9-2.8z" stroke="#38bdf8" stroke-width="1.8" fill="none" stroke-linejoin="round"></path>';
        }
        // winter (snowflake)
        return '<path d="M12 2v20M2 12h20M4.9 4.9l14.2 14.2M19.1 4.9L4.9 19.1" stroke="#7dd3fc" stroke-width="1.8" stroke-linecap="round"></path>';
    }

    function updateSeasonBtnIcon() {
        var btn = $('.lampa-suite-season-btn svg');
        if (!btn.length) return;
        btn.html(getSeasonBtnSvg(String(getSetting('suite_season_decor') || 'winter')));
    }

    function buildSeasonBarSvg(season) {
        if (season === 'winter') {
            // Изящная тонкая гирлянда БЕЗ угловых хвойных «сапог»!
            return '<svg viewBox="0 0 1920 48" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">' +
                '<defs><linearGradient id="asLineW" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#38bdf8"/><stop offset="50%" stop-color="#f0c878"/><stop offset="100%" stop-color="#38bdf8"/></linearGradient></defs>' +
                '<rect x="0" y="0" width="1920" height="2.5" fill="url(#asLineW)" opacity="0.85"/>' +
                '<path d="M0,3 Q160,30 320,5 Q480,30 640,5 Q800,30 960,5 Q1120,30 1280,5 Q1440,30 1600,5 Q1760,30 1920,3" fill="none" stroke="#94a3b8" stroke-width="1.4" opacity="0.72"/>' +
                '<circle cx="80" cy="14" r="6" fill="#f0c878" opacity="0.22"/><circle cx="80" cy="14" r="2.6" fill="#fef08a"/>' +
                '<circle cx="160" cy="17" r="6" fill="#38bdf8" opacity="0.24"/><circle cx="160" cy="17" r="2.6" fill="#bae6fd"/>' +
                '<circle cx="240" cy="14" r="6" fill="#f0c878" opacity="0.22"/><circle cx="240" cy="14" r="2.6" fill="#fef08a"/>' +
                '<circle cx="400" cy="14" r="6" fill="#38bdf8" opacity="0.24"/><circle cx="400" cy="14" r="2.6" fill="#bae6fd"/>' +
                '<circle cx="480" cy="17" r="6" fill="#f0c878" opacity="0.22"/><circle cx="480" cy="17" r="2.6" fill="#fef08a"/>' +
                '<circle cx="560" cy="14" r="6" fill="#38bdf8" opacity="0.24"/><circle cx="560" cy="14" r="2.6" fill="#bae6fd"/>' +
                '<circle cx="720" cy="14" r="6" fill="#f0c878" opacity="0.22"/><circle cx="720" cy="14" r="2.6" fill="#fef08a"/>' +
                '<circle cx="800" cy="17" r="6" fill="#38bdf8" opacity="0.24"/><circle cx="800" cy="17" r="2.6" fill="#bae6fd"/>' +
                '<circle cx="880" cy="14" r="6" fill="#f0c878" opacity="0.22"/><circle cx="880" cy="14" r="2.6" fill="#fef08a"/>' +
                '<circle cx="1040" cy="14" r="6" fill="#38bdf8" opacity="0.24"/><circle cx="1040" cy="14" r="2.6" fill="#bae6fd"/>' +
                '<circle cx="1120" cy="17" r="6" fill="#f0c878" opacity="0.22"/><circle cx="1120" cy="17" r="2.6" fill="#fef08a"/>' +
                '<circle cx="1200" cy="14" r="6" fill="#38bdf8" opacity="0.24"/><circle cx="1200" cy="14" r="2.6" fill="#bae6fd"/>' +
                '<circle cx="1360" cy="14" r="6" fill="#f0c878" opacity="0.22"/><circle cx="1360" cy="14" r="2.6" fill="#fef08a"/>' +
                '<circle cx="1440" cy="17" r="6" fill="#38bdf8" opacity="0.24"/><circle cx="1440" cy="17" r="2.6" fill="#bae6fd"/>' +
                '<circle cx="1520" cy="14" r="6" fill="#f0c878" opacity="0.22"/><circle cx="1520" cy="14" r="2.6" fill="#fef08a"/>' +
                '<circle cx="1680" cy="14" r="6" fill="#38bdf8" opacity="0.24"/><circle cx="1680" cy="14" r="2.6" fill="#bae6fd"/>' +
                '<circle cx="1760" cy="17" r="6" fill="#f0c878" opacity="0.22"/><circle cx="1760" cy="17" r="2.6" fill="#fef08a"/>' +
                '<circle cx="1840" cy="14" r="6" fill="#38bdf8" opacity="0.24"/><circle cx="1840" cy="14" r="2.6" fill="#bae6fd"/>' +
                '<polygon points="320,16 324,23 320,30 316,23" fill="#bae6fd" opacity="0.9"/>' +
                '<polygon points="640,16 644,23 640,30 636,23" fill="#f0c878" opacity="0.9"/>' +
                '<polygon points="960,16 964,23 960,30 956,23" fill="#bae6fd" opacity="0.9"/>' +
                '<polygon points="1280,16 1284,23 1280,30 1276,23" fill="#f0c878" opacity="0.9"/>' +
                '<polygon points="1600,16 1604,23 1600,30 1596,23" fill="#bae6fd" opacity="0.9"/>' +
                '<line x1="320" y1="5" x2="320" y2="16" stroke="#7dd3fc" stroke-width="1"/>' +
                '<line x1="640" y1="5" x2="640" y2="16" stroke="#f0c878" stroke-width="1"/>' +
                '<line x1="960" y1="5" x2="960" y2="16" stroke="#7dd3fc" stroke-width="1"/>' +
                '<line x1="1280" y1="5" x2="1280" y2="16" stroke="#f0c878" stroke-width="1"/>' +
                '<line x1="1600" y1="5" x2="1600" y2="16" stroke="#7dd3fc" stroke-width="1"/>' +
                '</svg>';
        }
        if (season === 'spring') {
            return '<svg viewBox="0 0 1920 48" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">' +
                '<defs><linearGradient id="asLineSp" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#f9a8d4"/><stop offset="50%" stop-color="#fbcfe8"/><stop offset="100%" stop-color="#38bdf8"/></linearGradient></defs>' +
                '<rect x="0" y="0" width="1920" height="2.5" fill="url(#asLineSp)"/>' +
                '<path d="M0,10 Q240,26 480,10 Q720,24 960,8 Q1200,26 1440,10 Q1680,24 1920,10" fill="none" stroke="#831843" stroke-width="2" opacity="0.72"/>' +
                '<g fill="#f9a8d4">' +
                    '<circle cx="140" cy="18" r="5"/><circle cx="150" cy="15" r="4.5" fill="#fff1f2"/><circle cx="144" cy="24" r="3.6"/>' +
                    '<circle cx="380" cy="16" r="5"/><circle cx="390" cy="20" r="4.2" fill="#fff1f2"/>' +
                    '<circle cx="620" cy="19" r="5.2"/><circle cx="630" cy="14" r="4" fill="#fff1f2"/>' +
                    '<circle cx="880" cy="13" r="4.8"/><circle cx="891" cy="18" r="4" fill="#fff1f2"/>' +
                    '<circle cx="1140" cy="19" r="5.2"/><circle cx="1150" cy="15" r="4.2" fill="#fff1f2"/>' +
                    '<circle cx="1390" cy="15" r="5"/><circle cx="1400" cy="21" r="4" fill="#fff1f2"/>' +
                    '<circle cx="1640" cy="18" r="5.2"/><circle cx="1650" cy="13" r="4.2" fill="#fff1f2"/>' +
                    '<circle cx="1820" cy="14" r="4.6"/><circle cx="1830" cy="20" r="3.8" fill="#fff1f2"/>' +
                '</g>' +
                '<g fill="#fde047" opacity="0.85">' +
                    '<circle cx="144" cy="18" r="1.6"/><circle cx="384" cy="18" r="1.6"/><circle cx="624" cy="17" r="1.6"/>' +
                    '<circle cx="884" cy="15" r="1.6"/><circle cx="1144" cy="17" r="1.6"/><circle cx="1394" cy="17" r="1.6"/><circle cx="1644" cy="16" r="1.6"/>' +
                '</g></svg>';
        }
        if (season === 'summer') {
            return '<svg viewBox="0 0 1920 48" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">' +
                '<defs><linearGradient id="asLineSu" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#0ea5e9"/><stop offset="35%" stop-color="#38bdf8"/><stop offset="65%" stop-color="#f0c878"/><stop offset="100%" stop-color="#fbbf24"/></linearGradient></defs>' +
                '<rect x="0" y="0" width="1920" height="3" fill="url(#asLineSu)"/>' +
                '<path d="M0,10 Q180,22 360,10 T720,10 T1080,10 T1440,10 T1800,10 T2160,10" fill="none" stroke="url(#asLineSu)" stroke-width="1.6" opacity="0.58"/>' +
                '<g fill="#fef08a" opacity="0.85">' +
                    '<circle cx="200" cy="18" r="2.2"/><circle cx="520" cy="14" r="2.5"/><circle cx="860" cy="19" r="2.2"/>' +
                    '<circle cx="1220" cy="14" r="2.8"/><circle cx="1540" cy="18" r="2.4"/><circle cx="1780" cy="14" r="2.6"/>' +
                '</g>' +
                '<g fill="#38bdf8" opacity="0.7">' +
                    '<circle cx="360" cy="19" r="2"/><circle cx="700" cy="17" r="2"/><circle cx="1040" cy="20" r="2"/><circle cx="1380" cy="17" r="2"/>' +
                '</g></svg>';
        }
        if (season === 'autumn') {
            return '<svg viewBox="0 0 1920 48" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">' +
                '<defs><linearGradient id="asLineAu" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#dc2626"/><stop offset="50%" stop-color="#f59e0b"/><stop offset="100%" stop-color="#ea580c"/></linearGradient></defs>' +
                '<rect x="0" y="0" width="1920" height="2.5" fill="url(#asLineAu)"/>' +
                '<path d="M0,8 Q240,26 480,8 Q720,26 960,8 Q1200,26 1440,8 Q1680,26 1920,8" fill="none" stroke="#b45309" stroke-width="1.8" opacity="0.78"/>' +
                '<path d="M150,15 l5,4 -2,6 -3,-2 -3,2 -2,-6 z" fill="#ea580c"/>' +
                '<path d="M350,14 l6,4 -2,7 -4,-2 -4,2 -2,-7 z" fill="#dc2626"/>' +
                '<path d="M590,16 l5,4 -2,6 -3,-2 -3,2 -2,-6 z" fill="#f59e0b"/>' +
                '<path d="M840,14 l6,4 -2,7 -4,-2 -4,2 -2,-7 z" fill="#ea580c"/>' +
                '<path d="M1090,16 l5,4 -2,6 -3,-2 -3,2 -2,-6 z" fill="#dc2626"/>' +
                '<path d="M1340,14 l6,4 -2,7 -4,-2 -4,2 -2,-7 z" fill="#f59e0b"/>' +
                '<path d="M1590,16 l5,4 -2,6 -3,-2 -3,2 -2,-6 z" fill="#ea580c"/>' +
                '<path d="M1810,14 l6,4 -2,7 -4,-2 -4,2 -2,-7 z" fill="#dc2626"/>' +
                '<g fill="#f0c878"><circle cx="250" cy="20" r="2.6"/><circle cx="480" cy="14" r="2.6"/><circle cx="720" cy="20" r="2.6"/><circle cx="960" cy="14" r="2.6"/><circle cx="1200" cy="20" r="2.6"/><circle cx="1440" cy="14" r="2.6"/><circle cx="1690" cy="20" r="2.6"/></g>' +
                '</svg>';
        }
        // none — чистая двухцветная линия ARCTIC AURORA 4 (Nordic Starlight)
        return '<svg viewBox="0 0 1920 12" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">' +
            '<defs><linearGradient id="asLineNone" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#38bdf8"/><stop offset="55%" stop-color="#0ea5e9"/><stop offset="100%" stop-color="#f0c878"/></linearGradient></defs>' +
            '<rect x="0" y="0" width="1920" height="3" fill="url(#asLineNone)"/>' +
            '</svg>';
    }

    function ensureSeasonBar() {
        var el = document.getElementById('lampa-suite-season-bar');
        var show = !!getSetting('suite_mod_ui') && !!getSetting('suite_tokyo_skin');
        if (!show) {
            if (el) el.style.display = 'none';
            return;
        }
        var season = String(getSetting('suite_season_decor') || 'winter');
        if (!el) {
            el = document.createElement('div');
            el.id = 'lampa-suite-season-bar';
            document.body.appendChild(el);
        }
        el.innerHTML = buildSeasonBarSvg(season);
        el.style.display = 'block';
        updateSeasonBtnIcon();
    }

    function openSeasonDecorMenu() {
        var cur = String(getSetting('suite_season_decor') || 'winter');
        function lbl(id, txt) { return (cur === id ? '✅ ' : '') + txt; }
        Lampa.Select.show({
            title: '🌦️ Сезонность оформления (0% лагов)',
            items: [
                { title: lbl('winter', '❄️ Зима — Гирлянда Aurora'), subtitle: 'Тонкая гирлянда с золотыми и ледяными огоньками (без сапога)', val: 'winter' },
                { title: lbl('spring', '🌸 Весна — Цветущая сакура'), subtitle: 'Ветка сакуры с розовыми и белыми цветами сверху', val: 'spring' },
                { title: lbl('summer', '☀️ Лето — Солнечный горизонт'), subtitle: 'Тёплая лазурно-золотая волна и искры сверху', val: 'summer' },
                { title: lbl('autumn', '🍁 Осень — Кленовые листья'), subtitle: 'Янтарная ветвь с красными и золотыми листьями', val: 'autumn' },
                { title: lbl('none', '✨ Чистая линия Aurora'), subtitle: 'Максимальный минимализм — только цианово-золотая линия', val: 'none' }
            ],
            onSelect: function (sel) {
                Lampa.Storage.set('suite_season_decor', sel.val);
                applyStyles();
                notify('🌦️ Сезонность: ' + sel.title.replace('✅ ', ''));
                Lampa.Controller.toggle('content');
            },
            onBack: function () { Lampa.Controller.toggle('content'); }
        });
    }

    function buildCss() {
        var css = [];
        var fontScale = parseInt(getSetting('suite_font_scale'), 10) || 100;

        // Очистка шапки (оставляем только Поиск, Настройки и Часы — как на Варианте 2)
        if (getSetting('suite_clean_header')) {
            css.push('.head__actions .open--notice, .head__actions .notice--icon, .head__actions .open--profile, .head__actions .open--premium, .head__actions .open--feed, .head__actions .open--broadcast, .head__actions .open--night, .head__actions .open--fullscreen, .head__actions .head__action--profile, .head__actions .head__action--connect, .head__actions [data-action="profile"], .head__actions [data-action="notice"], .head__actions [data-action="night"], .head__actions [data-action="connect"], .head__actions .head__markers, .head__markers { display: none !important; }');
        }

        // Компактные карточки в 2 полных ряда по 7 шт.
        if (getSetting('suite_compact_cards')) {
            css.push('.items-line { margin-bottom: 0.7em !important; }');
            css.push('.items-line__head { margin-bottom: 0.35em !important; }');
            css.push('.items-line__title { font-size: 1.04em !important; }');
            css.push('.items-cards .card { width: 13.4% !important; min-width: 7.4em !important; margin-right: 0.85% !important; margin-bottom: 0.2em !important; }');
            css.push('.card__title { font-size: 0.82em !important; line-height: 1.18 !important; margin-top: 0.3em !important; }');
            css.push('.card__age { font-size: 0.70em !important; }');
            css.push('.items-cards .scroll__body { padding-bottom: 0.25em !important; }');
        }

        // Чистые кнопки в карточке фильма (MODS + Статус + Похожее + ИИ-анализ)
        if (getSetting('suite_mod_card_info') && getSetting('suite_clean_card_buttons')) {
            css.push('.full-start-new__buttons .button--book, .full-start-new__buttons .button--reaction, .full-start-new__buttons .button--subscribe, .full-start-new__buttons .button--options, .full-start-new__buttons .view--trailer, .full-start-new__buttons .view--torrent, .full-start-new__buttons .button--play { display: none !important; }');
            css.push('.full-start__buttons .button--book, .full-start__buttons .button--reaction, .full-start__buttons .button--subscribe, .full-start__buttons .button--options, .full-start__buttons .view--trailer, .full-start__buttons .view--torrent, .full-start__buttons .button--play { display: none !important; }');
        }

        // Ультра-лёгкий статичный фон (1 слой w780)
        css.push('#lampa-suite-bg-stage { position: fixed; inset: 0; z-index: 0 !important; pointer-events: none; overflow: hidden; contain: layout style paint; }');
        css.push('.lampa-suite-bg-layer { position: absolute; inset: 0; background-size: cover; background-position: right 18%; background-repeat: no-repeat; }');
        css.push('#lampa-suite-bg-vignette { position: absolute; inset: 0; pointer-events: none; }');
        css.push('body.lampa-suite-bg-on .background, body.lampa-suite-bg-on .background * { display: none !important; opacity: 0 !important; visibility: hidden !important; }');
        css.push('body.lampa-suite-bg-paused #lampa-suite-bg-stage { display: none !important; }');

        // Deep Lite ускоритель самой Lampa (не трогает плеер и MODS)
        css.push('body.lampa-suite-deep-lite .card__view, body.lampa-suite-deep-lite .menu__item, body.lampa-suite-deep-lite .items-line, body.lampa-suite-deep-lite .full-start__button, body.lampa-suite-deep-lite .scroll__body { transition: none !important; }');
        css.push('body.lampa-suite-deep-lite .full-start-new__reactions, body.lampa-suite-deep-lite .full-start__reactions, body.lampa-suite-deep-lite .reactions, body.lampa-suite-deep-lite .full-review, body.lampa-suite-deep-lite .full-reviews, body.lampa-suite-deep-lite .card__promo, body.lampa-suite-deep-lite .shots-card { display: none !important; }');
        css.push('.snow, .snowfall, .snowflakes, .winter-snow, .new-year-snow, canvas.snow, #snow, body > canvas { display: none !important; }');

        // Бейджи, карточки Ещё, библиотека, пульс, квиз и GPU TV-скроллер
        css.push('.lampa-suite-badge { display: inline-block; padding: 0.2em 0.6em; margin-right: 0.42em; margin-bottom: 0.32em; border-radius: 6px; font-size: 0.84em; font-weight: 600; vertical-align: middle; }');
        css.push('.lampa-suite-badge--time { background: rgba(255, 255, 255, 0.14); color: #fff; }');
        css.push('.lampa-suite-badge--top { background: #e5b869; color: #061012; font-weight: 800; }');
        css.push('.lampa-suite-badge--new { background: #059669; color: #fff; }');
        css.push('.lampa-suite-badge--status { background: rgba(59, 130, 246, 0.28); color: #93c5fd; border: 1px solid rgba(59, 130, 246, 0.45); }');
        css.push('.lampa-suite-badge--digital { background: rgba(16, 185, 129, 0.25); color: #6ee7b7; border: 1px solid #10b981; }');
        css.push('.lampa-suite-badge--cinema { background: rgba(220, 38, 38, 0.25); color: #fca5a5; border: 1px solid #dc2626; }');
        css.push('.lampa-suite-badge--voice { background: rgba(229, 184, 105, 0.20); color: #f4cb77; border: 1px solid rgba(229, 184, 105, 0.55); }');
        css.push('.lampa-suite-badge--oracle { background: rgba(6, 16, 18, 0.92); color: #10b981; border: 1px solid #10b981; }');
        css.push('.lampa-suite-badge--verdict { display: block; width: fit-content; background: rgba(6, 78, 59, 0.48); color: #ffffff; border: 1px solid rgba(229, 184, 105, 0.55); margin-top: 0.32em; padding: 0.3em 0.75em; font-size: 0.86em; }');
        css.push('.lampa-suite-roadmap { display: flex; flex-wrap: wrap; gap: 0.32em; align-items: center; margin-top: 0.38em; }');
        css.push('.lampa-suite-rm-pill { font-size: 0.72em; font-weight: 700; padding: 0.14em 0.5em; border-radius: 6px; background: rgba(6, 16, 18, 0.92); border: 1px solid rgba(229, 184, 105, 0.36); color: #e5e7eb; }');
        css.push('.lampa-suite-rm-pill.done { background: rgba(6, 78, 59, 0.92); border-color: #10b981; color: #fff; }');
        css.push('.lampa-suite-rm-pill.cur { background: rgba(153, 27, 27, 0.92); border-color: #e5b869; color: #fff; }');

        css.push('.lampa-suite-more-card .card__view { background: linear-gradient(145deg, rgba(2, 132, 199, 0.36), rgba(5, 13, 26, 0.96)) !important; border: 1.5px solid rgba(56, 189, 248, 0.48) !important; display: flex !important; align-items: center !important; justify-content: center !important; }');
        css.push('.lampa-suite-more-card img, .lampa-suite-more-card .card__img, .lampa-suite-more-card .card__vote, .lampa-suite-more-card .card__type, .lampa-suite-more-card .card__age, .lampa-suite-more-card .card__quality, .lampa-suite-more-card .card__icons { display: none !important; }');
        css.push('.lampa-suite-more-inner { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; padding: 1em; gap: 0.6em; z-index: 2; }');
        css.push('.lampa-suite-more-circle { width: 3.2em; height: 3.2em; border-radius: 999px; background: rgba(56, 189, 248, 0.22); display: flex; align-items: center; justify-content: center; border: 1.5px solid #f0c878; color: #fff; }');
        css.push('.lampa-suite-more-label { font-size: 1.1em; font-weight: 800; letter-spacing: 0.06em; text-transform: uppercase; color: #fff; }');
        css.push('.lampa-suite-more-sub { font-size: 0.76em; color: #bae6fd; line-height: 1.2; }');
        css.push('.lampa-suite-more-card.focus .lampa-suite-more-circle { background: #0284c7 !important; border-color: #fff !important; }');

        css.push('.lampa-rate-gold { color: #f4cb77 !important; border-color: #e5b869 !important; }');
        css.push('.lampa-rate-green { color: #34d399 !important; border-color: #10b981 !important; }');
        css.push('.lampa-rate-yellow { color: #facc15 !important; border-color: #eab308 !important; }');
        css.push('.lampa-rate-red { color: #f87171 !important; border-color: #ef4444 !important; }');
        css.push('.lampa-suite-ep-badge { position: absolute; left: 0.38em; bottom: 0.38em; right: 0.38em; background: rgba(6, 16, 18, 0.92); border: 1px solid rgba(229, 184, 105, 0.65); color: #fff; font-size: 0.68em; font-weight: 700; padding: 0.18em 0.4em; border-radius: 7px; text-align: center; z-index: 4; pointer-events: none; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }');
        css.push('.lampa-suite-status-pill { position: absolute; left: 0.38em; right: 0.38em; bottom: 0.38em; padding: 0.18em 0.42em; border-radius: 6px; background: rgba(6, 16, 18, 0.92); border: 1px solid #e5b869; color: #f4cb77; font-size: 0.66em; font-weight: 800; text-align: center; z-index: 5; pointer-events: none; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }');
        css.push('.lampa-suite-status-pill--watching { border-color: #10b981; color: #6ee7b7; }');
        css.push('.lampa-suite-status-pill--season { border-color: #dc2626; background: rgba(153, 27, 27, 0.94); color: #fff; }');

        // Квиз и сетки (Пульс, ИИ-витрины, Похожее, Библиотека)
        css.push('.lampa-suite-quiz-wrap { padding: 0.8em 1.4em 2em 1.4em; }');
        css.push('.lampa-suite-quiz-top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.6em; font-weight: 800; color: #f0c878; font-size: 1.02em; }');
        css.push('.lampa-suite-quiz-bar { height: 7px; border-radius: 99px; background: rgba(255,255,255,0.14); overflow: hidden; margin-bottom: 0.8em; }');
        css.push('.lampa-suite-quiz-bar-fill { height: 100%; background: linear-gradient(90deg, #38bdf8, #f0c878); width: 100%; }');
        css.push('.lampa-suite-quiz-frame { width: 100%; max-height: 48vh; border-radius: 18px; overflow: hidden; border: 2px solid rgba(56,189,248,0.5); background: #050d1a; margin-bottom: 0.9em; }');
        css.push('.lampa-suite-quiz-frame img { width: 100%; height: 46vh; object-fit: cover; display: block; }');
        css.push('.lampa-suite-quiz-opts { display: grid; grid-template-columns: 1fr 1fr; gap: 0.65em; }');
        css.push('.lampa-suite-quiz-opt { padding: 0.85em 1em; border-radius: 14px; background: rgba(7, 18, 36, 0.94); border: 1.5px solid rgba(56,189,248,0.38); color: #fff; font-weight: 700; font-size: 0.95em; cursor: pointer; }');
        css.push('.lampa-suite-quiz-opt.focus { background: linear-gradient(135deg, #38bdf8, #0284c7) !important; border-color: #f8fafc !important; color: #04101f !important; }');
        css.push('.lampa-suite-quiz-opt.correct { background: #065f46 !important; border-color: #10b981 !important; color: #fff !important; }');
        css.push('.lampa-suite-quiz-opt.wrong { background: #7f1d1d !important; border-color: #ef4444 !important; color: #fff !important; }');

        css.push('.lampa-suite-lib-header { display: flex; align-items: center; justify-content: space-between; margin: 0.25em 1.2em 0.55em 1.2em; }');
        css.push('.lampa-suite-lib-title { font-size: 1.35em; font-weight: 800; color: #f8fafc; border-left: 4px solid #38bdf8; padding-left: 0.45em; }');
        css.push('.lampa-suite-lib-tabs { display: flex; flex-wrap: wrap; gap: 0.45em; margin: 0 1.2em 0.65em 1.2em; }');
        css.push('.lampa-suite-lib-tab { padding: 0.36em 0.85em; border-radius: 999px; background: rgba(7, 18, 36, 0.92); border: 1px solid rgba(56,189,248,0.36); color: #e2e8f0; font-size: 0.84em; font-weight: 700; cursor: pointer; }');
        css.push('.lampa-suite-lib-tab.active { background: #f0c878; color: #050d1a; border-color: #f0c878; }');
        css.push('.lampa-suite-lib-tab.focus { background: linear-gradient(135deg, #38bdf8, #0284c7) !important; color: #04101f !important; border-color: #f8fafc !important; }');
        css.push('.lampa-suite-lib-banner { margin: 0 1.2em 0.65em 1.2em; padding: 0.52em 0.95em; border-radius: 12px; background: rgba(12, 42, 74, 0.48); border: 1px solid rgba(56,189,248,0.36); color: #f0c878; font-size: 0.82em; font-weight: 600; }');
        css.push('.lampa-suite-lib-empty { margin: 2em 1.2em; padding: 1.4em; border-radius: 16px; background: rgba(7, 18, 36, 0.90); border: 1px dashed rgba(56,189,248,0.4); color: #cbd5e1; text-align: center; font-size: 0.95em; }');

        css.push('.lampa-suite-page { position: relative; display: flex; flex-direction: column; width: 100%; height: calc(100vh - 5.2em); max-height: calc(100vh - 5.2em); overflow: hidden; box-sizing: border-box; }');
        css.push('.lampa-suite-page-sticky { flex: 0 0 auto; position: relative; z-index: 4; padding-top: 0.25em; }');
        css.push('.lampa-suite-page-viewport { flex: 1 1 auto; position: relative; overflow: hidden; min-height: 0; padding-right: 0.7em; }');
        css.push('.lampa-suite-page-track { position: relative; width: 100%; transform: translate3d(0, 0, 0); padding: 0.25em 0 5em 0; }');
        css.push('.lampa-suite-scrollbar { position: absolute; top: 0.3em; bottom: 0.8em; right: 0.25em; width: 6px; border-radius: 99px; background: rgba(255,255,255,0.12); pointer-events: none; z-index: 6; opacity: 0; }');
        css.push('.lampa-suite-scrollbar.visible { opacity: 1; }');
        css.push('.lampa-suite-scrollbar-thumb { position: absolute; left: 0; top: 0; width: 100%; height: 28%; border-radius: 99px; background: linear-gradient(180deg, #38bdf8, #f0c878); }');
        css.push('.lampa-suite-pulse-count { margin-left: auto; font-size: 0.82em; font-weight: 700; color: #f0c878; background: rgba(5,13,26,0.90); border: 1px solid rgba(56,189,248,0.45); padding: 0.16em 0.65em; border-radius: 999px; }');
        css.push('.lampa-suite-grid-row { display: flex; flex-wrap: nowrap; gap: 0.9%; margin: 0 1.2em 1.05em 1.2em; align-items: stretch; }');
        css.push('.lampa-suite-lib-card { flex: 0 0 15.9%; width: 15.9% !important; min-width: 0 !important; margin: 0 !important; }');
        css.push('.lampa-suite-pulse-card { flex: 0 0 15.9%; width: 15.9% !important; min-width: 0 !important; margin: 0 !important; display: block !important; }');
        css.push('.lampa-suite-pulse-src { font-size: 0.64em; color: #38bdf8; margin-top: 0.14em; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; font-weight: 700; }');
        css.push('.lampa-suite-pulse-why { font-size: 0.67em; line-height: 1.22; color: #f0c878; margin-top: 0.16em; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; opacity: 0.94; }');

        if (getSetting('suite_mod_ui') && getSetting('suite_tokyo_skin')) {
            css.push(buildAuroraStarlightCss());
        }

        if (fontScale !== 100) {
            css.push('html { font-size: ' + fontScale + '% !important; }');
        }
        if (getSetting('suite_hide_card_meta')) {
            css.push('.card__vote, .card__age, .card__type, .card__quality { display: none !important; }');
        }
        if (getSetting('suite_hide_clock')) {
            css.push('.head__time { display: none !important; }');
        }
        if (getSetting('suite_clean_menu')) {
            css.push('.menu .menu__list:first-child .menu__item:not([data-action="main"]):not(.lampa-suite-menu-item) { display: none !important; }');
            css.push('.menu .menu__split, .menu .menu__list:nth-child(n+2) { display: none !important; }');
        }

        var customCss = (getSetting('suite_custom_css') || '').trim();
        if (customCss) css.push(customCss);

        return css.join('\n');
    }

    // --- ЧЁТКИЕ ОБОИ HD+ w1280 (1 СТАТИЧНЫЙ СЛОЙ + МЕНЕДЖЕР УДАЛЕНИЯ И СВОИХ ТАЙТЛОВ) ---
    var bgStageEl = null;
    var bgLayerA = null;
    var bgVignetteEl = null;
    var bgPlaylist = [];
    var bgPlaylistIdx = 0;
    var currentDisplayedBgUrl = '';
    var bgRotateTimer = null;
    var bgFetchingPool = false;
    var bgCurrentComponent = 'main';
    var bgEngineReady = false;

    function getCustomBgShows() {
        var list = Lampa.Storage.get(STORAGE_CUSTOM_BG_SHOWS, []);
        return Array.isArray(list) ? list : [];
    }

    function saveCustomBgShows(arr) {
        Lampa.Storage.set(STORAGE_CUSTOM_BG_SHOWS, Array.isArray(arr) ? arr : []);
    }

    function isCustomBgShow(movieId) {
        if (!movieId) return false;
        var list = getCustomBgShows();
        for (var i = 0; i < list.length; i++) {
            if (list[i] && String(list[i].id) === String(movieId)) return true;
        }
        return false;
    }

    function getBlockedBgState() {
        var st = Lampa.Storage.get(STORAGE_BG_BLOCKED, null);
        if (!st || typeof st !== 'object') st = { urls: [], shows: [] };
        if (!Array.isArray(st.urls)) st.urls = [];
        if (!Array.isArray(st.shows)) st.shows = [];
        return st;
    }

    function saveBlockedBgState(st) {
        Lampa.Storage.set(STORAGE_BG_BLOCKED, st || { urls: [], shows: [] });
    }

    function toggleCustomBgShow(movie, btnEl) {
        if (!movie || !movie.id) return;
        var title = movie.title || movie.name || 'Тайтл';
        var list = getCustomBgShows();
        var idx = -1;
        for (var i = 0; i < list.length; i++) {
            if (list[i] && String(list[i].id) === String(movie.id)) { idx = i; break; }
        }
        if (idx !== -1) {
            list.splice(idx, 1);
            saveCustomBgShows(list);
            if (btnEl) {
                btnEl.removeClass('lampa-suite-bg-active');
                btnEl.find('span').text('В обои');
            }
            bgPlaylistIdx = 0;
            syncAnimeBackground();
            notify('🗑️ Убрано из обоев: «' + title + '»');
            return;
        }

        var isTv = !!(movie.first_air_date || movie.number_of_seasons || (movie.name && !movie.title));
        notify('🖼️ Добавляем кадры «' + title + '» (HD+)...');
        fetchTmdb(
            (isTv ? 'tv/' : 'movie/') + movie.id + '/images?include_image_language=null,en,ja,ru',
            0,
            function (res) {
                var arr = (res && Array.isArray(res.backdrops)) ? res.backdrops.slice() : [];
                var filtered = arr.filter(function (b) { return b && b.file_path && (!b.width || b.width >= 1000); });
                if (!filtered.length) filtered = arr.filter(function (b) { return b && b.file_path; });
                filtered.sort(function (a, b) {
                    var aNull = a.iso_639_1 === null ? 1 : 0;
                    var bNull = b.iso_639_1 === null ? 1 : 0;
                    if (aNull !== bNull) return bNull - aNull;
                    return (b.vote_average || 0) - (a.vote_average || 0);
                });
                var urls = [];
                for (var j = 0; j < filtered.length && urls.length < 4; j++) {
                    urls.push(Lampa.TMDB.image('t/p/w1280' + filtered[j].file_path));
                }
                if (!urls.length && movie.backdrop_path) {
                    urls.push(Lampa.TMDB.image('t/p/w1280' + movie.backdrop_path));
                }
                if (!urls.length) {
                    notify('У этого тайтла нет подходящих обоев в TMDB');
                    return;
                }
                var cur = getCustomBgShows();
                cur.unshift({ id: movie.id, title: title, urls: urls });
                saveCustomBgShows(cur);
                if (getSetting('suite_bg_pack') === 'off') Lampa.Storage.set('suite_bg_pack', 'all_winter');
                if (btnEl) {
                    btnEl.addClass('lampa-suite-bg-active');
                    btnEl.find('span').text('В обоях');
                }
                bgPlaylistIdx = 0;
                syncAnimeBackground();
                showBgUrl(urls[0]);
                notify('✅ Добавлено в обои: «' + title + '» (' + urls.length + ' кадр.)');
            },
            function () {
                if (movie.backdrop_path) {
                    var u = Lampa.TMDB.image('t/p/w1280' + movie.backdrop_path);
                    var cur2 = getCustomBgShows();
                    cur2.unshift({ id: movie.id, title: title, urls: [u] });
                    saveCustomBgShows(cur2);
                    if (getSetting('suite_bg_pack') === 'off') Lampa.Storage.set('suite_bg_pack', 'all_winter');
                    if (btnEl) {
                        btnEl.addClass('lampa-suite-bg-active');
                        btnEl.find('span').text('В обоях');
                    }
                    bgPlaylistIdx = 0;
                    syncAnimeBackground();
                    showBgUrl(u);
                    notify('✅ Добавлено в обои: «' + title + '» (1 кадр)');
                } else {
                    notify('Ошибка загрузки кадров из TMDB');
                }
            }
        );
    }

    function openWallpaperManager() {
        var pack = getSetting('suite_bg_pack') || 'all_winter';
        var blocked = getBlockedBgState();
        var customList = getCustomBgShows();
        var items = [
            {
                title: pack === 'off' ? '▶️ Включить обои обратно' : '🚫 Выключить все обои (чистый тёмный фон)',
                subtitle: pack === 'off' ? 'Сейчас обои отключены' : 'Сейчас активно кадров: ' + bgPlaylist.length,
                act: 'toggle_all'
            }
        ];
        if (currentDisplayedBgUrl) {
            items.push({
                title: '🗑️ Удалить текущие обои с экрана',
                subtitle: 'Скрыть этот конкретный кадр навсегда и переключить',
                act: 'block_current'
            });
        }
        customList.forEach(function (entry, idx) {
            if (!entry || !entry.title) return;
            items.push({
                title: '🗑️ Мои: ' + entry.title,
                subtitle: 'Кадров: ' + ((entry.urls && entry.urls.length) || 0) + ' • нажмите, чтобы удалить',
                act: 'del_custom',
                idx: idx
            });
        });
        items.push({
            title: (blocked.shows.indexOf('maomao_art') !== -1 ? '⬜ ' : '✅ ') + 'Арт Мао Мао (зима)',
            subtitle: 'Нажмите, чтобы вкл/выкл',
            act: 'toggle_show',
            showKey: 'maomao_art'
        });
        ANIME_BG_SHOWS.forEach(function (sh) {
            var isOff = blocked.shows.indexOf(sh.key) !== -1;
            items.push({
                title: (isOff ? '⬜ ' : '✅ ') + sh.name,
                subtitle: isOff ? 'Скрыто из обоев (нажмите, чтобы вернуть)' : 'Включено в ротации (нажмите, чтобы убрать)',
                act: 'toggle_show',
                showKey: sh.key
            });
        });
        if (blocked.urls.length || blocked.shows.length) {
            items.push({
                title: '♻️ Восстановить все удалённые обои',
                subtitle: 'Скрытых кадров: ' + blocked.urls.length + ' • скрытых аниме: ' + blocked.shows.length,
                act: 'restore_all'
            });
        }

        Lampa.Select.show({
            title: '🖼️ Управление обоями (HD+ w1280)',
            items: items,
            onSelect: function (sel) {
                if (sel.act === 'toggle_all') {
                    var nextPack = (getSetting('suite_bg_pack') === 'off') ? 'all_winter' : 'off';
                    Lampa.Storage.set('suite_bg_pack', nextPack);
                    syncAnimeBackground();
                    notify(nextPack === 'off' ? '🚫 Обои отключены' : '▶️ Обои включены');
                } else if (sel.act === 'block_current') {
                    var st = getBlockedBgState();
                    if (currentDisplayedBgUrl && st.urls.indexOf(currentDisplayedBgUrl) === -1) {
                        st.urls.push(currentDisplayedBgUrl);
                        saveBlockedBgState(st);
                    }
                    bgPlaylist = buildBgPlaylist(getCachedBgPool());
                    bgPlaylistIdx = 0;
                    if (bgPlaylist.length) showBgUrl(bgPlaylist[0]);
                    else syncAnimeBackground();
                    notify('🗑️ Кадр удалён из ротации');
                } else if (sel.act === 'del_custom') {
                    var cl = getCustomBgShows();
                    var removed = cl.splice(sel.idx, 1);
                    saveCustomBgShows(cl);
                    bgPlaylistIdx = 0;
                    syncAnimeBackground();
                    notify('🗑️ Удалено: ' + ((removed[0] && removed[0].title) || ''));
                } else if (sel.act === 'toggle_show') {
                    var st2 = getBlockedBgState();
                    var pos = st2.shows.indexOf(sel.showKey);
                    if (pos === -1) st2.shows.push(sel.showKey);
                    else st2.shows.splice(pos, 1);
                    saveBlockedBgState(st2);
                    bgPlaylistIdx = 0;
                    syncAnimeBackground();
                } else if (sel.act === 'restore_all') {
                    saveBlockedBgState({ urls: [], shows: [] });
                    bgPlaylistIdx = 0;
                    syncAnimeBackground();
                    notify('♻️ Все удалённые обои восстановлены');
                }
                openWallpaperManager();
            },
            onBack: function () { Lampa.Controller.toggle('content'); }
        });
    }

    function getCachedBgPool() {
        var data = Lampa.Storage.get(STORAGE_BG_POOL, null);
        if (data && data.items && data.ts && (Date.now() - data.ts < 7 * 86400000)) {
            return data.items;
        }
        return null;
    }

    function fetchAnimeBackdropsPool(onDone) {
        var cached = getCachedBgPool();
        if (cached) { if (onDone) onDone(cached); return; }
        if (bgFetchingPool) return;
        bgFetchingPool = true;

        var items = {};
        var pending = ANIME_BG_SHOWS.length;
        function finishOne() {
            pending--;
            if (pending <= 0) {
                bgFetchingPool = false;
                Lampa.Storage.set(STORAGE_BG_POOL, { ts: Date.now(), items: items });
                if (onDone) onDone(items);
            }
        }

        ANIME_BG_SHOWS.forEach(function (show) {
            items[show.key] = [];
            fetchTmdb(
                'tv/' + show.tvId + '/images?include_image_language=null,en,ja,ru',
                0,
                function (res) {
                    var list = (res && Array.isArray(res.backdrops)) ? res.backdrops.slice() : [];
                    var filtered = list.filter(function (b) { return b && b.file_path && (!b.width || b.width >= 1000); });
                    if (!filtered.length) filtered = list.filter(function (b) { return b && b.file_path; });
                    filtered.sort(function (a, b) {
                        var aNull = a.iso_639_1 === null ? 1 : 0;
                        var bNull = b.iso_639_1 === null ? 1 : 0;
                        if (aNull !== bNull) return bNull - aNull;
                        return (b.vote_average || 0) - (a.vote_average || 0);
                    });
                    var urls = [];
                    for (var i = 0; i < filtered.length && urls.length < 4; i++) {
                        urls.push(Lampa.TMDB.image('t/p/w1280' + filtered[i].file_path));
                    }
                    if (urls.length) {
                        items[show.key] = urls;
                        finishOne();
                    } else {
                        fetchTmdb('tv/' + show.tvId, 0, function (det) {
                            if (det && det.backdrop_path) {
                                items[show.key] = [Lampa.TMDB.image('t/p/w1280' + det.backdrop_path)];
                            }
                            finishOne();
                        }, finishOne);
                    }
                },
                finishOne
            );
        });
    }

    function buildBgPlaylist(pool) {
        var pack = getSetting('suite_bg_pack') || 'all_winter';
        var result = [];
        if (pack === 'off') return result;
        var blocked = getBlockedBgState();

        function pushUrl(u) {
            if (u && blocked.urls.indexOf(u) === -1 && result.indexOf(u) === -1) {
                result.push(u);
            }
        }

        if (pack === 'custom') {
            var customUrl = (getSetting('suite_custom_bg_url') || '').trim();
            if (customUrl) pushUrl(customUrl);
            else pushUrl(MAOMAO_WINTER_BG_URL);
            return result;
        }
        if (pack === 'my_custom_wallpapers') {
            getCustomBgShows().forEach(function (entry) {
                if (entry && Array.isArray(entry.urls)) {
                    entry.urls.forEach(pushUrl);
                }
            });
            return result;
        }
        if (pack === 'maomao_only') {
            if (blocked.shows.indexOf('maomao_art') === -1) pushUrl(MAOMAO_WINTER_BG_URL);
            if (pool && Array.isArray(pool.maomao)) pool.maomao.forEach(pushUrl);
            return result;
        }
        if (pack === 'all_winter') {
            // Сначала пользовательские обои, добавленные кнопкой «В обои»
            getCustomBgShows().forEach(function (entry) {
                if (entry && Array.isArray(entry.urls)) {
                    entry.urls.slice(0, 2).forEach(pushUrl);
                }
            });
            if (blocked.shows.indexOf('maomao_art') === -1) pushUrl(MAOMAO_WINTER_BG_URL);
            if (pool) {
                for (var round = 0; round < 4; round++) {
                    for (var s = 0; s < ANIME_BG_SHOWS.length; s++) {
                        var sk = ANIME_BG_SHOWS[s].key;
                        if (blocked.shows.indexOf(sk) !== -1) continue;
                        var arr = pool[sk];
                        if (arr && arr[round]) pushUrl(arr[round]);
                    }
                }
            }
            return result;
        }
        if (pool && Array.isArray(pool[pack]) && pool[pack].length && blocked.shows.indexOf(pack) === -1) {
            pool[pack].forEach(pushUrl);
            return result;
        }
        if (blocked.shows.indexOf('maomao_art') === -1) pushUrl(MAOMAO_WINTER_BG_URL);
        return result;
    }

    function ensureBgStage() {
        if (bgStageEl) return;
        bgStageEl = document.createElement('div');
        bgStageEl.id = 'lampa-suite-bg-stage';
        bgLayerA = document.createElement('div');
        bgLayerA.className = 'lampa-suite-bg-layer';
        bgVignetteEl = document.createElement('div');
        bgVignetteEl.id = 'lampa-suite-bg-vignette';
        bgStageEl.appendChild(bgLayerA);
        bgStageEl.appendChild(bgVignetteEl);
        if (document.body.firstChild) document.body.insertBefore(bgStageEl, document.body.firstChild);
        else document.body.appendChild(bgStageEl);
    }

    function applyBgVignette() {
        if (!bgVignetteEl) return;
        var dim = getSetting('suite_bg_dim') || 'mid';
        if (dim === 'light') {
            bgVignetteEl.style.background = 'linear-gradient(90deg, rgba(5,13,26,0.68) 0%, rgba(5,13,26,0.32) 52%, rgba(5,13,26,0.10) 100%), linear-gradient(180deg, rgba(5,13,26,0.18) 0%, rgba(5,13,26,0.22) 50%, rgba(5,13,26,0.68) 100%)';
        } else if (dim === 'strong') {
            bgVignetteEl.style.background = 'linear-gradient(90deg, rgba(5,13,26,0.92) 0%, rgba(5,13,26,0.72) 54%, rgba(5,13,26,0.48) 100%), linear-gradient(180deg, rgba(5,13,26,0.46) 0%, rgba(5,13,26,0.58) 50%, rgba(5,13,26,0.92) 100%)';
        } else {
            bgVignetteEl.style.background = 'linear-gradient(90deg, rgba(5,13,26,0.82) 0%, rgba(5,13,26,0.48) 52%, rgba(5,13,26,0.22) 100%), linear-gradient(180deg, rgba(5,13,26,0.28) 0%, rgba(5,13,26,0.38) 50%, rgba(5,13,26,0.82) 100%)';
        }
    }

    function showBgUrl(url) {
        if (!url || !bgLayerA) return;
        currentDisplayedBgUrl = url;
        var img = new Image();
        img.onload = function () {
            if (bgLayerA) bgLayerA.style.backgroundImage = 'url("' + url + '")';
        };
        img.src = url;
    }

    function updateBgPauseState() {
        var pack = getSetting('suite_bg_pack') || 'all_winter';
        var uiOn = !!getSetting('suite_mod_ui');
        var isFullCard = bgCurrentComponent === 'full';
        var shouldHide = !uiOn || pack === 'off' || playerActiveFlag || isFullCard;
        document.body.classList.toggle('lampa-suite-bg-paused', shouldHide);
        document.body.classList.toggle('lampa-suite-bg-on', !shouldHide);
        document.body.classList.toggle('lampa-suite-player-on', !uiOn || playerActiveFlag);
    }

    function rotateAnimeBackgroundNow(showToast) {
        if (!bgPlaylist.length) bgPlaylist = buildBgPlaylist(getCachedBgPool());
        if (!bgPlaylist.length) return;
        bgPlaylistIdx = (bgPlaylistIdx + 1) % bgPlaylist.length;
        showBgUrl(bgPlaylist[bgPlaylistIdx]);
        if (showToast) {
            notify('🖼️ Обои (' + (bgPlaylistIdx + 1) + '/' + bgPlaylist.length + ')');
        }
    }

    function syncAnimeBackground() {
        if (!bgEngineReady) return;
        ensureBgStage();
        applyBgVignette();

        if (bgRotateTimer) { clearInterval(bgRotateTimer); bgRotateTimer = null; }
        updateBgPauseState();
        var pack = getSetting('suite_bg_pack') || 'all_winter';
        if (pack === 'off' || !getSetting('suite_mod_ui')) return;

        var cached = getCachedBgPool();
        bgPlaylist = buildBgPlaylist(cached);
        if (bgPlaylist.length) {
            if (bgPlaylistIdx >= bgPlaylist.length) bgPlaylistIdx = 0;
            showBgUrl(bgPlaylist[bgPlaylistIdx]);
        }
        if (!cached) {
            fetchAnimeBackdropsPool(function (pool) {
                bgPlaylist = buildBgPlaylist(pool);
                if (bgPlaylist.length && bgPlaylistIdx === 0) showBgUrl(bgPlaylist[0]);
            });
        }
        var sec = parseInt(getSetting('suite_bg_interval'), 10);
        if (isNaN(sec)) sec = 60;
        if (sec > 0) {
            bgRotateTimer = setInterval(function () {
                if (document.body.classList.contains('lampa-suite-bg-paused')) return;
                if (bgPlaylist.length > 1) rotateAnimeBackgroundNow(false);
            }, sec * 1000);
        }
    }

    function initAnimeBackgroundEngine() {
        bgEngineReady = true;
        ensureBgStage();
        syncAnimeBackground();
        if (Lampa.Listener && Lampa.Listener.follow) {
            Lampa.Listener.follow('activity', function (e) {
                if (e && e.type === 'start' && e.component) {
                    bgCurrentComponent = e.component;
                    updateBgPauseState();
                }
            });
        }
        if (Lampa.Player && Lampa.Player.listener) {
            Lampa.Player.listener.follow('start', function () {
                playerActiveFlag = true;
                updateBgPauseState();
            });
            Lampa.Player.listener.follow('destroy', function () {
                playerActiveFlag = false;
                setTimeout(updateBgPauseState, 200);
            });
        }
    }

    function applyStyles() {
        var existing = document.getElementById(STYLE_ID);
        if (existing && existing.parentNode) existing.parentNode.removeChild(existing);
        var styleEl = document.createElement('style');
        styleEl.id = STYLE_ID;
        styleEl.type = 'text/css';
        styleEl.appendChild(document.createTextNode(buildCss()));
        document.head.appendChild(styleEl);

        document.body.classList.toggle('lampa-suite-deep-lite', !!getSetting('suite_deep_lite'));
        applySkinBranding();
        ensureSeasonBar();
        syncAnimeBackground();
    }
    // =========================================================================
    // МОДУЛЬ 2: ПОДБОРКИ + АНИМЕ + ДОРАМЫ + СОРТИРОВКА + НАСТРОЕНИЕ + КОНСТРУКТОР
    // =========================================================================
    function replaceSortInUrl(url, media, sortMode) {
        var today = getTodayIso();
        var dateField = media === 'tv' ? 'first_air_date' : 'primary_release_date';
        var workUrl = url;
        if (workUrl.indexOf('trending/') === 0) {
            workUrl = 'discover/' + (media === 'tv' ? 'tv' : 'movie') + '?vote_count.gte=50';
        }
        var cleaned = workUrl.replace(/([?&])sort_by=[^&]*/g, '$1').replace(/&&+/g, '&').replace(/\?&/, '?').replace(/[?&]$/, '');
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
        return workUrl;
    }

    function openCollectionWithSort(col, sortMode) {
        resolveUrlWithKeywords(col.url, col.kwTerms, function (resolvedUrl) {
            var finalUrl = sortMode === 'default' ? resolvedUrl : replaceSortInUrl(resolvedUrl, col.media || 'movie', sortMode);
            Lampa.Activity.push({
                url: finalUrl,
                title: col.title,
                component: 'category_full',
                source: 'tmdb',
                card_type: true,
                page: 1
            });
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
            if (!groupMap[col.group]) { groupMap[col.group] = []; groups.push(col.group); }
            groupMap[col.group].push(col);
        });

        var items = [
            { title: '🚀 Пульс 24ч — Взлёт дня', subtitle: 'Свежие прорывы последних суток', special: 'pulse' },
            { title: '🤖 Мои ИИ-витрины (генератор одной фразой)', subtitle: 'Сохранённые полки по вашему описанию', special: 'ai_showcases' },
            { title: '🎭 Гид по Мультивселенным и Хронологии', subtitle: 'Fate, Monogatari, JoJo, Marvel, Звёздные войны, LOTR', special: 'multiverse' },
            { title: '🌍 Кино-Карта Мира (по регионам)', subtitle: 'Азия, Европа, Латинская Америка, Океания', special: 'worldmap' },
            { title: '✨ Потому что вы смотрели...', subtitle: 'Умная лента по вашей истории просмотров', special: 'because' },
            { title: '🌸 Сезонный трекер Аниме', subtitle: 'Выбор аниме по конкретному сезону и году', special: 'anime_season' },
            { title: '🗓️ Календарь кинопремьер', subtitle: 'Громкие релизы ближайших 30 дней', special: 'premieres' },
            { title: '🎭 Подбор по настроению', subtitle: 'Живые сценарии на вечер', special: 'mood' },
            { title: '🛠️ Конструктор своей подборки', subtitle: 'Страна + Жанр + Рейтинг + Сортировка', special: 'builder' },
            { title: '📂 Мои папки', subtitle: 'С друзьями, На выходные, Пересмотреть, Жду', special: 'folders' },
            { title: '📅 Календарь выхода серий', subtitle: 'Ближайшие эпизоды из Избранного', special: 'calendar' }
        ];

        groups.forEach(function (g) {
            items.push({ title: g, subtitle: 'Подборок: ' + groupMap[g].length, groupName: g });
        });

        Lampa.Select.show({
            title: 'Подборки (Lampa Suite)',
            items: items,
            onSelect: function (selected) {
                if (selected.special === 'pulse') { openPulse24hMenu(); return; }
                if (selected.special === 'ai_showcases') { openSavedAiShowcases(); return; }
                if (selected.special === 'multiverse') { openMultiverseGuides(); return; }
                if (selected.special === 'worldmap') { openWorldCinemaMap(); return; }
                if (selected.special === 'because') { openBecauseYouWatched(); return; }
                if (selected.special === 'anime_season') { openAnimeSeasonTracker(); return; }
                if (selected.special === 'premieres') { openPremiereCalendar(); return; }
                if (selected.special === 'mood') { openMoodPicker(); return; }
                if (selected.special === 'builder') { openCustomBuilder(); return; }
                if (selected.special === 'folders') { openMyFoldersMenu(); return; }
                if (selected.special === 'calendar') { openSeriesCalendar(false); return; }
                var subItems = groupMap[selected.groupName].map(function (col) {
                    return { title: col.title, subtitle: col.subtitle, collection: col };
                });
                function showGroup() {
                    Lampa.Select.show({
                        title: selected.groupName,
                        items: subItems,
                        onSelect: function (selectedCol) { askSortAndOpenCollection(selectedCol.collection, showGroup); },
                        onBack: openCollectionsMenu
                    });
                }
                showGroup();
            },
            onBack: function () { Lampa.Controller.toggle('menu'); }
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
    function detectMovieCategory(movie) {
        var isTv = !!(movie.first_air_date || movie.number_of_seasons || (movie.name && !movie.title));
        var genreIds = [];
        if (Array.isArray(movie.genres)) {
            movie.genres.forEach(function (g) { if (g && g.id) genreIds.push(g.id); });
        } else if (Array.isArray(movie.genre_ids)) {
            genreIds = movie.genre_ids.slice();
        }

        var countries = [];
        if (Array.isArray(movie.origin_country)) {
            countries = movie.origin_country.slice();
        } else if (Array.isArray(movie.production_countries)) {
            movie.production_countries.forEach(function (c) { if (c && c.iso_3166_1) countries.push(c.iso_3166_1); });
        }

        var origLang = (movie.original_language || '').toLowerCase();
        var hasAnim = genreIds.indexOf(16) !== -1;
        var isJP = countries.indexOf('JP') !== -1 || origLang === 'ja';
        var isAsianDramaCountry = countries.indexOf('KR') !== -1 || countries.indexOf('CN') !== -1 || countries.indexOf('TW') !== -1 || origLang === 'ko' || origLang === 'zh';

        var isAnime = hasAnim && isJP;
        var isDorama = isTv && !hasAnim && (isAsianDramaCountry || isJP);

        var subGenres = genreIds.filter(function (id) { return id !== 16; }).slice(0, 2);

        return {
            isTv: isTv,
            isAnime: isAnime,
            isDorama: isDorama,
            hasAnim: hasAnim,
            countries: countries,
            origLang: origLang,
            subGenres: subGenres
        };
    }

    function renderCardBadges(movie, render) {
        if (!render || !render.length) return;
        render.find('.lampa-suite-card-bar').remove();
        var badges = [];

        if (getSetting('suite_show_finish_time')) {
            var runtime = movie.runtime || (movie.episode_run_time && movie.episode_run_time[0]) || 0;
            if (runtime > 0) {
                var finishStr = formatFinishTime(runtime);
                badges.push('<span class="lampa-suite-badge lampa-suite-badge--time">⏱ ' + (movie.runtime ? 'Закончится в ' + finishStr : 'Серия до ' + finishStr) + '</span>');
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
                if (ruStatus) badges.push('<span class="lampa-suite-badge lampa-suite-badge--status">' + ruStatus + '</span>');
            }
        }
        var libItem = getLibraryItem(movie.id);
        if (libItem && libItem.status) {
            if (libItem.status === 'watching') badges.push('<span class="lampa-suite-badge lampa-suite-badge--status">▶ Смотрю</span>');
            else if (libItem.status === 'watched') badges.push('<span class="lampa-suite-badge lampa-suite-badge--digital">✓ Просмотрено</span>');
            else if (libItem.status === 'ignored') badges.push('<span class="lampa-suite-badge lampa-suite-badge--cinema">🚫 Скрыто</span>');
        }
        if (libItem && libItem.media === 'tv') {
            var epProgCard = formatEpisodeProgress(libItem);
            if (epProgCard) badges.push('<span class="lampa-suite-badge lampa-suite-badge--time">📺 ' + epProgCard + '</span>');
        }
        if (libItem && libItem.voice) {
            badges.push('<span class="lampa-suite-badge lampa-suite-badge--voice">🎙 ' + libItem.voice + '</span>');
        }
        var oracleText = computeOngoingOracle(movie);
        if (oracleText) {
            badges.push('<span class="lampa-suite-badge lampa-suite-badge--oracle">⏳ ' + oracleText + '</span>');
        }
        if (getSetting('suite_card_verdict')) {
            var vText = buildExpressVerdict(movie);
            if (vText) badges.push('<div class="lampa-suite-badge lampa-suite-badge--verdict">' + vText + '</div>');
        }
        var roadmapHtml = buildSeasonRoadmapHtml(movie, libItem);
        if (!badges.length && !roadmapHtml) return;
        var barHtml = '<div class="lampa-suite-card-bar" style="margin-top: 0.6em; margin-bottom: 0.4em;">' + badges.join('') + roadmapHtml + '</div>';
        var target = render.find('.full-start-new__details, .full-start__details').first();
        if (target.length) target.after(barHtml);
    }

    // Новое (#4): Кнопка «Похожее» прямо в карточке (0% нагрузки в фоне)
    function openSimilarMoviesModal(movie) {
        if (!movie || !movie.id) return;
        var isTv = !!(movie.first_air_date || movie.number_of_seasons || (movie.name && !movie.title));
        var title = movie.title || movie.name || '';
        notify('🎬 Ищем похожие на «' + title + '»...');

        function handleList(res) {
            var raw = (res && Array.isArray(res.results)) ? res.results : [];
            var out = [];
            for (var i = 0; i < raw.length && out.length < 20; i++) {
                var it = raw[i];
                if (!it || !it.id || isHiddenFromCatalog(it.id)) continue;
                it.media = it.media_type || (isTv ? 'tv' : 'movie');
                out.push(it);
            }
            if (!out.length) {
                notify('Непросмотренных похожих тайтлов не найдено');
                return;
            }
            openAiGridView('🎬 Похожее: ' + title, out);
        }

        var path = (isTv ? 'tv/' : 'movie/') + movie.id;
        fetchTmdb(path + '/recommendations', 1, function (rec) {
            var arr = (rec && Array.isArray(rec.results)) ? rec.results : [];
            if (arr.length) handleList(rec);
            else fetchTmdb(path + '/similar', 1, handleList, function () { notify('Ошибка загрузки похожих'); });
        }, function () {
            fetchTmdb(path + '/similar', 1, handleList, function () { notify('Ошибка загрузки похожих'); });
        });
    }
    function openMovieStatusMenu(movie, render) {
        var cur = getLibraryItem(movie.id);
        var st = cur ? cur.status : '';
        var curVoice = cur && cur.voice ? cur.voice : '';
        var title = movie.title || movie.name || 'Фильм';

        Lampa.Select.show({
            title: '📌 Статус — ' + title,
            items: [
                { title: (st === 'watching' ? '✅ ' : '') + '▶️ Смотрю (скрыть из подборок)', act: 'watching' },
                { title: (st === 'watched' ? '✅ ' : '') + '✅ Просмотрено (скрыть везде, кроме поиска)', act: 'watched' },
                { title: (st === 'ignored' ? '✅ ' : '') + '🚫 Не интересно (скрыть из каталогов)', act: 'ignored' },
                { title: '🎙️ Озвучка: ' + (curVoice || 'не указана'), subtitle: 'LostFilm, AniLibria, DreamCast, SoftBox или своя', act: 'voice' },
                { title: '↩️ Снять отметку (вернуть в каталоги)', act: 'clear' }
            ],
            onSelect: function (sel) {
                if (sel.act === 'watching' || sel.act === 'watched' || sel.act === 'ignored') {
                    setMovieStatus(movie, sel.act);
                    if (render) renderCardBadges(movie, render);
                    Lampa.Controller.toggle('content');
                } else if (sel.act === 'clear') {
                    setMovieStatus(movie, '');
                    if (render) renderCardBadges(movie, render);
                    Lampa.Controller.toggle('content');
                } else if (sel.act === 'voice') {
                    Lampa.Select.show({
                        title: '🎙️ В какой озвучке смотрю?',
                        items: [
                            { title: 'LostFilm', v: 'LostFilm' },
                            { title: 'AniLibria', v: 'AniLibria' },
                            { title: 'DreamCast', v: 'DreamCast' },
                            { title: 'AniDUB', v: 'AniDUB' },
                            { title: 'SoftBox', v: 'SoftBox' },
                            { title: 'Дубляж', v: 'Дубляж' },
                            { title: 'HDRezka Studio', v: 'HDRezka Studio' },
                            { title: '⌨️ Ввести свою студию...', v: '__custom__' },
                            { title: '🗑️ Убрать озвучку', v: '' }
                        ],
                        onSelect: function (vs) {
                            if (vs.v === '__custom__') {
                                if (!Lampa.Input || !Lampa.Input.edit) return;
                                Lampa.Input.edit({ title: 'Название озвучки', value: curVoice, free: true, nosave: true }, function (txt) {
                                    setMovieVoice(movie, txt);
                                    if (render) renderCardBadges(movie, render);
                                });
                            } else {
                                setMovieVoice(movie, vs.v);
                                if (render) renderCardBadges(movie, render);
                            }
                            Lampa.Controller.toggle('content');
                        },
                        onBack: function () { openMovieStatusMenu(movie, render); }
                    });
                }
            },
            onBack: function () { Lampa.Controller.toggle('content'); }
        });
    }

    function initCardEnhancer() {
        Lampa.Listener.follow('full', function (e) {
            if (e.type !== 'complite' && e.type !== 'complete') return;
            if (!getSetting('suite_mod_card_info')) return;
            if (!e.data || !e.data.movie || !e.object || !e.object.activity) return;

            var movie = e.data.movie;
            lastOpenedMovie = movie;
            var render = e.object.activity.render();
            if (!render || !render.length) return;

            // Мгновенные локальные бейджи (0 сетевых запросов)
            renderCardBadges(movie, render);

            var btnContainer = render.find('.full-start-new__buttons, .full-start__buttons').first();
            if (!btnContainer.length) return;

            if (!btnContainer.find('.lampa-suite-status-btn').length) {
                var stBtn = $(
                    '<div class="full-start__button selector lampa-suite-status-btn">' +
                        '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
                            '<path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path>' +
                        '</svg><span>Статус</span>' +
                    '</div>'
                );
                stBtn.on('hover:enter', function () { openMovieStatusMenu(movie, render); });
                btnContainer.append(stBtn);
            }

            if (!btnContainer.find('.lampa-suite-similar-btn').length) {
                var simBtn = $(
                    '<div class="full-start__button selector lampa-suite-similar-btn">' +
                        '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
                            '<rect x="2" y="7" width="14" height="14" rx="2"></rect>' +
                            '<path d="M8 7V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-2"></path>' +
                        '</svg><span>Похожее</span>' +
                    '</div>'
                );
                simBtn.on('hover:enter', function () { openSimilarMoviesModal(movie); });
                btnContainer.append(simBtn);
            }

            if (!btnContainer.find('.lampa-suite-bg-btn').length) {
                var inBg = isCustomBgShow(movie.id);
                var bgBtn = $(
                    '<div class="full-start__button selector lampa-suite-bg-btn' + (inBg ? ' lampa-suite-bg-active' : '') + '">' +
                        '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
                            '<rect x="3" y="3" width="18" height="18" rx="2"></rect>' +
                            '<circle cx="8.5" cy="8.5" r="1.5"></circle>' +
                            '<polyline points="21 15 16 10 5 21"></polyline>' +
                        '</svg><span>' + (inBg ? 'В обоях' : 'В обои') + '</span>' +
                    '</div>'
                );
                bgBtn.on('hover:enter', function () { toggleCustomBgShow(movie, bgBtn); });
                btnContainer.append(bgBtn);
            }

            if (!btnContainer.find('.lampa-suite-ai-btn').length) {
                var aiBtn = $(
                    '<div class="full-start__button selector lampa-suite-ai-btn">' +
                        '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
                            '<path d="M12 2l2.4 7.2L22 12l-7.6 2.8L12 22l-2.4-7.2L2 12l7.6-2.8z"></path>' +
                        '</svg><span>ИИ-анализ</span>' +
                    '</div>'
                );
                aiBtn.on('hover:enter', function () { openAiCardReview(movie); });
                btnContainer.append(aiBtn);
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

    // Новое (#5): Компактный экспорт/импорт библиотеки («Смотрю / Просмотрено / Скрыто / ЧС»)
    function exportLibraryBackup() {
        var map = getLibraryMap();
        var keys = Object.keys(map);
        var compact = [];
        for (var i = 0; i < keys.length; i++) {
            var it = map[keys[i]];
            if (!it || !it.id) continue;
            compact.push([
                it.id,
                it.media || 'movie',
                it.cat || 'movies',
                it.status || 'watching',
                String(it.title || it.name || '').slice(0, 80),
                (it.release_date || it.first_air_date || '').slice(0, 10),
                it.poster_path || '',
                it.vote_average || 0,
                it.voice || '',
                it.lastSeasonWatched || 0,
                it.lastEpWatched || 0
            ]);
        }
        var bl = getBlacklist();
        var payload = { v: 6, l: compact, b: bl };
        var code = '';
        try {
            code = btoa(unescape(encodeURIComponent(JSON.stringify(payload))));
        } catch (e) {
            code = JSON.stringify(payload);
        }
        var msg = 'Записей в библиотеке: ' + compact.length + ' • В чёрном списке: ' + bl.length +
            '\n\nСохраните этот код (например, сфотографируйте или отправьте себе) и используйте «Импорт бэкапа» при сбросе кэша ТВ:\n\n' + code;
        showAiTextModal('💾 Резервная копия библиотеки', msg);
    }

    function importLibraryBackup() {
        if (!Lampa.Input || !Lampa.Input.edit) return;
        Lampa.Input.edit({ title: 'Вставьте код резервной копии (v6 или JSON)', value: '', free: true, nosave: true }, function (raw) {
            var txt = String(raw || '').trim();
            if (!txt) return;
            var obj = null;
            try {
                obj = JSON.parse(txt);
            } catch (e1) {
                try {
                    obj = JSON.parse(decodeURIComponent(escape(atob(txt))));
                } catch (e2) {
                    notify('❌ Неверный формат кода бэкапа');
                    return;
                }
            }
            if (!obj || typeof obj !== 'object') { notify('❌ Пустой бэкап'); return; }
            var map = getLibraryMap();
            var restored = 0;
            if (Array.isArray(obj.l)) {
                for (var i = 0; i < obj.l.length; i++) {
                    var a = obj.l[i];
                    if (!Array.isArray(a) || !a[0]) continue;
                    var isTv = a[1] === 'tv';
                    map[String(a[0])] = {
                        id: a[0],
                        media: a[1] || 'movie',
                        cat: a[2] || 'movies',
                        status: a[3] || 'watching',
                        title: isTv ? '' : (a[4] || ''),
                        name: isTv ? (a[4] || '') : '',
                        release_date: isTv ? '' : (a[5] || ''),
                        first_air_date: isTv ? (a[5] || '') : '',
                        poster_path: a[6] || '',
                        vote_average: a[7] || 0,
                        voice: a[8] || '',
                        lastSeasonWatched: a[9] || 0,
                        lastEpWatched: a[10] || 0,
                        updatedAt: Date.now()
                    };
                    restored++;
                }
                saveLibraryMap(map);
            }
            if (Array.isArray(obj.b)) {
                Lampa.Storage.set(STORAGE_BLACKLIST, obj.b);
                blacklistCache = null;
                blacklistSetCache = null;
            }
            notify('✅ Восстановлено записей: ' + restored);
        });
    }
    // =========================================================================
    // МНОГОЛЕНТОЧНЫЕ РАЗДЕЛЫ (ФИЛЬМЫ, СЕРИАЛЫ, АНИМЕ, ДОРАМЫ) + ФИЛЬТР СПРАВА
    // =========================================================================
    function getDaysAgoIso(days) {
        var d = new Date(Date.now() - days * 86400000);
        var m = d.getMonth() + 1;
        var day = d.getDate();
        return d.getFullYear() + '-' + (m < 10 ? '0' : '') + m + '-' + (day < 10 ? '0' : '') + day;
    }

    function getSectionConfig(sectionId) {
        var today = getTodayIso();
        var freshStart = getDaysAgoIso(75);
        var seasonStart = getDaysAgoIso(120);
        var ongoingStart = getDaysAgoIso(180);

        if (sectionId === 'anime') {
            return {
                id: 'anime',
                title: 'Аниме',
                media: 'tv',
                rows: [
                    {
                        title: 'Популярное этого сезона (AniList)',
                        media: 'tv',
                        anilistMode: 'season_popular',
                        url: 'discover/tv?with_genres=16&with_origin_country=JP&first_air_date.gte=' + seasonStart + '&first_air_date.lte=' + today + '&sort_by=popularity.desc'
                    },
                    {
                        title: 'Онгоинги сейчас (AniList)',
                        media: 'tv',
                        anilistMode: 'ongoing_fresh',
                        url: 'discover/tv?with_genres=16&with_origin_country=JP&air_date.gte=' + ongoingStart + '&air_date.lte=' + today + '&sort_by=first_air_date.desc&vote_count.gte=5'
                    },
                    {
                        title: 'Популярное аниме',
                        media: 'tv',
                        url: 'discover/tv?with_genres=16&with_origin_country=JP&vote_count.gte=120&sort_by=popularity.desc'
                    },
                    {
                        title: 'Топ по рейтингу (8.0+)',
                        media: 'tv',
                        url: 'discover/tv?with_genres=16&with_origin_country=JP&vote_average.gte=8.0&vote_count.gte=200&sort_by=vote_average.desc'
                    },
                    {
                        title: 'Исекай (Другой мир)',
                        media: 'tv',
                        kwTerms: ['isekai'],
                        url: 'discover/tv?with_genres=16&with_origin_country=JP&sort_by=popularity.desc'
                    },
                    {
                        title: 'Этти и Гарем',
                        media: 'tv',
                        kwTerms: ['ecchi', 'harem'],
                        url: 'discover/tv?with_genres=16&with_origin_country=JP&sort_by=popularity.desc'
                    },
                    {
                        title: 'Полнометражное аниме',
                        media: 'movie',
                        url: 'discover/movie?with_genres=16&with_origin_country=JP&primary_release_date.lte=' + today + '&vote_count.gte=80&sort_by=popularity.desc'
                    }
                ]
            };
        }

        if (sectionId === 'dorama') {
            var noJunk = 'without_genres=16,10764,10767,10763,99';
            return {
                id: 'dorama',
                title: 'Дорамы',
                media: 'tv',
                rows: [
                    {
                        title: 'Новинки дорам (без шоу)',
                        media: 'tv',
                        url: 'discover/tv?with_origin_country=KR|CN|JP&' + noJunk + '&first_air_date.gte=' + freshStart + '&first_air_date.lte=' + today + '&vote_count.gte=3&sort_by=first_air_date.desc'
                    },
                    {
                        title: 'Онгоинги (выходят сейчас)',
                        media: 'tv',
                        url: 'discover/tv?with_origin_country=KR|CN|JP&' + noJunk + '&air_date.gte=' + ongoingStart + '&air_date.lte=' + today + '&sort_by=popularity.desc&vote_count.gte=3'
                    },
                    {
                        title: 'Популярные K-Drama (Корея)',
                        media: 'tv',
                        url: 'discover/tv?with_origin_country=KR&' + noJunk + '&vote_average.gte=7.0&vote_count.gte=50&sort_by=popularity.desc'
                    },
                    {
                        title: 'Популярные C-Drama (Китай)',
                        media: 'tv',
                        url: 'discover/tv?with_origin_country=CN&' + noJunk + '&vote_average.gte=7.0&vote_count.gte=25&sort_by=popularity.desc'
                    },
                    {
                        title: 'Популярные J-Drama (Япония)',
                        media: 'tv',
                        url: 'discover/tv?with_origin_country=JP&' + noJunk + '&vote_average.gte=7.0&vote_count.gte=25&sort_by=popularity.desc'
                    },
                    {
                        title: 'Триллеры и детективы',
                        media: 'tv',
                        url: 'discover/tv?with_origin_country=KR|JP&' + noJunk + '&with_genres=80,9648&vote_average.gte=7.2&vote_count.gte=25&sort_by=popularity.desc'
                    },
                    {
                        title: 'Романтика и Фэнтези',
                        media: 'tv',
                        url: 'discover/tv?with_origin_country=KR|CN&' + noJunk + '&with_genres=18,10765&vote_average.gte=7.2&vote_count.gte=30&sort_by=popularity.desc'
                    },
                    {
                        title: 'Топ дорам по рейтингу',
                        media: 'tv',
                        url: 'discover/tv?with_origin_country=KR|CN|JP&' + noJunk + '&vote_average.gte=8.0&vote_count.gte=60&sort_by=vote_average.desc'
                    }
                ]
            };
        }

        if (sectionId === 'tv') {
            return {
                id: 'tv',
                title: 'Сериалы',
                media: 'tv',
                rows: [
                    {
                        title: 'Новинки сериалов',
                        media: 'tv',
                        url: 'discover/tv?without_genres=16&first_air_date.gte=' + freshStart + '&first_air_date.lte=' + today + '&vote_count.gte=10&sort_by=first_air_date.desc'
                    },
                    {
                        title: 'Сейчас смотрят (В тренде)',
                        media: 'tv',
                        url: 'trending/tv/week'
                    },
                    {
                        title: 'Онгоинги (выходят сейчас)',
                        media: 'tv',
                        url: 'discover/tv?without_genres=16&air_date.gte=' + ongoingStart + '&air_date.lte=' + today + '&vote_count.gte=30&sort_by=popularity.desc'
                    },
                    {
                        title: 'Популярные сериалы',
                        media: 'tv',
                        url: 'discover/tv?without_genres=16&vote_count.gte=250&sort_by=popularity.desc'
                    },
                    {
                        title: 'Топ по рейтингу (8.0+)',
                        media: 'tv',
                        url: 'discover/tv?without_genres=16&vote_average.gte=8.0&vote_count.gte=400&sort_by=vote_average.desc'
                    },
                    {
                        title: 'Фантастика, Фэнтези и Детективы',
                        media: 'tv',
                        url: 'discover/tv?without_genres=16&with_genres=10765|9648&vote_average.gte=7.3&vote_count.gte=200&sort_by=popularity.desc'
                    },
                    {
                        title: 'Хиты HBO и Apple TV+',
                        media: 'tv',
                        url: 'discover/tv?with_networks=49|2552&vote_average.gte=7.2&vote_count.gte=120&sort_by=popularity.desc'
                    }
                ]
            };
        }

        // movies (default)
        return {
            id: 'movies',
            title: 'Фильмы',
            media: 'movie',
            rows: [
                {
                    title: 'Свежее в цифре (WEB-DL, без экранок)',
                    media: 'movie',
                    url: 'discover/movie?region=US&with_release_type=4&release_date.gte=' + getDaysAgoIso(60) + '&release_date.lte=' + today + '&vote_count.gte=5&sort_by=popularity.desc'
                },
                {
                    title: 'Новинки кино',
                    media: 'movie',
                    url: 'discover/movie?primary_release_date.gte=' + freshStart + '&primary_release_date.lte=' + today + '&vote_count.gte=15&sort_by=primary_release_date.desc'
                },
                {
                    title: 'Сейчас смотрят (В тренде)',
                    media: 'movie',
                    url: 'trending/movie/week'
                },
                {
                    title: 'Популярное этого сезона',
                    media: 'movie',
                    url: 'discover/movie?primary_release_date.gte=' + seasonStart + '&primary_release_date.lte=' + today + '&vote_count.gte=30&sort_by=popularity.desc'
                },
                {
                    title: 'Топ по рейтингу',
                    media: 'movie',
                    url: 'discover/movie?vote_average.gte=7.8&vote_count.gte=1200&sort_by=vote_average.desc'
                },
                {
                    title: 'Лучшие фильмы-катастрофы',
                    media: 'movie',
                    kwTerms: ['disaster', 'natural disaster'],
                    url: 'discover/movie?vote_average.gte=6.2&vote_count.gte=200&sort_by=vote_average.desc'
                },
                {
                    title: 'На один вечер (до 95 минут)',
                    media: 'movie',
                    url: 'discover/movie?with_runtime.lte=95&with_runtime.gte=65&vote_average.gte=7.0&vote_count.gte=300&sort_by=popularity.desc'
                },
                {
                    title: 'Скрытые жемчужины',
                    media: 'movie',
                    url: 'discover/movie?vote_average.gte=7.6&vote_count.gte=150&vote_count.lte=1500&sort_by=vote_average.desc'
                }
            ]
        };
    }

    function openSectionFilter(sectionId, rowObj) {
        var media = sectionId === 'movies' ? 'movie' : 'tv';
        var yearNow = getCurrentYear();
        var st = {
            genreParam: '',
            kwTerms: null,
            genreLabel: 'Все',
            country: sectionId === 'anime' ? 'JP' : (sectionId === 'dorama' ? 'KR' : ''),
            countryLabel: sectionId === 'anime' ? 'Япония' : (sectionId === 'dorama' ? 'Южная Корея' : 'Любая'),
            yearFrom: '',
            yearTo: '',
            yearLabel: 'Любой',
            sort: 'popular',
            sortLabel: 'По популярности'
        };

        function applyCustomFilter() {
            var params = [];
            if (sectionId === 'anime') {
                params.push('with_genres=16' + (st.genreParam ? ',' + st.genreParam : ''));
            } else {
                if (sectionId === 'dorama' || sectionId === 'tv') {
                    params.push('without_genres=16');
                }
                if (st.genreParam) {
                    params.push('with_genres=' + st.genreParam);
                }
            }

            if (st.country) params.push('with_origin_country=' + st.country);

            var df = media === 'tv' ? 'first_air_date' : 'primary_release_date';
            if (st.yearFrom) params.push(df + '.gte=' + st.yearFrom + '-01-01');
            if (st.yearTo) params.push(df + '.lte=' + st.yearTo + '-12-31');

            if (!st.kwTerms) {
                params.push('vote_count.gte=10');
            }

            var baseUrl = 'discover/' + media + '?' + params.join('&');
            openCollectionWithSort({
                title: '🎛️ Фильтр: ' + st.genreLabel,
                media: media,
                kwTerms: st.kwTerms,
                url: baseUrl
            }, st.sort);
        }

        function pickGenre() {
            var genres;
            if (sectionId === 'anime') {
                genres = [
                    { title: 'Все жанры', val: '', kw: null },
                    { title: 'Экшен / Сёнэн', val: '10759', kw: null },
                    { title: 'Исекай (Другой мир)', val: '', kw: ['isekai'] },
                    { title: 'Этти (Ecchi)', val: '', kw: ['ecchi'] },
                    { title: 'Гарем (Harem)', val: '', kw: ['harem'] },
                    { title: 'Романтика / Драма', val: '18', kw: null },
                    { title: 'Киберпанк / Меха', val: '', kw: ['cyberpunk', 'mecha'] },
                    { title: 'Мрачный сэйнэн / Триллер', val: '9648', kw: null },
                    { title: 'Комедия / Повседневность', val: '35', kw: null }
                ];
            } else if (sectionId === 'dorama') {
                genres = [
                    { title: 'Все жанры', val: '', kw: null },
                    { title: 'Романтика / Драма', val: '18', kw: null },
                    { title: 'Триллер / Детектив', val: '80,9648', kw: null },
                    { title: 'Фэнтези / Исторические', val: '10765', kw: null },
                    { title: 'Комедия', val: '35', kw: null },
                    { title: 'Боевик / Приключения', val: '10759', kw: null }
                ];
            } else if (sectionId === 'tv') {
                genres = [
                    { title: 'Все жанры', val: '', kw: null },
                    { title: 'Фантастика и Фэнтези', val: '10765', kw: null },
                    { title: 'Криминал и Детектив', val: '80,9648', kw: null },
                    { title: 'Боевик и Приключения', val: '10759', kw: null },
                    { title: 'Драма', val: '18', kw: null },
                    { title: 'Комедия', val: '35', kw: null }
                ];
            } else {
                genres = [
                    { title: 'Все жанры', val: '', kw: null },
                    { title: 'Катастрофы и выживание', val: '', kw: ['disaster', 'natural disaster'] },
                    { title: 'Боевик', val: '28', kw: null },
                    { title: 'Фантастика', val: '878', kw: null },
                    { title: 'Триллер / Детектив', val: '53,9648', kw: null },
                    { title: 'Комедия', val: '35', kw: null },
                    { title: 'Ужасы', val: '27', kw: null },
                    { title: 'Драма', val: '18', kw: null },
                    { title: 'Приключения', val: '12', kw: null }
                ];
            }

            Lampa.Select.show({
                title: '🎭 Выберите жанр',
                items: genres,
                onSelect: function (s) {
                    st.genreParam = s.val;
                    st.kwTerms = s.kw || null;
                    st.genreLabel = s.title;
                    showMainFilterPanel();
                },
                onBack: showMainFilterPanel
            });
        }

        function pickCountry() {
            var countries = sectionId === 'dorama'
                ? [
                    { title: 'Южная Корея (K-Drama)', val: 'KR' },
                    { title: 'Китай (C-Drama)', val: 'CN' },
                    { title: 'Япония (J-Drama)', val: 'JP' },
                    { title: 'Вся Азия (Корея + Китай + Япония)', val: 'KR|CN|JP' }
                ]
                : (sectionId === 'anime'
                    ? [
                        { title: 'Япония (Аниме)', val: 'JP' },
                        { title: 'Китай (Дунхуа)', val: 'CN' },
                        { title: 'Япония + Китай', val: 'JP|CN' }
                    ]
                    : [
                        { title: 'Любая страна', val: '' },
                        { title: 'США', val: 'US' },
                        { title: 'Южная Корея', val: 'KR' },
                        { title: 'Япония', val: 'JP' },
                        { title: 'Великобритания', val: 'GB' },
                        { title: 'Франция', val: 'FR' },
                        { title: 'Испания', val: 'ES' },
                        { title: 'Скандинавия', val: 'SE|NO|DK|FI' }
                    ]);

            Lampa.Select.show({
                title: '🌍 Выберите страну',
                items: countries,
                onSelect: function (s) {
                    st.country = s.val;
                    st.countryLabel = s.title;
                    showMainFilterPanel();
                },
                onBack: showMainFilterPanel
            });
        }

        function pickYear() {
            Lampa.Select.show({
                title: '📅 Выберите год',
                items: [
                    { title: 'Любой год', from: '', to: '' },
                    { title: String(yearNow) + ' (Новинки)', from: String(yearNow), to: String(yearNow) },
                    { title: String(yearNow - 1), from: String(yearNow - 1), to: String(yearNow - 1) },
                    { title: String(yearNow - 2), from: String(yearNow - 2), to: String(yearNow - 2) },
                    { title: '2020–2023', from: '2020', to: '2023' },
                    { title: '2010–2019', from: '2010', to: '2019' },
                    { title: 'Классика (до 2010)', from: '1960', to: '2009' }
                ],
                onSelect: function (s) {
                    st.yearFrom = s.from;
                    st.yearTo = s.to;
                    st.yearLabel = s.title;
                    showMainFilterPanel();
                },
                onBack: showMainFilterPanel
            });
        }

        function pickSort() {
            Lampa.Select.show({
                title: '↕️ Сортировка',
                items: [
                    { title: 'От новых к старым', val: 'newest' },
                    { title: 'По популярности', val: 'popular' },
                    { title: 'По рейтингу', val: 'rating' },
                    { title: 'От старых к новым', val: 'oldest' }
                ],
                onSelect: function (s) {
                    st.sort = s.val;
                    st.sortLabel = s.title;
                    showMainFilterPanel();
                },
                onBack: showMainFilterPanel
            });
        }

        function showMainFilterPanel() {
            var items = [];
            if (rowObj) {
                items.push({
                    title: '📋 Открыть подборку: ' + rowObj.title,
                    subtitle: 'Сразу перейти ко всем карточкам этой ленты',
                    act: 'open_row'
                });
            }
            items.push({ title: '🎭 Жанр: ' + st.genreLabel, subtitle: 'Изменить жанр', act: 'genre' });
            items.push({ title: '🌍 Страна: ' + st.countryLabel, subtitle: 'Изменить страну', act: 'country' });
            items.push({ title: '📅 Год: ' + st.yearLabel, subtitle: 'Изменить год выхода', act: 'year' });
            items.push({ title: '↕️ Сортировка: ' + st.sortLabel, subtitle: 'Изменить порядок вывода', act: 'sort' });
            items.push({
                title: '✅ Применить фильтры и показать',
                subtitle: st.genreLabel + ' • ' + st.countryLabel + ' • ' + st.yearLabel + ' • ' + st.sortLabel,
                act: 'apply'
            });

            Lampa.Select.show({
                title: '🎛️ Фильтры',
                items: items,
                onSelect: function (sel) {
                    if (sel.act === 'open_row') openCollectionWithSort(rowObj, 'default');
                    else if (sel.act === 'genre') pickGenre();
                    else if (sel.act === 'country') pickCountry();
                    else if (sel.act === 'year') pickYear();
                    else if (sel.act === 'sort') pickSort();
                    else if (sel.act === 'apply') applyCustomFilter();
                },
                onBack: function () {
                    Lampa.Controller.toggle('content');
                }
            });
        }

        showMainFilterPanel();
    }

    function openSuiteSection(sectionId) {
        var cfg = getSectionConfig(sectionId);
        Lampa.Activity.push({
            url: sectionId,
            title: cfg.title,
            component: 'lampa_suite_section',
            page: 1
        });
    }

    function registerSectionComponent() {
        if (!Lampa.Component || !Lampa.Component.add || !Lampa.InteractionMain) return;

        function SuiteSectionComponent(object) {
            var comp = new Lampa.InteractionMain(object);
            var cfg = getSectionConfig(object.url || 'movies');

            comp.create = function () {
                var self = this;

                function decorateMoreCards() {
                    var root = self.render();
                    if (!root || !root.length) return;
                    root.find('.items-line').each(function () {
                        var lineTitle = ($(this).find('.items-line__title').text() || '').trim();
                        if (lineTitle.indexOf('История просмотра') !== -1) return;
                        var firstCard = $(this).find('.card').first();
                        if (!firstCard.length || firstCard.hasClass('lampa-suite-more-card')) return;
                        firstCard.addClass('lampa-suite-more-card');
                        var view = firstCard.find('.card__view').first();
                        if (view.length && !view.find('.lampa-suite-more-inner').length) {
                            view.append(
                                '<div class="lampa-suite-more-inner">' +
                                    '<div class="lampa-suite-more-circle">' +
                                        '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">' +
                                            '<line x1="5" y1="12" x2="19" y2="12"></line>' +
                                            '<polyline points="12 5 19 12 12 19"></polyline>' +
                                        '</svg>' +
                                    '</div>' +
                                    '<div class="lampa-suite-more-label">Ещё</div>' +
                                    '<div class="lampa-suite-more-sub">Фильтры и всё</div>' +
                                '</div>'
                            );
                        }
                        firstCard.find('.card__title').text('Фильтры / Ещё');
                    });
                }

                function buildLineObjects(rawRows) {
                    var lines = [];
                    for (var ri = 0; ri < rawRows.length; ri++) {
                        (function (raw, idx) {
                            if (!raw || !Array.isArray(raw.items) || !raw.items.length) return;
                            var moreCard = {
                                id: 'suite_more_' + cfg.id + '_' + idx,
                                title: 'Ещё',
                                original_title: raw.title,
                                lampa_suite_more: true,
                                lampa_suite_row: { title: raw.title, media: raw.media, url: raw.url }
                            };
                            lines.push({
                                results: [moreCard].concat(raw.items.slice()),
                                title: raw.title,
                                url: raw.url,
                                total_pages: raw.total_pages || 1,
                                view: 7,
                                card_events: {
                                    onEnter: function (target, item) {
                                        if (item && item.lampa_suite_more && item.lampa_suite_row) {
                                            openSectionFilter(cfg.id, item.lampa_suite_row);
                                            return;
                                        }
                                        openCardDirectly(item, raw.media);
                                    }
                                },
                                onMore: function () {
                                    openSectionFilter(cfg.id, { title: raw.title, media: raw.media, url: raw.url });
                                }
                            });
                        })(rawRows[ri], ri);
                    }
                    return lines;
                }

                function buildReadySection(readyRows) {
                    self.build(readyRows);
                    expandVisibleLineCards(self);
                    setTimeout(decorateMoreCards, 80);
                    setTimeout(function () {
                        expandVisibleLineCards(self);
                        decorateMoreCards();
                    }, 300);
                }

                var cachedSec = sectionRowsCache[cfg.id];
                if (cachedSec && (Date.now() - cachedSec.ts < 15 * 60000) && Array.isArray(cachedSec.rows) && cachedSec.rows.length) {
                    this.activity.loader(true);
                    setTimeout(function () {
                        self.activity.loader(false);
                        buildReadySection(buildLineObjects(cachedSec.rows));
                    }, 50);
                    return this.render();
                }

                this.activity.loader(true);
                var total = cfg.rows.length;
                var loadedRaw = new Array(total);
                var finished = 0;
                var rowsSucceeded = 0;
                var builtAlready = false;
                var graceTimer = null;
                var hardTimer = setTimeout(finalizeBuild, 14000);

                function finalizeBuild() {
                    if (builtAlready) return;
                    builtAlready = true;
                    if (graceTimer) { clearTimeout(graceTimer); graceTimer = null; }
                    if (hardTimer) { clearTimeout(hardTimer); hardTimer = null; }

                    var rawList = loadedRaw.filter(function (item) { return !!item; });
                    if (!rawList.length) {
                        // Запасной прямой запрос, чтобы раздел НИКОГДА не оставался пустым экраном
                        var fbUrl = 'trending/' + (cfg.media === 'movie' ? 'movie' : 'tv') + '/week';
                        fetchFilteredTmdb(fbUrl, 10, function (res, tp) {
                            self.activity.loader(false);
                            if (res && res.length) {
                                var fbRaw = [{ title: 'Популярное сейчас', url: fbUrl, total_pages: tp || 1, media: cfg.media, items: res }];
                                sectionRowsCache[cfg.id] = { ts: Date.now(), rows: fbRaw };
                                buildReadySection(buildLineObjects(fbRaw));
                            } else {
                                self.empty();
                            }
                        });
                        return;
                    }
                    self.activity.loader(false);
                    sectionRowsCache[cfg.id] = { ts: Date.now(), rows: rawList };
                    buildReadySection(buildLineObjects(rawList));
                }

                cfg.rows.forEach(function (row, idx) {
                    var rowDone = false;

                    function handleRowResults(res, totalPages, resolvedUrl) {
                        if (rowDone) return;
                        rowDone = true;
                        if (res && res.length) {
                            loadedRaw[idx] = {
                                title: row.title,
                                url: resolvedUrl,
                                total_pages: totalPages || 1,
                                media: row.media,
                                items: res.slice()
                            };
                            rowsSucceeded++;
                            if (!builtAlready && rowsSucceeded >= 2 && !graceTimer) {
                                graceTimer = setTimeout(finalizeBuild, 3500);
                            }
                        }
                        finished++;
                        if (finished >= total) finalizeBuild();
                    }

                    resolveUrlWithKeywords(row.url, row.kwTerms, function (resolvedUrl) {
                        if (builtAlready) return;
                        if (row.anilistMode) {
                            fetchAniListAnimeRow(row.anilistMode, resolvedUrl, function (res, tp) {
                                handleRowResults(res, tp, resolvedUrl);
                            });
                        } else {
                            fetchFilteredTmdb(resolvedUrl, 12, function (res, tp) {
                                handleRowResults(res, tp, resolvedUrl);
                            });
                        }
                    });
                });

                return this.render();
            };

            return comp;
        }

        Lampa.Component.add('lampa_suite_section', SuiteSectionComponent);
    }

    // =========================================================================
    // ЭКРАН БИБЛИОТЕКИ: «СМОТРЮ», «ПРОСМОТРЕНО», «НЕ ИНТЕРЕСНО»
    // =========================================================================
    function openLibraryScreen(mode) {
        var titles = { watching: 'Смотрю', watched: 'Просмотрено', ignored: 'Скрытые (Не интересно)' };
        Lampa.Activity.push({
            url: mode || 'watching',
            title: titles[mode] || 'Смотрю',
            component: 'lampa_suite_library',
            page: 1
        });
    }

    // --- СОБСТВЕННЫЙ GPU TV-СКРОЛЛЕР С ЛИПКИМ БАННЕРОМ И ПОЛЗУНКОМ (0 ЛАГОВ НА VIDAA) ---
    function createSuitePageScroller() {
        var root = $('<div class="lampa-suite-page"></div>');
        var sticky = $('<div class="lampa-suite-page-sticky"></div>');
        var viewport = $('<div class="lampa-suite-page-viewport"></div>');
        var track = $('<div class="lampa-suite-page-track"></div>');
        var bar = $('<div class="lampa-suite-scrollbar"></div>');
        var thumb = $('<div class="lampa-suite-scrollbar-thumb"></div>');
        bar.append(thumb);
        viewport.append(track).append(bar);
        root.append(sticky).append(viewport);

        var curY = 0;

        function computeMetrics() {
            var vpEl = viewport[0];
            var trEl = track[0];
            var viewH = (vpEl && vpEl.clientHeight) ? vpEl.clientHeight : 500;
            var trackH = (trEl && trEl.scrollHeight) ? trEl.scrollHeight : 0;
            var maxY = Math.max(0, trackH - viewH);
            return { viewH: viewH, trackH: trackH, maxY: maxY };
        }

        function applyY(y) {
            var m = computeMetrics();
            curY = Math.max(0, Math.min(m.maxY, Math.round(y || 0)));
            if (track[0]) {
                track[0].style.transform = 'translate3d(0, -' + curY + 'px, 0)';
            }
            if (bar[0] && thumb[0]) {
                if (m.maxY > 20) {
                    bar[0].style.display = 'block';
                    var pctH = Math.max(16, Math.min(85, Math.round((m.viewH / m.trackH) * 100)));
                    thumb[0].style.height = pctH + '%';
                    var barH = bar[0].clientHeight || m.viewH;
                    var thumbH = Math.round((pctH / 100) * barH);
                    var maxThumbY = Math.max(0, barH - thumbH);
                    var ratio = m.maxY > 0 ? (curY / m.maxY) : 0;
                    thumb[0].style.transform = 'translate3d(0, ' + Math.round(ratio * maxThumbY) + 'px, 0)';
                } else {
                    bar[0].style.display = 'none';
                }
            }
        }

        return {
            render: function () { return root; },
            clear: function () {
                sticky.empty();
                track.empty();
                curY = 0;
                if (track[0]) track[0].style.transform = 'translate3d(0, 0, 0)';
                if (bar[0]) bar[0].style.display = 'none';
            },
            setSticky: function (jqEl) {
                sticky.empty();
                if (jqEl) sticky.append(jqEl);
            },
            appendRow: function (jqEl) {
                if (jqEl) track.append(jqEl);
            },
            scrollToTop: function () {
                applyY(0);
            },
            scrollToEl: function (domOrJqEl) {
                var el = domOrJqEl && domOrJqEl[0] ? domOrJqEl[0] : domOrJqEl;
                var trEl = track[0];
                if (!el || !trEl) return;
                var elTop = 0;
                var node = el;
                while (node && node !== trEl) {
                    elTop += (node.offsetTop || 0);
                    node = node.offsetParent;
                }
                applyY(Math.max(0, elTop - 10));
            },
            refreshBar: function () {
                applyY(curY);
            },
            destroy: function () {
                root.remove();
            }
        };
    }

    function registerLibraryComponent() {
        if (!Lampa.Component || !Lampa.Component.add) return;

        function SuiteLibraryComponent(object) {
            var mode = object.url || 'watching';
            var catFilter = 'all';
            var pager = createSuitePageScroller();
            var lastFocus = null;
            var bannerEl = null;

            function buildStatsText() {
                var all = getLibraryList('watched', 'all');
                var counts = { movies: 0, tv: 0, anime: 0, dorama: 0 };
                var mins = 0;
                var genreCounts = {};
                var gNames = { 28: 'Боевик', 12: 'Приключения', 16: 'Аниме', 35: 'Комедия', 80: 'Криминал', 18: 'Драма', 14: 'Фэнтези', 27: 'Ужасы', 9648: 'Детектив', 10749: 'Романтика', 878: 'Фантастика', 53: 'Триллер', 10759: 'Экшен', 10765: 'Фантастика' };
                all.forEach(function (it) {
                    if (counts[it.cat] !== undefined) counts[it.cat]++;
                    if (it.media === 'tv') mins += (it.runtime || 40) * Math.min(it.episodes || 10, 24);
                    else mins += (it.runtime || 105);
                    if (Array.isArray(it.genre_ids)) {
                        it.genre_ids.forEach(function (gid) {
                            genreCounts[gid] = (genreCounts[gid] || 0) + 1;
                        });
                    }
                });
                var topG = '';
                var topN = 0;
                Object.keys(genreCounts).forEach(function (gid) {
                    if (genreCounts[gid] > topN && gNames[gid]) {
                        topN = genreCounts[gid];
                        topG = gNames[gid];
                    }
                });
                var hours = Math.round(mins / 60);
                return '📊 Всего: ' + all.length + ' • Фильмы: ' + counts.movies + ' • Сериалы: ' + counts.tv + ' • Аниме: ' + counts.anime + ' • Дорамы: ' + counts.dorama + ' • ~' + hours + ' ч' + (topG ? (' • Топ жанр: ' + topG) : '');
            }

            function loadWatchingWeekBanner() {
                if (mode !== 'watching' || !bannerEl) return;
                var shows = getLibraryList('watching', 'all').filter(function (x) { return x.media === 'tv'; }).slice(0, 10);
                if (!shows.length) {
                    bannerEl.text('🗓️ Добавляйте сериалы и аниме в «Смотрю» — здесь появятся ближайшие серии этой недели.');
                    return;
                }
                var today = getTodayIso();
                var weekAhead = getDaysAgoIso(-7);
                var upcoming = [];
                var liftedAny = false;
                var pending = shows.length;
                function finish() {
                    pending--;
                    if (pending > 0) return;
                    if (liftedAny) renderList();
                    if (!upcoming.length) {
                        bannerEl.text('🗓️ На ближайшие 7 дней анонсированных серий по списку «Смотрю» нет.');
                        return;
                    }
                    upcoming.sort(function (a, b) { return a.date.localeCompare(b.date); });
                    var parts = upcoming.slice(0, 4).map(function (u) {
                        var tag = u.date === today ? 'Сегодня' : u.date.slice(5);
                        return tag + ': ' + u.name + ' (с.' + u.ep + ')';
                    });
                    bannerEl.text('🗓️ На этой неделе: ' + parts.join('  •  '));
                }
                shows.forEach(function (sh) {
                    fetchTmdb('tv/' + sh.id, null, function (info) {
                        if (info) {
                            var lastEp = info.last_episode_to_air;
                            if (lastEp && lastEp.air_date && sh.updatedAt) {
                                var airTs = new Date(lastEp.air_date + 'T00:00:00').getTime();
                                if (!isNaN(airTs) && airTs > sh.updatedAt - 86400000 && !sh.hasNewEp) {
                                    var map = getLibraryMap();
                                    if (map[String(sh.id)]) {
                                        map[String(sh.id)].hasNewEp = true;
                                        saveLibraryMap(map);
                                        liftedAny = true;
                                    }
                                }
                            }
                            var nx = info.next_episode_to_air;
                            if (nx && nx.air_date && nx.air_date >= today && nx.air_date <= weekAhead) {
                                upcoming.push({ date: nx.air_date, name: sh.name || sh.title || '', ep: nx.episode_number });
                            }
                        }
                        finish();
                    }, finish);
                });
            }

            function renderList() {
                pager.clear();
                var topBlock = $('<div></div>');
                var titleText = mode === 'watching' ? '▶️ Смотрю' : (mode === 'watched' ? '✅ Просмотрено' : '🚫 Скрытые (Не интересно)');
                var header = $('<div class="lampa-suite-lib-header"><div class="lampa-suite-lib-title">' + titleText + '</div></div>');
                topBlock.append(header);

                var tabs = $('<div class="lampa-suite-lib-tabs"></div>');
                var defs = [
                    { id: 'all', label: 'Все' },
                    { id: 'movies', label: 'Фильмы' },
                    { id: 'tv', label: 'Сериалы' },
                    { id: 'anime', label: 'Аниме' },
                    { id: 'dorama', label: 'Дорамы' }
                ];
                defs.forEach(function (d) {
                    var t = $('<div class="lampa-suite-lib-tab selector' + (catFilter === d.id ? ' active' : '') + '">' + d.label + '</div>');
                    t.on('hover:enter click', function () {
                        catFilter = d.id;
                        renderList();
                        Lampa.Controller.collectionSet(pager.render());
                        Lampa.Controller.collectionFocus(false, pager.render());
                    });
                    t.on('hover:focus', function () { lastFocus = this; pager.scrollToTop(); });
                    tabs.append(t);
                });

                if (mode === 'watching') {
                    var histTab = $('<div class="lampa-suite-lib-tab selector">🕒 История</div>');
                    histTab.on('hover:enter click', function () {
                        Lampa.Activity.push({ url: '', title: 'История и Продолжить просмотр', component: 'favorite', type: 'history', page: 1 });
                    });
                    histTab.on('hover:focus', function () { lastFocus = this; pager.scrollToTop(); });
                    tabs.append(histTab);
                } else if (mode === 'watched') {
                    var ignTab = $('<div class="lampa-suite-lib-tab selector">🚫 Скрытые</div>');
                    ignTab.on('hover:enter click', function () { openLibraryScreen('ignored'); });
                    ignTab.on('hover:focus', function () { lastFocus = this; pager.scrollToTop(); });
                    tabs.append(ignTab);
                }

                var bakTab = $('<div class="lampa-suite-lib-tab selector">💾 Бэкап</div>');
                bakTab.on('hover:enter click', function () {
                    Lampa.Select.show({
                        title: '💾 Резервная копия библиотеки',
                        items: [
                            { title: '📤 Показать код бэкапа', subtitle: 'Экспорт Смотрю / Просмотрено / ЧС', act: 'exp' },
                            { title: '📥 Восстановить из кода', subtitle: 'Импорт ранее сохранённой копии', act: 'imp' }
                        ],
                        onSelect: function (sel) {
                            if (sel.act === 'exp') exportLibraryBackup();
                            else importLibraryBackup();
                        },
                        onBack: function () { Lampa.Controller.toggle('content'); }
                    });
                });
                bakTab.on('hover:focus', function () { lastFocus = this; pager.scrollToTop(); });
                tabs.append(bakTab);
                topBlock.append(tabs);

                if (mode === 'watching') {
                    bannerEl = $('<div class="lampa-suite-lib-banner">🗓️ Проверяем ближайшие серии недели...</div>');
                } else if (mode === 'watched') {
                    bannerEl = $('<div class="lampa-suite-lib-banner">' + buildStatsText() + '</div>');
                } else {
                    bannerEl = $('<div class="lampa-suite-lib-banner">🚫 Эти тайтлы скрыты из всех лент и рулетки. Выберите карточку, чтобы вернуть в каталоги.</div>');
                }
                topBlock.append(bannerEl);
                pager.setSticky(topBlock);

                var items = getLibraryList(mode, catFilter);
                if (!items.length) {
                    pager.appendRow($('<div class="lampa-suite-lib-empty">Список пока пуст. Отмечайте фильмы кнопкой «Статус» в карточке или смотрите 3+ мин для автодобавления в «Смотрю».</div>'));
                } else {
                    var perRow = 6;
                    for (var rStart = 0; rStart < items.length; rStart += perRow) {
                        (function (rowItems) {
                            var rowEl = $('<div class="lampa-suite-grid-row"></div>');
                            rowItems.forEach(function (it) {
                                var nm = it.title || it.name || 'Без названия';
                                var yr = (it.release_date || it.first_air_date || '').slice(0, 4);
                                var poster = it.poster_path ? Lampa.TMDB.image('t/p/w300' + it.poster_path) : '';
                                var rate = it.vote_average ? Number(it.vote_average).toFixed(1) : '';
                                var pillHtml = '';
                                var epProg = (it.media === 'tv') ? formatEpisodeProgress(it) : '';
                                if (it.hasNewSeason) pillHtml = '<div class="lampa-suite-status-pill lampa-suite-status-pill--season">🔥 Новый сезон!</div>';
                                else if (it.hasNewEp) pillHtml = '<div class="lampa-suite-status-pill lampa-suite-status-pill--watching">🆕 Новая серия</div>';
                                else if (epProg) pillHtml = '<div class="lampa-suite-status-pill">▶ ' + epProg + (it.voice ? ' • ' + it.voice : '') + '</div>';
                                else if (it.voice) pillHtml = '<div class="lampa-suite-status-pill">🎙 ' + it.voice + '</div>';

                                var card = $(
                                    '<div class="card selector lampa-suite-lib-card">' +
                                        '<div class="card__view">' +
                                            (poster ? '<img class="card__img" src="' + poster + '" alt="" style="width:100%;aspect-ratio:2/3;object-fit:cover;display:block;" />' : '<div style="width:100%;aspect-ratio:2/3;background:#0b1617;"></div>') +
                                            (rate ? '<div class="card__vote">' + rate + '</div>' : '') +
                                            '<div class="card__type">' + (it.media === 'tv' ? 'TV' : 'Фильм') + '</div>' +
                                            pillHtml +
                                        '</div>' +
                                        '<div class="card__title">' + nm + '</div>' +
                                        (yr ? '<div class="card__age">' + yr + '</div>' : '') +
                                    '</div>'
                                );
                                card.on('hover:enter click', function () {
                                    if (it.hasNewEp || it.hasNewSeason) {
                                        var map = getLibraryMap();
                                        if (map[String(it.id)]) {
                                            map[String(it.id)].hasNewEp = false;
                                            map[String(it.id)].hasNewSeason = false;
                                            saveLibraryMap(map);
                                        }
                                    }
                                    openCardDirectly(it, it.media);
                                });
                                card.on('hover:focus', function () {
                                    lastFocus = this;
                                    pager.scrollToEl(rowEl);
                                });
                                rowEl.append(card);
                            });
                            pager.appendRow(rowEl);
                        })(items.slice(rStart, rStart + perRow));
                    }
                }
                pager.refreshBar();
                setTimeout(function () { pager.refreshBar(); }, 100);
            }

            this.create = function () {
                this.activity.loader(false);
                renderList();
                if (mode === 'watching') setTimeout(loadWatchingWeekBanner, 150);
                return this.render();
            };

            this.start = function () {
                Lampa.Controller.add('content', {
                    toggle: function () {
                        Lampa.Controller.collectionSet(pager.render());
                        Lampa.Controller.collectionFocus(lastFocus || false, pager.render());
                    },
                    left: function () {
                        if (Navigator.canmove('left')) Navigator.move('left');
                        else Lampa.Controller.toggle('menu');
                    },
                    right: function () { Navigator.move('right'); },
                    up: function () {
                        if (Navigator.canmove('up')) Navigator.move('up');
                        else Lampa.Controller.toggle('head');
                    },
                    down: function () { Navigator.move('down'); },
                    back: function () { Lampa.Activity.backward(); }
                });
                Lampa.Controller.toggle('content');
            };

            this.pause = function () {};
            this.stop = function () {};
            this.render = function () { return pager.render(); };
            this.destroy = function () { pager.destroy(); };
        }

        Lampa.Component.add('lampa_suite_library', SuiteLibraryComponent);
    }

    // =========================================================================
    // МЕНЮ И ШАПКА LAMPA (7 ЧИСТЫХ ПУНКТОВ ПО ПОРЯДКУ)
    // =========================================================================
    function addMenuBtn(menuList, action, label, svgInner, handler) {
        var item = $(
            '<li class="menu__item selector lampa-suite-menu-item" data-action="' + action + '">' +
                '<div class="menu__ico">' +
                    '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
                        svgInner +
                    '</svg>' +
                '</div>' +
                '<div class="menu__text">' + label + '</div>' +
            '</li>'
        );
        item.on('hover:enter', handler);
        menuList.append(item);
    }

    function syncMenuAndHeader() {
        $('.menu .menu__item.lampa-suite-menu-item').remove();
        $('.head__actions .lampa-suite-head-btn').remove();

        var menuList = $('.menu .menu__list').eq(0);
        if (menuList.length) {
            addMenuBtn(menuList, 'lampa_suite_mods_tv', 'ТВ МОДС', '<rect x="2" y="4" width="20" height="14" rx="2"></rect><path d="M8 21h8"></path><path d="M12 18v3"></path><polygon points="10 8 15 11 10 14 10 8" fill="currentColor"></polygon>', openModsTvIptv);
            if (getSetting('suite_mod_collections')) {
                addMenuBtn(menuList, 'lampa_suite_movies', 'Фильмы', '<rect x="2" y="2" width="20" height="20" rx="2.18" ry="2.18"></rect><line x1="7" y1="2" x2="7" y2="22"></line><line x1="17" y1="2" x2="17" y2="22"></line><line x1="2" y1="12" x2="22" y2="12"></line><line x1="2" y1="7" x2="7" y2="7"></line><line x1="2" y1="17" x2="7" y2="17"></line><line x1="17" y1="17" x2="22" y2="17"></line><line x1="17" y1="7" x2="22" y2="7"></line>', function () { openSuiteSection('movies'); });
                addMenuBtn(menuList, 'lampa_suite_tv', 'Сериалы', '<rect x="2" y="7" width="20" height="15" rx="2" ry="2"></rect><polyline points="17 2 12 7 7 2"></polyline>', function () { openSuiteSection('tv'); });
                addMenuBtn(menuList, 'lampa_suite_anime', 'Аниме', '<circle cx="12" cy="12" r="9"></circle><path d="M8 10h.01"></path><path d="M16 10h.01"></path><path d="M9 15c1.5 1.2 4.5 1.2 6 0"></path>', function () { openSuiteSection('anime'); });
                addMenuBtn(menuList, 'lampa_suite_dorama', 'Дорамы', '<path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>', function () { openSuiteSection('dorama'); });
            }
            addMenuBtn(menuList, 'lampa_suite_news', 'Новости', '<polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline>', openPulse24hMenu);
            addMenuBtn(menuList, 'lampa_suite_quiz_btn', 'Игра', '<circle cx="12" cy="12" r="10"></circle><circle cx="12" cy="12" r="6"></circle><circle cx="12" cy="12" r="2"></circle>', openFrameQuizMenu);
            addMenuBtn(menuList, 'lampa_suite_watching', 'Смотрю', '<circle cx="12" cy="12" r="10"></circle><polygon points="10 8 16 12 10 16 10 8" fill="currentColor"></polygon>', function () { openLibraryScreen('watching'); });
            addMenuBtn(menuList, 'lampa_suite_watched', 'Просмотрено', '<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline>', function () { openLibraryScreen('watched'); });
            if (getSetting('suite_mod_collections')) {
                addMenuBtn(menuList, 'lampa_suite_collections', 'Подборки', '<rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect>', openCollectionsMenu);
            }
        }
        var headActions = $('.head__actions');
        if (headActions.length && getSetting('suite_mod_ui')) {
            var seasonBtn = $(
                '<div class="head__action selector lampa-suite-head-btn lampa-suite-season-btn" title="Сезонность оформления">' +
                    '<svg viewBox="0 0 24 24" width="22" height="22" fill="none">' +
                        getSeasonBtnSvg(String(getSetting('suite_season_decor') || 'winter')) +
                    '</svg>' +
                '</div>'
            );
            seasonBtn.on('hover:enter click', openSeasonDecorMenu);
            headActions.prepend(seasonBtn);
        }
    }

    function resetAllSettings() {
        Object.keys(DEFAULTS).forEach(function (key) {
            Lampa.Storage.set(key, DEFAULTS[key]);
        });
        applyStyles();
        syncMenuAndHeader();
        if (Lampa.Settings && Lampa.Settings.update) Lampa.Settings.update();
        notify('Все настройки Lampa Suite сброшены');
    }
    // =========================================================================
    // НАСТРОЙКИ (4 ЧИСТЫЕ ВКЛАДКИ)
    // =========================================================================
    function addSettings() {
        if (!Lampa.SettingsApi) return;

        var SUB_UI = 'lampa_suite_ui';
        var SUB_LIB = 'lampa_suite_lib';
        var SUB_AI = 'lampa_suite_ai';
        var SUB_REMOTE = 'lampa_suite_remote';

        var iconMain = '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>';
        Lampa.SettingsApi.addComponent({ component: PLUGIN_ID, name: 'Lampa Suite v' + PLUGIN_VERSION, icon: iconMain });

        Lampa.SettingsApi.addParam({
            component: PLUGIN_ID,
            param: { name: 'suite_open_sub_ui', type: 'button' },
            field: { name: '🎨 AURORA+ Интерфейс и обои', description: 'Nordic Starlight, Сезонность (4 сезона), Deep Lite, менеджер обоев w1280' },
            onChange: function () { if (Lampa.Settings && Lampa.Settings.create) Lampa.Settings.create(SUB_UI); }
        });
        Lampa.SettingsApi.addParam({
            component: PLUGIN_ID,
            param: { name: 'suite_open_sub_lib', type: 'button' },
            field: { name: '📚 Библиотека, карточка и бэкап', description: 'TMDB, AniList, кнопки карточки, радар и экспорт/импорт' },
            onChange: function () { if (Lampa.Settings && Lampa.Settings.create) Lampa.Settings.create(SUB_LIB); }
        });
        Lampa.SettingsApi.addParam({
            component: PLUGIN_ID,
            param: { name: 'suite_open_sub_ai', type: 'button' },
            field: { name: '🤖 ИИ (Gemini AI)', description: 'Ключ API и генератор ИИ-витрин' },
            onChange: function () { if (Lampa.Settings && Lampa.Settings.create) Lampa.Settings.create(SUB_AI); }
        });
        Lampa.SettingsApi.addParam({
            component: PLUGIN_ID,
            param: { name: 'suite_open_sub_remote', type: 'button' },
            field: { name: '🔴 Пульт и сброс', description: 'Цветные кнопки, тест пульта и сброс кэша' },
            onChange: function () { if (Lampa.Settings && Lampa.Settings.create) Lampa.Settings.create(SUB_REMOTE); }
        });

        Lampa.SettingsApi.addComponent({ component: SUB_UI, name: 'AURORA+ Интерфейс и обои', icon: iconMain });
        Lampa.SettingsApi.addComponent({ component: SUB_LIB, name: 'Библиотека и карточка', icon: iconMain });
        Lampa.SettingsApi.addComponent({ component: SUB_AI, name: 'ИИ (Gemini AI)', icon: iconMain });
        Lampa.SettingsApi.addComponent({ component: SUB_REMOTE, name: 'Пульт и сброс', icon: iconMain });

        // --- UI ---
        Lampa.SettingsApi.addParam({ component: SUB_UI, param: { name: 'suite_mod_ui', type: 'trigger', default: true }, field: { name: 'Включить модуль интерфейса' }, onChange: applyStyles });
        Lampa.SettingsApi.addParam({ component: SUB_UI, param: { name: 'suite_tokyo_skin', type: 'trigger', default: true }, field: { name: 'Оформление ARCTIC AURORA 4 (Nordic Starlight)' }, onChange: applyStyles });
        Lampa.SettingsApi.addParam({ component: SUB_UI, param: { name: 'suite_season_decor_btn', type: 'button' }, field: { name: '🌦️ Сезонность оформления (Зима / Весна / Лето / Осень)', description: 'Также доступно кнопкой вверху справа' }, onChange: openSeasonDecorMenu });
        Lampa.SettingsApi.addParam({ component: SUB_UI, param: { name: 'suite_deep_lite', type: 'trigger', default: true }, field: { name: '⚡ Deep Lite ускоритель Lampa', description: 'Режет анимации и лишние блоки самой Lampa' }, onChange: applyStyles });
        Lampa.SettingsApi.addParam({
            component: SUB_UI,
            param: { name: 'suite_bg_pack', type: 'select', values: { all_winter: 'Все 7 аниме + мои (микс)', my_custom_wallpapers: 'Только мои (из «В обои»)', maomao_only: 'Мао Мао', deathnote: 'Тетрадь смерти', naruto: 'Наруто', eminence: 'Восхождение в тени', sao: 'SAO', solo: 'Solo Leveling', frieren: 'Фрирен', custom: 'Своя ссылка', off: 'Выключено' }, default: 'all_winter' },
            field: { name: '🖼️ Обои HD+ (w1280, 1 статичный слой)' },
            onChange: function () { bgPlaylistIdx = 0; syncAnimeBackground(); }
        });
        Lampa.SettingsApi.addParam({ component: SUB_UI, param: { name: 'suite_bg_mgr_btn', type: 'button' }, field: { name: '🗑️ Управление обоями (удалить / выкл)', description: 'Удалить текущий кадр, свои тайтлы или выключить аниме' }, onChange: openWallpaperManager });
        Lampa.SettingsApi.addParam({
            component: SUB_UI,
            param: { name: 'suite_bg_interval', type: 'select', values: { '0': 'Не менять', '30': '30 сек', '60': '1 мин', '120': '2 мин', '300': '5 мин' }, default: '60' },
            field: { name: 'Интервал смены обоев' },
            onChange: syncAnimeBackground
        });
        Lampa.SettingsApi.addParam({
            component: SUB_UI,
            param: { name: 'suite_bg_dim', type: 'select', values: { light: 'Светлее', mid: 'Средне', strong: 'Темнее' }, default: 'mid' },
            field: { name: 'Затемнение обоев' },
            onChange: applyBgVignette
        });
        Lampa.SettingsApi.addParam({
            component: SUB_UI,
            param: { name: 'suite_custom_bg_btn', type: 'button' },
            field: { name: '🔗 Своя ссылка на обои' },
            onChange: function () {
                if (!Lampa.Input || !Lampa.Input.edit) return;
                Lampa.Input.edit({ title: 'URL картинки обоев', value: getSetting('suite_custom_bg_url') || '', free: true, nosave: true }, function (val) {
                    Lampa.Storage.set('suite_custom_bg_url', String(val || '').trim());
                    Lampa.Storage.set('suite_bg_pack', 'custom');
                    bgPlaylistIdx = 0;
                    syncAnimeBackground();
                });
            }
        });
        Lampa.SettingsApi.addParam({ component: SUB_UI, param: { name: 'suite_bg_next_btn', type: 'button' }, field: { name: '🔄 Сменить обои сейчас' }, onChange: function () { rotateAnimeBackgroundNow(true); } });
        Lampa.SettingsApi.addParam({ component: SUB_UI, param: { name: 'suite_clean_menu', type: 'trigger', default: true }, field: { name: 'Чистое левое меню' }, onChange: function () { applyStyles(); syncMenuAndHeader(); } });
        Lampa.SettingsApi.addParam({ component: SUB_UI, param: { name: 'suite_clean_header', type: 'trigger', default: true }, field: { name: 'Чистая верхняя шапка' }, onChange: applyStyles });
        Lampa.SettingsApi.addParam({ component: SUB_UI, param: { name: 'suite_compact_cards', type: 'trigger', default: true }, field: { name: 'Компактные карточки (2 ряда × 7 шт.)' }, onChange: applyStyles });
        Lampa.SettingsApi.addParam({ component: SUB_UI, param: { name: 'suite_hide_mods_tv_home', type: 'trigger', default: true }, field: { name: 'Скрыть ленту MODS\'s TV с Главной' }, onChange: function () { applyDomCatalogFilters(true); } });
        Lampa.SettingsApi.addParam({ component: SUB_UI, param: { name: 'suite_clean_home_rows', type: 'trigger', default: true }, field: { name: 'Убрать Shots и «Продолжить» с Главной' }, onChange: function () { syncHomeContentRowsStorage(); applyStyles(); applyDomCatalogFilters(true); } });
        Lampa.SettingsApi.addParam({
            component: SUB_UI,
            param: { name: 'suite_mods_tv_bind_btn', type: 'button' },
            field: { name: '📺 Привязка кнопки «ТВ МОДС»' },
            onChange: function () {
                var found = findModsTvMenuItems();
                if (!found.length) { notify('Пункты MODS TV не найдены в меню'); return; }
                Lampa.Select.show({
                    title: 'Выберите пункт для ТВ МОДС',
                    items: found.map(function (it) { return { title: it.title, action: it.action }; }),
                    onSelect: function (sel) { Lampa.Storage.set('suite_mods_tv_action', sel.action || sel.title); notify('✅ Привязано: ' + sel.title); },
                    onBack: function () { Lampa.Controller.toggle('content'); }
                });
            }
        });
        Lampa.SettingsApi.addParam({ component: SUB_UI, param: { name: 'suite_rating_traffic', type: 'trigger', default: true }, field: { name: 'Рейтинг-светофор на постерах' }, onChange: function () { colorizeAllRatings(true); } });
        Lampa.SettingsApi.addParam({ component: SUB_UI, param: { name: 'suite_ongoing_badges', type: 'trigger', default: true }, field: { name: 'Бейджи онгоингов («8 из 12»)' }, onChange: function () { scanCardsForOngoingBadges(); } });
        Lampa.SettingsApi.addParam({ component: SUB_UI, param: { name: 'suite_font_scale', type: 'select', values: { '90': '90%', '100': '100%', '110': '110%', '120': '120%' }, default: '100' }, field: { name: 'Масштаб шрифта' }, onChange: applyStyles });
        Lampa.SettingsApi.addParam({ component: SUB_UI, param: { name: 'suite_hide_card_meta', type: 'trigger', default: false }, field: { name: 'Скрыть рейтинг/год на карточках' }, onChange: applyStyles });
        Lampa.SettingsApi.addParam({ component: SUB_UI, param: { name: 'suite_hide_clock', type: 'trigger', default: false }, field: { name: 'Скрыть часы в шапке' }, onChange: applyStyles });

        // --- LIBRARY & CARD ---
        Lampa.SettingsApi.addParam({ component: SUB_LIB, param: { name: 'suite_mod_collections', type: 'trigger', default: true }, field: { name: 'Разделы Фильмы / Сериалы / Аниме / Дорамы' }, onChange: syncMenuAndHeader });
        Lampa.SettingsApi.addParam({ component: SUB_LIB, param: { name: 'suite_force_tmdb', type: 'trigger', default: true }, field: { name: 'Принудительный поиск только по TMDB (без Filmix)' }, onChange: function () { if (getSetting('suite_force_tmdb')) Lampa.Storage.set('source', 'tmdb'); } });
        Lampa.SettingsApi.addParam({ component: SUB_LIB, param: { name: 'suite_anilist_catalog', type: 'trigger', default: true }, field: { name: 'Аниме-ленты из AniList GraphQL (кэш 24ч)' } });
        Lampa.SettingsApi.addParam({ component: SUB_LIB, param: { name: 'suite_mod_card_info', type: 'trigger', default: true }, field: { name: 'Улучшения карточки фильма' } });
        Lampa.SettingsApi.addParam({ component: SUB_LIB, param: { name: 'suite_clean_card_buttons', type: 'trigger', default: true }, field: { name: 'Убрать лишние кнопки карточки' }, onChange: applyStyles });
        Lampa.SettingsApi.addParam({ component: SUB_LIB, param: { name: 'suite_show_finish_time', type: 'trigger', default: true }, field: { name: 'Время окончания просмотра' } });
        Lampa.SettingsApi.addParam({ component: SUB_LIB, param: { name: 'suite_show_smart_badges', type: 'trigger', default: true }, field: { name: 'Бейджи ТОП / НОВИНКА / статус' } });
        Lampa.SettingsApi.addParam({ component: SUB_LIB, param: { name: 'suite_card_verdict', type: 'trigger', default: true }, field: { name: 'Экспресс-вердикт «Стоит ли смотреть»' } });
        Lampa.SettingsApi.addParam({ component: SUB_LIB, param: { name: 'suite_radar_on_start', type: 'trigger', default: true }, field: { name: 'Радар новых серий при запуске' } });
        Lampa.SettingsApi.addParam({ component: SUB_LIB, param: { name: 'suite_backup_exp_btn', type: 'button' }, field: { name: '💾 Экспорт бэкапа библиотеки', description: 'Компактный код со всеми отметками Смотрю / Просмотрено / ЧС' }, onChange: exportLibraryBackup });
        Lampa.SettingsApi.addParam({ component: SUB_LIB, param: { name: 'suite_backup_imp_btn', type: 'button' }, field: { name: '📥 Импорт бэкапа библиотеки', description: 'Восстановить список из кода' }, onChange: importLibraryBackup });

        // --- AI ---
        Lampa.SettingsApi.addParam({
            component: SUB_AI,
            param: { name: 'suite_gemini_key_btn', type: 'button' },
            field: { name: '🔑 Ввести Gemini API Key', description: 'Используется для кнопки «ИИ-анализ» и ИИ-витрин' },
            onChange: function () {
                if (!Lampa.Input || !Lampa.Input.edit) return;
                Lampa.Input.edit({ title: 'Gemini API Key', value: getSetting('suite_gemini_key') || '', free: true, nosave: true }, function (val) {
                    Lampa.Storage.set('suite_gemini_key', String(val || '').trim());
                    notify('✅ Gemini API Key сохранён');
                });
            }
        });
        Lampa.SettingsApi.addParam({ component: SUB_AI, param: { name: 'suite_ai_showcases_btn', type: 'button' }, field: { name: '🤖 Мои ИИ-витрины', description: 'Создать или открыть сохранённую полку' }, onChange: openSavedAiShowcases });

        // --- REMOTE & RESET ---
        Lampa.SettingsApi.addParam({
            component: SUB_REMOTE,
            param: { name: 'suite_color_keys', type: 'trigger', default: true },
            field: { name: '🔴🟢🟡🔵 Цветные кнопки пульта Hisense', description: 'Красная: ТВ МОДС • Зелёная: Аниме • Жёлтая: Смотрю • Синяя: Сменить обои' },
            onChange: syncLampaRemoteFavoritesHook
        });
        Lampa.SettingsApi.addParam({
            component: SUB_REMOTE,
            param: { name: 'suite_key_test_btn', type: 'button' },
            field: { name: '🔧 Тест кнопок пульта (15 сек)' },
            onChange: function () {
                remoteKeyTestUntil = Date.now() + 15000;
                notify('🔧 Тест пульта включён на 15 сек — нажмите любую цветную кнопку!');
            }
        });
        Lampa.SettingsApi.addParam({
            component: SUB_REMOTE,
            param: { name: 'suite_quiz_reset_btn', type: 'button' },
            field: { name: '🔄 Сбросить память игры по кадрам' },
            onChange: function () { clearGameSeenIds(); notify('✅ Память пройденных кадров сброшена'); }
        });
        Lampa.SettingsApi.addParam({ component: SUB_REMOTE, param: { name: 'suite_reset_btn', type: 'button' }, field: { name: '🗑️ Сбросить все настройки' }, onChange: resetAllSettings });
    }
    // =========================================================================
    // КИЛЛЕР-ФИЧИ v2.7: СЕЗОННЫЙ ТРЕКЕР АНИМЕ, ПЕРСОНАЛЬНОЕ, ПРЕМЬЕРЫ, СВЕТОФОР, СКРИНСЕЙВЕР И ПЛЕЕР PRO
    // =========================================================================
    function openAnimeSeasonTracker() {
        var yrNow = getCurrentYear();
        var years = [yrNow, yrNow - 1, yrNow - 2, yrNow - 3];
        var seasons = [
            { title: '❄️ Зима (Январь – Март)', from: '-01-01', to: '-03-31' },
            { title: '🌸 Весна (Апрель – Июнь)', from: '-04-01', to: '-06-30' },
            { title: '☀️ Лето (Июль – Сентябрь)', from: '-07-01', to: '-09-30' },
            { title: '🍂 Осень (Октябрь – Декабрь)', from: '-10-01', to: '-12-31' }
        ];

        var yItems = years.map(function (y) {
            return { title: '📅 ' + y + ' год', year: y };
        });

        Lampa.Select.show({
            title: '🌸 Сезонный трекер Аниме — Год',
            items: yItems,
            onSelect: function (ys) {
                var sItems = seasons.map(function (s) {
                    return { title: s.title + ' ' + ys.year, from: ys.year + s.from, to: ys.year + s.to };
                });
                Lampa.Select.show({
                    title: '🌸 Аниме ' + ys.year + ' — Сезон',
                    items: sItems,
                    onSelect: function (ss) {
                        var url = 'discover/tv?with_genres=16&with_origin_country=JP&first_air_date.gte=' + ss.from + '&first_air_date.lte=' + ss.to + '&sort_by=popularity.desc';
                        openCollectionWithSort({ title: ss.title, media: 'tv', url: url }, 'default');
                    },
                    onBack: openAnimeSeasonTracker
                });
            },
            onBack: function () {
                Lampa.Controller.toggle('content');
            }
        });
    }

    function openBecauseYouWatched() {
        var fav = Lampa.Storage.get('favorite', {});
        var cards = (fav && fav.card) ? fav.card : [];
        var histIds = (fav && fav.history) ? fav.history : [];
        var picked = null;

        if (histIds.length && cards.length) {
            for (var i = 0; i < cards.length; i++) {
                if (cards[i].id === histIds[0]) { picked = cards[i]; break; }
            }
        }
        if (!picked && cards.length) picked = cards[0];

        if (!picked) {
            notify('Посмотрите или добавьте в Избранное хотя бы 1 фильм/аниме');
            return;
        }
        var sim = buildTypeLockedSimilar(picked);
        Lampa.Activity.push({
            url: sim.url,
            title: '✨ Потому что вы смотрели: ' + (picked.title || picked.name || ''),
            component: 'category_full',
            source: 'tmdb',
            card_type: true,
            page: 1
        });
    }

    function openPremiereCalendar() {
        notify('🗓️ Загружаем премьеры ближайших 30 дней...');
        var today = getTodayIso();
        var dFuture = new Date(Date.now() + 30 * 86400000);
        var m = dFuture.getMonth() + 1;
        var day = dFuture.getDate();
        var futureIso = dFuture.getFullYear() + '-' + (m < 10 ? '0' : '') + m + '-' + (day < 10 ? '0' : '') + day;

        fetchTmdb(
            'discover/movie?primary_release_date.gte=' + today + '&primary_release_date.lte=' + futureIso + '&sort_by=popularity.desc',
            1,
            function (data) {
                var list = (data && data.results) ? data.results.slice(0, 15) : [];
                if (!list.length) {
                    notify('Ближайших премьер не найдено');
                    return;
                }
                var nowMs = new Date(today).getTime();
                var items = list.map(function (mv) {
                    var rd = mv.release_date || today;
                    var diffDays = Math.round((new Date(rd).getTime() - nowMs) / 86400000);
                    var badge = diffDays <= 0 ? '🔥 СЕГОДНЯ' : (diffDays === 1 ? '⏳ Завтра' : '🗓️ Через ' + diffDays + ' дн.');
                    return {
                        title: badge + ' — ' + (mv.title || mv.original_title),
                        subtitle: rd + (mv.overview ? ' • ' + mv.overview.slice(0, 80) : ''),
                        movie: mv
                    };
                });
                Lampa.Select.show({
                    title: '🗓️ Календарь кинопремьер (30 дней)',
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
                notify('Ошибка загрузки премьер');
            }
        );
    }

    // --- БЕЙДЖИ ОНГОИНГОВ НА КАРТОЧКАХ АНИМЕ И СЕРИАЛОВ («8 из 12 • 28 дек») ---
    var tvOngoingCache = {};
    var tvOngoingQueue = [];
    var tvOngoingActive = 0;

    function formatShortRuDate(isoDate) {
        if (!isoDate) return '';
        var today = getTodayIso();
        if (isoDate === today) return 'Сегодня';
        var diff = Math.round((new Date(isoDate).getTime() - new Date(today).getTime()) / 86400000);
        if (diff === 1) return 'Завтра';
        var parts = isoDate.split('-');
        if (parts.length !== 3) return isoDate;
        var months = ['янв', 'фев', 'мар', 'апр', 'май', 'июн', 'июл', 'авг', 'сен', 'окт', 'ноя', 'дек'];
        var mIdx = parseInt(parts[1], 10) - 1;
        return parseInt(parts[2], 10) + ' ' + (months[mIdx] || parts[1]);
    }

    function computeOngoingLabel(info) {
        if (!info) return '';
        var status = info.status || '';
        // Если сериал/аниме уже полностью вышел или отменён — ничего не пишем
        if (status === 'Ended' || status === 'Canceled') return '';

        var nextEp = info.next_episode_to_air;
        var lastEp = info.last_episode_to_air;
        if (!nextEp && status !== 'Returning Series') return '';

        var aired = lastEp && lastEp.episode_number ? lastEp.episode_number : 0;
        var curSeasonNum = (lastEp && lastEp.season_number) || (nextEp && nextEp.season_number) || 1;
        var total = 0;
        if (Array.isArray(info.seasons)) {
            for (var i = 0; i < info.seasons.length; i++) {
                if (info.seasons[i].season_number === curSeasonNum && info.seasons[i].episode_count) {
                    total = info.seasons[i].episode_count;
                    break;
                }
            }
        }

        // Если все серии сезона уже вышли и следующей серии нет — ничего не пишем
        if (!nextEp && total > 0 && aired >= total) return '';

        var parts = [];
        if (aired > 0 && total > 0 && total >= aired) {
            parts.push(aired + ' из ' + total);
        } else if (aired > 0) {
            parts.push(aired + ' сер.');
        }

        if (nextEp && nextEp.air_date) {
            parts.push(formatShortRuDate(nextEp.air_date));
        }

        return parts.join(' • ');
    }

    function pumpOngoingQueue() {
        while (tvOngoingActive < 1 && tvOngoingQueue.length) {
            var task = tvOngoingQueue.shift();
            if (tvOngoingCache.hasOwnProperty(task.id)) {
                applyOngoingBadgeToEl(task.el, tvOngoingCache[task.id]);
                continue;
            }
            tvOngoingActive++;
            (function (t) {
                fetchTmdb(
                    'tv/' + t.id,
                    null,
                    function (info) {
                        var lbl = computeOngoingLabel(info);
                        tvOngoingCache[t.id] = lbl;
                        applyOngoingBadgeToEl(t.el, lbl);
                        tvOngoingActive--;
                        pumpOngoingQueue();
                    },
                    function () {
                        tvOngoingCache[t.id] = '';
                        tvOngoingActive--;
                        pumpOngoingQueue();
                    }
                );
            })(task);
        }
    }

    function applyOngoingBadgeToEl(cardEl, label) {
        if (!label || !cardEl || !cardEl.parentNode) return;
        var view = cardEl.querySelector('.card__view');
        if (!view || view.querySelector('.lampa-suite-ep-badge')) return;
        var b = document.createElement('div');
        b.className = 'lampa-suite-ep-badge';
        b.textContent = label;
        view.appendChild(b);
    }

    function scanCardsForOngoingBadges() {
        if (playerActiveFlag || getSetting('suite_turbo_mode') || !getSetting('suite_ongoing_badges')) return;
        if (Date.now() - lastRemoteKeyTs < 1200) return;
        var activeWrap = document.querySelector('.activity--active');
        if (!activeWrap) return;
        var lines = activeWrap.querySelectorAll('.items-line');
        var queuedNow = 0;
        var maxLines = lines.length ? Math.min(2, lines.length) : 0;
        for (var l = 0; l < maxLines && queuedNow < 8; l++) {
            var cards = lines[l].querySelectorAll('.card:not(.lampa-suite-more-card):not([data-suite-ep-checked])');
            for (var i = 0; i < cards.length && queuedNow < 8; i++) {
                var el = cards[i];
                el.setAttribute('data-suite-ep-checked', '1');
                var data = $(el).data('item') || el.card_data || null;
                if (!data || !data.id) continue;
                var isTv = !!(data.first_air_date || data.number_of_seasons || (data.name && !data.title));
                if (!isTv) continue;

                if (tvOngoingCache.hasOwnProperty(data.id)) {
                    applyOngoingBadgeToEl(el, tvOngoingCache[data.id]);
                } else {
                    tvOngoingQueue.push({ id: data.id, el: el });
                    queuedNow++;
                }
            }
        }
        if (!maxLines) {
            var flatCards = activeWrap.querySelectorAll('.card:not(.lampa-suite-more-card):not([data-suite-ep-checked])');
            for (var fi = 0; fi < flatCards.length && queuedNow < 8; fi++) {
                var fel = flatCards[fi];
                fel.setAttribute('data-suite-ep-checked', '1');
                var fdata = $(fel).data('item') || fel.card_data || null;
                if (!fdata || !fdata.id) continue;
                var fIsTv = !!(fdata.first_air_date || fdata.number_of_seasons || (fdata.name && !fdata.title));
                if (!fIsTv) continue;
                if (tvOngoingCache.hasOwnProperty(fdata.id)) {
                    applyOngoingBadgeToEl(fel, tvOngoingCache[fdata.id]);
                } else {
                    tvOngoingQueue.push({ id: fdata.id, el: fel });
                    queuedNow++;
                }
            }
        }
        pumpOngoingQueue();
    }

    // --- РЕЙТИНГ-СВЕТОФОР НА ПОСТЕРАХ (ОПТИМИЗИРОВАН ПОД HISENSE VIDAA 9.09) ---
    var ratingTimer = null;
    function colorizeAllRatings(forceAll) {
        if (playerActiveFlag && !forceAll) return;
        var enabled = !!getSetting('suite_rating_traffic');
        var selector = forceAll ? '.card__vote' : '.activity--active .card__vote:not([data-suite-rated="1"])';
        var nodes = document.querySelectorAll(selector);
        for (var i = 0; i < nodes.length; i++) {
            var el = nodes[i];
            el.setAttribute('data-suite-rated', '1');
            el.classList.remove('lampa-rate-gold', 'lampa-rate-green', 'lampa-rate-yellow', 'lampa-rate-red');
            if (!enabled) continue;
            var val = parseFloat((el.textContent || '').replace(',', '.'));
            if (isNaN(val) || val <= 0) continue;
            if (val >= 8.0) el.classList.add('lampa-rate-gold');
            else if (val >= 7.0) el.classList.add('lampa-rate-green');
            else if (val >= 6.0) el.classList.add('lampa-rate-yellow');
            else el.classList.add('lampa-rate-red');
        }
        scanCardsForOngoingBadges();
    }

    function initRatingTrafficLight() {
        if (!window.MutationObserver) return;
        var target = document.querySelector('.activitys') || document.body;
        var rescheduledOnce = false;
        var obs = new MutationObserver(function () {
            if (playerActiveFlag) return;
            if (!getSetting('suite_rating_traffic') && !getSetting('suite_ongoing_badges')) return;
            if (ratingTimer) clearTimeout(ratingTimer);
            var isTurbo = false;
            var delay = (Date.now() - lastRemoteKeyTs < 600) ? (isTurbo ? 1000 : 700) : (isTurbo ? 900 : 450);
            rescheduledOnce = false;
            ratingTimer = setTimeout(function () {
                if (!rescheduledOnce && Date.now() - lastRemoteKeyTs < 450) {
                    rescheduledOnce = true;
                    ratingTimer = setTimeout(function () { colorizeAllRatings(false); }, 500);
                    return;
                }
                colorizeAllRatings(false);
            }, delay);
        });
        obs.observe(target, { childList: true, subtree: true });
        setTimeout(function () { colorizeAllRatings(true); }, 1000);
    }

    function openMultiverseGuides() {
        var items = MULTIVERSE_GUIDES.map(function (g, i) {
            return { title: g.title, subtitle: g.subtitle, idx: i };
        });

        Lampa.Select.show({
            title: '🎭 Гид по Мультивселенным',
            items: items,
            onSelect: function (sel) {
                var guide = MULTIVERSE_GUIDES[sel.idx];
                var stepItems = guide.steps.map(function (st) {
                    return { title: st.label, subtitle: st.media === 'tv' ? 'Сериал / Аниме' : 'Фильм', step: st };
                });
                Lampa.Select.show({
                    title: guide.title,
                    items: stepItems,
                    onSelect: function (chosen) {
                        var st = chosen.step;
                        notify('🔍 Открываем: ' + st.label);
                        fetchTmdb('search/' + st.media + '?query=' + encodeURIComponent(st.q), 1, function (data) {
                            var res = (data && data.results) ? data.results : [];
                            if (!res.length) {
                                notify('Не найдено в TMDB');
                                return;
                            }
                            openCardDirectly(res[0], st.media);
                        }, function () {
                            notify('Ошибка поиска в TMDB');
                        });
                    },
                    onBack: openMultiverseGuides
                });
            },
            onBack: function () {
                Lampa.Controller.toggle('content');
            }
        });
    }

    // --- #10 КИНО-КАРТА МИРА (ПО РЕГИОНАМ) ---
    var WORLD_REGIONS = [
        {
            title: '🌏 Азия',
            subtitle: 'Корея, Япония, Гонконг, Тайвань, Таиланд, Индия',
            countries: [
                { title: '🇰🇷 Южная Корея (Шедевры кино)', code: 'KR', media: 'movie' },
                { title: '🇯🇵 Япония (Кино без аниме)', code: 'JP', media: 'movie', noAnim: true },
                { title: '🇭🇰 Гонконг (Боевики и нуар)', code: 'HK', media: 'movie' },
                { title: '🇹🇼 Тайвань', code: 'TW', media: 'movie' },
                { title: '🇹🇭 Таиланд (Триллеры и экшен)', code: 'TH', media: 'movie' },
                { title: '🇮🇳 Индия (Топ хиты)', code: 'IN', media: 'movie' }
            ]
        },
        {
            title: '🇪🇺 Европа',
            subtitle: 'Скандинавия, Испания, Франция, Британия, Италия, Германия',
            countries: [
                { title: '❄️ Скандинавия (Швеция, Норвегия, Дания)', code: 'SE|NO|DK|FI', media: 'movie' },
                { title: '🇪🇸 Испания (Триллеры и драмы)', code: 'ES', media: 'movie' },
                { title: '🇫🇷 Франция', code: 'FR', media: 'movie' },
                { title: '🇬🇧 Великобритания', code: 'GB', media: 'movie' },
                { title: '🇮🇹 Италия', code: 'IT', media: 'movie' },
                { title: '🇩🇪 Германия', code: 'DE', media: 'movie' }
            ]
        },
        {
            title: '🌎 Латинская Америка',
            subtitle: 'Мексика, Аргентина, Бразилия',
            countries: [
                { title: '🇲🇽 Мексика', code: 'MX', media: 'movie' },
                { title: '🇦🇷 Аргентина (Сильные триллеры)', code: 'AR', media: 'movie' },
                { title: '🇧🇷 Бразилия', code: 'BR', media: 'movie' }
            ]
        },
        {
            title: '🌐 Северная Америка и Океания',
            subtitle: 'США, Канада, Австралия, Новая Зеландия',
            countries: [
                { title: '🇺🇸 США', code: 'US', media: 'movie' },
                { title: '🇨🇦 Канада', code: 'CA', media: 'movie' },
                { title: '🇦🇺 Австралия и Новая Зеландия', code: 'AU|NZ', media: 'movie' }
            ]
        }
    ];

    function openWorldCinemaMap() {
        var rItems = WORLD_REGIONS.map(function (r, idx) {
            return { title: r.title, subtitle: r.subtitle, idx: idx };
        });

        Lampa.Select.show({
            title: '🌍 Кино-Карта Мира — Регион',
            items: rItems,
            onSelect: function (rs) {
                var reg = WORLD_REGIONS[rs.idx];
                var cItems = reg.countries.map(function (c) {
                    return { title: c.title, subtitle: 'Лучшие фильмы региона', country: c };
                });
                function showCountries() {
                    Lampa.Select.show({
                        title: reg.title,
                        items: cItems,
                        onSelect: function (cs) {
                            var c = cs.country;
                            var url = 'discover/' + c.media + '?with_origin_country=' + c.code + (c.noAnim ? '&without_genres=16' : '') + '&vote_average.gte=6.8&vote_count.gte=60&sort_by=vote_average.desc';
                            askSortAndOpenCollection({ title: c.title, media: c.media, url: url }, showCountries);
                        },
                        onBack: openWorldCinemaMap
                    });
                }
                showCountries();
            },
            onBack: function () {
                Lampa.Controller.toggle('content');
            }
        });
    }

    // --- ИСТОРИЯ ПРОСМОТРА ПО КАТЕГОРИЯМ (ФИЛЬМЫ, СЕРИАЛЫ, АНИМЕ, ДОРАМЫ) ---
    function getContinueWatchingList(sectionId) {
        var histCards = [];
        try {
            if (Lampa.Favorite && Lampa.Favorite.get) {
                var fromApi = Lampa.Favorite.get({ type: 'history' });
                if (Array.isArray(fromApi) && fromApi.length) histCards = fromApi;
            }
        } catch (e) {}

        if (!histCards.length) {
            var fav = Lampa.Storage.get('favorite', {});
            var cards = (fav && Array.isArray(fav.card)) ? fav.card : [];
            var mapById = {};
            cards.forEach(function (c) {
                if (c && c.id) mapById[c.id] = c;
            });
            var histIds = (fav && Array.isArray(fav.history)) ? fav.history : [];
            histIds.forEach(function (id) {
                if (mapById[id]) histCards.push(mapById[id]);
            });
        }

        if (!histCards.length) return [];

        var list = [];
        histCards.forEach(function (card) {
            if (!card) return;
            if (!sectionId || sectionId === 'all') {
                list.push(card);
                return;
            }
            var cat = detectMovieCategory(card);
            if (sectionId === 'anime' && cat.isAnime) list.push(card);
            else if (sectionId === 'dorama' && cat.isDorama) list.push(card);
            else if (sectionId === 'tv' && cat.isTv && !cat.isAnime && !cat.isDorama) list.push(card);
            else if (sectionId === 'movies' && !cat.isTv && !cat.isAnime) list.push(card);
        });

        return list.slice(0, 14);
    }
    // =========================================================================
    // ЭКСПРЕСС-ВЕРДИКТ, ВСТРОЕННЫЙ GEMINI AI, ЭМБИЕНТ МЕНЮ И ЗВУКИ ПУЛЬТА (v3.0)
    // =========================================================================
    function buildExpressVerdict(movie) {
        if (!movie) return '';
        var r = movie.vote_average || 0;
        var v = movie.vote_count || 0;
        var rt = movie.runtime || 0;
        var status = movie.status || '';

        if (r >= 8.2 && v >= 500) return '💎 Культовый хит (' + r.toFixed(1) + ') — смотреть обязательно';
        if (r >= 7.7 && v >= 150) return '🔥 Отличный выбор (' + r.toFixed(1) + ') — зрители в восторге';
        if (status === 'Returning Series') return '⚡ Активный онгоинг — выходит сейчас';
        if (rt > 0 && rt <= 95 && r >= 6.8) return '🍿 Идеально на один вечер (' + rt + ' мин • ★ ' + r.toFixed(1) + ')';
        if (r >= 7.0) return '✅ Крепкий тайтл (' + r.toFixed(1) + ') — стоит дать шанс';
        if (r > 0 && r < 6.0 && v >= 50) return '⚠️ Спорный рейтинг (' + r.toFixed(1) + ') — на любителя';
        return '';
    }

    function callGeminiAi(promptText, onSuccess, onError) {
        var apiKey = String(getSetting('suite_gemini_key') || '').replace(/[\s\u0022\u0027\u200B-\u200D\uFEFF]/g, '');
        if (!apiKey) {
            notify('🤖 Укажите ваш Gemini API Key в Настройки → Lampa Suite v3.3.1');
            if (onError) onError('no_key');
            return;
        }

        var models = ['gemini-3.6-flash', 'gemini-3.5-flash-lite'];

        function sendReq(modelIdx) {
            var modelName = models[modelIdx] || models[0];
            var url = 'https://generativelanguage.googleapis.com/v1beta/models/' + modelName + ':generateContent';
            var xhr = new XMLHttpRequest();
            xhr.open('POST', url, true);
            xhr.setRequestHeader('Content-Type', 'application/json');
            xhr.setRequestHeader('x-goog-api-key', apiKey);
            xhr.timeout = 20000;

            xhr.onreadystatechange = function () {
                if (xhr.readyState !== 4) return;
                if (xhr.status >= 200 && xhr.status < 300) {
                    try {
                        var json = JSON.parse(xhr.responseText);
                        var text = '';
                        if (json && json.candidates && json.candidates[0] && json.candidates[0].content && json.candidates[0].content.parts) {
                            text = json.candidates[0].content.parts.map(function (p) { return p.text || ''; }).join('');
                        }
                        if (text) onSuccess(text);
                        else if (onError) onError('empty');
                    } catch (e) {
                        if (onError) onError('parse');
                    }
                } else if ((xhr.status === 404 || xhr.status === 429 || xhr.status === 503 || xhr.status === 500) && modelIdx + 1 < models.length) {
                    sendReq(modelIdx + 1);
                } else {
                    var keyHint = apiKey.slice(0, 6) + '...' + apiKey.slice(-4) + ' (len ' + apiKey.length + ')';
                    var errDetail = 'HTTP ' + xhr.status + ' [' + keyHint + ']';
                    try {
                        var errJson = JSON.parse(xhr.responseText);
                        if (errJson && errJson.error && errJson.error.message) {
                            errDetail += ': ' + errJson.error.message.slice(0, 100);
                        }
                    } catch (e2) {}
                    if (onError) onError(errDetail);
                }
            };
            xhr.onerror = function () { if (onError) onError('network'); };
            xhr.ontimeout = function () { if (onError) onError('timeout'); };

            var body = JSON.stringify({
                contents: [{ parts: [{ text: promptText }] }]
            });
            xhr.send(body);
        }

        sendReq(0);
    }

    function parseAiJsonArray(rawText) {
        try {
            var start = rawText.indexOf('[');
            var end = rawText.lastIndexOf(']');
            if (start !== -1 && end !== -1 && end > start) {
                return JSON.parse(rawText.slice(start, end + 1));
            }
        } catch (e) {}
        return null;
    }

    function openAiPickedTitle(item) {
        var q = item.search || item.title || '';
        var media = item.media === 'tv' ? 'tv' : 'movie';
        notify('🔍 Ищем в TMDB: ' + item.title);

        fetchTmdb('search/' + media + '?query=' + encodeURIComponent(q), 1, function (data) {
            var list = (data && data.results) ? data.results : [];
            if (list.length) {
                openCardDirectly(list[0], media);
                return;
            }
            // Запасной поиск по другому типу
            var alt = media === 'tv' ? 'movie' : 'tv';
            fetchTmdb('search/' + alt + '?query=' + encodeURIComponent(q), 1, function (data2) {
                var list2 = (data2 && data2.results) ? data2.results : [];
                if (list2.length) openCardDirectly(list2[0], alt);
                else notify('Не найдено в TMDB: ' + item.title);
            }, function () { notify('Ошибка TMDB'); });
        }, function () {
            notify('Ошибка TMDB');
        });
    }

    function showAiTextModal(modalTitle, rawText) {
        var cleaned = String(rawText || '').replace(/\*\*/g, '').trim();
        var box = $(
            '<div style="padding: 0.6em 0.4em; max-height: 62vh; overflow-y: auto;">' +
                '<div class="lampa-suite-ai-body" style="line-height: 1.55; font-size: 1.08em; white-space: pre-wrap; color: #f8fafc; margin-bottom: 1.2em;"></div>' +
                '<div class="simple-button selector lampa-suite-ai-close" style="text-align: center; display: block; width: 100%; box-sizing: border-box;">✕ Закрыть</div>' +
            '</div>'
        );
        box.find('.lampa-suite-ai-body').text(cleaned);

        function closeAiModal() {
            if (Lampa.Modal && Lampa.Modal.close) Lampa.Modal.close();
            Lampa.Controller.toggle('content');
        }

        box.find('.lampa-suite-ai-close').on('hover:enter', closeAiModal);

        if (Lampa.Modal && Lampa.Modal.open) {
            Lampa.Modal.open({
                title: modalTitle,
                html: box,
                size: 'medium',
                onBack: closeAiModal
            });
        } else {
            notify(cleaned.slice(0, 180));
        }
    }

    function openAiCardReview(movie) {
        var title = movie.title || movie.name || '';
        var yr = (movie.release_date || movie.first_air_date || '').slice(0, 4);
        notify('🤖 Gemini AI анализирует «' + title + '»...');

        var prompt = 'Дай короткий, живой и честный разбор без спойлеров для "' + title + '" (' + yr + ') на русском языке (максимум 4 коротких абзаца, без markdown-звёздочек): ' +
            '1) Главная фишка, 2) Кому точно зайдёт, 3) Возможные минусы, 4) Итоговый вердикт.';

        callGeminiAi(prompt, function (text) {
            showAiTextModal('✨ ИИ-анализ: ' + title, text);
        }, function (err) {
            if (err !== 'no_key') notify('❌ Ошибка Gemini AI (' + err + ')');
        });
    }

    function syncLampaRemoteFavoritesHook() {
        try {
            if (!window.Lampa || !Lampa.Keypad || !Lampa.Keypad.listener || !Lampa.Keypad.listener._listeners) return;
            var list = Lampa.Keypad.listener._listeners.keydown;
            if (!list || !list.length) {
                if (!getSetting('suite_color_keys') && removedColorListeners.length && typeof Lampa.Keypad.listener.follow === 'function') {
                    for (var r0 = 0; r0 < removedColorListeners.length; r0++) {
                        Lampa.Keypad.listener.follow('keydown', removedColorListeners[r0]);
                    }
                    removedColorListeners = [];
                }
                return;
            }

            if (getSetting('suite_color_keys')) {
                var rfRegex = /\b403\b|\b406\b|'wath'|"wath"|historyActivity|color_keys/;
                for (var i = list.length - 1; i >= 0; i--) {
                    var fn = list[i];
                    if (typeof fn !== 'function' || fn._isSuiteColor) continue;
                    var src = '';
                    try { src = Function.prototype.toString.call(fn); } catch (eStr) {}
                    if (src && rfRegex.test(src)) {
                        removedColorListeners.push(fn);
                        if (typeof Lampa.Keypad.listener.remove === 'function') {
                            Lampa.Keypad.listener.remove('keydown', fn);
                        }
                        var stillIdx = list.indexOf(fn);
                        if (stillIdx !== -1) list.splice(stillIdx, 1);
                    }
                }
            } else if (removedColorListeners.length && typeof Lampa.Keypad.listener.follow === 'function') {
                for (var r = 0; r < removedColorListeners.length; r++) {
                    if (list.indexOf(removedColorListeners[r]) === -1) {
                        Lampa.Keypad.listener.follow('keydown', removedColorListeners[r]);
                    }
                }
                removedColorListeners = [];
            }
        } catch (eRf) {}
    }

    function initRemoteColorKeys() {
        var lastColorActionTs = 0;
        var suppressFavoriteUntil = 0;

        function detectColorButton(code, keyName) {
            var c = Number(code) || 0;
            var k = String(keyName || '');
            var ke = window.KeyEvent || null;
            if (c === 403 || c === 183 || c === 112 || (ke && c === Number(ke.VK_RED)) || k === 'Red' || k === 'ColorF0Red' || k === 'F1') return 'red';
            if (c === 404 || c === 184 || c === 113 || (ke && c === Number(ke.VK_GREEN)) || k === 'Green' || k === 'ColorF1Green' || k === 'F2') return 'green';
            if (c === 405 || c === 185 || c === 114 || (ke && c === Number(ke.VK_YELLOW)) || k === 'Yellow' || k === 'ColorF2Yellow' || k === 'F3') return 'yellow';
            if (c === 406 || c === 186 || c === 115 || (ke && c === Number(ke.VK_BLUE)) || k === 'Blue' || k === 'ColorF3Blue' || k === 'F4') return 'blue';
            return '';
        }

        function triggerColorButtonAction(color) {
            var now = Date.now();
            suppressFavoriteUntil = now + 500;
            if (now - lastColorActionTs < 350) return;
            lastColorActionTs = now;
            if ($('body').hasClass('settings--open') && (color === 'red' || color === 'green' || color === 'yellow')) {
                try {
                    if (Lampa.Controller && Lampa.Controller.enabled && Lampa.Controller.enabled().name === 'settings') {
                        Lampa.Controller.back();
                    }
                } catch (eS) {}
            }
            try {
                if (color === 'red') openModsTvIptv();
                else if (color === 'green') openSuiteSection('anime');
                else if (color === 'yellow') openLibraryScreen('watching');
                else if (color === 'blue') rotateAnimeBackgroundNow(true);
            } catch (eAct) {}
        }

        syncLampaRemoteFavoritesHook();
        setTimeout(syncLampaRemoteFavoritesHook, 1500);
        setTimeout(syncLampaRemoteFavoritesHook, 4000);

        try {
            if (Lampa.Keypad && Lampa.Keypad.listener && typeof Lampa.Keypad.listener.follow === 'function' && !Lampa.Keypad.listener._suiteColorSub) {
                Lampa.Keypad.listener._suiteColorSub = true;
                var suiteColorHandler = function (e) {
                    var code = (e && (e.code || e.keyCode)) || 0;
                    var color = detectColorButton(code, '');
                    if (color && getSetting('suite_color_keys') && !playerActiveFlag && !isOverlayModalOpen()) {
                        suppressFavoriteUntil = Date.now() + 500;
                        triggerColorButtonAction(color);
                    }
                };
                suiteColorHandler._isSuiteColor = true;
                Lampa.Keypad.listener.follow('keydown', suiteColorHandler);
            }
        } catch (eKpSub) {}

        try {
            if (Lampa.Keypad && Lampa.Keypad.listener && typeof Lampa.Keypad.listener.send === 'function' && !Lampa.Keypad.listener._suiteWrapped) {
                var origSend = Lampa.Keypad.listener.send;
                Lampa.Keypad.listener._suiteWrapped = true;
                Lampa.Keypad.listener.send = function (eventName, data) {
                    var code = (data && (data.code || data.keyCode)) || 0;
                    if (Date.now() < remoteKeyTestUntil && eventName === 'keydown' && code && code !== 13 && code !== 37 && code !== 38 && code !== 39 && code !== 40) {
                        notify('🔧 Keypad: code=' + code);
                    }
                    var color = detectColorButton(code, '');
                    if (color && getSetting('suite_color_keys') && !playerActiveFlag && !isOverlayModalOpen() && (eventName === 'keydown' || eventName === 'keyup')) {
                        suppressFavoriteUntil = Date.now() + 500;
                        if (eventName === 'keydown') triggerColorButtonAction(color);
                        return;
                    }
                    return origSend.apply(this, arguments);
                };
            }
        } catch (eKp) {}

        try {
            if (Lampa.Activity && typeof Lampa.Activity.push === 'function' && !Lampa.Activity._suiteColorGuarded) {
                var origPush = Lampa.Activity.push;
                Lampa.Activity._suiteColorGuarded = true;
                Lampa.Activity.push = function (obj) {
                    if (Date.now() < suppressFavoriteUntil && obj && (obj.component === 'favorite' || obj.component === 'bookmarks')) {
                        return;
                    }
                    return origPush.apply(this, arguments);
                };
            }
        } catch (ePush) {}

        function handleGlobalRemoteKey(e) {
            var code = e.keyCode || e.which || 0;
            var keyName = String(e.key || '');
            if (e.type === 'keydown') markRemoteActivity();
            if (Date.now() < remoteKeyTestUntil && e.type === 'keydown' && code !== 13 && code !== 37 && code !== 38 && code !== 39 && code !== 40) {
                notify('🔧 Пульт: keyCode=' + code + ', key=' + keyName);
            }
            var color = detectColorButton(code, keyName);
            if (getSetting('suite_color_keys') && !playerActiveFlag && !isOverlayModalOpen() && color) {
                e.preventDefault();
                e.stopPropagation();
                if (e.stopImmediatePropagation) e.stopImmediatePropagation();
                suppressFavoriteUntil = Date.now() + 500;
                if (e.type === 'keydown') triggerColorButtonAction(color);
                return;
            }
        }

        window.addEventListener('keydown', handleGlobalRemoteKey, true);
        window.addEventListener('keyup', handleGlobalRemoteKey, true);
    }
    function absorbKeyFromScriptUrl() {
        try {
            var scripts = document.getElementsByTagName('script');
            for (var i = 0; i < scripts.length; i++) {
                var src = scripts[i].src || '';
                if (src.indexOf('lampa-suite') === -1) continue;
                var aiMatch = src.match(/[?&]ai=([^&#]+)/);
                if (aiMatch && aiMatch[1]) {
                    Lampa.Storage.set('suite_gemini_key', decodeURIComponent(aiMatch[1]));
                    return;
                }
                var gistMatch = src.match(/[?&]gist=([^&#]+)/);
                if (gistMatch && gistMatch[1]) {
                    var rawGistUrl = 'https://gist.githubusercontent.com/' + decodeURIComponent(gistMatch[1]) + '/raw';
                    var x = new XMLHttpRequest();
                    x.open('GET', rawGistUrl, true);
                    x.onreadystatechange = function () {
                        if (x.readyState === 4 && x.status === 200 && x.responseText) {
                            var k = x.responseText.trim();
                            if (k && k.length < 200) {
                                Lampa.Storage.set('suite_gemini_key', k);
                            }
                        }
                    };
                    x.send();
                    return;
                }
            }
        } catch (e) {}
    }

    function trimCacheObject(obj, maxKeys, keepKeys) {
        if (!obj || typeof obj !== 'object') return 0;
        var keys = Object.keys(obj);
        if (keys.length <= maxKeys) return 0;
        keys.sort(function (a, b) {
            var ta = (obj[a] && obj[a].ts) ? obj[a].ts : 0;
            var tb = (obj[b] && obj[b].ts) ? obj[b].ts : 0;
            return tb - ta;
        });
        var removed = 0;
        for (var i = keepKeys; i < keys.length; i++) {
            delete obj[keys[i]];
            removed++;
        }
        return removed;
    }
    function trimInactiveActivityImages() {
        try {
            var inactive = document.querySelectorAll('.activity:not(.activity--active)');
            if (inactive.length > 1) {
                for (var i = 0; i < inactive.length - 1; i++) {
                    var imgs = inactive[i].querySelectorAll('img');
                    for (var j = 0; j < imgs.length; j++) {
                        if (imgs[j].getAttribute('src') && imgs[j].getAttribute('src').indexOf('data:image') !== 0) {
                            imgs[j].setAttribute('data-src', imgs[j].getAttribute('src'));
                            imgs[j].removeAttribute('src');
                        }
                    }
                }
            }
            if (Object.keys(tvOngoingCache).length > 140) tvOngoingCache = {};
        } catch (e) {}
    }
    function buildSeasonRoadmapHtml(movie, libItem) {
        if (!movie || !Array.isArray(movie.seasons)) return '';
        var real = movie.seasons.filter(function (s) { return s && s.season_number > 0 && s.episode_count > 0; });
        if (real.length < 1) return '';
        var curS = (libItem && libItem.lastSeasonWatched) ? libItem.lastSeasonWatched : 0;
        var isWatchedAll = !!(libItem && libItem.status === 'watched');
        var pills = [];
        for (var i = 0; i < real.length && i < 8; i++) {
            var s = real[i];
            var cls = 'lampa-suite-rm-pill';
            var mark = '';
            if (isWatchedAll || (curS > 0 && s.season_number < curS)) {
                cls += ' done';
                mark = ' ✓';
            } else if (curS > 0 && s.season_number === curS) {
                cls += ' cur';
                mark = ' ▶';
            }
            pills.push('<span class="' + cls + '">S' + s.season_number + ' (' + s.episode_count + ')' + mark + '</span>');
        }
        if (real.length > 8) {
            pills.push('<span class="lampa-suite-rm-pill">+' + (real.length - 8) + '</span>');
        }
        return '<div class="lampa-suite-roadmap">' + pills.join('') + '</div>';
    }

    function computeOngoingOracle(movie) {
        if (!movie || movie.status !== 'Returning Series' || !movie.next_episode_to_air) return '';
        var nextEp = movie.next_episode_to_air;
        if (!nextEp.air_date || !nextEp.episode_number || !Array.isArray(movie.seasons)) return '';
        var total = 0;
        for (var i = 0; i < movie.seasons.length; i++) {
            if (movie.seasons[i] && movie.seasons[i].season_number === (nextEp.season_number || 1)) {
                total = movie.seasons[i].episode_count || 0;
                break;
            }
        }
        if (!total || nextEp.episode_number > total) return '';
        var rem = Math.max(0, total - nextEp.episode_number);
        var finDate = new Date(new Date(nextEp.air_date).getTime() + rem * 7 * 86400000);
        var diffDays = Math.ceil((finDate.getTime() - Date.now()) / 86400000);
        if (diffDays <= 0) return 'Финал сезона скоро';
        var iso = finDate.getFullYear() + '-' + (finDate.getMonth() + 1 < 10 ? '0' : '') + (finDate.getMonth() + 1) + '-' + (finDate.getDate() < 10 ? '0' : '') + finDate.getDate();
        return 'Весь сезон ~' + formatShortRuDate(iso) + ' (через ' + diffDays + ' дн.)';
    }

    function getSavedAiShowcases() {
        var arr = Lampa.Storage.get(STORAGE_AI_SHOWCASES, []);
        return Array.isArray(arr) ? arr : [];
    }

    function openAiGridView(showcaseTitle, items) {
        window._lampaSuiteActiveAiShelf = { title: showcaseTitle, items: items || [] };
        Lampa.Activity.push({
            url: 'ai_shelf',
            title: showcaseTitle,
            component: 'lampa_suite_ai_grid',
            page: 1
        });
    }

    function registerAiGridComponent() {
        if (!Lampa.Component || !Lampa.Component.add) return;
        function SuiteAiGridComponent() {
            var pager = createSuitePageScroller();
            var lastFocus = null;
            this.create = function () {
                this.activity.loader(false);
                pager.clear();
                var shelf = window._lampaSuiteActiveAiShelf || { title: 'ИИ-Витрина', items: [] };
                pager.setSticky($('<div class="lampa-suite-lib-header"><div class="lampa-suite-lib-title">🤖 ' + shelf.title + '</div></div>'));
                if (!shelf.items.length) {
                    pager.appendRow($('<div class="lampa-suite-lib-empty">Витрина пуста</div>'));
                } else {
                    var perRow = 6;
                    for (var rStart = 0; rStart < shelf.items.length; rStart += perRow) {
                        (function (rowItems) {
                            var rowEl = $('<div class="lampa-suite-grid-row"></div>');
                            rowItems.forEach(function (it) {
                                var nm = it.title || it.name || 'Без названия';
                                var poster = it.poster_path ? Lampa.TMDB.image('t/p/w300' + it.poster_path) : '';
                                var rate = it.vote_average ? Number(it.vote_average).toFixed(1) : '';
                                var card = $(
                                    '<div class="card selector lampa-suite-lib-card">' +
                                        '<div class="card__view">' +
                                            (poster ? '<img class="card__img" src="' + poster + '" alt="" style="width:100%;aspect-ratio:2/3;object-fit:cover;display:block;" />' : '<div style="width:100%;aspect-ratio:2/3;background:#0b1617;"></div>') +
                                            (rate ? '<div class="card__vote">' + rate + '</div>' : '') +
                                            '<div class="card__type">' + (it.media === 'tv' ? 'TV' : 'Фильм') + '</div>' +
                                        '</div>' +
                                        '<div class="card__title">' + nm + '</div>' +
                                    '</div>'
                                );
                                card.on('hover:enter click', function () { openCardDirectly(it, it.media); });
                                card.on('hover:focus', function () { lastFocus = this; pager.scrollToEl(rowEl); });
                                rowEl.append(card);
                            });
                            pager.appendRow(rowEl);
                        })(shelf.items.slice(rStart, rStart + perRow));
                    }
                }
                pager.refreshBar();
                setTimeout(function () { pager.refreshBar(); }, 100);
                return this.render();
            };
            this.start = function () {
                Lampa.Controller.add('content', {
                    toggle: function () {
                        Lampa.Controller.collectionSet(pager.render());
                        Lampa.Controller.collectionFocus(lastFocus || false, pager.render());
                    },
                    left: function () { if (Navigator.canmove('left')) Navigator.move('left'); else Lampa.Controller.toggle('menu'); },
                    right: function () { Navigator.move('right'); },
                    up: function () { if (Navigator.canmove('up')) Navigator.move('up'); else Lampa.Controller.toggle('head'); },
                    down: function () { Navigator.move('down'); },
                    back: function () { Lampa.Activity.backward(); }
                });
                Lampa.Controller.toggle('content');
            };
            this.pause = function () {};
            this.stop = function () {};
            this.render = function () { return pager.render(); };
            this.destroy = function () { pager.destroy(); };
        }
        Lampa.Component.add('lampa_suite_ai_grid', SuiteAiGridComponent);
    }

    function openAiShowcaseGenerator() {
        if (!Lampa.Input || !Lampa.Input.edit) return;
        Lampa.Input.edit({
            title: '🤖 ИИ-Витрина: опишите вайб (напр. «мрачный киберпанк-детектив»)',
            value: '',
            free: true,
            nosave: true
        }, function (vibe) {
            var q = String(vibe || '').trim();
            if (!q) return;
            notify('🤖 Gemini AI собирает личную полку из 12 тайтлов...');
            var prompt = 'Собери подборку ровно из 12 фильмов, сериалов или аниме под запрос: "' + q + '". ' +
                'Верни ТОЛЬКО валидный JSON-массив без markdown: [{"title":"Русское название","search":"Original English title","media":"movie или tv"}]';
            callGeminiAi(prompt, function (text) {
                var arr = parseAiJsonArray(text);
                if (!arr || !arr.length) {
                    notify('Не удалось разобрать ответ ИИ — попробуйте иначе');
                    return;
                }
                var resolved = [];
                var seen = {};
                var pending = arr.length;
                function finishOne() {
                    pending--;
                    if (pending > 0) return;
                    if (!resolved.length) {
                        notify('Ничего не найдено в TMDB по этой витрине');
                        return;
                    }
                    var list = getSavedAiShowcases();
                    list.unshift({ id: 'sh_' + Date.now(), title: q.slice(0, 42), prompt: q, ts: Date.now(), items: resolved });
                    if (list.length > 12) list = list.slice(0, 12);
                    Lampa.Storage.set(STORAGE_AI_SHOWCASES, list);
                    notify('✅ Сохранена ИИ-витрина: ' + resolved.length + ' карточек');
                    openAiGridView(q.slice(0, 42), resolved);
                }
                arr.forEach(function (it) {
                    var sq = it.search || it.title || '';
                    var media = it.media === 'tv' ? 'tv' : 'movie';
                    if (!sq) { finishOne(); return; }
                    fetchTmdb('search/' + media + '?query=' + encodeURIComponent(sq), 1, function (res) {
                        var r = (res && Array.isArray(res.results)) ? res.results[0] : null;
                        if (r && r.id && !seen[r.id]) {
                            seen[r.id] = true;
                            resolved.push({
                                id: r.id,
                                media: media,
                                title: r.title || r.name || it.title,
                                poster_path: r.poster_path || '',
                                vote_average: r.vote_average || 0
                            });
                        }
                        finishOne();
                    }, finishOne);
                });
            }, function (err) {
                if (err !== 'no_key') notify('❌ Ошибка Gemini AI (' + err + ')');
            });
        });
    }

    function openSavedAiShowcases() {
        var list = getSavedAiShowcases();
        var items = [{ title: '➕ Создать новую ИИ-витрину одной фразой', act: 'new' }];
        list.forEach(function (sh, i) {
            items.push({ title: '🤖 ' + sh.title, subtitle: 'Карточек: ' + (sh.items ? sh.items.length : 0), idx: i });
        });
        Lampa.Select.show({
            title: '🤖 Мои ИИ-витрины',
            items: items,
            onSelect: function (sel) {
                if (sel.act === 'new') openAiShowcaseGenerator();
                else if (list[sel.idx]) openAiGridView(list[sel.idx].title, list[sel.idx].items);
            },
            onBack: function () { Lampa.Controller.toggle('content'); }
        });
    }

    // --- УТИЛИТЫ РАНДОМА И АНТИПОВТОРА ДЛЯ ВСЕХ ИГР (ДО 400 ID В ПАМЯТИ) ---
    function shuffleArray(arr) {
        if (!Array.isArray(arr)) return arr;
        for (var i = arr.length - 1; i > 0; i--) {
            var j = Math.floor(Math.random() * (i + 1));
            var tmp = arr[i];
            arr[i] = arr[j];
            arr[j] = tmp;
        }
        return arr;
    }

    function getGameSeenIds() {
        var arr = Lampa.Storage.get(STORAGE_QUIZ_SEEN, []);
        return Array.isArray(arr) ? arr : [];
    }

    function getGameSeenMap() {
        var arr = getGameSeenIds();
        var map = {};
        for (var i = 0; i < arr.length; i++) {
            map[String(arr[i])] = true;
        }
        return map;
    }

    function markGameSeenId(id) {
        if (!id) return;
        var s = String(id);
        var arr = getGameSeenIds();
        if (arr.indexOf(s) !== -1) return;
        arr.push(s);
        if (arr.length > 400) arr = arr.slice(arr.length - 400);
        Lampa.Storage.set(STORAGE_QUIZ_SEEN, arr);
    }

    function clearGameSeenIds() {
        Lampa.Storage.set(STORAGE_QUIZ_SEEN, []);
    }

    function buildQuizBatchEndpoints(mode, usedPages, countPages) {
        var catalogs = {
            anime: [
                { base: 'discover/tv?with_genres=16&with_origin_country=JP&sort_by=popularity.desc&vote_count.gte=40', maxPage: 25 },
                { base: 'discover/tv?with_genres=16&with_origin_country=JP&sort_by=vote_count.desc&vote_count.gte=30', maxPage: 25 },
                { base: 'discover/tv?with_genres=16&with_origin_country=JP&sort_by=vote_average.desc&vote_count.gte=60', maxPage: 20 },
                { base: 'discover/movie?with_genres=16&with_origin_country=JP&sort_by=popularity.desc&vote_count.gte=40', maxPage: 15 }
            ],
            movie: [
                { base: 'discover/movie?without_genres=16&sort_by=popularity.desc&vote_count.gte=300', maxPage: 45 },
                { base: 'discover/movie?without_genres=16&sort_by=vote_count.desc&vote_count.gte=300', maxPage: 45 },
                { base: 'discover/movie?without_genres=16&sort_by=revenue.desc&vote_count.gte=300', maxPage: 35 },
                { base: 'discover/movie?without_genres=16&sort_by=vote_average.desc&vote_count.gte=500', maxPage: 35 }
            ],
            tv: [
                { base: 'discover/tv?without_genres=16,10764,10767&sort_by=popularity.desc&vote_count.gte=120', maxPage: 30 },
                { base: 'discover/tv?without_genres=16,10764,10767&sort_by=vote_count.desc&vote_count.gte=120', maxPage: 30 },
                { base: 'discover/tv?without_genres=16,10764,10767&sort_by=vote_average.desc&vote_count.gte=180', maxPage: 25 }
            ],
            dorama: [
                { base: 'discover/tv?with_origin_country=KR|JP|CN&without_genres=16,10764,10767&sort_by=popularity.desc&vote_count.gte=25', maxPage: 20 },
                { base: 'discover/tv?with_origin_country=KR|JP|CN&without_genres=16,10764,10767&sort_by=vote_count.desc&vote_count.gte=20', maxPage: 20 },
                { base: 'discover/tv?with_origin_country=KR|JP|CN&without_genres=16,10764,10767&sort_by=vote_average.desc&vote_count.gte=40', maxPage: 16 }
            ]
        };

        var mixPools = ['movie', 'tv', 'anime', 'dorama'];
        var pickedUrls = [];
        for (var i = 0; i < countPages; i++) {
            var poolKey = mode === 'mix' ? mixPools[(Math.floor(Math.random() * mixPools.length) + i) % mixPools.length] : (catalogs[mode] ? mode : 'movie');
            var list = catalogs[poolKey];
            var found = '';
            for (var tries = 0; tries < 18; tries++) {
                var cat = list[Math.floor(Math.random() * list.length)];
                var pg = Math.floor(Math.random() * cat.maxPage) + 1;
                var key = cat.base + '&page=' + pg;
                if (!usedPages[key]) {
                    usedPages[key] = true;
                    found = key;
                    break;
                }
            }
            if (!found) {
                var fbCat = list[Math.floor(Math.random() * list.length)];
                found = fbCat.base + '&page=' + (Math.floor(Math.random() * fbCat.maxPage) + 1);
            }
            pickedUrls.push(found);
        }
        return pickedUrls;
    }

    // --- 4K-ИГРА «УГАДАЙ ПО 1 КАДРУ» (БЕСКОНЕЧНАЯ, ТЫСЯЧИ ТАЙТЛОВ, 0 ПОВТОРОВ) ---
    function openFrameQuizMenu() {
        var rec = Lampa.Storage.get(STORAGE_QUIZ_RECORD, { bestScore: 0, bestCombo: 0, gamesPlayed: 0 });
        var seenCount = getGameSeenIds().length;
        Lampa.Select.show({
            title: '🎯 Игра по кадру (Рекорд: ' + rec.bestScore + ' • Комбо x' + rec.bestCombo + ' • Пройдено: ' + seenCount + ')',
            items: [
                { title: '🎌 Аниме (бесконечно)', mode: 'anime' },
                { title: '🎬 Фильмы (бесконечно)', mode: 'movie' },
                { title: '📺 Сериалы (бесконечно)', mode: 'tv' },
                { title: '🇰🇷 Дорамы (бесконечно)', mode: 'dorama' },
                { title: '🔥 Микс — всё сразу (бесконечно)', mode: 'mix' },
                { title: '🧹 Сбросить память показанных кадров (' + seenCount + ')', act: 'reset_seen' }
            ],
            onSelect: function (sel) {
                if (sel.act === 'reset_seen') {
                    clearGameSeenIds();
                    notify('🧹 Память показанных кадров очищена — все тайтлы снова в игре!');
                    openFrameQuizMenu();
                    return;
                }
                Lampa.Activity.push({
                    url: sel.mode,
                    title: 'Угадай по кадру',
                    component: 'lampa_suite_quiz',
                    page: 1
                });
            },
            onBack: function () { Lampa.Controller.toggle('content'); }
        });
    }

    function registerQuizComponent() {
        if (!Lampa.Component || !Lampa.Component.add || !Lampa.Scroll) return;
        function SuiteQuizComponent(object) {
            var mode = object.url || 'mix';
            var scroll = new Lampa.Scroll({ mask: true, over: true });
            var html = $('<div class="lampa-suite-quiz-wrap"></div>');
            var queue = [];
            var distractorPool = [];
            var sessionUsedIds = {};
            var usedPages = {};
            var fetchingMore = false;
            var round = 0;
            var score = 0;
            var combo = 0;
            var maxCombo = 0;
            var timerId = null;
            var secsLeft = 15;
            var answered = false;
            var alive = true;
            var sessionToastShown = false;

            function stopTimer() {
                if (timerId) { clearInterval(timerId); timerId = null; }
            }

            function saveQuizRecordNow(bumpGame) {
                var rec = Lampa.Storage.get(STORAGE_QUIZ_RECORD, { bestScore: 0, bestCombo: 0, gamesPlayed: 0 });
                var changed = false;
                if (bumpGame) {
                    rec.gamesPlayed = (rec.gamesPlayed || 0) + 1;
                    changed = true;
                }
                if (score > (rec.bestScore || 0)) {
                    rec.bestScore = score;
                    changed = true;
                }
                if (maxCombo > (rec.bestCombo || 0)) {
                    rec.bestCombo = maxCombo;
                    changed = true;
                }
                if (changed) Lampa.Storage.set(STORAGE_QUIZ_RECORD, rec);
                return rec;
            }

            function exitWithSummary() {
                stopTimer();
                saveQuizRecordNow(round > 0);
                if (!sessionToastShown && round > 0) {
                    sessionToastShown = true;
                    notify('🏆 Сессия завершена: раундов ' + round + ' • счёт ' + score + ' • комбо x' + maxCombo);
                }
                Lampa.Activity.backward();
            }

            function fetchMoreQuizBatch(countPages, onReady) {
                if (fetchingMore || !alive) {
                    if (onReady) onReady();
                    return;
                }
                fetchingMore = true;
                var urls = buildQuizBatchEndpoints(mode, usedPages, countPages);
                var rawCollected = [];
                var pending = urls.length;

                function finishBatch() {
                    pending--;
                    if (pending > 0) return;
                    fetchingMore = false;
                    if (!alive) return;

                    var seenMap = getGameSeenMap();
                    var strictFresh = [];
                    var fallbackSession = [];
                    var batchDedup = {};

                    for (var i = 0; i < rawCollected.length; i++) {
                        var it = rawCollected[i];
                        if (!it || !it.id || !it.backdrop_path || !(it.title || it.name)) continue;
                        var idKey = String(it.id);
                        if (batchDedup[idKey]) continue;
                        batchDedup[idKey] = true;
                        distractorPool.push(it);
                        if (!sessionUsedIds[idKey]) {
                            fallbackSession.push(it);
                            if (!seenMap[idKey]) strictFresh.push(it);
                        }
                    }

                    // Если глобальный антиповтор вычерпал всё в этой пачке — используем новые в текущей сессии
                    var addList = strictFresh.length >= 4 ? strictFresh : fallbackSession;
                    shuffleArray(addList);
                    for (var k = 0; k < addList.length; k++) {
                        queue.push(addList[k]);
                    }
                    if (distractorPool.length > 260) {
                        distractorPool = distractorPool.slice(distractorPool.length - 260);
                    }
                    if (onReady) onReady();
                }

                urls.forEach(function (u) {
                    fetchTmdb(u, null, function (res) {
                        if (res && Array.isArray(res.results)) {
                            rawCollected = rawCollected.concat(res.results);
                        }
                        finishBatch();
                    }, finishBatch);
                });
            }

            function loadRound() {
                if (!alive) return;
                stopTimer();

                // Бесшовная фоновая подкачка, пока пользователь отвечает
                if (queue.length < 12 && !fetchingMore) {
                    fetchMoreQuizBatch(2, null);
                }

                if (!queue.length) {
                    thisLoader(true);
                    fetchMoreQuizBatch(3, function () {
                        thisLoader(false);
                        if (!queue.length) {
                            html.html(
                                '<div style="text-align:center;padding:2.5em 1em;">' +
                                    '<div class="lampa-suite-lib-empty">Не удалось подгрузить новые кадры TMDB. Проверьте сеть или сбросьте память кадров.</div>' +
                                    '<div class="lampa-suite-quiz-opts" style="margin-top:1em;"><div class="lampa-suite-quiz-opt selector" data-q="exit">← Назад</div></div>' +
                                '</div>'
                            );
                            html.find('[data-q="exit"]').on('hover:enter click', exitWithSummary);
                            Lampa.Controller.collectionSet(scroll.render());
                            Lampa.Controller.collectionFocus(html.find('[data-q="exit"]')[0], scroll.render());
                            return;
                        }
                        loadRound();
                    });
                    return;
                }

                var correct = queue.shift();
                sessionUsedIds[String(correct.id)] = true;
                markGameSeenId(correct.id);

                answered = false;
                secsLeft = 15;
                var correctName = String(correct.title || correct.name || '').trim().toLowerCase();
                var opts = [correct];
                var usedNames = {};
                usedNames[correctName] = true;
                var dp = distractorPool.length >= 4 ? distractorPool : queue;
                var guard = 0;
                while (opts.length < 4 && guard < 120) {
                    guard++;
                    var cand = dp[Math.floor(Math.random() * dp.length)];
                    if (!cand || cand.id === correct.id) continue;
                    var cname = String(cand.title || cand.name || '').trim().toLowerCase();
                    if (!cname || usedNames[cname]) continue;
                    usedNames[cname] = true;
                    opts.push(cand);
                }
                shuffleArray(opts);

                var rec = Lampa.Storage.get(STORAGE_QUIZ_RECORD, { bestScore: 0, bestCombo: 0, gamesPlayed: 0 });
                var frameUrl = Lampa.TMDB.image('t/p/w1280' + correct.backdrop_path);
                html.html(
                    '<div class="lampa-suite-quiz-top">' +
                        '<span>🎯 Раунд #' + (round + 1) + ' • ∞</span>' +
                        '<span>Счёт: ' + score + ' • Комбо x' + Math.max(1, combo) + ' • Рекорд: ' + Math.max(score, rec.bestScore || 0) + '</span>' +
                    '</div>' +
                    '<div class="lampa-suite-quiz-frame"><img src="' + frameUrl + '" alt="" /></div>' +
                    '<div class="lampa-suite-quiz-bar"><div class="lampa-suite-quiz-bar-fill"></div></div>' +
                    '<div class="lampa-suite-quiz-opts"></div>'
                );
                var optsWrap = html.find('.lampa-suite-quiz-opts');
                var barFill = html.find('.lampa-suite-quiz-bar-fill');

                function revealAnswer(pickedId) {
                    if (answered) return;
                    answered = true;
                    stopTimer();
                    round++;
                    var ok = pickedId === correct.id;
                    if (ok) {
                        combo++;
                        if (combo > maxCombo) maxCombo = combo;
                        score += 100 * combo + secsLeft * 5;
                        saveQuizRecordNow(false);
                    } else {
                        combo = 0;
                    }
                    optsWrap.find('.lampa-suite-quiz-opt').each(function () {
                        var id = $(this).data('id');
                        if (id === correct.id) $(this).addClass('ok');
                        else if (id === pickedId) $(this).addClass('bad');
                    });
                    var curRec = Lampa.Storage.get(STORAGE_QUIZ_RECORD, { bestScore: 0 });
                    var nav = $(
                        '<div class="lampa-suite-quiz-opts" style="margin-top:0.75em;">' +
                            '<div class="lampa-suite-quiz-opt selector" data-a="next">▶ Следующий кадр</div>' +
                            '<div class="lampa-suite-quiz-opt selector" data-a="open">🎬 Открыть карточку</div>' +
                            '<div class="lampa-suite-quiz-opt selector" data-a="exit">🚪 Выйти (Рекорд: ' + (curRec.bestScore || 0) + ')</div>' +
                        '</div>'
                    );
                    nav.find('[data-a="next"]').on('hover:enter click', loadRound);
                    nav.find('[data-a="open"]').on('hover:enter click', function () {
                        openCardDirectly(correct, correct.media_type === 'tv' || (correct.name && !correct.title) ? 'tv' : 'movie');
                    });
                    nav.find('[data-a="exit"]').on('hover:enter click', exitWithSummary);
                    html.append(nav);
                    Lampa.Controller.collectionSet(scroll.render());
                    Lampa.Controller.collectionFocus(nav.find('[data-a="next"]')[0], scroll.render());
                }

                opts.forEach(function (o) {
                    var btn = $('<div class="lampa-suite-quiz-opt selector">' + (o.title || o.name || '—') + '</div>');
                    btn.data('id', o.id);
                    btn.on('hover:enter click', function () { revealAnswer(o.id); });
                    optsWrap.append(btn);
                });

                Lampa.Controller.collectionSet(scroll.render());
                Lampa.Controller.collectionFocus(optsWrap.find('.selector')[0], scroll.render());

                timerId = setInterval(function () {
                    if (!alive || answered) { stopTimer(); return; }
                    secsLeft--;
                    barFill.css('width', Math.max(0, (secsLeft / 15) * 100) + '%');
                    if (secsLeft <= 0) revealAnswer(-1);
                }, 1000);
            }

            var selfComp = null;
            function thisLoader(state) {
                if (selfComp && selfComp.activity && selfComp.activity.loader) {
                    selfComp.activity.loader(!!state);
                }
            }

            this.create = function () {
                selfComp = this;
                thisLoader(true);
                scroll.append(html);
                fetchMoreQuizBatch(3, function () {
                    thisLoader(false);
                    loadRound();
                });
                return this.render();
            };
            this.start = function () {
                Lampa.Controller.add('content', {
                    toggle: function () { Lampa.Controller.collectionSet(scroll.render()); },
                    left: function () { if (Navigator.canmove('left')) Navigator.move('left'); },
                    right: function () { Navigator.move('right'); },
                    up: function () { Navigator.move('up'); },
                    down: function () { Navigator.move('down'); },
                    back: exitWithSummary
                });
                Lampa.Controller.toggle('content');
            };
            this.pause = function () { stopTimer(); };
            this.stop = function () { stopTimer(); };
            this.render = function () { return scroll.render(); };
            this.destroy = function () {
                alive = false;
                stopTimer();
                saveQuizRecordNow(round > 0);
                scroll.destroy();
            };
        }
        Lampa.Component.add('lampa_suite_quiz', SuiteQuizComponent);
    }

    // --- ЕЖЕНЕДЕЛЬНЫЙ ИИ-ДАЙДЖЕСТ ПРЕМЬЕР ---
    function openPulse24hMenu() {
        Lampa.Activity.push({
            url: 'all',
            title: 'Новости • Пульс 24ч',
            component: 'lampa_suite_pulse',
            page: 1
        });
    }

    function registerPulseComponent() {
        if (!Lampa.Component || !Lampa.Component.add) return;

        function SuitePulseComponent(object) {
            var catFilter = object.url || 'all';
            var pager = createSuitePageScroller();
            var allEntries = [];
            var bannerEl = null;
            var rowIndEl = null;
            var totalRowsCount = 0;
            var lastFocus = null;
            var loadingNow = false;
            var selfComp = null;

            function catLabel(cat) {
                if (cat === 'movies') return 'Фильм';
                if (cat === 'anime') return 'Аниме';
                if (cat === 'dorama') return 'Дорама';
                return 'Сериал';
            }

            function renderEntries() {
                pager.clear();
                var topBlock = $('<div></div>');
                var header = $('<div class="lampa-suite-lib-header"><div class="lampa-suite-lib-title">🚀 Новости • Пульс 24ч</div></div>');
                rowIndEl = $('<div class="lampa-suite-row-ind"></div>');
                header.append(rowIndEl);
                topBlock.append(header);

                var tabs = $('<div class="lampa-suite-lib-tabs"></div>');
                var defs = [
                    { id: 'all', label: '🔥 Все' },
                    { id: 'movies', label: '🎬 Фильмы' },
                    { id: 'tv', label: '📺 Сериалы' },
                    { id: 'anime', label: '🎌 Аниме' },
                    { id: 'dorama', label: '🫰 Дорамы' }
                ];
                defs.forEach(function (d) {
                    var t = $('<div class="lampa-suite-lib-tab selector' + (catFilter === d.id ? ' active' : '') + '">' + d.label + '</div>');
                    t.on('hover:enter click', function () {
                        catFilter = d.id;
                        renderEntries();
                        Lampa.Controller.collectionSet(pager.render());
                        Lampa.Controller.collectionFocus(false, pager.render());
                    });
                    t.on('hover:focus', function () {
                        lastFocus = this;
                        pager.scrollToTop();
                    });
                    tabs.append(t);
                });
                var refreshTab = $('<div class="lampa-suite-lib-tab selector">🔄 Обновить</div>');
                refreshTab.on('hover:enter click', function () { loadPulseData(); });
                refreshTab.on('hover:focus', function () {
                    lastFocus = this;
                    pager.scrollToTop();
                });
                tabs.append(refreshTab);
                topBlock.append(tabs);

                var shown = allEntries.filter(function (e) {
                    return catFilter === 'all' || e.cat === catFilter;
                });

                bannerEl = $('<div class="lampa-suite-lib-banner"></div>');
                if (loadingNow) {
                    bannerEl.text('📡 Собираем свежие тренды из TMDB и AniList...');
                } else {
                    bannerEl.text('🚀 Найдено прорывов: ' + shown.length + ' • Наведите на карточку, чтобы увидеть полный разбор (почему, где и как в тренде).');
                }
                topBlock.append(bannerEl);
                pager.setSticky(topBlock);

                if (loadingNow) return;

                if (!shown.length) {
                    totalRowsCount = 0;
                    pager.appendRow($('<div class="lampa-suite-lib-empty">По этой категории сейчас пусто. Нажмите «🔄 Обновить» или выберите «🔥 Все».</div>'));
                    return;
                }

                var perRow = 6;
                totalRowsCount = Math.ceil(shown.length / perRow);
                rowIndEl.text('Строка 1 / ' + totalRowsCount);

                for (var rStart = 0, rIdx = 0; rStart < shown.length; rStart += perRow, rIdx++) {
                    (function (rowEntries, rowNum) {
                        var rowEl = $('<div class="lampa-suite-grid-row"></div>');
                        rowEntries.forEach(function (entry) {
                            var it = entry.item;
                            var nm = it.title || it.name || 'Без названия';
                            var yr = (it.release_date || it.first_air_date || '').slice(0, 4);
                            var poster = it.poster_path ? Lampa.TMDB.image('t/p/w300' + it.poster_path) : '';
                            var rate = it.vote_average ? Number(it.vote_average).toFixed(1) : '';
                            var pillCls = entry.isBreakout ? 'lampa-suite-status-pill lampa-suite-status-pill--season' : 'lampa-suite-status-pill lampa-suite-status-pill--watching';

                            var card = $(
                                '<div class="card selector lampa-suite-pulse-card">' +
                                    '<div class="card__view">' +
                                        (poster ? '<img class="card__img" src="' + poster + '" alt="" style="width:100%;aspect-ratio:2/3;object-fit:cover;display:block;" />' : '<div style="width:100%;aspect-ratio:2/3;background:#0b1617;"></div>') +
                                        (rate ? '<div class="card__vote">' + rate + '</div>' : '') +
                                        '<div class="card__type">' + catLabel(entry.cat) + '</div>' +
                                        '<div class="' + pillCls + '">' + entry.badge + '</div>' +
                                    '</div>' +
                                    '<div class="card__title">' + nm + (yr ? ' (' + yr + ')' : '') + '</div>' +
                                    '<div class="lampa-suite-pulse-src">' + entry.sourceTag + '</div>' +
                                    '<div class="lampa-suite-pulse-why">' + entry.whyText + '</div>' +
                                '</div>'
                            );
                            card.on('hover:enter click', function () {
                                openCardDirectly(it, entry.media);
                            });
                            card.on('hover:focus', function () {
                                lastFocus = this;
                                pager.scrollToEl(rowEl);
                                if (rowIndEl) rowIndEl.text('Строка ' + (rowNum + 1) + ' / ' + totalRowsCount);
                                if (bannerEl) {
                                    var descr = String(it.overview || '').replace(/\s+/g, ' ').trim();
                                    var shortD = descr ? (' — ' + descr.slice(0, 110) + (descr.length > 110 ? '…' : '')) : '';
                                    bannerEl.text(nm + (yr ? ' (' + yr + ')' : '') + ' • ' + entry.sourceTag + ' • ' + entry.whyText + shortD);
                                }
                            });
                            rowEl.append(card);
                        });
                        pager.appendRow(rowEl);
                    })(shown.slice(rStart, rStart + perRow), rIdx);
                }
                pager.refreshBar();
                setTimeout(function () { pager.refreshBar(); }, 100);
            }

            function loadPulseData() {
                loadingNow = true;
                if (selfComp && selfComp.activity && selfComp.activity.loader) selfComp.activity.loader(true);
                renderEntries();

                var movieDay = [];
                var movieWeekMap = {};
                var tvDay = [];
                var tvWeekMap = {};
                var anilistFresh = [];
                var doramaPop = [];
                var pending = 6;

                function doneOne() {
                    pending--;
                    if (pending > 0) return;

                    var mapById = {};
                    function pushOrUpgrade(entry) {
                        if (!entry || !entry.item || !entry.item.id) return;
                        var key = entry.media + '_' + String(entry.item.id);
                        if (!mapById[key] || entry.boostScore > mapById[key].boostScore) {
                            mapById[key] = entry;
                        }
                    }

                    var curYr = getCurrentYear();
                    function buildRankWhy(dayRank, wRank, yrStr, scopeLabel) {
                        var isNew = (wRank === undefined);
                        var diff = isNew ? 0 : (wRank - (dayRank - 1));
                        var freshNote = (yrStr && parseInt(yrStr, 10) >= curYr) ? (' • Новинка ' + yrStr) : '';
                        if (isNew) {
                            return {
                                isBreakout: true,
                                boostScore: 100 - dayRank * 0.5,
                                badge: '🚀 Прорыв #' + dayRank,
                                sourceTag: scopeLabel + ' • Тренд 24ч (#' + dayRank + ')',
                                whyText: 'Новый прорыв за сутки (вчера не было в недельном топе)' + freshNote
                            };
                        }
                        if (diff > 0) {
                            return {
                                isBreakout: diff >= 5,
                                boostScore: 60 + diff - dayRank * 0.2,
                                badge: '📈 +' + diff + ' мест (#' + dayRank + ')',
                                sourceTag: scopeLabel + ' • Было #' + (wRank + 1) + ' → #' + dayRank,
                                whyText: 'Взлетел с #' + (wRank + 1) + ' на #' + dayRank + ' за 24 часа' + freshNote
                            };
                        }
                        return {
                            isBreakout: false,
                            boostScore: 30 - dayRank * 0.5,
                            badge: '🔥 Топ #' + dayRank + ' дня',
                            sourceTag: scopeLabel + ' • Неделя #' + (wRank + 1),
                            whyText: 'Удерживает лидерство в топе дня по просмотрам в мире' + freshNote
                        };
                    }

                    for (var i = 0; i < movieDay.length; i++) {
                        var mv = movieDay[i];
                        if (!mv || !mv.id) continue;
                        var mCat = detectMovieCategory(mv).isAnime ? 'anime' : 'movies';
                        var mYr = (mv.release_date || '').slice(0, 4);
                        var mMeta = buildRankWhy(i + 1, movieWeekMap[mv.id], mYr, mCat === 'anime' ? 'TMDB Аниме-фильм' : 'TMDB Фильмы');
                        pushOrUpgrade({ item: mv, media: 'movie', cat: mCat, isBreakout: mMeta.isBreakout, boostScore: mMeta.boostScore, badge: mMeta.badge, sourceTag: mMeta.sourceTag, whyText: mMeta.whyText });
                    }

                    for (var j = 0; j < tvDay.length; j++) {
                        var tv = tvDay[j];
                        if (!tv || !tv.id) continue;
                        var tCat = inferLibCategory(tv);
                        if (tCat === 'movies') tCat = 'tv';
                        var tLabel = tCat === 'anime' ? 'TMDB Аниме' : (tCat === 'dorama' ? 'TMDB Дорамы' : 'TMDB Сериалы');
                        var tYr = (tv.first_air_date || '').slice(0, 4);
                        var tMeta = buildRankWhy(j + 1, tvWeekMap[tv.id], tYr, tLabel);
                        pushOrUpgrade({ item: tv, media: 'tv', cat: tCat, isBreakout: tMeta.isBreakout, boostScore: tMeta.boostScore, badge: tMeta.badge, sourceTag: tMeta.sourceTag, whyText: tMeta.whyText });
                    }

                    for (var a = 0; a < anilistFresh.length; a++) {
                        var al = anilistFresh[a];
                        if (!al || !al.id) continue;
                        pushOrUpgrade({
                            item: al,
                            media: 'tv',
                            cat: 'anime',
                            isBreakout: a < 5,
                            boostScore: 72 - a * 1.2,
                            badge: '🎌 AniList #' + (a + 1),
                            sourceTag: 'AniList • Взлёт онгоингов',
                            whyText: 'Прямо сейчас в топе онгоингов AniList — выходят новые серии'
                        });
                    }

                    for (var d = 0; d < doramaPop.length; d++) {
                        var dr = doramaPop[d];
                        if (!dr || !dr.id) continue;
                        var dYr = (dr.first_air_date || '').slice(0, 4);
                        pushOrUpgrade({
                            item: dr,
                            media: 'tv',
                            cat: 'dorama',
                            isBreakout: d < 4,
                            boostScore: 52 - d * 1.1,
                            badge: '🫰 Топ дорам #' + (d + 1),
                            sourceTag: 'TMDB • Популярно в Азии (KR/JP/CN)',
                            whyText: 'В числе самых обсуждаемых азиатских дорам сейчас' + (dYr ? ' • ' + dYr : '')
                        });
                    }

                    var rawArr = Object.keys(mapById).map(function (k) { return mapById[k]; });
                    var filtered = rawArr.filter(function (e) { return !isHiddenFromCatalog(e.item.id); });
                    allEntries = filtered.length >= 6 ? filtered : rawArr;
                    allEntries.sort(function (x, y) { return y.boostScore - x.boostScore; });

                    loadingNow = false;
                    if (selfComp && selfComp.activity && selfComp.activity.loader) selfComp.activity.loader(false);
                    renderEntries();
                    Lampa.Controller.collectionSet(pager.render());
                    Lampa.Controller.collectionFocus(lastFocus || false, pager.render());
                }

                fetchTmdb('trending/movie/day', 1, function (r) { movieDay = (r && Array.isArray(r.results)) ? r.results : []; doneOne(); }, doneOne);
                fetchTmdb('trending/movie/week', 1, function (r) {
                    var arr = (r && Array.isArray(r.results)) ? r.results : [];
                    for (var i = 0; i < arr.length; i++) if (arr[i] && arr[i].id) movieWeekMap[arr[i].id] = i;
                    doneOne();
                }, doneOne);
                fetchTmdb('trending/tv/day', 1, function (r) { tvDay = (r && Array.isArray(r.results)) ? r.results : []; doneOne(); }, doneOne);
                fetchTmdb('trending/tv/week', 1, function (r) {
                    var arr = (r && Array.isArray(r.results)) ? r.results : [];
                    for (var i = 0; i < arr.length; i++) if (arr[i] && arr[i].id) tvWeekMap[arr[i].id] = i;
                    doneOne();
                }, doneOne);
                fetchAniListAnimeRow('ongoing_fresh', 'discover/tv?with_genres=16&with_origin_country=JP&sort_by=popularity.desc', function (r) {
                    anilistFresh = Array.isArray(r) ? r.slice(0, 14) : [];
                    doneOne();
                });
                fetchTmdb('discover/tv?with_origin_country=KR|JP|CN&without_genres=16,10764,10767&sort_by=popularity.desc', 1, function (r) {
                    doramaPop = (r && Array.isArray(r.results)) ? r.results.slice(0, 14) : [];
                    doneOne();
                }, doneOne);
            }

            this.create = function () {
                selfComp = this;
                loadPulseData();
                return this.render();
            };

            this.start = function () {
                Lampa.Controller.add('content', {
                    toggle: function () {
                        Lampa.Controller.collectionSet(pager.render());
                        Lampa.Controller.collectionFocus(lastFocus || false, pager.render());
                    },
                    left: function () {
                        if (Navigator.canmove('left')) Navigator.move('left');
                        else Lampa.Controller.toggle('menu');
                    },
                    right: function () { Navigator.move('right'); },
                    up: function () {
                        if (Navigator.canmove('up')) Navigator.move('up');
                        else Lampa.Controller.toggle('head');
                    },
                    down: function () { Navigator.move('down'); },
                    back: function () { Lampa.Activity.backward(); }
                });
                Lampa.Controller.toggle('content');
            };
            this.pause = function () {};
            this.stop = function () {};
            this.render = function () { return pager.render(); };
            this.destroy = function () { pager.destroy(); };
        }

        Lampa.Component.add('lampa_suite_pulse', SuitePulseComponent);
    }
    function startPlugin() {
        if (window[PLUGIN_ID + '_loaded']) return;
        window[PLUGIN_ID + '_loaded'] = true;

        initStorageDefaults();
        if (getSetting('suite_force_tmdb') && Lampa.Storage.get('source', 'tmdb') !== 'tmdb') {
            Lampa.Storage.set('source', 'tmdb');
        }
        initHomeContentRowsGuard();
        absorbKeyFromScriptUrl();
        registerSectionComponent();
        registerLibraryComponent();
        registerAiGridComponent();
        registerQuizComponent();
        registerPulseComponent();
        addSettings();
        applyStyles();
        initAnimeBackgroundEngine();
        initCardEnhancer();
        initRatingTrafficLight();
        initRemoteColorKeys();
        syncMenuAndHeader();

        // Первичная очистка Главной сразу после старта
        setTimeout(function () { applyDomCatalogFilters(true); }, 250);
        setTimeout(function () { applyDomCatalogFilters(true); }, 900);
        setTimeout(function () { applyDomCatalogFilters(true); }, 2000);

        var activityTransitionCount = 0;
        if (Lampa.Listener && Lampa.Listener.follow) {
            Lampa.Listener.follow('activity', function (e) {
                if (e && e.type === 'start') {
                    lastDomFilterSig = '';
                    setTimeout(function () { applyDomCatalogFilters(true); }, 200);
                    setTimeout(function () { applyDomCatalogFilters(true); }, 950);
                    if (e.component === 'main') {
                        setTimeout(function () { applyDomCatalogFilters(false); }, 2200);
                    }
                    activityTransitionCount++;
                    if (activityTransitionCount % 4 === 0) {
                        setTimeout(trimInactiveActivityImages, 800);
                    }
                }
            });
        }

        // Авто-возврат из «Просмотрено» в «Смотрю», если вышел новый сезон
        setTimeout(checkWatchedNewSeasons, 8000);

        // Радар новинок при запуске
        if (getSetting('suite_mod_personal') && getSetting('suite_radar_on_start')) {
            setTimeout(function () { openSeriesCalendar(true); }, 6000);
        }
    }

    if (window.appready) {
        startPlugin();
    } else {
        Lampa.Listener.follow('app', function (e) {
            if (e.type === 'ready') startPlugin();
        });
    }
})();
