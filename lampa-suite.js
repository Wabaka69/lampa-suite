(function () {
    'use strict';

    var PLUGIN_ID = 'lampa_suite';
    var PLUGIN_VERSION = '5.1.0';
    var STYLE_ID = 'lampa-suite-styles';
    var DIMMER_ID = 'lampa-suite-dimmer';
    var FPS_ID = 'lampa-suite-fps';

    var STORAGE_BLACKLIST = 'lampa_suite_blacklist';
    var STORAGE_FOLDERS = 'lampa_suite_folders';
    var STORAGE_NOTES = 'lampa_suite_notes';
    var STORAGE_STATS = 'lampa_suite_stats';
    var STORAGE_KW_CACHE = 'lampa_suite_kw_cache_v1';
    var STORAGE_BG_POOL = 'lampa_suite_bg_pool_v1';
    var STORAGE_LIBRARY = 'lampa_suite_library_v1';
    var STORAGE_SEARCH_HIST = 'lampa_suite_search_hist_v1';
    var STORAGE_ANILIST_CACHE = 'lampa_suite_anilist_cache_v1';
    var STORAGE_SEASON_CHECK = 'lampa_suite_season_check_ts';
    var STORAGE_CUSTOM_BG_SHOWS = 'lampa_suite_custom_bg_v1';
    var STORAGE_TR_CACHE = 'lampa_suite_tr_cache_v1';
    var STORAGE_AWARDS_CACHE = 'lampa_suite_awards_cache_v1';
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
        // Главные переключатели модулей
        suite_mod_ui: true,
        suite_mod_collections: true,
        suite_mod_games: true,
        suite_mod_card_info: true,
        suite_mod_personal: true,
        suite_mod_tools: true,

        // Модуль 1: Интерфейс и темы
        suite_full_skin: 'tokyo_winter',
        suite_player_skin: 'tokyo_jade',
        suite_clean_menu: true,
        suite_clean_header: true,
        suite_compact_cards: true,
        suite_force_tmdb: true,
        suite_hide_mods_tv_home: true,
        suite_clean_home_rows: true,
        suite_mods_tv_action: '',
        suite_bg_pack: 'all_winter',
        suite_bg_interval: '45',
        suite_bg_dim: 'mid',
        suite_snowfall: true,
        suite_season_fx: 'auto',
        suite_boot_intro: true,
        suite_ram_boost: true,
        suite_turbo_mode: false,
        suite_hero_banner: true,
        suite_custom_bg_url: '',
        suite_home_tiles: false,
        suite_rating_traffic: true,
        suite_ongoing_badges: true,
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
        suite_card_verdict: true,
        suite_show_logos: true,
        suite_digital_badges: true,
        suite_anilist_catalog: true,
        suite_card_trailer: false,
        suite_clean_card_buttons: true,
        suite_antispoiler: false,
        suite_card_ambilight: true,
        suite_auto_translate: false,

        // Модуль 5: Персональное
        suite_radar_on_start: true,

        // Модуль 6: Инструменты, плеер, звук, картинка и ИИ
        suite_player_clean_badges: true,
        suite_player_pause_dim: true,
        suite_player_autohide: true,
        suite_player_num_seek: true,
        suite_audio_mode: 'off',
        suite_video_picture: 'off',
        suite_auto_picture: false,
        suite_auto_status: true,
        suite_anti_stall: true,
        suite_menu_ambient: false,
        suite_ui_sounds: false,
        suite_color_keys: true,
        suite_next_ep_countdown: true,
        suite_screensaver: '0',
        suite_binge_limit: '0',
        suite_show_fps: false,
        suite_gemini_key: ''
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

    // Честные оптические OSD-фильтры поверх видео (работают 100% на Hisense VIDAA, без неработающего CSS filter на <video>)
    var VIDEO_PICTURE_PRESETS = {
        off: { overlayBg: '' },
        night: { overlayBg: 'linear-gradient(180deg, rgba(10,6,2,0.38) 0%, rgba(10,6,2,0.40) 100%)' },
        night_deep: { overlayBg: 'linear-gradient(180deg, rgba(18,9,2,0.56) 0%, rgba(14,7,2,0.58) 100%)' },
        warm: { overlayBg: 'radial-gradient(ellipse at center, rgba(255,148,30,0.16) 44%, rgba(52,20,0,0.42) 100%)' },
        cinema_vignette: { overlayBg: 'radial-gradient(ellipse at center, rgba(0,0,0,0) 42%, rgba(0,0,0,0.56) 100%)' },
        cool: { overlayBg: 'radial-gradient(ellipse at center, rgba(40,120,255,0.13) 48%, rgba(6,16,42,0.34) 100%)' },
        shadows: { overlayBg: 'linear-gradient(180deg, rgba(255,255,255,0.11) 0%, rgba(255,255,255,0.11) 100%)' }
    };

    function normalizeVideoPictureKey(key) {
        if (VIDEO_PICTURE_PRESETS.hasOwnProperty(key)) return key;
        if (key === 'hdr' || key === 'hdr_vivid' || key === 'upscale_cinema' || key === 'upscale_anime' || key === 'anime') {
            return 'cinema_vignette';
        }
        return 'off';
    }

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
            kwTerms: ['disaster', 'natural disaster'],
            url: 'discover/movie?vote_average.gte=6.2&vote_count.gte=120&sort_by=popularity.desc'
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
        if (!Lampa.Storage.get('lampa_suite_migrated_v4', false)) {
            Lampa.Storage.set('suite_full_skin', 'tokyo_winter');
            Lampa.Storage.set('suite_player_skin', 'tokyo_jade');
            Lampa.Storage.set('suite_clean_header', true);
            Lampa.Storage.set('suite_compact_cards', true);
            Lampa.Storage.set('suite_bg_pack', 'all_winter');
            Lampa.Storage.set('suite_snowfall', true);
            Lampa.Storage.set('suite_video_picture', 'hdr');
            Lampa.Storage.set('lampa_suite_migrated_v4', true);
        }
        if (!Lampa.Storage.get('lampa_suite_migrated_v42', false)) {
            Lampa.Storage.set('suite_force_tmdb', true);
            Lampa.Storage.set('suite_hide_mods_tv_home', true);
            Lampa.Storage.set('suite_auto_status', true);
            Lampa.Storage.set('suite_auto_picture', true);
            Lampa.Storage.set('suite_digital_badges', true);
            Lampa.Storage.set('suite_anilist_catalog', true);
            if (Lampa.Storage.get('source', 'tmdb') !== 'tmdb') {
                Lampa.Storage.set('source', 'tmdb');
            }
            Lampa.Storage.set('lampa_suite_migrated_v42', true);
        }
        if (getSetting('suite_clean_home_rows')) {
            syncHomeContentRowsStorage();
        }
    }

    function notify(text) {
        if (Lampa.Noty && Lampa.Noty.show) {
            Lampa.Noty.show(text);
        }
    }

    // Реальная проверка открытого модального окна/селекта (в Lampa элемент .selectbox всегда есть в DOM)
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

    // Блокировка Shots, «Продолжить просмотр» и MODS TV на уровне Lampa.ContentRows (до отрисовки Главной)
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

    function isNightTime() {
        var h = new Date().getHours();
        return h >= 22 || h < 7;
    }

    var blacklistCache = null;
    var blacklistSetCache = null;
    var libraryMapCache = null;
    var sectionRowsCache = {};
    var cardLogoCache = {};
    var cardDigitalCache = {};
    var lastRemoteKeyTs = 0;
    var scrollPauseTimer = null;

    function markRemoteActivity() {
        lastRemoteKeyTs = Date.now();
        if (document.body) {
            if (!document.body.classList.contains('lampa-suite-scrolling')) {
                document.body.classList.add('lampa-suite-scrolling');
            }
            if (scrollPauseTimer) clearTimeout(scrollPauseTimer);
            scrollPauseTimer = setTimeout(function () {
                if (document.body) document.body.classList.remove('lampa-suite-scrolling');
                scrollPauseTimer = null;
            }, 750);
        }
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

    // =========================================================================
    // ЛИЧНАЯ БИБЛИОТЕКА: СМОТРЮ / ПРОСМОТРЕНО / НЕ ИНТЕРЕСНО + ОЗВУЧКА + ПОИСК
    // =========================================================================
    var postCreditCache = {};
    var lastOpenedMovie = null;
    var remoteKeyTestUntil = 0;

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

    function parseEpisodeFromPlayData(playData) {
        var sNum = 0;
        var eNum = 0;
        if (playData) {
            if (parseInt(playData.season, 10) > 0) sNum = parseInt(playData.season, 10);
            if (parseInt(playData.episode, 10) > 0) eNum = parseInt(playData.episode, 10);
        }
        if (!eNum) {
            var rawTitle = '';
            if (playData && playData.title) rawTitle += String(playData.title) + ' ';
            var domName = document.querySelector('.player-info__name');
            if (domName && domName.textContent) rawTitle += String(domName.textContent);

            var mSE = rawTitle.match(/S(\d+)[\s:._-]*E(\d+)/i);
            if (mSE) {
                sNum = parseInt(mSE[1], 10) || sNum;
                eNum = parseInt(mSE[2], 10) || 0;
            }
            if (!eNum) {
                var mRu = rawTitle.match(/(\d+)\s*сезон[^0-9]{0,20}(\d+)\s*сер/i);
                if (mRu) {
                    sNum = parseInt(mRu[1], 10) || sNum;
                    eNum = parseInt(mRu[2], 10) || 0;
                }
            }
            if (!eNum) {
                var mEp = rawTitle.match(/(?:серия|эпизод|ep\.?|episode)\s*(\d+)/i);
                if (mEp) eNum = parseInt(mEp[1], 10) || 0;
            }
            if (!eNum) {
                var mEp2 = rawTitle.match(/(\d+)\s*(?:серия|эпизод)/i);
                if (mEp2) eNum = parseInt(mEp2[1], 10) || 0;
            }
            if (!sNum) {
                var mSn = rawTitle.match(/сезон\s*(\d+)|(\d+)\s*сезон/i);
                if (mSn) sNum = parseInt(mSn[1] || mSn[2], 10) || 0;
            }
        }
        return { season: sNum, episode: eNum };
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

    function recordWatchedEpisode(movie, epInfo) {
        if (!movie || !movie.id) return '';
        var key = String(movie.id);
        var cur = getLibraryItem(movie.id);
        if (!cur) {
            setMovieStatus(movie, 'watching', { silent: true });
        }
        var map = getLibraryMap();
        var entry = map[key];
        if (!entry) return '';

        entry.watchedCount = (entry.watchedCount || 0) + 1;
        if (epInfo && epInfo.episode > 0) {
            entry.lastEpWatched = epInfo.episode;
            entry.lastSeasonWatched = epInfo.season || entry.lastSeasonWatched || 1;
        }
        entry.hasNewEp = false;
        entry.updatedAt = Date.now();
        if (movie.number_of_episodes && movie.number_of_episodes > (entry.episodes || 0)) {
            entry.episodes = movie.number_of_episodes;
        }
        if (movie.number_of_seasons && movie.number_of_seasons > (entry.seasons || 0)) {
            entry.seasons = movie.number_of_seasons;
        }
        saveLibraryMap(map);
        return formatEpisodeProgress(entry);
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
    function getSearchHistory() {
        var h = Lampa.Storage.get(STORAGE_SEARCH_HIST, []);
        return Array.isArray(h) ? h : [];
    }

    function addSearchHistory(q) {
        var clean = String(q || '').trim();
        if (!clean || clean.length < 2) return;
        var h = getSearchHistory().filter(function (x) { return x.toLowerCase() !== clean.toLowerCase(); });
        h.unshift(clean);
        if (h.length > 10) h = h.slice(0, 10);
        Lampa.Storage.set(STORAGE_SEARCH_HIST, h);
    }

    function openSearchQuery(queryStr) {
        var clean = String(queryStr || '').trim();
        if (!clean) return;
        addSearchHistory(clean);
        if (getSetting('suite_force_tmdb')) {
            Lampa.Storage.set('source', 'tmdb');
        }
        Lampa.Activity.push({
            url: 'search/multi?query=' + encodeURIComponent(clean),
            title: 'Поиск (TMDB): ' + clean,
            component: 'category_full',
            source: 'tmdb',
            page: 1
        });
    }

    function openQuickSearchChips() {
        var items = [
            { title: '⌨️ Ввести запрос вручную (TMDB)', subtitle: 'Найдёт всё, включая Просмотрено и Смотрю', act: 'input' },
            { title: '💿 Свежее в цифре (без экранок)', subtitle: 'Чистые WEB-DL новинки за 35 дней', act: 'chip', chip: 'digital' },
            { title: '🔥 Новинки кино ' + getCurrentYear(), subtitle: 'От новых к старым', act: 'chip', chip: 'new_movies' },
            { title: '🎌 Аниме онгоинги', subtitle: 'Популярное этого сезона', act: 'chip', chip: 'anime_now' },
            { title: '🌸 Корейские дорамы (K-Drama)', subtitle: 'Без ток-шоу и реалити', act: 'chip', chip: 'kdrama' },
            { title: '🌋 Фильмы-катастрофы', subtitle: 'Высокий рейтинг', act: 'chip', chip: 'disaster' },
            { title: '🚀 Фантастика (Sci-Fi)', subtitle: 'Популярные хиты', act: 'chip', chip: 'scifi' }
        ];
        var hist = getSearchHistory();
        hist.forEach(function (q) {
            items.push({ title: '🕒 ' + q, subtitle: 'Из истории поиска', act: 'hist', q: q });
        });

        Lampa.Select.show({
            title: '🔎 Быстрый поиск (TMDB)',
            items: items,
            onSelect: function (sel) {
                if (sel.act === 'input') {
                    if (!Lampa.Input || !Lampa.Input.edit) return;
                    Lampa.Input.edit({ title: 'Поиск по TMDB', value: '', free: true, nosave: true }, function (val) {
                        if (val && val.trim()) openSearchQuery(val.trim());
                    });
                } else if (sel.act === 'hist') {
                    openSearchQuery(sel.q);
                } else if (sel.act === 'chip') {
                    var today = getTodayIso();
                    if (sel.chip === 'digital') {
                        openCollectionWithSort({ title: '💿 Свежее в цифре', media: 'movie', url: 'discover/movie?region=US&with_release_type=4&release_date.gte=' + getDaysAgoIso(60) + '&release_date.lte=' + today + '&vote_count.gte=5&sort_by=popularity.desc' }, 'default');
                    } else if (sel.chip === 'new_movies') {
                        openCollectionWithSort({ title: '🔥 Новинки кино', media: 'movie', url: 'discover/movie?primary_release_date.gte=' + getDaysAgoIso(90) + '&primary_release_date.lte=' + today + '&vote_count.gte=15&sort_by=primary_release_date.desc' }, 'default');
                    } else if (sel.chip === 'anime_now') {
                        openSuiteSection('anime');
                    } else if (sel.chip === 'kdrama') {
                        openCollectionWithSort({ title: '🌸 K-Drama (Корея)', media: 'tv', url: 'discover/tv?with_origin_country=KR&without_genres=16,10764,10767,10763,99&vote_count.gte=30&sort_by=popularity.desc' }, 'default');
                    } else if (sel.chip === 'disaster') {
                        openCollectionWithSort({ title: '🌋 Фильмы-катастрофы', media: 'movie', kwTerms: ['disaster', 'natural disaster'], url: 'discover/movie?vote_average.gte=6.2&vote_count.gte=150&sort_by=vote_average.desc' }, 'default');
                    } else if (sel.chip === 'scifi') {
                        openCollectionWithSort({ title: '🚀 Фантастика', media: 'movie', url: 'discover/movie?with_genres=878&vote_count.gte=200&sort_by=popularity.desc' }, 'default');
                    }
                }
            },
            onBack: function () { Lampa.Controller.toggle('content'); }
        });
    }

    // Официальный каталог AniList GraphQL → автокросс в TMDB (кэш 24ч)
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
    // МОДУЛЬ 1: ИНТЕРФЕЙС, ПОЛНЫЕ ОБОЛОЧКИ (SKINS), ТЕМЫ, ДИММЕР, ZEN И FPS
    // =========================================================================
    function buildFullSkinCss(skin) {
        if (!skin || skin === 'off') return '';
        var s = [];

        // Общая база для всех полных оболочек: новая типографика, скрытие дефолтного лого и плавные переходы
        s.push('body { font-family: -apple-system, BlinkMacSystemFont, "SF Pro Display", "Segoe UI", Roboto, Helvetica, Arial, sans-serif !important; -webkit-font-smoothing: antialiased; }');
        s.push('.head__logo-icon { width: auto !important; height: auto !important; display: flex !important; align-items: center !important; }');
        s.push('.head__logo-icon > *:not(.lampa-suite-brand-pill), .head__logo-cap { display: none !important; }');
        s.push('.lampa-suite-brand-pill { display: inline-flex; align-items: center; gap: 0.45em; font-weight: 800; letter-spacing: 0.08em; font-size: 1.02em; padding: 0.28em 0.8em; border-radius: 999px; white-space: nowrap; line-height: 1.2; }');
        s.push('.lampa-suite-brand-sub { font-style: normal; font-size: 0.68em; font-weight: 700; letter-spacing: 0.08em; padding: 0.2em 0.55em; border-radius: 999px; }');
        s.push('.items-line__title { font-weight: 700 !important; letter-spacing: -0.015em !important; }');
        s.push('.card__title { font-weight: 600 !important; letter-spacing: -0.01em !important; margin-top: 0.55em !important; }');
        s.push('.menu { box-sizing: border-box !important; }');
        s.push('.menu__item { box-sizing: border-box !important; }');
        s.push('.menu__text { white-space: nowrap !important; overflow: hidden !important; text-overflow: ellipsis !important; }');

        if (skin === 'tokyo_winter' || skin === 'tokyo_jade') {
            var isWinter = skin === 'tokyo_winter';
            // Строгая палитра из 3 цветов: Золотой (#e5b869), Изумрудный (#10b981 / #071011), Зимний красный с белым (#dc2626 / #ffffff)
            var mainGrad = isWinter ? 'linear-gradient(135deg, #dc2626 0%, #991b1b 100%)' : 'linear-gradient(135deg, #10b981 0%, #059669 100%)';
            var focusText = '#ffffff';
            var focusRing = isWinter ? 'rgba(220, 38, 38, 0.65)' : 'rgba(16, 185, 129, 0.65)';

            s.push('body { background: linear-gradient(155deg, #0a1716 0%, #071011 55%, #061210 100%) !important; }');
            s.push('.background { background: linear-gradient(155deg, #0a1716 0%, #071011 55%, #061210 100%) !important; }');
            s.push('.background__one, .background__two { opacity: 0.36 !important; }');

            // Чистая верхняя шапка (не fixed — никогда не наезжает на меню и MODS)
            s.push('.head { position: relative !important; background: linear-gradient(180deg, rgba(7, 16, 17, 0.90) 0%, rgba(7, 16, 17, 0.40) 85%, transparent 100%) !important; padding: 0.55em 1.3em !important; z-index: 15 !important; }');
            s.push('.lampa-suite-brand-pill { background: rgba(7, 16, 17, 0.94); color: #e5b869; border: 1.5px solid #e5b869; letter-spacing: 0.12em; }');
            s.push('.head__action { border-radius: 999px !important; background: rgba(8, 22, 21, 0.92) !important; border: 1px solid rgba(229, 184, 105, 0.36) !important; color: #ffffff !important; }');
            s.push('.head__action.focus, .head__action.hover { background: ' + mainGrad + ' !important; color: ' + focusText + ' !important; border-color: #e5b869 !important; }');
            s.push('.head__time { color: #ffffff !important; text-shadow: 0 2px 6px rgba(0, 0, 0, 0.92) !important; }');

            // Опущенное, скруглённое капсульное боковое меню (строго внутри .wrap__left — НЕ обрезается и НЕ наезжает)
            s.push('.wrap__left { overflow: visible !important; }');
            s.push('.wrap__content { padding-left: 0.65em !important; box-sizing: border-box !important; }');
            s.push('.menu { margin: 0.7em 0.25em !important; width: calc(100% - 0.5em) !important; max-width: 100% !important; border-radius: 26px !important; background: rgba(8, 17, 18, 0.94) !important; border: 1.5px solid rgba(229, 184, 105, 0.42) !important; padding: 0.5em 0.42em !important; }');
            s.push('.menu__item { border-radius: 14px !important; margin: 0.08em 0 !important; padding: 0.44em 0.65em !important; border: 1px solid transparent !important; color: #e5e7eb !important; }');
            s.push('.menu__item.focus, .menu__item.traverse, .menu__item.hover { background: ' + mainGrad + ' !important; color: ' + focusText + ' !important; border-color: #e5b869 !important; transform: none !important; }');
            s.push('.menu__item.focus .menu__ico svg, .menu__item.traverse .menu__ico svg, .menu__item.hover .menu__ico svg { color: ' + focusText + ' !important; }');

            // Заголовки лент (НЕ перекрываются фокусом карточек)
            s.push('.items-line__head { margin-bottom: 0.95em !important; padding-top: 0.25em !important; position: relative !important; z-index: 2 !important; }');
            s.push('.items-line__body { padding-top: 0.2em !important; }');
            s.push('.items-line__title { font-weight: 700 !important; color: #ffffff !important; border-left: 3.5px solid #e5b869 !important; padding-left: 0.5em !important; text-shadow: 0 2px 6px rgba(0, 0, 0, 0.92) !important; }');

            // Карточки: золотая рамка фокуса (без box-shadow и без scale-перерисовки для 60fps на Hisense VIDAA!)
            s.push('.card__view, .card__img { border-radius: 14px !important; }');
            s.push('.card__view { box-shadow: none !important; }');
            s.push('.card__view::after { top: -2px !important; left: -2px !important; right: -2px !important; bottom: -2px !important; border-radius: 14px !important; border: 2.5px solid transparent !important; box-shadow: none !important; }');
            s.push('.card.focus .card__view, .card.hover .card__view { transform: none !important; box-shadow: none !important; }');
            s.push('.card.focus .card__view::after, .card.hover .card__view::after { border-color: #e5b869 !important; box-shadow: none !important; }');

            // Расположение бейджей как на концепте: рейтинг ВВЕРХУ СЛЕВА, TV/Фильм ВВЕРХУ СПРАВА — НЕ перекрывают дату серий внизу!
            s.push('.card__vote { position: absolute !important; top: 0.45em !important; left: 0.45em !important; right: auto !important; bottom: auto !important; margin: 0 !important; border-radius: 7px !important; background: rgba(7, 16, 17, 0.92) !important; color: #f4cb77 !important; border: 1px solid #e5b869 !important; font-weight: 700 !important; padding: 0.14em 0.45em !important; z-index: 4 !important; line-height: 1.25 !important; }');
            s.push('.card__type { position: absolute !important; top: 0.45em !important; right: 0.45em !important; left: auto !important; bottom: auto !important; margin: 0 !important; border-radius: 7px !important; background: linear-gradient(135deg, #dc2626, #991b1b) !important; color: #ffffff !important; border: 1px solid rgba(255, 255, 255, 0.30) !important; font-weight: 700 !important; padding: 0.14em 0.45em !important; z-index: 4 !important; line-height: 1.25 !important; }');
            s.push('.card__quality { border-radius: 7px !important; background: rgba(6, 78, 59, 0.92) !important; color: #ffffff !important; border: 1px solid #10b981 !important; font-weight: 700 !important; }');
            s.push('.card__icons { top: 2.35em !important; }');
            s.push('.card__title { color: #ffffff !important; text-shadow: 0 1px 4px rgba(0, 0, 0, 0.92) !important; }');

            // Кнопки карточки фильма — только .full-start__button! НЕ трогаем padding/height у .simple-button (MODS's озвучки и сезоны!)
            s.push('.full-start__button { border-radius: 999px !important; background: rgba(8, 22, 21, 0.90) !important; border: 1px solid rgba(229, 184, 105, 0.38) !important; padding: 0.66em 1.25em !important; font-weight: 600 !important; color: #ffffff !important; }');
            s.push('.full-start__button.focus, .full-start__button.hover { background: ' + mainGrad + ' !important; color: ' + focusText + ' !important; border-color: #e5b869 !important; }');
            s.push('.simple-button { border-radius: 12px !important; background: rgba(8, 22, 21, 0.90) !important; border: 1px solid rgba(229, 184, 105, 0.34) !important; color: #ffffff !important; }');
            s.push('.simple-button.focus, .simple-button.hover { background: ' + mainGrad + ' !important; color: ' + focusText + ' !important; border-color: #e5b869 !important; }');
            s.push('.full-start-new__poster img, .full-start__poster img { border-radius: 16px !important; }');

            // Модальные окна и настройки
            s.push('.settings__content, .selectbox__content, .modal__content { background: #071313 !important; border: 1px solid rgba(229, 184, 105, 0.38) !important; border-radius: 20px !important; }');
            s.push('.settings-param, .settings-folder, .selectbox-item { border-radius: 12px !important; margin-bottom: 0.22em !important; }');
            s.push('.settings-param.focus, .settings-folder.focus, .selectbox-item.focus { background: ' + mainGrad + ' !important; color: ' + focusText + ' !important; }');
        } else if (skin === 'appletv') {
            // --- APPLE TV+ / VISIONOS (БЕЗ position:fixed и БЕЗ backdrop-filter!) ---
            s.push('body, .background { background: radial-gradient(circle at 18% 12%, #1a2238 0%, #0b0e17 48%, #05070c 100%) !important; }');
            s.push('.background__one, .background__two { opacity: 0.42 !important; }');

            // Чистая шапка в потоке документа — больше не наезжает на меню и MODS's
            s.push('.head { position: relative !important; width: auto !important; margin: 0.5em 1.2em 0.35em 1.2em !important; border-radius: 20px !important; background: rgba(20, 24, 36, 0.94) !important; border: 1px solid rgba(255, 255, 255, 0.14) !important; box-shadow: 0 8px 24px rgba(0, 0, 0, 0.38) !important; padding: 0.48em 1.1em !important; z-index: 15 !important; }');
            s.push('.head__action { border-radius: 999px !important; background: rgba(255, 255, 255, 0.09) !important; }');
            s.push('.head__action.focus, .head__action.hover { background: #ffffff !important; color: #000000 !important; }');
            s.push('.lampa-suite-brand-pill { background: rgba(255, 255, 255, 0.12); color: #ffffff; border: 1px solid rgba(255, 255, 255, 0.22); }');

            // Плавающий док-сайдбар (без обрезания и без лагов)
            s.push('.menu { margin: 0.8em 0 0.8em 0.55em !important; border-radius: 24px !important; background: rgba(18, 22, 34, 0.94) !important; border: 1px solid rgba(255, 255, 255, 0.14) !important; box-shadow: 0 10px 28px rgba(0, 0, 0, 0.42) !important; padding: 0.7em 0.5em !important; }');
            s.push('.menu__item { border-radius: 14px !important; margin: 0.18em 0 !important; padding: 0.62em 0.75em !important; }');
            s.push('.menu__item.focus, .menu__item.traverse, .menu__item.hover { background: #ffffff !important; color: #0a0a0c !important; transform: none !important; }');
            s.push('.menu__item.focus .menu__ico svg, .menu__item.traverse .menu__ico svg { color: #0a0a0c !important; }');

            // Карточки фильмов в стиле Apple TV+ (без тяжёлого resting box-shadow)
            s.push('.card__view, .card__img { border-radius: 16px !important; box-shadow: none !important; }');
            s.push('.card__view::after { border-radius: 16px !important; border-width: 2px !important; }');
            s.push('.card.focus .card__view, .card.hover .card__view { transform: scale(1.03) !important; box-shadow: 0 0 0 2.5px rgba(255, 255, 255, 0.92) !important; }');
            s.push('.card.focus .card__view::after { border-color: rgba(255, 255, 255, 0.95) !important; }');
            s.push('.card__vote { border-radius: 999px !important; background: rgba(15, 18, 28, 0.90) !important; padding: 0.18em 0.52em !important; font-weight: 700 !important; border: 1px solid rgba(255,255,255,0.2) !important; }');
            s.push('.card__type, .card__quality { border-radius: 999px !important; }');

            // Страница фильма (Full) — не ломаем padding/radius у MODS's .simple-button
            s.push('.full-start-new__body, .full-start__body { padding-top: 1.5em !important; }');
            s.push('.full-start__button { border-radius: 999px !important; background: rgba(255, 255, 255, 0.14) !important; border: 1px solid rgba(255, 255, 255, 0.18) !important; padding: 0.72em 1.3em !important; font-weight: 600 !important; }');
            s.push('.full-start__button.focus, .full-start__button.hover, .simple-button.focus { background: #ffffff !important; color: #000000 !important; }');
            s.push('.simple-button { background: rgba(255, 255, 255, 0.12) !important; border: 1px solid rgba(255, 255, 255, 0.18) !important; }');
            s.push('.full-start-new__poster, .full-start__poster { border-radius: 20px !important; overflow: hidden !important; box-shadow: 0 18px 42px rgba(0, 0, 0, 0.65) !important; }');

            // Настройки, списки выбора и модальные окна
            s.push('.settings__content, .selectbox__content, .modal__content { background: #121622 !important; border: 1px solid rgba(255, 255, 255, 0.16) !important; border-radius: 22px !important; box-shadow: 0 18px 50px rgba(0, 0, 0, 0.68) !important; }');
            s.push('.settings-param, .settings-folder, .selectbox-item { border-radius: 14px !important; margin-bottom: 0.28em !important; }');
            s.push('.settings-param.focus, .settings-folder.focus, .selectbox-item.focus { background: #ffffff !important; color: #000000 !important; }');
            s.push('.settings-param.focus .settings-param__descr, .selectbox-item.focus .selectbox-item__subtitle { color: rgba(0, 0, 0, 0.7) !important; }');
        } else if (skin === 'netflix') {
            // --- NETFLIX / CINEMA DARK ---
            s.push('body, .background { background: #09090b !important; }');
            s.push('.background__one, .background__two { opacity: 0.35 !important; }');
            s.push('.head { background: linear-gradient(180deg, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.45) 75%, transparent 100%) !important; padding: 0.8em 1.5em !important; }');
            s.push('.lampa-suite-brand-pill { background: #e50914; color: #ffffff; border-radius: 6px; letter-spacing: 0.12em; box-shadow: 0 4px 16px rgba(229, 9, 20, 0.45); }');
            s.push('.head__action.focus, .head__action.hover { background: #e50914 !important; color: #ffffff !important; }');

            s.push('.menu { background: linear-gradient(90deg, #050507 0%, rgba(9,9,11,0.94) 100%) !important; border-right: 1px solid rgba(255,255,255,0.06) !important; }');
            s.push('.menu__item { border-radius: 8px !important; border-left: 3px solid transparent !important; }');
            s.push('.menu__item.focus, .menu__item.traverse, .menu__item.hover { background: rgba(229, 9, 20, 0.18) !important; border-left: 3px solid #e50914 !important; color: #ffffff !important; }');

            s.push('.items-line__title { font-weight: 800 !important; font-size: 1.3em !important; text-transform: none !important; color: #f5f5f5 !important; }');
            s.push('.card__view, .card__img { border-radius: 8px !important; }');
            s.push('.card.focus .card__view, .card.hover .card__view { transform: scale(1.06) !important; box-shadow: 0 12px 30px rgba(0,0,0,0.85), 0 0 0 2.5px #e50914 !important; z-index: 5 !important; }');
            s.push('.card.focus .card__view::after { border-color: #e50914 !important; border-radius: 8px !important; }');
            s.push('.card__vote { background: #e50914 !important; color: #fff !important; font-weight: 800 !important; border-radius: 4px !important; }');

            s.push('.full-start__button, .simple-button { border-radius: 6px !important; background: rgba(255,255,255,0.12) !important; font-weight: 700 !important; }');
            s.push('.full-start__button.focus, .simple-button.focus { background: #e50914 !important; color: #ffffff !important; }');
            s.push('.settings__content, .selectbox__content, .modal__content { background: #111115 !important; border: 1px solid rgba(255,255,255,0.09) !important; border-radius: 12px !important; }');
            s.push('.settings-param.focus, .settings-folder.focus, .selectbox-item.focus { background: #e50914 !important; color: #ffffff !important; border-radius: 8px !important; }');
        } else if (skin === 'cyber') {
            // --- CYBER / NEON OS (БЕЗ backdrop-filter) ---
            s.push('body, .background { background: linear-gradient(145deg, #050614 0%, #0b0e28 50%, #120924 100%) !important; }');
            s.push('.head { background: rgba(8, 10, 28, 0.94) !important; border-bottom: 1px solid rgba(0, 245, 212, 0.28) !important; }');
            s.push('.lampa-suite-brand-pill { background: linear-gradient(90deg, rgba(0,245,212,0.18), rgba(168,85,247,0.25)); color: #00f5d4; border: 1px solid rgba(0, 245, 212, 0.55); }');
            s.push('.head__action.focus, .head__action.hover { background: #00f5d4 !important; color: #050614 !important; }');

            s.push('.menu { background: rgba(7, 9, 24, 0.95) !important; border-right: 1px solid rgba(168, 85, 247, 0.32) !important; }');
            s.push('.menu__item { border-radius: 12px !important; }');
            s.push('.menu__item.focus, .menu__item.traverse, .menu__item.hover { background: linear-gradient(90deg, #00f5d4, #a855f7) !important; color: #050614 !important; font-weight: 700 !important; }');

            s.push('.items-line__title { border-left: 4px solid #00f5d4 !important; padding-left: 0.55em !important; color: #f0f9ff !important; }');
            s.push('.card__view, .card__img { border-radius: 14px !important; border: 1px solid rgba(168, 85, 247, 0.22) !important; }');
            s.push('.card.focus .card__view, .card.hover .card__view { transform: scale(1.05) !important; box-shadow: 0 0 0 2px #00f5d4, 0 8px 24px rgba(0, 0, 0, 0.65) !important; }');
            s.push('.card.focus .card__view::after { border-color: #00f5d4 !important; border-radius: 14px !important; }');
            s.push('.card__vote { background: rgba(5, 6, 20, 0.90) !important; color: #00f5d4 !important; border: 1px solid #00f5d4 !important; border-radius: 8px !important; }');

            s.push('.full-start__button { border-radius: 12px !important; background: rgba(168, 85, 247, 0.16) !important; border: 1px solid rgba(168, 85, 247, 0.45) !important; }');
            s.push('.full-start__button.focus, .simple-button.focus { background: linear-gradient(90deg, #00f5d4, #a855f7) !important; color: #050614 !important; font-weight: 700 !important; }');
            s.push('.settings__content, .selectbox__content, .modal__content { background: #0a0c20 !important; border: 1px solid rgba(0, 245, 212, 0.32) !important; border-radius: 18px !important; }');
            s.push('.settings-param.focus, .settings-folder.focus, .selectbox-item.focus { background: linear-gradient(90deg, #00f5d4, #a855f7) !important; color: #050614 !important; border-radius: 10px !important; }');
        } else if (skin === 'tokyo') {
            // --- TOKYO+ SAKURA (ЛЕГКОВЕСНЫЙ, БЕЗ ТОРМОЗОВ НА HISENSE VIDAA) ---
            s.push('body, .background { background: #0b0c12 !important; }');
            s.push('.background__one, .background__two { opacity: 0.32 !important; }');

            s.push('.head { background: linear-gradient(180deg, rgba(11, 12, 18, 0.96) 0%, rgba(11, 12, 18, 0.72) 85%, transparent 100%) !important; padding: 0.65em 1.4em !important; border-bottom: 1px solid rgba(255, 77, 141, 0.16) !important; }');
            s.push('.lampa-suite-brand-pill { background: linear-gradient(135deg, #ff4d8d, #ff2e7a); color: #ffffff; border-radius: 999px; letter-spacing: 0.12em; }');
            s.push('.head__action { border-radius: 999px !important; background: rgba(255, 255, 255, 0.07) !important; }');
            s.push('.head__action.focus, .head__action.hover { background: #ff4d8d !important; color: #ffffff !important; }');

            s.push('.menu { margin: 0 !important; border-radius: 0 20px 20px 0 !important; background: rgba(15, 17, 25, 0.96) !important; border-right: 1px solid rgba(255, 77, 141, 0.24) !important; padding: 0.65em 0.5em !important; }');
            s.push('.menu__item { border-radius: 12px !important; margin: 0.2em 0 !important; padding: 0.62em 0.76em !important; }');
            s.push('.menu__item.focus, .menu__item.traverse, .menu__item.hover { background: linear-gradient(135deg, #ff4d8d, #ff2e7a) !important; color: #ffffff !important; transform: none !important; }');

            s.push('.items-line__title { font-weight: 700 !important; font-size: 1.12em !important; color: #f8fafc !important; border-left: 3.5px solid #ff4d8d !important; padding-left: 0.5em !important; }');
            s.push('.card__view, .card__img { border-radius: 14px !important; }');
            s.push('.card.focus .card__view, .card.hover .card__view { transform: scale(1.04) !important; box-shadow: 0 0 0 2.5px #ff4d8d !important; }');
            s.push('.card.focus .card__view::after { border-color: #ff4d8d !important; border-radius: 14px !important; }');
            s.push('.card__vote { border-radius: 999px !important; background: rgba(12, 14, 20, 0.9) !important; font-weight: 700 !important; padding: 0.16em 0.55em !important; }');
            s.push('.card__type, .card__quality { border-radius: 999px !important; background: rgba(255, 77, 141, 0.9) !important; color: #ffffff !important; }');

            s.push('.full-start__button { border-radius: 999px !important; background: rgba(255, 255, 255, 0.1) !important; border: 1px solid rgba(255, 77, 141, 0.25) !important; padding: 0.68em 1.25em !important; font-weight: 600 !important; }');
            s.push('.full-start__button.focus, .simple-button.focus { background: linear-gradient(135deg, #ff4d8d, #ff2e7a) !important; color: #ffffff !important; }');
            s.push('.full-start-new__poster img, .full-start__poster img { border-radius: 16px !important; }');
            s.push('.settings__content, .selectbox__content, .modal__content { background: #12141e !important; border: 1px solid rgba(255, 77, 141, 0.28) !important; border-radius: 20px !important; }');
            s.push('.settings-param, .settings-folder, .selectbox-item { border-radius: 12px !important; margin-bottom: 0.22em !important; }');
            s.push('.settings-param.focus, .settings-folder.focus, .selectbox-item.focus { background: linear-gradient(135deg, #ff4d8d, #ff2e7a) !important; color: #ffffff !important; }');
        } else if (skin === 'gold') {
            // --- GOLD CINEMA (IMAX LUXURY) ---
            s.push('body, .background { background: radial-gradient(circle at 50% 0%, #1c170d 0%, #09080a 52%, #050506 100%) !important; }');
            s.push('.head { background: linear-gradient(180deg, rgba(8,8,10,0.92) 0%, transparent 100%) !important; border-bottom: 1px solid rgba(212, 175, 55, 0.18) !important; }');
            s.push('.lampa-suite-brand-pill { background: linear-gradient(135deg, #d4af37, #f3d27a); color: #09080a; border-radius: 6px; letter-spacing: 0.14em; }');
            s.push('.head__action.focus, .head__action.hover { background: #d4af37 !important; color: #09080a !important; }');
            s.push('.menu { background: rgba(12, 11, 10, 0.94) !important; border-right: 1px solid rgba(212, 175, 55, 0.18) !important; }');
            s.push('.menu__item { border-radius: 10px !important; }');
            s.push('.menu__item.focus, .menu__item.traverse, .menu__item.hover { background: linear-gradient(135deg, #d4af37, #b88a1e) !important; color: #09080a !important; font-weight: 700 !important; }');
            s.push('.items-line__title { color: #f5ebd6 !important; border-left: 3px solid #d4af37 !important; padding-left: 0.55em !important; }');
            s.push('.card__view, .card__img { border-radius: 12px !important; }');
            s.push('.card.focus .card__view, .card.hover .card__view { transform: scale(1.05) !important; box-shadow: 0 12px 28px rgba(0,0,0,0.8), 0 0 0 2px #d4af37 !important; }');
            s.push('.card.focus .card__view::after { border-color: #d4af37 !important; border-radius: 12px !important; }');
            s.push('.card__vote { background: rgba(12, 11, 10, 0.90) !important; color: #f3d27a !important; border: 1px solid #d4af37 !important; }');
            s.push('.full-start__button.focus, .simple-button.focus, .settings-param.focus, .selectbox-item.focus { background: linear-gradient(135deg, #d4af37, #b88a1e) !important; color: #09080a !important; font-weight: 700 !important; }');
            s.push('.settings__content, .selectbox__content, .modal__content { background: #100f0d !important; border: 1px solid rgba(212, 175, 55, 0.25) !important; border-radius: 16px !important; }');
        } else if (skin === 'ps5') {
            // --- CONSOLE OS (PS5 MEDIA STYLE, БЕЗ backdrop-filter) ---
            s.push('body, .background { background: radial-gradient(circle at 20% 0%, #0b1c3d 0%, #070b14 55%, #04060b 100%) !important; }');
            s.push('.head { background: transparent !important; padding: 0.9em 1.6em !important; }');
            s.push('.lampa-suite-brand-pill { background: rgba(255,255,255,0.12); color: #ffffff; border: 1px solid rgba(255,255,255,0.28); }');
            s.push('.head__action.focus, .head__action.hover { background: #ffffff !important; color: #003087 !important; }');
            s.push('.menu { background: rgba(8, 13, 26, 0.94) !important; border-right: 1px solid rgba(255,255,255,0.12) !important; }');
            s.push('.menu__item { border-radius: 999px !important; }');
            s.push('.menu__item.focus, .menu__item.traverse, .menu__item.hover { background: #ffffff !important; color: #003087 !important; font-weight: 700 !important; }');
            s.push('.card__view, .card__img { border-radius: 16px !important; }');
            s.push('.card.focus .card__view, .card.hover .card__view { transform: scale(1.05) !important; box-shadow: 0 12px 30px rgba(0,0,0,0.75), 0 0 0 2.5px #ffffff !important; }');
            s.push('.card.focus .card__view::after { border-color: #ffffff !important; border-radius: 16px !important; }');
            s.push('.full-start__button { border-radius: 999px !important; background: rgba(255,255,255,0.12) !important; }');
            s.push('.full-start__button.focus, .simple-button.focus, .settings-param.focus, .selectbox-item.focus { background: #ffffff !important; color: #003087 !important; }');
            s.push('.settings__content, .selectbox__content, .modal__content { background: #0a101e !important; border: 1px solid rgba(0, 112, 243, 0.35) !important; border-radius: 22px !important; }');
        }

        return s.join('\n');
    }

    function buildPlayerSkinCss(pskin) {
        if (!pskin || pskin === 'off') return '';
        var p = [];

        // Компактный, быстрый плеер без backdrop-filter и без глюков статус-бара
        p.push('.player-panel { background: transparent !important; padding-bottom: 0.9em !important; }');
        p.push('.player-panel__body { margin: 0 2.5em !important; border-radius: 18px !important; padding: 0.65em 1.25em 0.85em 1.25em !important; box-sizing: border-box !important; }');
        p.push('.player-panel__next-episode-name, .player-panel__next-episode-img { display: none !important; }');
        p.push('.player-info { background: linear-gradient(180deg, rgba(8, 10, 16, 0.86) 0%, rgba(8, 10, 16, 0.3) 70%, transparent 100%) !important; padding: 1.1em 2.2em 1.8em 2.2em !important; }');
        p.push('.player-info__name { font-weight: 800 !important; font-size: 1.55em !important; letter-spacing: -0.015em !important; }');
        p.push('.player-info__values { display: flex !important; flex-wrap: wrap !important; gap: 0.35em !important; align-items: center !important; }');
        p.push('.player-info__values > div { border-radius: 999px !important; font-size: 0.78em !important; padding: 0.2em 0.65em !important; margin: 0 !important; }');
        p.push('.player-info__values > div:empty { display: none !important; }');
        p.push('.player-panel__left > div, .player-panel__right > div { background: transparent !important; border: none !important; box-shadow: none !important; }');
        p.push('.player-panel .button { border-radius: 999px !important; background: rgba(255, 255, 255, 0.09) !important; margin: 0 0.18em !important; }');
        p.push('.player-panel__timeline { height: 6px !important; border-radius: 999px !important; background: rgba(255, 255, 255, 0.2) !important; overflow: hidden !important; margin: 0.55em 0 !important; }');
        p.push('.player-panel__peding { border-radius: 999px !important; background: rgba(255, 255, 255, 0.3) !important; }');
        p.push('.player-panel__position { border-radius: 999px !important; }');
        p.push('.player-video__subtitles-text { background: rgba(10, 12, 18, 0.72) !important; border-radius: 8px !important; padding: 0.2em 0.6em !important; }');

        if (pskin === 'tokyo_jade') {
            p.push('.player-panel__body { background: rgba(8, 17, 18, 0.94) !important; border: 1px solid rgba(229, 184, 105, 0.42) !important; }');
            p.push('.player-info__values > div { background: rgba(9, 19, 20, 0.90) !important; border: 1px solid rgba(229, 184, 105, 0.42) !important; color: #f8e5b8 !important; }');
            p.push('.player-panel__position, .player-panel__position > div { background: linear-gradient(90deg, #dc2626, #e5b869) !important; }');
            p.push('.player-panel .button.focus, .player-panel .button.hover { background: linear-gradient(135deg, #dc2626, #991b1b) !important; color: #fff6dc !important; border: 1px solid #e5b869 !important; }');
            p.push('.player-panel__playpause { border: 1.5px solid rgba(229, 184, 105, 0.55) !important; }');
            p.push('.player-panel__timenow { color: #e5b869 !important; font-weight: 700 !important; }');
        } else if (pskin === 'tokyo') {
            p.push('.player-panel__body { background: rgba(14, 16, 24, 0.92) !important; border: 1px solid rgba(255, 77, 141, 0.36) !important; }');
            p.push('.player-info__values > div { background: rgba(18, 20, 30, 0.88) !important; border: 1px solid rgba(255, 77, 141, 0.38) !important; color: #ffe4ee !important; }');
            p.push('.player-panel__position, .player-panel__position > div { background: linear-gradient(90deg, #ff2e7a, #ff4d8d, #ff8fab) !important; }');
            p.push('.player-panel .button.focus, .player-panel .button.hover { background: linear-gradient(135deg, #ff4d8d, #ff2e7a) !important; color: #ffffff !important; }');
            p.push('.player-panel__playpause { border: 1.5px solid rgba(255, 77, 141, 0.45) !important; }');
            p.push('.player-panel__timenow { color: #ff8fab !important; font-weight: 700 !important; }');
        } else if (pskin === 'appletv') {
            p.push('.player-panel__body { background: rgba(22, 26, 38, 0.9) !important; border: 1px solid rgba(255, 255, 255, 0.18) !important; }');
            p.push('.player-info__values > div { background: rgba(255, 255, 255, 0.15) !important; border: 1px solid rgba(255, 255, 255, 0.2) !important; }');
            p.push('.player-panel__position, .player-panel__position > div { background: #ffffff !important; }');
            p.push('.player-panel .button.focus, .player-panel .button.hover { background: #ffffff !important; color: #000000 !important; }');
        } else if (pskin === 'netflix') {
            p.push('.player-panel__body { background: rgba(10, 10, 12, 0.94) !important; border: 1px solid rgba(229, 9, 20, 0.38) !important; border-radius: 12px !important; }');
            p.push('.player-info__values > div { background: rgba(229, 9, 20, 0.25) !important; border: 1px solid rgba(229, 9, 20, 0.5) !important; }');
            p.push('.player-panel__position, .player-panel__position > div { background: #e50914 !important; }');
            p.push('.player-panel .button.focus, .player-panel .button.hover { background: #e50914 !important; color: #ffffff !important; }');
        }

        return p.join('\n');
    }

    function applySkinBranding() {
        $('.lampa-suite-brand-pill').remove();
        if (!getSetting('suite_mod_ui')) return;

        var skin = getSetting('suite_full_skin');
        if (!skin || skin === 'off') return;

        var logoHost = $('.head__logo-icon').first();
        if (!logoHost.length) return;

        var html = '';
        if (skin === 'tokyo_winter' || skin === 'tokyo_jade' || skin === 'tokyo') html = '<span class="lampa-suite-brand-pill">TOKYO+</span>';
        else if (skin === 'appletv') html = '<span class="lampa-suite-brand-pill">VISION TV</span>';
        else if (skin === 'netflix') html = '<span class="lampa-suite-brand-pill">CINEMA+</span>';
        else if (skin === 'cyber') html = '<span class="lampa-suite-brand-pill">NEON OS</span>';
        else if (skin === 'gold') html = '<span class="lampa-suite-brand-pill">GOLD CINEMA</span>';
        else if (skin === 'ps5') html = '<span class="lampa-suite-brand-pill">CONSOLE OS</span>';
        else html = '<span class="lampa-suite-brand-pill">TOKYO+</span>';

        logoHost.append(html);
    }

    function buildCss() {
        var css = [];

        // Базовые стили элементов плагина
        css.push('.lampa-suite-badge { display: inline-block; padding: 0.22em 0.65em; margin-right: 0.45em; margin-bottom: 0.35em; border-radius: 6px; font-size: 0.85em; font-weight: 600; vertical-align: middle; }');
        css.push('.lampa-suite-badge--time { background: rgba(255, 255, 255, 0.14); color: #fff; }');
        css.push('.lampa-suite-badge--top { background: linear-gradient(135deg, #f59e0b, #d97706); color: #000; }');
        css.push('.lampa-suite-badge--new { background: linear-gradient(135deg, #10b981, #059669); color: #fff; }');
        css.push('.lampa-suite-badge--status { background: rgba(59, 130, 246, 0.25); color: #93c5fd; border: 1px solid rgba(59, 130, 246, 0.45); }');
        css.push('.lampa-suite-badge--note { background: rgba(168, 85, 247, 0.25); color: #e9d5ff; border: 1px solid rgba(168, 85, 247, 0.45); }');
        css.push('.lampa-suite-badge--verdict { display: block; width: fit-content; background: rgba(6, 78, 59, 0.45); color: #ffffff; border: 1px solid rgba(229, 184, 105, 0.55); margin-top: 0.35em; padding: 0.32em 0.8em; font-size: 0.88em; }');
        css.push('.lampa-suite-sleep-active svg { color: #e5b869 !important; }');
        css.push('.lampa-suite-logo-img { max-height: 4.5em; max-width: 18em; object-fit: contain; display: block; margin-bottom: 0.4em; }');
        css.push('.lampa-suite-ambient { background: radial-gradient(circle at 20% 20%, rgba(16, 185, 129, 0.20), transparent 55%), radial-gradient(circle at 85% 30%, rgba(229, 184, 105, 0.14), transparent 55%) !important; }');
        css.push('.lampa-suite-more-card .card__view { background: linear-gradient(145deg, rgba(6, 78, 59, 0.62), rgba(7, 16, 17, 0.96)) !important; border: 1.5px solid rgba(229, 184, 105, 0.48) !important; display: flex !important; align-items: center !important; justify-content: center !important; }');
        css.push('.lampa-suite-more-card img, .lampa-suite-more-card .card__img, .lampa-suite-more-card .card__vote, .lampa-suite-more-card .card__type, .lampa-suite-more-card .card__age, .lampa-suite-more-card .card__quality, .lampa-suite-more-card .card__icons { display: none !important; opacity: 0 !important; }');
        css.push('.lampa-suite-more-inner { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; padding: 1em; gap: 0.65em; z-index: 2; }');
        css.push('.lampa-suite-more-circle { width: 3.4em; height: 3.4em; border-radius: 999px; background: rgba(16, 185, 129, 0.22); display: flex; align-items: center; justify-content: center; border: 1.5px solid #e5b869; color: #ffffff; }');
        css.push('.lampa-suite-more-label { font-size: 1.15em; font-weight: 800; letter-spacing: 0.06em; text-transform: uppercase; color: #ffffff; }');
        css.push('.lampa-suite-more-sub { font-size: 0.78em; opacity: 0.8; color: #f4cb77; line-height: 1.25; }');
        css.push('.lampa-suite-more-card.focus .lampa-suite-more-circle, .lampa-suite-more-card.hover .lampa-suite-more-circle { background: #dc2626 !important; border-color: #ffffff !important; color: #ffffff !important; }');
        css.push('.lampa-rate-gold { color: #f4cb77 !important; border-color: #e5b869 !important; }');
        css.push('.lampa-rate-green { color: #34d399 !important; border-color: #10b981 !important; }');
        css.push('.lampa-rate-yellow { color: #facc15 !important; border-color: #eab308 !important; }');
        css.push('.lampa-rate-red { color: #f87171 !important; border-color: #ef4444 !important; }');
        css.push('.lampa-suite-ep-badge { position: absolute; left: 0.4em; bottom: 0.4em; right: 0.4em; background: rgba(7, 16, 17, 0.92); border: 1px solid rgba(229, 184, 105, 0.65); color: #ffffff; font-size: 0.7em; font-weight: 700; padding: 0.2em 0.45em; border-radius: 7px; text-align: center; z-index: 4; pointer-events: none; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }');
        css.push('#lampa-suite-pause-dim { position: fixed; inset: 0; background: rgba(0, 0, 0, 0.35); pointer-events: none; z-index: 4; display: none; }');
        css.push('body.lampa-suite-hud-hidden .player > *:not(.player-video), body.lampa-suite-hud-hidden .player-panel, body.lampa-suite-hud-hidden .player-info, body.lampa-suite-hud-hidden #lampa-suite-pause-dim, body.lampa-suite-hud-hidden #lampa-suite-next-toast { opacity: 0 !important; visibility: hidden !important; background: transparent !important; }');
        css.push('#lampa-suite-next-toast { position: fixed; right: 2.2em; bottom: 6.5em; background: rgba(7, 16, 17, 0.95); border: 1.5px solid #e5b869; border-radius: 16px; padding: 0.85em 1.25em; color: #fff; z-index: 9999; font-weight: 700; display: none; }');
        css.push('#lampa-suite-screensaver { position: fixed; inset: 0; background: #000; z-index: 999999; display: none; background-size: cover; background-position: center; }');
        css.push('.lampa-ss-overlay { position: absolute; inset: 0; background: linear-gradient(180deg, rgba(0,0,0,0.25) 0%, rgba(0,0,0,0.82) 100%); display: flex; flex-direction: column; justify-content: flex-end; padding: 3em 4em; }');
        css.push('.lampa-ss-clock { font-size: 5.5em; font-weight: 800; color: #fff; letter-spacing: -0.03em; line-height: 1; }');
        css.push('.lampa-ss-title { font-size: 1.8em; font-weight: 600; color: #e5b869; margin-top: 0.35em; }');
        css.push('.lampa-ss-hint { font-size: 0.9em; opacity: 0.6; color: #fff; margin-top: 0.6em; }');
        css.push('.lampa-suite-tiles-wrap { display: flex; flex-wrap: nowrap; gap: 0.75em; padding: 0.4em 1.5em 1.2em 1.5em; overflow-x: auto; }');
        css.push('.lampa-suite-tile { flex: 1 0 11.5em; background: linear-gradient(135deg, rgba(6, 78, 59, 0.42), rgba(7, 16, 17, 0.96)); border: 1px solid rgba(229, 184, 105, 0.35); border-radius: 16px; padding: 0.95em 1.05em; cursor: pointer; box-sizing: border-box; }');
        css.push('.lampa-suite-tile.focus, .lampa-suite-tile.hover { background: linear-gradient(135deg, #dc2626, #991b1b) !important; border-color: #e5b869 !important; color: #ffffff !important; }');
        css.push('.lampa-suite-tile__ico { font-size: 1.55em; line-height: 1; margin-bottom: 0.35em; }');
        css.push('.lampa-suite-tile__title { font-size: 1.02em; font-weight: 800; color: #ffffff; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }');
        css.push('.lampa-suite-tile__sub { font-size: 0.76em; opacity: 0.75; color: #ffffff; margin-top: 0.2em; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }');
        css.push('.lampa-suite-cw-section { padding: 0.2em 1.5em 1.1em 1.5em; }');
        css.push('.lampa-suite-cw-head { font-size: 1.32em; font-weight: 800; color: #ffffff; border-left: 4px solid #e5b869; padding-left: 0.55em; margin-bottom: 0.7em; }');
        css.push('.lampa-suite-cw-row { display: flex; flex-wrap: nowrap; gap: 0.85em; overflow-x: auto; padding-bottom: 0.4em; }');
        css.push('.lampa-suite-cw-card { flex: 0 0 9.5em; cursor: pointer; }');
        css.push('.lampa-suite-cw-poster { position: relative; width: 100%; aspect-ratio: 2/3; border-radius: 14px; overflow: hidden; background: #0b1617; border: 2px solid transparent; }');
        css.push('.lampa-suite-cw-poster img { width: 100%; height: 100%; object-fit: cover; display: block; }');
        css.push('.lampa-suite-cw-card.focus .lampa-suite-cw-poster, .lampa-suite-cw-card.hover .lampa-suite-cw-poster { border-color: #e5b869 !important; transform: scale(1.03); }');
        css.push('.lampa-suite-cw-bar { position: absolute; left: 0; right: 0; bottom: 0; height: 4px; background: rgba(255,255,255,0.22); }');
        css.push('.lampa-suite-cw-bar > i { display: block; height: 100%; width: 55%; background: linear-gradient(90deg, #dc2626, #e5b869); }');
        css.push('.lampa-suite-cw-name { font-size: 0.86em; font-weight: 600; color: #ffffff; margin-top: 0.4em; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }');

        // Антиспойлер для сериалов
        if (getSetting('suite_mod_card_info') && getSetting('suite_antispoiler')) {
            css.push('.full-episode__overview { filter: blur(6px); transition: filter 0.2s; }');
            css.push('.full-episode.focus .full-episode__overview, .full-episode:hover .full-episode__overview { filter: none; }');
            css.push('.full-episode__img img { filter: blur(8px); transition: filter 0.2s; }');
            css.push('.full-episode.focus .full-episode__img img { filter: none; }');
        }

        // Чистые кнопки в карточке (скрываем стандартный мусор: закладки, колокольчик, троеточие, трейлер, торрент — оставляем MODS + ИИ + Suite)
        if (getSetting('suite_mod_card_info') && getSetting('suite_clean_card_buttons')) {
            css.push('.full-start-new__buttons .button--book, .full-start-new__buttons .button--reaction, .full-start-new__buttons .button--subscribe, .full-start-new__buttons .button--options, .full-start-new__buttons .view--trailer, .full-start-new__buttons .view--torrent, .full-start-new__buttons .button--play { display: none !important; }');
            css.push('.full-start__buttons .button--book, .full-start__buttons .button--reaction, .full-start__buttons .button--subscribe, .full-start__buttons .button--options, .full-start__buttons .view--trailer, .full-start__buttons .view--torrent, .full-start__buttons .button--play { display: none !important; }');
        }

        if (!getSetting('suite_mod_ui')) {
            return css.join('\n');
        }

        // Полная оболочка (Full Skin) — применяется базовым слоем, поверх неё работают тонкие настройки
        var fullSkin = getSetting('suite_full_skin');
        if (fullSkin && fullSkin !== 'off') {
            css.push(buildFullSkinCss(fullSkin));
        }

        // Редизайн плеера (TOKYO+ / Apple TV+ / Netflix)
        var playerSkin = getSetting('suite_player_skin');
        if (playerSkin && playerSkin !== 'off') {
            css.push(buildPlayerSkinCss(playerSkin));
        }

        // Честный оптический OSD-оверлей поверх видео (100% аппаратный декодер 4K, ноль нагрузки на WebView)
        css.push('#lampa-suite-video-fx { position: fixed; inset: 0; pointer-events: none !important; z-index: 4 !important; display: none; }');
        css.push('.player-panel, .player-info { z-index: 25 !important; }');

        // Полностью скрываем нативный снег Lampa (оставляем только наш поверх всех карточек!)
        css.push('.snow, .snowfall, .snowflakes, .winter-snow, .new-year-snow, canvas.snow, #snow, body > canvas { display: none !important; opacity: 0 !important; visibility: hidden !important; pointer-events: none !important; }');

        // Фоны и лёгкие сезонные эффекты (16 GPU-частиц, без box-shadow и backdrop-filter, contain: layout style paint)
        css.push('@keyframes lampaSuiteSnowA { 0% { transform: translate3d(0, -24px, 0); opacity: 0; } 10% { opacity: 0.90; } 90% { opacity: 0.68; } 100% { transform: translate3d(26px, 104vh, 0); opacity: 0; } }');
        css.push('@keyframes lampaSuiteSnowB { 0% { transform: translate3d(0, -24px, 0); opacity: 0; } 10% { opacity: 0.85; } 90% { opacity: 0.62; } 100% { transform: translate3d(-22px, 104vh, 0); opacity: 0; } }');
        css.push('@keyframes lampaSuitePetal { 0% { transform: translate3d(0, -24px, 0) rotate(0deg); opacity: 0; } 12% { opacity: 0.86; } 88% { opacity: 0.72; } 100% { transform: translate3d(42px, 104vh, 0) rotate(220deg); opacity: 0; } }');
        css.push('@keyframes lampaSuiteFirefly { 0% { transform: translate3d(0, 0, 0); opacity: 0.12; } 50% { transform: translate3d(18px, -28px, 0); opacity: 0.92; } 100% { transform: translate3d(-12px, -54px, 0); opacity: 0.12; } }');
        css.push('#lampa-suite-bg-stage { position: fixed; inset: 0; z-index: 0 !important; pointer-events: none; overflow: hidden; opacity: 1; transition: opacity 0.35s ease; contain: layout style paint; }');
        css.push('.lampa-suite-bg-layer { position: absolute; inset: 0; background-size: cover; background-position: right 18%; background-repeat: no-repeat; opacity: 0; visibility: hidden; transition: opacity 1.1s ease; }');
        css.push('.lampa-suite-bg-layer.active { opacity: 1; visibility: visible; }');
        css.push('#lampa-suite-bg-vignette { position: absolute; inset: 0; pointer-events: none; }');
        css.push('#lampa-suite-bg-bokeh { display: none !important; }');
        css.push('#lampa-suite-snow { position: fixed; inset: 0; z-index: 9990 !important; pointer-events: none !important; overflow: hidden; contain: layout style paint; }');
        css.push('.lampa-suite-flake { position: absolute; top: -14px; border-radius: 999px; will-change: transform; }');
        css.push('.lampa-suite-flake--a { animation: lampaSuiteSnowA linear infinite; }');
        css.push('.lampa-suite-flake--b { animation: lampaSuiteSnowB linear infinite; }');
        css.push('.lampa-suite-flake--petal { border-radius: 75% 0 75% 0 !important; animation: lampaSuitePetal linear infinite; }');
        css.push('.lampa-suite-flake--leaf { border-radius: 60% 10% 60% 10% !important; animation: lampaSuitePetal linear infinite; }');
        css.push('.lampa-suite-flake--firefly { top: auto; animation: lampaSuiteFirefly ease-in-out infinite; }');
        css.push('body.lampa-suite-player-on .lampa-suite-flake, body.lampa-suite-fx-paused .lampa-suite-flake, body.lampa-suite-scrolling .lampa-suite-flake { animation-play-state: paused !important; }');
        // Полностью скрываем фоновые карточки Lampa, чтобы наш аниме-фон НЕ пропадал через 5 секунд!
        css.push('body.lampa-suite-bg-on .background, body.lampa-suite-bg-on .background * { display: none !important; opacity: 0 !important; visibility: hidden !important; }');
        css.push('body.lampa-suite-bg-paused #lampa-suite-bg-stage { opacity: 0 !important; visibility: hidden !important; }');
        css.push('body.lampa-suite-player-on #lampa-suite-snow { opacity: 0 !important; visibility: hidden !important; }');

        // v5.0.0: Boot Intro, Hero Banner, Ambilight, X-Ray, Quiz
        css.push('#lampa-suite-boot { position: fixed; inset: 0; z-index: 99998; background: #071011; display: flex; flex-direction: column; align-items: center; justify-content: center; pointer-events: none; opacity: 1; transition: opacity 0.48s ease; }');
        css.push('#lampa-suite-boot.hide { opacity: 0; }');
        css.push('.lampa-suite-boot-logo { font-size: 3.1em; font-weight: 900; letter-spacing: 0.22em; color: #e5b869; border: 2px solid #e5b869; border-radius: 999px; padding: 0.18em 0.85em; }');
        css.push('.lampa-suite-boot-sub { margin-top: 0.9em; font-size: 1.05em; font-weight: 700; color: #ffffff; letter-spacing: 0.04em; }');
        css.push('.lampa-suite-boot-meta { margin-top: 0.4em; font-size: 0.88em; color: #10b981; font-weight: 600; }');

        css.push('.lampa-suite-ambilight .full-start__button { border-color: var(--suite-card-accent, rgba(229,184,105,0.45)) !important; }');
        css.push('.lampa-suite-ambilight .full-start-new__poster img, .lampa-suite-ambilight .full-start__poster img { border: 2px solid var(--suite-card-accent, #e5b869) !important; }');

        css.push('.lampa-suite-roadmap { display: flex; flex-wrap: wrap; gap: 0.35em; align-items: center; margin-top: 0.42em; }');
        css.push('.lampa-suite-rm-pill { font-size: 0.72em; font-weight: 700; padding: 0.14em 0.5em; border-radius: 6px; background: rgba(7, 16, 17, 0.90); border: 1px solid rgba(229, 184, 105, 0.36); color: #e5e7eb; }');
        css.push('.lampa-suite-rm-pill.done { background: rgba(6, 78, 59, 0.90); border-color: #10b981; color: #ffffff; }');
        css.push('.lampa-suite-rm-pill.cur { background: rgba(153, 27, 27, 0.90); border-color: #e5b869; color: #ffffff; }');
        css.push('.lampa-suite-badge--award { background: rgba(120, 53, 15, 0.85); color: #f4cb77; border: 1px solid #e5b869; }');
        css.push('.lampa-suite-badge--oracle { background: rgba(7, 16, 17, 0.92); color: #10b981; border: 1px solid #10b981; }');

        css.push('.lampa-suite-hero-wrap { margin: 0.4em 1.2em 0.8em 1.2em; border-radius: 20px; overflow: hidden; position: relative; min-height: 14.5em; background: #071011; border: 1.5px solid rgba(229, 184, 105, 0.45); display: flex; align-items: flex-end; }');
        css.push('.lampa-suite-hero-bg { position: absolute; inset: 0; background-size: cover; background-position: center 22%; opacity: 0.88; }');
        css.push('.lampa-suite-hero-grad { position: absolute; inset: 0; background: linear-gradient(90deg, rgba(7,16,17,0.95) 0%, rgba(7,16,17,0.72) 48%, rgba(7,16,17,0.18) 100%), linear-gradient(180deg, rgba(7,16,17,0.12) 0%, rgba(7,16,17,0.88) 100%); }');
        css.push('.lampa-suite-hero-body { position: relative; z-index: 2; padding: 1.15em 1.4em; max-width: 68%; }');
        css.push('.lampa-suite-hero-kicker { font-size: 0.72em; font-weight: 800; letter-spacing: 0.1em; color: #e5b869; text-transform: uppercase; margin-bottom: 0.25em; }');
        css.push('.lampa-suite-hero-title { font-size: 1.65em; font-weight: 900; color: #ffffff; line-height: 1.12; margin-bottom: 0.28em; }');
        css.push('.lampa-suite-hero-meta { font-size: 0.82em; color: #10b981; font-weight: 700; margin-bottom: 0.35em; }');
        css.push('.lampa-suite-hero-desc { font-size: 0.82em; color: #e5e7eb; line-height: 1.3; margin-bottom: 0.75em; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }');
        css.push('.lampa-suite-hero-btns { display: flex; flex-wrap: wrap; gap: 0.5em; }');
        css.push('.lampa-suite-hero-btn { padding: 0.44em 1.05em; border-radius: 999px; background: rgba(8, 22, 21, 0.94); border: 1px solid rgba(229, 184, 105, 0.5); color: #ffffff; font-size: 0.82em; font-weight: 700; cursor: pointer; }');
        css.push('.lampa-suite-hero-btn.focus, .lampa-suite-hero-btn:hover { background: linear-gradient(135deg, #dc2626, #991b1b) !important; border-color: #e5b869 !important; color: #ffffff !important; }');

        css.push('.lampa-suite-quiz-wrap { padding: 0.8em 1.6em 1.8em 1.6em; }');
        css.push('.lampa-suite-quiz-top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.6em; color: #f4cb77; font-weight: 800; font-size: 0.98em; }');
        css.push('.lampa-suite-quiz-frame { position: relative; width: 100%; max-width: 48em; height: 21em; margin: 0 auto 0.75em auto; border-radius: 18px; overflow: hidden; border: 2px solid #e5b869; background: #071011; }');
        css.push('.lampa-suite-quiz-frame img { width: 100%; height: 100%; object-fit: cover; display: block; }');
        css.push('.lampa-suite-quiz-bar { height: 6px; max-width: 48em; margin: 0 auto 0.85em auto; background: rgba(255,255,255,0.14); border-radius: 99px; overflow: hidden; }');
        css.push('.lampa-suite-quiz-bar-fill { height: 100%; background: #e5b869; width: 100%; transition: width 0.25s linear; }');
        css.push('.lampa-suite-quiz-opts { display: flex; flex-wrap: wrap; gap: 0.65em; max-width: 48em; margin: 0 auto; justify-content: center; }');
        css.push('.lampa-suite-quiz-opt { flex: 1 1 46%; min-width: 14em; padding: 0.75em 1em; border-radius: 14px; background: rgba(8, 22, 21, 0.94); border: 1.5px solid rgba(229, 184, 105, 0.45); color: #ffffff; font-size: 0.95em; font-weight: 700; text-align: center; cursor: pointer; }');
        css.push('.lampa-suite-quiz-opt.focus, .lampa-suite-quiz-opt:hover { border-color: #ffffff; background: rgba(220, 38, 38, 0.88); }');
        css.push('.lampa-suite-quiz-opt.ok { background: #065f46 !important; border-color: #10b981 !important; color: #ffffff !important; }');
        css.push('.lampa-suite-quiz-opt.bad { background: #7f1d1d !important; border-color: #dc2626 !important; color: #ffffff !important; }');

        // Кнопка Турбо-режима VIDAA в шапке + лёгкий Турбо-CSS (визуал, цвета, скругления и обои НЕ трогает!)
        css.push('.head__action.lampa-suite-turbo-btn.active { background: #065f46 !important; border-color: #e5b869 !important; color: #f4cb77 !important; }');
        if (getSetting('suite_turbo_mode')) {
            css.push('body.lampa-suite-turbo *, body.lampa-suite-turbo *::before, body.lampa-suite-turbo *::after { transition: none !important; animation-duration: 0.001ms !important; }');
            css.push('body.lampa-suite-turbo .card.focus .card__view, body.lampa-suite-turbo .card.hover .card__view { transform: none !important; box-shadow: none !important; }');
            css.push('body.lampa-suite-turbo .card__title, body.lampa-suite-turbo .items-line__title, body.lampa-suite-turbo .head__time { text-shadow: none !important; }');
            css.push('body.lampa-suite-turbo .menu, body.lampa-suite-turbo .menu__item.focus { box-shadow: none !important; }');
            css.push('body.lampa-suite-turbo #lampa-suite-snow, body.lampa-suite-turbo #lampa-suite-bg-bokeh { display: none !important; }');
            css.push('body.lampa-suite-turbo .lampa-suite-page-track, body.lampa-suite-turbo .lampa-suite-scrollbar-thumb { transition: none !important; }');
        }

        // Чистая шапка: оставляем ТОЛЬКО ИИ, Quick Hub, Поиск, Настройки и часы (убираем 🔔, 👤, 🔄, 🌙 и др.)
        if (getSetting('suite_clean_header')) {
            css.push('.head__actions > .head__action:not(.lampa-suite-head-btn):not(.open--search):not(.open--settings), .head__actions .lampa-suite-sleep-btn { display: none !important; }');
        }

        // Скрываем сломанную ленту Shots на Главной при включённой очистке
        if (getSetting('suite_clean_home_rows')) {
            css.push('.shots-line, .items-line--shots, .shots-card { display: none !important; }');
        }

        // Компактные карточки: 2 ПОЛНЫХ ряда на экране ТВ с названиями на всю ширину
        if (getSetting('suite_compact_cards')) {
            css.push('.head { padding-top: 0.35em !important; padding-bottom: 0.35em !important; }');
            css.push('.card:not(.card--wide):not(.card--collection):not(.lampa-suite-lib-card) { width: 8.4em !important; }');
            css.push('.card.card--wide { width: 15.5em !important; }');
            css.push('.items-line { margin-bottom: 0.32em !important; }');
            css.push('.items-line__head { margin-bottom: 0.65em !important; padding-top: 0.1em !important; }');
            css.push('.items-line__title { font-size: 1.0em !important; line-height: 1.18 !important; }');
            css.push('.card__title { font-size: 0.78em !important; margin-top: 0.26em !important; line-height: 1.15 !important; white-space: nowrap !important; overflow: hidden !important; text-overflow: ellipsis !important; }');
            css.push('.card__age { font-size: 0.68em !important; margin-top: 0.08em !important; }');
        }

        // Стили вкладок «Смотрю / Просмотрено / Не интересно» и «Новости • Пульс 24ч»
        css.push('.lampa-suite-lib-wrap { padding: 0.45em 1.4em 1.6em 1.4em; }');
        css.push('.lampa-suite-lib-header { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 0.5em; margin-bottom: 0.45em; }');
        css.push('.lampa-suite-lib-title { font-size: 1.38em; font-weight: 800; color: #ffffff; border-left: 4px solid #e5b869; padding-left: 0.5em; }');
        css.push('.lampa-suite-lib-tabs { display: flex; flex-wrap: wrap; gap: 0.4em; margin-bottom: 0.5em; }');
        css.push('.lampa-suite-lib-tab { padding: 0.36em 0.88em; border-radius: 999px; background: rgba(8, 22, 21, 0.92); border: 1px solid rgba(229, 184, 105, 0.36); color: #e5e7eb; font-size: 0.84em; font-weight: 700; cursor: pointer; }');
        css.push('.lampa-suite-lib-tab.active { background: rgba(6, 78, 59, 0.95); border-color: #10b981; color: #ffffff; }');
        css.push('.lampa-suite-lib-tab.focus, .lampa-suite-lib-tab.hover { background: linear-gradient(135deg, #dc2626, #991b1b) !important; border-color: #e5b869 !important; color: #ffffff !important; }');
        css.push('.lampa-suite-lib-banner { background: rgba(7, 16, 17, 0.92); border: 1px solid rgba(229, 184, 105, 0.42); border-radius: 12px; padding: 0.44em 0.9em; margin-bottom: 0.65em; color: #f4cb77; font-size: 0.82em; font-weight: 600; min-height: 2.3em; max-height: 2.9em; line-height: 1.28; overflow: hidden; }');
        css.push('.lampa-suite-lib-grid { display: flex; flex-wrap: wrap; gap: 0.85em; }');
        css.push('.lampa-suite-grid-row { display: flex; flex-wrap: nowrap; gap: 0.85em; margin-bottom: 0.9em; padding: 0 1.4em; align-items: flex-start; }');
        css.push('.lampa-suite-top-block { padding: 0.45em 1.4em 0.1em 1.4em; }');
        css.push('.lampa-suite-page { position: relative; width: 100%; height: calc(100vh - 4.6em); display: flex; flex-direction: column; overflow: hidden; box-sizing: border-box; }');
        css.push('.lampa-suite-page-sticky { flex: 0 0 auto; position: relative; z-index: 4; padding: 0.35em 1.4em 0.1em 1.4em; }');
        css.push('.lampa-suite-page-viewport { flex: 1 1 auto; position: relative; overflow: hidden; width: 100%; }');
        css.push('.lampa-suite-page-track { position: relative; width: 100%; will-change: transform; transition: transform 0.14s ease-out; transform: translate3d(0, 0, 0); padding: 0.25em 0 5em 0; }');
        css.push('.lampa-suite-scrollbar { position: absolute; top: 0.4em; right: 0.45em; bottom: 0.8em; width: 4px; border-radius: 99px; background: rgba(255, 255, 255, 0.12); z-index: 6; pointer-events: none; display: none; }');
        css.push('.lampa-suite-scrollbar-thumb { position: absolute; left: 0; top: 0; width: 100%; height: 28%; border-radius: 99px; background: #e5b869; will-change: transform; transition: transform 0.14s ease-out; }');
        css.push('.lampa-suite-row-ind { font-size: 0.8em; font-weight: 700; color: #10b981; }');
        css.push('.lampa-suite-lib-card { width: 8.4em !important; margin: 0 !important; flex: 0 0 8.4em !important; }');
        css.push('.lampa-suite-lib-empty { padding: 2.2em 1em; text-align: center; color: #e5e7eb; font-size: 1.05em; opacity: 0.85; }');
        css.push('.lampa-suite-pulse-card { width: 8.8em !important; margin: 0 !important; flex: 0 0 8.8em !important; }');
        css.push('.lampa-suite-pulse-src { font-size: 0.63em; color: #10b981; margin-top: 0.14em; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; font-weight: 700; }');
        css.push('.lampa-suite-pulse-why { font-size: 0.67em; line-height: 1.22; color: #f4cb77; margin-top: 0.16em; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; opacity: 0.94; }');
        css.push('.lampa-suite-status-pill { position: absolute; left: 0.38em; right: 0.38em; bottom: 0.38em; padding: 0.18em 0.42em; border-radius: 7px; font-size: 0.68em; font-weight: 700; text-align: center; z-index: 5; pointer-events: none; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; color: #ffffff; border: 1px solid #e5b869; background: rgba(7, 16, 17, 0.92); }');
        css.push('.lampa-suite-status-pill--watched { background: rgba(6, 78, 59, 0.94); border-color: #10b981; }');
        css.push('.lampa-suite-status-pill--watching { background: rgba(153, 27, 27, 0.92); border-color: #e5b869; }');
        css.push('.lampa-suite-status-pill--season { background: linear-gradient(135deg, #dc2626, #991b1b); border-color: #e5b869; }');
        css.push('.lampa-suite-badge--digital { background: rgba(6, 78, 59, 0.92); color: #ffffff; border: 1px solid #10b981; }');
        css.push('.lampa-suite-badge--cinema { background: rgba(120, 53, 15, 0.72); color: #f4cb77; border: 1px solid #e5b869; }');
        css.push('.lampa-suite-badge--postcredit { background: rgba(153, 27, 27, 0.88); color: #ffffff; border: 1px solid #e5b869; }');
        css.push('.lampa-suite-badge--voice { background: rgba(7, 16, 17, 0.92); color: #f4cb77; border: 1px solid rgba(229, 184, 105, 0.65); }');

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

        // Скругление (не трогаем MODS's .simple-button)
        if (radius !== 'default') {
            var r = parseInt(radius, 10);
            if (!isNaN(r)) {
                css.push('.card__view, .card__img, .card__view::after, .card__promo { border-radius: ' + r + 'px !important; }');
                css.push('.full-start__button, .settings-param, .menu__item { border-radius: ' + Math.min(r, 14) + 'px !important; }');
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

        // Эффект фокуса (для tokyo_winter / tokyo_jade оставляем фирменную золотую рамку без перезаписи белым свечением)
        if (fullSkin !== 'tokyo_winter' && fullSkin !== 'tokyo_jade') {
            if (focusStyle === 'glow') {
                var glowColor = accent || 'rgba(255, 255, 255, 0.75)';
                css.push('.card.focus .card__view, .card.hover .card__view { transform: scale(1.03); transition: transform 0.12s ease; }');
                css.push('.card.focus .card__view::after, .card.hover .card__view::after { border-color: ' + glowColor + ' !important; }');
            } else if (focusStyle === 'zoom') {
                css.push('.card.focus .card__view, .card.hover .card__view { transform: scale(1.05); transition: transform 0.12s ease; }');
            } else if (focusStyle === 'minimal') {
                css.push('.card.focus .card__view, .card.hover .card__view { transform: none !important; box-shadow: none !important; }');
            }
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

        // Полная очистка нативного меню (оставляет только «Главная» + наши 6 кнопок, убирает пустые разделители)
        if (getSetting('suite_clean_menu')) {
            css.push('.menu .menu__list:first-child .menu__item:not([data-action="main"]):not(.lampa-suite-menu-item) { display: none !important; }');
            css.push('.menu .menu__split, .menu .menu__list:nth-child(n+2) { display: none !important; }');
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

    // =========================================================================
    // ДВИЖОК НОВОГОДНИХ МЕНЯЮЩИХСЯ ФОНОВ (7 АНИМЕ + АРТ МАО МАО)
    // =========================================================================
    var bgStageEl = null;
    var bgLayerA = null;
    var bgLayerB = null;
    var bgVignetteEl = null;
    var bgBokehEl = null;
    var bgSnowEl = null;
    var bgActiveLayer = 0;
    var bgPlaylist = [];
    var bgPlaylistIdx = 0;
    var bgRotateTimer = null;
    var bgFetchingPool = false;
    var bgCurrentComponent = 'main';
    var bgEngineReady = false;

    function getCachedBgPool() {
        var data = Lampa.Storage.get(STORAGE_BG_POOL, null);
        if (data && data.items && data.ts && (Date.now() - data.ts < 7 * 86400000)) {
            return data.items;
        }
        return null;
    }

    function fetchAnimeBackdropsPool(onDone) {
        var cached = getCachedBgPool();
        if (cached) {
            if (onDone) onDone(cached);
            return;
        }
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
                    var filtered = list.filter(function (b) {
                        return b && b.file_path && (!b.width || b.width >= 1000);
                    });
                    if (!filtered.length) filtered = list.filter(function (b) { return b && b.file_path; });
                    // Приоритет: без текста (null), затем по рейтингу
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
                function () {
                    finishOne();
                }
            );
        });
    }

    function getCustomBgShows() {
        var arr = Lampa.Storage.get(STORAGE_CUSTOM_BG_SHOWS, []);
        return Array.isArray(arr) ? arr : [];
    }

    function saveCustomBgShows(arr) {
        Lampa.Storage.set(STORAGE_CUSTOM_BG_SHOWS, Array.isArray(arr) ? arr : []);
    }

    function isCustomBgShow(movieId) {
        var list = getCustomBgShows();
        var idStr = String(movieId);
        for (var i = 0; i < list.length; i++) {
            if (list[i] && String(list[i].id) === idStr) return true;
        }
        return false;
    }

    function toggleCustomBgShow(movie) {
        if (!movie || !movie.id) return;
        var list = getCustomBgShows();
        var idStr = String(movie.id);
        var idx = -1;
        for (var i = 0; i < list.length; i++) {
            if (list[i] && String(list[i].id) === idStr) { idx = i; break; }
        }
        if (idx !== -1) {
            list.splice(idx, 1);
            saveCustomBgShows(list);
            bgPlaylist = buildBgPlaylist(getCachedBgPool());
            notify('🖼️ Убрано из ротации ваших обоев');
            return;
        }
        var isTv = !!(movie.first_air_date || movie.number_of_seasons || (movie.name && !movie.title));
        var media = isTv ? 'tv' : 'movie';
        var title = movie.title || movie.name || 'Обои';
        notify('🖼️ Загружаем лучшие HD-кадры для обоев...');
        fetchTmdb(media + '/' + movie.id + '/images?include_image_language=null,en,ja,ru', 0, function (res) {
            var backs = (res && Array.isArray(res.backdrops)) ? res.backdrops.slice() : [];
            var filtered = backs.filter(function (b) { return b && b.file_path && (!b.width || b.width >= 960); });
            if (!filtered.length) filtered = backs.filter(function (b) { return b && b.file_path; });
            filtered.sort(function (a, b) {
                var an = a.iso_639_1 === null ? 1 : 0;
                var bn = b.iso_639_1 === null ? 1 : 0;
                if (an !== bn) return bn - an;
                return (b.vote_average || 0) - (a.vote_average || 0);
            });
            var urls = [];
            for (var k = 0; k < filtered.length && urls.length < 4; k++) {
                urls.push(Lampa.TMDB.image('t/p/w1280' + filtered[k].file_path));
            }
            if (!urls.length && movie.backdrop_path) {
                urls.push(Lampa.TMDB.image('t/p/w1280' + movie.backdrop_path));
            }
            if (!urls.length) {
                notify('Не найдены подходящие HD-кадры в TMDB');
                return;
            }
            list.unshift({ id: movie.id, media: media, title: title, urls: urls });
            if (list.length > 20) list = list.slice(0, 20);
            saveCustomBgShows(list);
            bgPlaylist = buildBgPlaylist(getCachedBgPool());
            showBgUrl(urls[0]);
            notify('🖼️ Добавлено в мои обои: «' + title + '» (' + urls.length + ' кадра)');
        }, function () {
            notify('Ошибка загрузки кадров из TMDB');
        });
    }

    function resolveSeasonFx() {
        var mode = getSetting('suite_season_fx') || 'auto';
        if (mode === 'off' || !getSetting('suite_snowfall')) return 'off';
        if (mode !== 'auto') return mode;
        var m = new Date().getMonth(); // 0..11
        if (m === 11 || m === 0 || m === 1) return 'winter';
        if (m >= 2 && m <= 4) return 'spring';
        if (m >= 5 && m <= 7) return 'summer';
        return 'autumn';
    }

    function rebuildSeasonParticles() {
        if (!bgSnowEl) return;
        var season = resolveSeasonFx();
        bgSnowEl.innerHTML = '';
        if (season === 'off' || getSetting('suite_reduce_motion')) {
            bgSnowEl.style.display = 'none';
            return;
        }
        bgSnowEl.style.display = 'block';
        var count = 10; // Оптимально для Hisense VIDAA 9.09 — ровно 10 GPU-частиц без box-shadow
        var frag = document.createDocumentFragment();
        for (var i = 0; i < count; i++) {
            var p = document.createElement('span');
            p.style.left = ((i * 19 + 5) % 96) + '%';
            if (season === 'spring') {
                p.className = 'lampa-suite-flake lampa-suite-flake--petal';
                var ps = (i % 3 === 0) ? 8 : 6;
                p.style.width = ps + 'px';
                p.style.height = Math.round(ps * 0.72) + 'px';
                p.style.background = (i % 4 === 0) ? 'rgba(244, 203, 119, 0.75)' : 'rgba(255, 183, 197, 0.80)';
                p.style.animationDuration = (9 + (i % 6) * 1.6) + 's';
                p.style.animationDelay = (-(i * 0.9) % 12) + 's';
            } else if (season === 'summer') {
                p.className = 'lampa-suite-flake lampa-suite-flake--firefly';
                var fs = (i % 3 === 0) ? 5 : 4;
                p.style.width = fs + 'px';
                p.style.height = fs + 'px';
                p.style.top = (25 + (i * 13) % 68) + '%';
                p.style.background = (i % 3 === 0) ? 'rgba(16, 185, 129, 0.82)' : 'rgba(244, 203, 119, 0.88)';
                p.style.animationDuration = (5 + (i % 5) * 1.4) + 's';
                p.style.animationDelay = (-(i * 0.7) % 8) + 's';
            } else if (season === 'autumn') {
                p.className = 'lampa-suite-flake lampa-suite-flake--leaf';
                var ls = (i % 3 === 0) ? 9 : 7;
                p.style.width = ls + 'px';
                p.style.height = Math.round(ls * 0.65) + 'px';
                p.style.background = (i % 3 === 0) ? 'rgba(220, 38, 38, 0.82)' : (i % 2 === 0 ? 'rgba(229, 184, 105, 0.84)' : 'rgba(234, 88, 12, 0.78)');
                p.style.animationDuration = (9 + (i % 6) * 1.5) + 's';
                p.style.animationDelay = (-(i * 0.85) % 11) + 's';
            } else {
                p.className = 'lampa-suite-flake ' + (i % 2 === 0 ? 'lampa-suite-flake--a' : 'lampa-suite-flake--b');
                var size = (i % 5 === 0) ? 5 : (i % 2 === 0 ? 3 : 2);
                p.style.width = size + 'px';
                p.style.height = size + 'px';
                p.style.background = (i % 4 === 0) ? 'rgba(244, 203, 119, 0.84)' : 'rgba(255, 255, 255, 0.82)';
                p.style.animationDuration = (8 + (i % 6) * 1.5) + 's';
                p.style.animationDelay = (-(i * 0.85) % 11) + 's';
            }
            frag.appendChild(p);
        }
        bgSnowEl.appendChild(frag);
    }

    function buildBgPlaylist(pool) {
        var pack = getSetting('suite_bg_pack') || 'all_winter';
        var result = [];
        if (pack === 'off') return result;
        var customList = getCustomBgShows();
        if (pack === 'my_custom_wallpapers') {
            customList.forEach(function (entry) {
                if (entry && Array.isArray(entry.urls)) {
                    entry.urls.forEach(function (u) { result.push(u); });
                }
            });
            return result.length ? result : [MAOMAO_WINTER_BG_URL];
        }
        if (pack === 'custom') {
            var customUrl = (getSetting('suite_custom_bg_url') || '').trim();
            result.push(customUrl || MAOMAO_WINTER_BG_URL);
            return result;
        }
        if (pack === 'maomao_only') {
            result.push(MAOMAO_WINTER_BG_URL);
            if (pool && Array.isArray(pool.maomao)) {
                pool.maomao.forEach(function (u) { result.push(u); });
            }
            return result;
        }
        if (pack === 'all_winter') {
            result.push(MAOMAO_WINTER_BG_URL);
            // Подмешиваем пользовательские обои в общую ротацию
            customList.forEach(function (entry) {
                if (entry && Array.isArray(entry.urls) && entry.urls[0]) {
                    result.push(entry.urls[0]);
                }
            });
            if (pool) {
                for (var round = 0; round < 4; round++) {
                    for (var s = 0; s < ANIME_BG_SHOWS.length; s++) {
                        var arr = pool[ANIME_BG_SHOWS[s].key];
                        if (arr && arr[round]) {
                            result.push(arr[round]);
                        }
                    }
                }
            }
            return result;
        }
        // Конкретное аниме
        if (pool && Array.isArray(pool[pack]) && pool[pack].length) {
            return pool[pack].slice();
        }
        return [MAOMAO_WINTER_BG_URL];
    }

    function ensureBgStage() {
        if (bgStageEl) return;
        bgStageEl = document.createElement('div');
        bgStageEl.id = 'lampa-suite-bg-stage';

        bgLayerA = document.createElement('div');
        bgLayerA.className = 'lampa-suite-bg-layer';
        bgLayerB = document.createElement('div');
        bgLayerB.className = 'lampa-suite-bg-layer';

        bgVignetteEl = document.createElement('div');
        bgVignetteEl.id = 'lampa-suite-bg-vignette';

        bgBokehEl = document.createElement('div');
        bgBokehEl.id = 'lampa-suite-bg-bokeh';

        bgStageEl.appendChild(bgLayerA);
        bgStageEl.appendChild(bgLayerB);
        bgStageEl.appendChild(bgVignetteEl);
        bgStageEl.appendChild(bgBokehEl);

        if (document.body.firstChild) {
            document.body.insertBefore(bgStageEl, document.body.firstChild);
        } else {
            document.body.appendChild(bgStageEl);
        }

        bgSnowEl = document.createElement('div');
        bgSnowEl.id = 'lampa-suite-snow';
        document.body.appendChild(bgSnowEl);
        rebuildSeasonParticles();
    }

    function applyBgVignette() {
        if (!bgVignetteEl) return;
        var dim = getSetting('suite_bg_dim') || 'mid';
        if (dim === 'light') {
            bgVignetteEl.style.background = 'linear-gradient(90deg, rgba(7,16,17,0.68) 0%, rgba(7,16,17,0.32) 52%, rgba(7,16,17,0.10) 100%), linear-gradient(180deg, rgba(7,16,17,0.18) 0%, rgba(7,16,17,0.22) 50%, rgba(7,16,17,0.66) 100%)';
        } else if (dim === 'strong') {
            bgVignetteEl.style.background = 'linear-gradient(90deg, rgba(7,16,17,0.92) 0%, rgba(7,16,17,0.72) 54%, rgba(7,16,17,0.48) 100%), linear-gradient(180deg, rgba(7,16,17,0.46) 0%, rgba(7,16,17,0.58) 50%, rgba(7,16,17,0.92) 100%)';
        } else {
            bgVignetteEl.style.background = 'linear-gradient(90deg, rgba(7,16,17,0.82) 0%, rgba(7,16,17,0.48) 52%, rgba(7,16,17,0.22) 100%), linear-gradient(180deg, rgba(7,16,17,0.28) 0%, rgba(7,16,17,0.38) 50%, rgba(7,16,17,0.82) 100%)';
        }
    }

    function showBgUrl(url) {
        if (!url || !bgLayerA || !bgLayerB) return;
        var img = new Image();
        img.onload = function () {
            var nextLayer = bgActiveLayer === 0 ? bgLayerB : bgLayerA;
            var curLayer = bgActiveLayer === 0 ? bgLayerA : bgLayerB;
            nextLayer.style.backgroundImage = 'url("' + url + '")';
            nextLayer.classList.add('active');
            curLayer.classList.remove('active');
            bgActiveLayer = bgActiveLayer === 0 ? 1 : 0;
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
        if (!bgPlaylist.length) {
            var pool = getCachedBgPool();
            bgPlaylist = buildBgPlaylist(pool);
        }
        if (!bgPlaylist.length) return;
        bgPlaylistIdx = (bgPlaylistIdx + 1) % bgPlaylist.length;
        showBgUrl(bgPlaylist[bgPlaylistIdx]);
        if (showToast) {
            notify('🖼️ Фон обновлён (' + (bgPlaylistIdx + 1) + '/' + bgPlaylist.length + ')');
        }
    }

    function syncAnimeBackground() {
        if (!bgEngineReady) return;
        ensureBgStage();
        applyBgVignette();

        var pack = getSetting('suite_bg_pack') || 'all_winter';
        var turboOn = !!getSetting('suite_turbo_mode');
        var snowOn = !turboOn && resolveSeasonFx() !== 'off' && !getSetting('suite_reduce_motion') && pack !== 'off';
        rebuildSeasonParticles();
        if (bgSnowEl) bgSnowEl.style.display = snowOn ? 'block' : 'none';
        if (bgBokehEl) bgBokehEl.style.display = snowOn ? 'block' : 'none';

        if (bgRotateTimer) {
            clearInterval(bgRotateTimer);
            bgRotateTimer = null;
        }

        updateBgPauseState();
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
                if (bgPlaylist.length && bgPlaylistIdx === 0) {
                    showBgUrl(bgPlaylist[0]);
                }
            });
        }

        var sec = parseInt(getSetting('suite_bg_interval'), 10);
        if (isNaN(sec)) sec = 45;
        if (sec > 0 && !turboOn) {
            bgRotateTimer = setInterval(function () {
                if (getSetting('suite_turbo_mode') || document.body.classList.contains('lampa-suite-bg-paused')) return;
                if (bgPlaylist.length > 1) {
                    rotateAnimeBackgroundNow(false);
                }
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
            Lampa.Player.listener.follow('start', updateBgPauseState);
            Lampa.Player.listener.follow('destroy', function () {
                setTimeout(updateBgPauseState, 250);
            });
        }
    }

    function updateTurboIconState() {
        var on = !!getSetting('suite_turbo_mode');
        if (document.body) {
            document.body.classList.toggle('lampa-suite-turbo', on);
        }
        $('.lampa-suite-turbo-btn').toggleClass('active', on);
    }

    function toggleTurboMode() {
        var next = !getSetting('suite_turbo_mode');
        Lampa.Storage.set('suite_turbo_mode', next);
        applyStyles();
        updateTurboIconState();
        if (next) {
            runVidaaRamBoost(false);
            notify('🚀 Турбо-режим ВКЛ — быстрый отклик, стоп частиц и фоновых запросов, RAM очищен');
        } else {
            notify('✨ Турбо-режим ВЫКЛ — стандартные эффекты возвращены');
        }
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
        updateTurboIconState();
        applySkinBranding();
        applyDimmer();
        applyFpsCounter();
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
            if (!groupMap[col.group]) {
                groupMap[col.group] = [];
                groups.push(col.group);
            }
            groupMap[col.group].push(col);
        });

        var items = [
            { title: '🎲 Кино-рулетка и Игры (Психолог, Баттл, Тиндер, Квиз)', subtitle: 'Быстрый выбор фильма и игра по кадрам', special: 'games' },
            { title: '🚀 Пульс 24ч — Взлёт дня', subtitle: 'Свежие прорывы последних суток', special: 'pulse' },
            { title: '📰 Еженедельный ИИ-Дайджест премьер', subtitle: 'Что смотреть в эти выходные', special: 'digest' },
            { title: '🤖 Мои ИИ-витрины (генератор одной фразой)', subtitle: 'Сохранённые полки по вашему описанию', special: 'ai_showcases' },
            { title: '🖼️ Витрина дня (Hero-слайдер)', subtitle: 'Топ-5 хитов дня в кинотеатральном стиле', special: 'hero' },
            { title: '🔎 Быстрый поиск (чипы + история TMDB)', subtitle: 'Найдите любой фильм, включая Просмотрено', special: 'quick_search' },
            { title: '🤖 ИИ-Советник (Gemini AI — спроси что посмотреть)', subtitle: 'Свободный запрос своими словами → 5 точных рекомендаций', special: 'ai_advisor' },
            { title: '🔍 ИИ-Поиск по сюжету / воспоминанию', subtitle: 'Опиши сцену — ИИ найдёт название и откроет карточку', special: 'ai_plot' },
            { title: '🧠 Кино-психолог (4 вопроса → 3 попадания)', subtitle: 'Интерактивный подбор под твоё состояние прямо сейчас', special: 'psychologist' },
            { title: '🎭 Гид по Мультивселенным и Хронологии', subtitle: 'Fate, Monogatari, JoJo, Marvel, Звёздные войны, LOTR', special: 'multiverse' },
            { title: '🌍 Кино-Карта Мира (по регионам)', subtitle: 'Азия, Европа, Латинская Америка, Океания', special: 'worldmap' },
            { title: '✨ Потому что вы смотрели... (Персонально)', subtitle: 'Умная лента по вашей истории просмотров', special: 'because' },
            { title: '🌸 Сезонный трекер Аниме (Зима / Весна / Лето / Осень)', subtitle: 'Выбор аниме по конкретному сезону и году', special: 'anime_season' },
            { title: '🗓️ Календарь кинопремьер (с обратным отсчётом)', subtitle: 'Громкие релизы ближайших 30 дней', special: 'premieres' },
            { title: '🎭 Подбор по настроению (Mood Picker)', subtitle: 'Живые сценарии на вечер', special: 'mood' },
            { title: '🛠️ Конструктор своей подборки', subtitle: 'Страна + Жанр + Рейтинг + Сортировка', special: 'builder' },
            { title: '📂 Мои папки', subtitle: 'С друзьями, На выходные, Пересмотреть, Жду', special: 'folders' },
            { title: '📅 Календарь выхода серий', subtitle: 'Ближайшие эпизоды из Избранного', special: 'calendar' }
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
                if (selected.special === 'games') {
                    openGamesHub();
                    return;
                }
                if (selected.special === 'pulse') { openPulse24hMenu(); return; }
                if (selected.special === 'digest') { openWeeklyAiDigest(); return; }
                if (selected.special === 'ai_showcases') { openSavedAiShowcases(); return; }
                if (selected.special === 'hero') { openHeroShowcaseModal(); return; }
                if (selected.special === 'quick_search') {
                    openQuickSearchChips();
                    return;
                }
                if (selected.special === 'ai_advisor') {
                    openAiAdvisor();
                    return;
                }
                if (selected.special === 'ai_plot') {
                    openAiPlotFinder();
                    return;
                }
                if (selected.special === 'psychologist') {
                    openCinemaPsychologist();
                    return;
                }
                if (selected.special === 'multiverse') {
                    openMultiverseGuides();
                    return;
                }
                if (selected.special === 'worldmap') {
                    openWorldCinemaMap();
                    return;
                }
                if (selected.special === 'because') {
                    openBecauseYouWatched();
                    return;
                }
                if (selected.special === 'anime_season') {
                    openAnimeSeasonTracker();
                    return;
                }
                if (selected.special === 'premieres') {
                    openPremiereCalendar();
                    return;
                }
                if (selected.special === 'mood') {
                    openMoodPicker();
                    return;
                }
                if (selected.special === 'builder') {
                    openCustomBuilder();
                    return;
                }
                if (selected.special === 'folders') {
                    openMyFoldersMenu();
                    return;
                }
                if (selected.special === 'calendar') {
                    openSeriesCalendar(false);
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

        resolveUrlWithKeywords(mode.url, mode.kwTerms, function (resolvedUrl) {
            fetchTmdb(
                resolvedUrl,
                randomPage,
                function (data) {
                    var results = filterOutBlacklisted((data && data.results) ? data.results : []);
                    if (!results.length) {
                        fetchTmdb(
                            resolvedUrl,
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
        });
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

    // --- СЛЕПОЙ ВЫБОР (BLIND DATE — БЕСКОНЕЧНЫЙ ПУЛ БЕЗ ПОВТОРОВ) ---
    function openBlindDate() {
        var sorts = ['popularity.desc', 'vote_count.desc', 'vote_average.desc'];
        var list = [];
        var usedPages = {};

        function loadBatch(cb) {
            notify('🙈 Подбираем новую пачку фильмов вслепую...');
            var sort = sorts[Math.floor(Math.random() * sorts.length)];
            var page = Math.floor(Math.random() * 35) + 1;
            var key = sort + ':' + page;
            var guard = 0;
            while (usedPages[key] && guard < 10) {
                page = Math.floor(Math.random() * 35) + 1;
                key = sort + ':' + page;
                guard++;
            }
            usedPages[key] = true;
            var seenMap = getGameSeenMap();
            fetchTmdb(
                'discover/movie?vote_average.gte=6.8&vote_count.gte=250&sort_by=' + sort,
                page,
                function (data) {
                    var raw = filterOutBlacklisted((data && data.results) ? data.results : []).filter(function (m) {
                        return m && m.id && m.overview && m.overview.length > 30;
                    });
                    var fresh = raw.filter(function (m) { return !seenMap[String(m.id)]; });
                    var picked = fresh.length >= 3 ? fresh : raw;
                    shuffleArray(picked);
                    list = picked;
                    if (!list.length) {
                        notify('Не удалось подобрать фильм, попробуйте снова');
                        return;
                    }
                    cb(0);
                },
                function () {
                    notify('Ошибка подключения к TMDB');
                }
            );
        }

        function showCandidate(idx) {
            if (idx >= list.length) {
                loadBatch(showCandidate);
                return;
            }
            var m = list[idx];
            markGameSeenId(m.id);
            var year = (m.release_date || '').slice(0, 4) || '????';
            var rating = m.vote_average ? m.vote_average.toFixed(1) : '?';
            var shortDesc = m.overview.length > 160 ? m.overview.slice(0, 157) + '...' : m.overview;

            Lampa.Select.show({
                title: '🙈 Слепой выбор (★ ' + rating + ' • ' + year + ')',
                items: [
                    { title: '📖 Описание (без названия):', subtitle: shortDesc, noop: true },
                    { title: '🎁 Раскрыть и открыть фильм!', action: 'open' },
                    { title: '🔄 Показать другой вариант', action: 'next' },
                    { title: '🚪 Выйти', action: 'exit' }
                ],
                onSelect: function (sel) {
                    if (sel.action === 'open') {
                        bumpStat('blind');
                        notify('🎁 Это оказался: ' + (m.title || m.name));
                        openCardDirectly(m, 'movie');
                    } else if (sel.action === 'next') {
                        showCandidate(idx + 1);
                    } else if (sel.action === 'exit') {
                        Lampa.Controller.toggle('content');
                    } else {
                        showCandidate(idx);
                    }
                },
                onBack: function () {
                    Lampa.Controller.toggle('content');
                }
            });
        }

        loadBatch(showCandidate);
    }

    // --- ВЫБИРАЕМ ВДВОЁМ (КИНО-ТИНДЕР — БЕСКОНЕЧНЫЕ РАУНДЫ БЕЗ ПОВТОРОВ) ---
    function openMovieTinder() {
        var sorts = ['popularity.desc', 'vote_count.desc', 'vote_average.desc'];
        var allLiked = [];

        function startRound() {
            notify('💘 Загружаем свежие 8 фильмов...');
            var sort = sorts[Math.floor(Math.random() * sorts.length)];
            var page = Math.floor(Math.random() * 35) + 1;
            var seenMap = getGameSeenMap();

            fetchTmdb(
                'discover/movie?vote_average.gte=6.6&vote_count.gte=250&sort_by=' + sort,
                page,
                function (data) {
                    var raw = filterOutBlacklisted((data && data.results) ? data.results : []);
                    var fresh = raw.filter(function (m) { return m && m.id && !seenMap[String(m.id)]; });
                    var src = fresh.length >= 8 ? fresh : raw;
                    if (src.length < 4) {
                        notify('Мало фильмов для раунда, попробуйте ещё раз');
                        return;
                    }
                    shuffleArray(src);
                    var deck = src.slice(0, 8);
                    var liked = [];

                    function nextCard(i) {
                        if (i >= deck.length) {
                            bumpStat('tinder');
                            var items = [
                                { title: '🔁 Ещё 8 фильмов (продолжить без повторов)', act: 'more' }
                            ];
                            var showList = liked.length ? liked : allLiked;
                            showList.forEach(function (m) {
                                var yr = (m.release_date || '').slice(0, 4);
                                items.push({
                                    title: '❤️ ' + (m.title || m.name) + (yr ? ' (' + yr + ')' : ''),
                                    subtitle: '★ ' + (m.vote_average ? m.vote_average.toFixed(1) : '?') + ' — ' + (m.overview || '').slice(0, 80),
                                    movie: m
                                });
                            });
                            Lampa.Select.show({
                                title: '💘 Совпадений: ' + showList.length,
                                items: items,
                                onSelect: function (sel) {
                                    if (sel.act === 'more') startRound();
                                    else openCardDirectly(sel.movie, 'movie');
                                },
                                onBack: function () {
                                    Lampa.Controller.toggle('content');
                                }
                            });
                            return;
                        }

                        var m = deck[i];
                        markGameSeenId(m.id);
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
                                    allLiked.push(m);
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

        startRound();
    }

    // --- КИНО-БАТТЛ (ТУРНИР НА ВЫБЫВАНИЕ 8 ФИЛЬМОВ БЕЗ ПОВТОРОВ) ---
    function openMovieBattle() {
        notify('🏆 Формируем свежую турнирную сетку (8 фильмов)...');
        var sorts = ['popularity.desc', 'vote_count.desc', 'vote_average.desc'];
        var sort = sorts[Math.floor(Math.random() * sorts.length)];
        var page = Math.floor(Math.random() * 35) + 1;
        var seenMap = getGameSeenMap();

        fetchTmdb(
            'discover/movie?vote_average.gte=6.8&vote_count.gte=300&sort_by=' + sort,
            page,
            function (data) {
                var raw = filterOutBlacklisted((data && data.results) ? data.results : []);
                var fresh = raw.filter(function (m) { return m && m.id && !seenMap[String(m.id)]; });
                var src = fresh.length >= 8 ? fresh : raw;
                if (src.length < 8) {
                    notify('Недостаточно фильмов для турнира');
                    return;
                }
                shuffleArray(src);
                var currentRound = src.slice(0, 8);
                currentRound.forEach(function (m) { markGameSeenId(m.id); });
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
            title: '🎲 Рулетка и Игры',
            items: [
                { title: '🎯 Угадай фильм / аниме по 1 кадру (4K-игра)', subtitle: '15 сек таймер, комбо и таблица рекордов', act: 'quiz' },
                { title: '🧠 Кино-психолог (4 вопроса → 3 попадания)', subtitle: 'Угадаю, что ты хочешь посмотреть прямо сейчас', act: 'psychologist' },
                { title: '🌟 Фильм дня', subtitle: 'Ежедневная топовая рекомендация', act: 'day' },
                { title: '🎲 Кино-рулетка (по жанрам и Избранному)', subtitle: 'Мгновенный случайный фильм', act: 'roulette' },
                { title: '🏆 Кино-Баттл (Турнир 8 фильмов)', subtitle: 'Сетка 1-на-1 до чемпиона вечера', act: 'battle' },
                { title: '💘 Выбираем вдвоём (Кино-Тиндер)', subtitle: '8 карточек «👍 Да / 👎 Мимо»', act: 'tinder' },
                { title: '🙈 Слепой выбор (Blind Date)', subtitle: 'Выбор по описанию без названия и постера', act: 'blind' }
            ],
            onSelect: function (sel) {
                if (sel.act === 'quiz') openFrameQuizMenu();
                else if (sel.act === 'psychologist') openCinemaPsychologist();
                else if (sel.act === 'day') openMovieOfTheDay();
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

    function buildTypeLockedSimilar(movie) {
        var info = detectMovieCategory(movie);
        var media = info.isTv ? 'tv' : 'movie';
        var params = ['sort_by=popularity.desc'];
        var label = 'Похожие фильмы';

        if (info.isAnime) {
            label = 'Похожее аниме';
            params.push('with_origin_country=JP');
            params.push('with_genres=' + (info.subGenres.length ? '16,' + info.subGenres.join('|') : '16'));
            params.push('vote_count.gte=25');
        } else if (info.isDorama) {
            label = 'Похожие дорамы';
            var dCountry = 'KR';
            if (info.countries.indexOf('CN') !== -1 || info.origLang === 'zh') dCountry = 'CN';
            else if (info.countries.indexOf('JP') !== -1 || info.origLang === 'ja') dCountry = 'JP';
            params.push('with_origin_country=' + dCountry);
            params.push('without_genres=16');
            if (info.subGenres.length) params.push('with_genres=' + info.subGenres.join('|'));
            params.push('vote_count.gte=15');
        } else if (info.isTv) {
            label = 'Похожие сериалы';
            if (!info.hasAnim) params.push('without_genres=16');
            else params.push('with_genres=16');
            if (info.subGenres.length) params.push('with_genres=' + info.subGenres.join('|'));
            params.push('vote_count.gte=50');
        } else {
            label = 'Похожие фильмы';
            if (!info.hasAnim) params.push('without_genres=16');
            else params.push('with_genres=16');
            if (info.subGenres.length) params.push('with_genres=' + info.subGenres.join('|'));
            params.push('vote_count.gte=100');
        }

        return {
            title: label + ': ' + (movie.title || movie.name || ''),
            subtitle: label + ' по жанрам и типу',
            url: 'discover/' + media + '?' + params.join('&')
        };
    }

    function openMovieCompass(movie, isTv) {
        var realIsTv = !!(movie.first_air_date || movie.number_of_seasons || isTv);
        var sim = buildTypeLockedSimilar(movie);
        var items = [];
        if (movie.belongs_to_collection && movie.belongs_to_collection.id) {
            items.push({
                title: '🎬 Все части франшизы («Киномарафон»)',
                subtitle: movie.belongs_to_collection.name,
                act: 'franchise'
            });
        }
        items.push({
            title: '🎯 ' + sim.subtitle,
            subtitle: 'Строго в той же категории (Аниме / Дорама / Сериал / Фильм)',
            act: 'recs'
        });
        items.push({
            title: '🎥 Лучшее от режиссёра / создателя',
            subtitle: 'Все работы автора по рейтингу',
            act: 'director'
        });

        if (Array.isArray(movie.production_companies) && movie.production_companies.length) {
            var mainStudio = movie.production_companies[0];
            if (mainStudio && mainStudio.id && mainStudio.name) {
                items.push({
                    title: '🏢 Все работы студии: ' + mainStudio.name,
                    subtitle: 'Лучшие фильмы / аниме / сериалы этой студии',
                    act: 'studio',
                    studio: mainStudio
                });
            }
        }

        Lampa.Select.show({
            title: '🧭 Кино-компас',
            items: items,
            onSelect: function (sel) {
                if (sel.act === 'franchise') {
                    openFranchiseCollection(movie.belongs_to_collection.id, movie.belongs_to_collection.name);
                } else if (sel.act === 'recs') {
                    Lampa.Activity.push({
                        url: sim.url,
                        title: sim.title,
                        component: 'category_full',
                        source: 'tmdb',
                        card_type: true,
                        page: 1
                    });
                } else if (sel.act === 'studio' && sel.studio) {
                    var stMedia = realIsTv ? 'tv' : 'movie';
                    Lampa.Activity.push({
                        url: 'discover/' + stMedia + '?with_companies=' + sel.studio.id + '&sort_by=vote_average.desc&vote_count.gte=20',
                        title: '🏢 Студия: ' + sel.studio.name,
                        component: 'category_full',
                        source: 'tmdb',
                        card_type: true,
                        page: 1
                    });
                } else if (sel.act === 'director') {
                    fetchTmdb(
                        (realIsTv ? 'tv/' : 'movie/') + movie.id + '/credits',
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
        var isAnime = detectMovieCategory(movie).isAnime;
        var title = movie.title || movie.name || 'Без названия';
        var blText = isBlacklisted(movie.id) ? '✅ Убрать из Чёрного списка' : '🚫 В Чёрный список (Не предлагать)';
        var bgBtnText = isCustomBgShow(movie.id) ? '🖼️ Убрать из моих обоев' : '🖼️ Добавить в мои обои (4 HD-кадра)';
        var existingNote = getNotes()[movie.id] || '';
        var rawDescr = String(movie.overview || '');

        var suiteItems = [
            { title: '🤖 Спросить ИИ об этом фильме (без спойлеров)', subtitle: 'Главная фишка, кому зайдёт, вердикт Gemini AI', act: 'ai_review' }
        ];
        if (needsRussianTranslation(rawDescr)) {
            suiteItems.push({
                title: '🌐 Перевести описание на русский (ИИ)',
                subtitle: 'Кэшируется локально на ТВ',
                act: 'translate'
            });
        }
        if (isTv) {
            suiteItems.push({
                title: '📖 Пересказ до твоей серии (ИИ — 0% спойлеров вперёд)',
                subtitle: 'Учитывает твой прогресс из «Смотрю»',
                act: 'ai_recap'
            });
        }
        suiteItems.push({ title: '📌 Статус (Смотрю / Просмотрено / Не интересно / Озвучка)', subtitle: 'Управление видимостью в каталогах', act: 'status' });
        suiteItems.push({ title: bgBtnText, subtitle: 'Добавить/убрать из ротации фонов на ТВ', act: 'custom_bg' });
        if (isAnime || isTv) {
            suiteItems.push({ title: '🧭 Связи аниме (AniList: Приквел / Сиквел / OVA)', subtitle: 'Мгновенный переход в TMDB-карточку', act: 'al_relations' });
        }
        if (isAnime) {
            suiteItems.push({ title: '✂️ Гид без филлеров', subtitle: 'Канон / филлер по сериям и аркам', act: 'fillers' });
        }
        suiteItems.push({ title: '🏆 Награды и номинации', subtitle: 'Оскар, Канны, Эмми, Anime Awards', act: 'awards' });
        suiteItems.push({ title: '🎧 Саундтреки (OST) и композитор', subtitle: 'Главная тема, опенинг/эндинг и автор музыки', act: 'ost' });
        suiteItems.push({
            title: '🧩 Объяснить концовку (ИИ — СПОЙЛЕРЫ!)',
            subtitle: 'Разбор смысла финала после просмотра',
            act: 'ai_ending'
        });
        suiteItems.push({ title: '🧭 Кино-компас (Франшиза, Студия, Режиссёр, Похожие)', act: 'compass' });
        suiteItems.push({ title: '📂 Добавить / убрать в Мои папки', act: 'folders' });
        suiteItems.push({ title: '📝 Личная заметка', subtitle: existingNote ? 'Текущая: ' + existingNote : 'Добавить пометку к фильму', act: 'note' });
        suiteItems.push({ title: blText, act: 'blacklist' });
        suiteItems.push({ title: '📱 QR-код для телефона', subtitle: 'Открыть на телефоне или скинуть другу', act: 'qr' });

        Lampa.Select.show({
            title: '⚡ Lampa Suite — ' + title,
            items: suiteItems,
            onSelect: function (sel) {
                if (sel.act === 'status') {
                    openMovieStatusMenu(movie, render);
                } else if (sel.act === 'translate') {
                    translateCardOverview(movie, render, false);
                } else if (sel.act === 'custom_bg') {
                    toggleCustomBgShow(movie);
                } else if (sel.act === 'al_relations') {
                    openAnimeRelationsMenu(movie);
                } else if (sel.act === 'fillers') {
                    openFillerGuideModal(movie);
                } else if (sel.act === 'awards') {
                    openCardAwardsModal(movie);
                } else if (sel.act === 'ost') {
                    openCardOstModal(movie);
                } else if (sel.act === 'ai_review') {
                    openAiCardReview(movie);
                } else if (sel.act === 'ai_recap') {
                    openAiSeasonRecap(movie);
                } else if (sel.act === 'ai_ending') {
                    openAiEndingExplainer(movie);
                } else if (sel.act === 'compass') {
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

        var libItem = getLibraryItem(movie.id);
        if (libItem && libItem.status) {
            if (libItem.status === 'watching') badges.push('<span class="lampa-suite-badge lampa-suite-badge--status">▶ Смотрю</span>');
            else if (libItem.status === 'watched') badges.push('<span class="lampa-suite-badge lampa-suite-badge--digital">✓ Просмотрено</span>');
            else if (libItem.status === 'ignored') badges.push('<span class="lampa-suite-badge lampa-suite-badge--cinema">🚫 Скрыто</span>');
        }
        if (libItem && libItem.media === 'tv') {
            var epProgCard = formatEpisodeProgress(libItem);
            if (epProgCard) {
                badges.push('<span class="lampa-suite-badge lampa-suite-badge--time">📺 ' + epProgCard + '</span>');
            }
        }
        if (libItem && libItem.voice) {
            badges.push('<span class="lampa-suite-badge lampa-suite-badge--voice">🎙 ' + libItem.voice + '</span>');
        }

        var note = getNotes()[movie.id];
        if (note) {
            badges.push('<span class="lampa-suite-badge lampa-suite-badge--note">📝 ' + note + '</span>');
        }

        // Мгновенный бейдж наград (из локальной базы хитов + кэша ИИ)
        var awBadge = getCachedAwardBadge(movie.id);
        if (awBadge) {
            badges.push('<span class="lampa-suite-badge lampa-suite-badge--award">' + awBadge + '</span>');
        }

        // Оракул онгоингов: «Целиком через N дн.»
        var oracleText = computeOngoingOracle(movie);
        if (oracleText) {
            badges.push('<span class="lampa-suite-badge lampa-suite-badge--oracle">⏳ ' + oracleText + '</span>');
        }

        // Экспресс-вердикт «Стоит ли смотреть?»
        if (getSetting('suite_card_verdict')) {
            var vText = buildExpressVerdict(movie);
            if (vText) {
                badges.push('<div class="lampa-suite-badge lampa-suite-badge--verdict">' + vText + '</div>');
            }
        }

        // Дорожная карта сезонов: S1 (12) ✓ • S2 (12) ▶ • S3
        var roadmapHtml = buildSeasonRoadmapHtml(movie, libItem);

        if (!badges.length && !roadmapHtml) return;

        var barHtml = '<div class="lampa-suite-card-bar" style="margin-top: 0.6em; margin-bottom: 0.4em;">' + badges.join('') + roadmapHtml + '</div>';
        var target = render.find('.full-start-new__details, .full-start__details').first();
        if (target.length) {
            target.after(barHtml);
        }
    }

    function loadCardLogo(movie, render) {
        if (!getSetting('suite_show_logos') || !movie || !movie.id) return;
        var isTv = !!(movie.name && !movie.title);
        var cacheKey = (isTv ? 'tv_' : 'm_') + movie.id;

        function applyLogoUrl(imgUrl) {
            if (!imgUrl || !render || !render.length) return;
            var titleEl = render.find('.full-start-new__title, .full-start__title').first();
            if (titleEl.length && !titleEl.find('.lampa-suite-logo-img').length) {
                titleEl.html('<img class="lampa-suite-logo-img" src="' + imgUrl + '" alt="" />');
            }
        }

        if (cardLogoCache.hasOwnProperty(cacheKey)) {
            applyLogoUrl(cardLogoCache[cacheKey]);
            return;
        }

        var endpoint = (isTv ? 'tv/' : 'movie/') + movie.id + '/images?include_image_language=ru,en,null';

        fetchTmdb(endpoint, null, function (data) {
            var logos = (data && data.logos) ? data.logos : [];
            if (!logos.length) {
                cardLogoCache[cacheKey] = '';
                return;
            }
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
            if (!picked || !picked.file_path) {
                cardLogoCache[cacheKey] = '';
                return;
            }

            var imgUrl = Lampa.TMDB.image('t/p/w500' + picked.file_path);
            cardLogoCache[cacheKey] = imgUrl;
            applyLogoUrl(imgUrl);
        });
    }

    function openMovieTrailer(movie) {
        var isTv = !!(movie.first_air_date || movie.number_of_seasons || (movie.name && !movie.title));
        notify('🎬 Ищем трейлер...');
        fetchTmdb(
            (isTv ? 'tv/' : 'movie/') + movie.id + '/videos?include_video_language=ru,en',
            null,
            function (data) {
                var list = (data && data.results) ? data.results : [];
                var yt = list.filter(function (v) { return v.site === 'YouTube' && v.key; });
                if (!yt.length) {
                    notify('Трейлер не найден в TMDB');
                    return;
                }
                var picked = null;
                for (var i = 0; i < yt.length; i++) {
                    if (yt[i].type === 'Trailer' && yt[i].iso_639_1 === 'ru') { picked = yt[i]; break; }
                }
                if (!picked) {
                    for (var j = 0; j < yt.length; j++) {
                        if (yt[j].type === 'Trailer') { picked = yt[j]; break; }
                    }
                }
                if (!picked) picked = yt[0];

                var ytUrl = 'https://www.youtube.com/watch?v=' + picked.key;
                if (Lampa.Player && Lampa.Player.play) {
                    Lampa.Player.play({
                        url: ytUrl,
                        title: 'Трейлер: ' + (movie.title || movie.name || ''),
                        youtube: true
                    });
                } else {
                    window.open(ytUrl, '_blank');
                }
            },
            function () {
                notify('Ошибка загрузки трейлера');
            }
        );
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

    function openCardOstModal(movie) {
        var title = movie.title || movie.name || '';
        var yr = (movie.release_date || movie.first_air_date || '').slice(0, 4);
        var isTv = !!(movie.first_air_date || movie.number_of_seasons || (movie.name && !movie.title));
        notify('🎧 Ищем композитора и саундтреки...');

        fetchTmdb((isTv ? 'tv/' : 'movie/') + movie.id + '/credits', null, function (cred) {
            var crew = (cred && Array.isArray(cred.crew)) ? cred.crew : [];
            var composers = [];
            for (var i = 0; i < crew.length; i++) {
                var job = String(crew[i].job || '').toLowerCase();
                if (job.indexOf('music') !== -1 || job.indexOf('composer') !== -1) {
                    if (composers.indexOf(crew[i].name) === -1) composers.push(crew[i].name);
                }
            }
            var compText = composers.length ? ('Композитор (TMDB): ' + composers.slice(0, 4).join(', ')) : 'Композитор в TMDB не указан.';
            var hasKey = !!String(getSetting('suite_gemini_key') || '').trim();
            if (!hasKey) {
                showAiTextModal('🎧 OST: ' + title, compText + '\n\nПодключи Gemini API Key в настройках, чтобы видеть список ключевых треков, опенингов и эндингов.');
                return;
            }
            var prompt = 'Перечисли композитора и 4-6 самых известных саундтреков (для аниме/дорам обязательно опенинг и эндинг с исполнителями) для "' + title + '" (' + yr + '). Коротко, красиво, на русском, без markdown-звёздочек.';
            callGeminiAi(prompt, function (text) {
                showAiTextModal('🎧 OST: ' + title, compText + '\n\n' + text);
            }, function () {
                showAiTextModal('🎧 OST: ' + title, compText);
            });
        }, function () {
            notify('Не удалось загрузить OST из TMDB');
        });
    }

    function loadDigitalAndPostCreditBadges(movie, render) {
        if (!getSetting('suite_digital_badges') || !movie || !movie.id || !render || !render.length) return;
        var isTv = !!(movie.first_air_date || movie.number_of_seasons || (movie.name && !movie.title));
        if (isTv) return;

        function appendBadge(html) {
            if (!html) return;
            var bar = render.find('.lampa-suite-card-bar').first();
            if (bar.length) {
                bar.append(html);
            } else {
                var target = render.find('.full-start-new__details, .full-start__details').first();
                if (target.length) {
                    target.after('<div class="lampa-suite-card-bar" style="margin-top: 0.6em; margin-bottom: 0.4em;">' + html + '</div>');
                }
            }
        }

        if (cardDigitalCache.hasOwnProperty(movie.id)) {
            var cached = cardDigitalCache[movie.id];
            if (cached.digitalHtml) appendBadge(cached.digitalHtml);
            if (cached.postCredit) {
                postCreditCache[movie.id] = true;
                appendBadge('<span class="lampa-suite-badge lampa-suite-badge--postcredit">🎬 Сцена после титров</span>');
            }
            return;
        }

        var entry = { digitalHtml: '', postCredit: false };
        cardDigitalCache[movie.id] = entry;

        // 1. Детектор «Цифра (WEB-DL) / Экранка» по официальным датам релиза TMDB
        fetchTmdb('movie/' + movie.id + '/release_dates', null, function (rd) {
            var results = (rd && Array.isArray(rd.results)) ? rd.results : [];
            var bestDigital = '';
            var hasTheater = false;
            var today = getTodayIso();
            for (var i = 0; i < results.length; i++) {
                var arr = results[i] && Array.isArray(results[i].release_dates) ? results[i].release_dates : [];
                for (var j = 0; j < arr.length; j++) {
                    var dt = String(arr[j].release_date || '').slice(0, 10);
                    if (arr[j].type === 3) hasTheater = true;
                    if (arr[j].type === 4 && dt) {
                        if (!bestDigital || dt < bestDigital) bestDigital = dt;
                    }
                }
            }
            var htmlOut = '';
            if (bestDigital) {
                if (bestDigital <= today) {
                    htmlOut = '<span class="lampa-suite-badge lampa-suite-badge--digital">💿 В цифре (WEB-DL)</span>';
                } else {
                    htmlOut = '<span class="lampa-suite-badge lampa-suite-badge--cinema">🎥 В кино • Цифра с ' + bestDigital + '</span>';
                }
            } else if (hasTheater) {
                htmlOut = '<span class="lampa-suite-badge lampa-suite-badge--cinema">🎥 Пока только в кино</span>';
            }
            entry.digitalHtml = htmlOut;
            if (htmlOut) appendBadge(htmlOut);
        });

        // 2. Детектор сцен после титров
        fetchTmdb('movie/' + movie.id + '/keywords', null, function (kw) {
            var list = (kw && Array.isArray(kw.keywords)) ? kw.keywords : [];
            var hasPost = false;
            for (var i = 0; i < list.length; i++) {
                var id = list[i].id;
                var nm = String(list[i].name || '').toLowerCase();
                if (id === 179430 || id === 179431 || nm.indexOf('creditsstinger') !== -1) {
                    hasPost = true;
                    break;
                }
            }
            if (hasPost) {
                entry.postCredit = true;
                postCreditCache[movie.id] = true;
                appendBadge('<span class="lampa-suite-badge lampa-suite-badge--postcredit">🎬 Сцена после титров</span>');
            }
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

            // Бейджи + время окончания + заметка + статус + озвучка (мгновенно)
            renderCardBadges(movie, render);

            // Авто-перевод иностранных описаний (из кэша всегда мгновенно; через ИИ если включено)
            applyCachedOrAutoTranslation(movie, render);

            // Тяжёлые сетевые/canvas-украшения откладываем на 350 мс — карточка открывается без фризов
            setTimeout(function () {
                if (!render || !render.length || !document.body.contains(render[0])) return;
                loadDigitalAndPostCreditBadges(movie, render);
                loadCardLogo(movie, render);
                applyCardAmbilight(movie, render);
            }, 350);

            // Кнопки в карточке фильма
            var btnContainer = render.find('.full-start-new__buttons, .full-start__buttons').first();
            if (btnContainer.length) {
                if (!btnContainer.find('.lampa-suite-status-btn').length) {
                    var stBtn = $(
                        '<div class="full-start__button selector lampa-suite-status-btn">' +
                            '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
                                '<path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path>' +
                            '</svg>' +
                            '<span>Статус</span>' +
                        '</div>'
                    );
                    stBtn.on('hover:enter', function () {
                        openMovieStatusMenu(movie, render);
                    });
                    btnContainer.append(stBtn);
                }
                if (getSetting('suite_card_trailer') && !btnContainer.find('.lampa-suite-trailer-btn').length) {
                    var trBtn = $(
                        '<div class="full-start__button selector lampa-suite-trailer-btn">' +
                            '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
                                '<polygon points="5 3 19 12 5 21 5 3"></polygon>' +
                            '</svg>' +
                            '<span>Трейлер</span>' +
                        '</div>'
                    );
                    trBtn.on('hover:enter', function () {
                        openMovieTrailer(movie);
                    });
                    btnContainer.append(trBtn);
                }

                if (!btnContainer.find('.lampa-suite-ai-btn').length) {
                    var aiBtn = $(
                        '<div class="full-start__button selector lampa-suite-ai-btn">' +
                            '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
                                '<path d="M12 2l2.4 7.2L22 12l-7.6 2.8L12 22l-2.4-7.2L2 12l7.6-2.8z"></path>' +
                            '</svg>' +
                            '<span>ИИ-анализ</span>' +
                        '</div>'
                    );
                    aiBtn.on('hover:enter', function () {
                        openAiCardReview(movie);
                    });
                    btnContainer.append(aiBtn);
                }

                if (!btnContainer.find('.lampa-suite-card-btn').length) {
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
            notes: getNotes(),
            library: getLibraryMap(),
            searchHist: getSearchHistory(),
            customBgShows: getCustomBgShows(),
            aiShowcases: getSavedAiShowcases(),
            quizRecord: Lampa.Storage.get(STORAGE_QUIZ_RECORD, { bestScore: 0, bestCombo: 0, gamesPlayed: 0 })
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
                if (parsed.library && typeof parsed.library === 'object') saveLibraryMap(parsed.library);
                if (Array.isArray(parsed.searchHist)) Lampa.Storage.set(STORAGE_SEARCH_HIST, parsed.searchHist);
                if (Array.isArray(parsed.customBgShows)) Lampa.Storage.set(STORAGE_CUSTOM_BG_SHOWS, parsed.customBgShows);
                if (Array.isArray(parsed.aiShowcases)) Lampa.Storage.set(STORAGE_AI_SHOWCASES, parsed.aiShowcases);
                if (parsed.quizRecord && typeof parsed.quizRecord === 'object') Lampa.Storage.set(STORAGE_QUIZ_RECORD, parsed.quizRecord);
                applyStyles();
                syncMenuAndHeader();
                notify('✅ Бэкап Lampa Suite успешно импортирован!');
            } catch (e) {
                notify('❌ Ошибка JSON — проверьте формат бэкапа');
            }
        });
    }

    function openSkinSwitcher() {
        var current = getSetting('suite_full_skin');
        Lampa.Select.show({
            title: '🎨 Полная оболочка (Full Skin)',
            items: [
                { title: (current === 'tokyo_winter' ? '✅ ' : '') + '🎄 TOKYO+ NEW YEAR (Мао Мао Зима)', subtitle: 'Глубокий нефрит, бархатный алый, золото и снег', val: 'tokyo_winter' },
                { title: (current === 'tokyo_jade' ? '✅ ' : '') + '🌿 TOKYO+ JADE (Мао Мао Нефрит)', subtitle: 'Нефритовый обсидиан, изумруд и античное золото', val: 'tokyo_jade' },
                { title: (current === 'tokyo' ? '✅ ' : '') + '🌸 TOKYO+ Sakura (Аниме и Дорамы)', subtitle: 'Графит + сакурово-розовый акцент и плавающее меню', val: 'tokyo' },
                { title: (current === 'appletv' ? '✅ ' : '') + '🍎 Vision TV (Apple TV+)', subtitle: 'Скруглённый интерфейс без наездов и лагов', val: 'appletv' },
                { title: (current === 'netflix' ? '✅ ' : '') + '🔴 Cinema+ (Netflix Dark)', subtitle: 'Глубокий угольный стиль с красными акцентами', val: 'netflix' },
                { title: (current === 'cyber' ? '✅ ' : '') + '⚡ Neon OS (Киберпанк)', subtitle: 'Неоновые обводки, циан + фиолетовый', val: 'cyber' },
                { title: (current === 'gold' ? '✅ ' : '') + '🏆 Gold Cinema (IMAX Luxury)', subtitle: 'Обсидиановый чёрный и тёплое золото', val: 'gold' },
                { title: (current === 'ps5' ? '✅ ' : '') + '🎮 Console OS (PS5 Style)', subtitle: 'Воздушный стиль с бело-синим свечением', val: 'ps5' },
                { title: (current === 'off' ? '✅ ' : '') + '📦 Стандартная Lampa', subtitle: 'Отключить полную переделку оболочки', val: 'off' }
            ],
            onSelect: function (sel) {
                Lampa.Storage.set('suite_full_skin', sel.val);
                applyStyles();
                notify('🎨 Оболочка переключена: ' + sel.title.replace('✅ ', ''));
            },
            onBack: openQuickHub
        });
    }

    function openQuickHub() {
        var isOled = getSetting('suite_theme') === 'oled';
        var isZen = !!getSetting('suite_zen_mode');

        Lampa.Select.show({
            title: '⚡ Quick Hub — Lampa Suite v' + PLUGIN_VERSION,
            items: [
                { title: '📺 ТВ МОДС (IPTV)', subtitle: 'Запустить каналы из MODS\'s', act: 'mods_tv' },
                { title: '▶️ Смотрю', subtitle: 'Активный список + календарь на неделю', act: 'watching' },
                { title: '✅ Просмотрено', subtitle: 'Статистика и архив (скрыто из подборок)', act: 'watched' },
                { title: '🖼️ Витрина дня (Hero-слайдер)', subtitle: 'Топ-5 хитов дня в кинотеатральном формате', act: 'hero' },
                { title: '🚀 Пульс 24ч — Взлёт дня', subtitle: 'Прорывы последних суток (день vs неделя)', act: 'pulse' },
                { title: '🎯 Угадай по 1 кадру (4K-игра)', subtitle: 'Аниме / Фильмы / Сериалы / Дорамы с таймером', act: 'quiz' },
                { title: '📰 Еженедельный ИИ-Дайджест', subtitle: 'Свежие премьеры недели + разбор «что смотреть»', act: 'digest' },
                { title: '🤖 ИИ-Витрина одной фразой', subtitle: 'Создать и сохранить личную полку из 12 тайтлов', act: 'ai_showcase' },
                { title: '🧹 Очистка памяти ТВ (RAM Boost)', subtitle: 'Выгрузить скрытые экраны и подрезать кэш', act: 'ram_boost' },
                { title: getSetting('suite_turbo_mode') ? '🚀 Турбо-режим VIDAA: ВКЛ (нажмите, чтобы выкл)' : '🚀 Турбо-режим VIDAA: ВЫКЛ (ускорить без смены вида)', subtitle: 'Убирает анимации, частицы, фоновые запросы и чистит RAM', act: 'turbo' },
                { title: '📡 Тест сети и скорости (мс / Мбит/с)', subtitle: 'Пинг TMDB / AniList / Gemini / GitHub', act: 'speedtest' },
                { title: '🔎 Быстрый поиск (чипы + история TMDB)', subtitle: 'Найти фильм без долгого набора', act: 'quick_search' },
                { title: '🖼️ Сменить обои (7 аниме + мои)', subtitle: 'Мгновенно переключить на следующий кадр', act: 'bg_next' },
                { title: '🌟 Картинка видео (HDR+ / 4K Upscale)', subtitle: 'Контраст, сочность и SVG резкость', act: 'pic_preset' },
                { title: '🤖 ИИ-Советник (Спроси Gemini AI)', subtitle: 'Подбор фильмов/аниме по любому описанию', act: 'ai_adv' },
                { title: '🔍 ИИ-Поиск по сюжету', subtitle: 'Найти фильм или аниме по воспоминанию', act: 'ai_plot' },
                { title: '🎨 Сменить оболочку (TOKYO+ NEW YEAR / JADE / Vision)', subtitle: 'Полная переделка всего интерфейса', act: 'skin' },
                { title: '🌟 Фильм дня', subtitle: 'Топовая рекомендация на сегодня', act: 'day' },
                { title: '🎲 Кино-рулетка и Игры (Психолог, Баттл, Тиндер)', subtitle: 'Выбрать фильм на вечер', act: 'games' },
                { title: '🎬 Подборки (Аниме, Дорамы, Катастрофы, Страны)', subtitle: 'Каталоги с сортировкой', act: 'cols' },
                { title: '🌙 Таймер сна', subtitle: sleepTimerId ? 'Таймер активен' : 'Автостоп плеера', act: 'sleep' },
                { title: isOled ? '☀️ Тема: Вернуть стандартную' : '🖤 Тема: Включить чёрную (OLED)', act: 'oled' },
                { title: isZen ? '👁️ Zen-режим: Выключить' : '🧘 Zen-режим: Чистый экран', act: 'zen' },
                { title: '📂 Мои папки', subtitle: 'Ваши личные списки фильмов', act: 'folders' },
                { title: '📅 Календарь выхода серий', subtitle: 'Ближайшие эпизоды из Избранного', act: 'calendar' },
                { title: '🏅 Статистика и Ачивки', subtitle: 'Ваш киноманский ранг', act: 'stats' }
            ],
            onSelect: function (sel) {
                if (sel.act === 'mods_tv') openModsTvIptv();
                else if (sel.act === 'watching') openLibraryScreen('watching');
                else if (sel.act === 'watched') openLibraryScreen('watched');
                else if (sel.act === 'hero') openHeroShowcaseModal();
                else if (sel.act === 'pulse') openPulse24hMenu();
                else if (sel.act === 'quiz') openFrameQuizMenu();
                else if (sel.act === 'digest') openWeeklyAiDigest();
                else if (sel.act === 'ai_showcase') openSavedAiShowcases();
                else if (sel.act === 'ram_boost') runVidaaRamBoost(true);
                else if (sel.act === 'turbo') toggleTurboMode();
                else if (sel.act === 'speedtest') openNetworkSpeedTest();
                else if (sel.act === 'quick_search') openQuickSearchChips();
                else if (sel.act === 'bg_next') rotateAnimeBackgroundNow(true);
                else if (sel.act === 'pic_preset') openPlayerPictureMenu();
                else if (sel.act === 'ai_adv') openAiAdvisor();
                else if (sel.act === 'ai_plot') openAiPlotFinder();
                else if (sel.act === 'skin') openSkinSwitcher();
                else if (sel.act === 'day') openMovieOfTheDay();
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

                function buildReadySection(readyRows) {
                    self.build(readyRows);
                    if (getSetting('suite_hero_banner') && readyRows.length) {
                        var heroCandidates = [];
                        var seenHero = {};
                        for (var rIdx = 0; rIdx < readyRows.length && rIdx < 2; rIdx++) {
                            var rList = readyRows[rIdx] && Array.isArray(readyRows[rIdx].results) ? readyRows[rIdx].results : [];
                            for (var cIdx = 0; cIdx < rList.length; cIdx++) {
                                var cand = rList[cIdx];
                                if (!cand || cand.lampa_suite_more || !cand.id || !cand.backdrop_path || seenHero[cand.id]) continue;
                                seenHero[cand.id] = true;
                                heroCandidates.push(cand);
                            }
                        }
                        // Приоритет хитам с высоким рейтингом (чтобы не показывал 5.0 при наличии 8.0+)
                        heroCandidates.sort(function (a, b) {
                            var av = Number(a.vote_average) || 0;
                            var bv = Number(b.vote_average) || 0;
                            var aGood = av >= 6.8 ? 1 : 0;
                            var bGood = bv >= 6.8 ? 1 : 0;
                            if (aGood !== bGood) return bGood - aGood;
                            return bv - av;
                        });
                        var heroPool = heroCandidates.slice(0, 5);
                        if (heroPool.length) {
                            attachSectionHeroBanner(self, heroPool, cfg.title, cfg.media);
                        }
                    }
                    expandVisibleLineCards(self);
                    setTimeout(decorateMoreCards, 60);
                    setTimeout(function () {
                        expandVisibleLineCards(self);
                        decorateMoreCards();
                    }, 220);
                }

                var cachedSec = sectionRowsCache[cfg.id];
                if (cachedSec && (Date.now() - cachedSec.ts < 15 * 60000) && Array.isArray(cachedSec.rows) && cachedSec.rows.length) {
                    this.activity.loader(true);
                    setTimeout(function () {
                        self.activity.loader(false);
                        buildReadySection(cachedSec.rows);
                    }, 0);
                    return this.render();
                }

                this.activity.loader(true);
                var total = cfg.rows.length;
                var loaded = new Array(total);
                var finished = 0;

                cfg.rows.forEach(function (row, idx) {
                    var rowDone = false;
                    var rowTimer = setTimeout(function () {
                        if (!rowDone) {
                            rowDone = true;
                            checkDone();
                        }
                    }, 4500);

                    function handleRowResults(res, totalPages, resolvedUrl) {
                        if (rowDone) return;
                        rowDone = true;
                        clearTimeout(rowTimer);
                        if (res && res.length) {
                            var moreCard = {
                                id: 'suite_more_' + idx,
                                title: 'Ещё',
                                original_title: row.title,
                                lampa_suite_more: true,
                                lampa_suite_row: { title: row.title, media: row.media, url: resolvedUrl }
                            };
                            var rowResults = [moreCard].concat(res);

                            loaded[idx] = {
                                results: rowResults,
                                title: row.title,
                                url: resolvedUrl,
                                total_pages: totalPages || 1,
                                view: 7,
                                card_events: {
                                    onEnter: function (target, item) {
                                        if (item && item.lampa_suite_more && item.lampa_suite_row) {
                                            openSectionFilter(cfg.id, item.lampa_suite_row);
                                            return;
                                        }
                                        openCardDirectly(item, row.media);
                                    }
                                },
                                onMore: function () {
                                    openSectionFilter(cfg.id, { title: row.title, media: row.media, url: resolvedUrl });
                                }
                            };
                        }
                        checkDone();
                    }

                    resolveUrlWithKeywords(row.url, row.kwTerms, function (resolvedUrl) {
                        if (rowDone) return;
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

                function checkDone() {
                    finished++;
                    if (finished < total) return;

                    var readyRows = loaded.filter(function (item) { return !!item; });
                    self.activity.loader(false);

                    if (!readyRows.length) {
                        self.empty();
                        return;
                    }
                    sectionRowsCache[cfg.id] = { ts: Date.now(), rows: readyRows };
                    buildReadySection(readyRows);
                }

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
            // Вариант А (9 чистых пунктов вместе с Главной): Главная, ТВ МОДС, Фильмы, Сериалы, Аниме, Дорамы, Смотрю, Просмотрено, Подборки
            // 2 - ТВ МОДС (IPTV из подписки MODS's)
            addMenuBtn(
                menuList,
                'lampa_suite_mods_tv',
                'ТВ МОДС',
                '<rect x="2" y="4" width="20" height="14" rx="2"></rect><path d="M8 21h8"></path><path d="M12 18v3"></path><polygon points="10 8 15 11 10 14 10 8" fill="currentColor"></polygon>',
                openModsTvIptv
            );

            if (getSetting('suite_mod_collections')) {
                // 3 - Фильмы
                addMenuBtn(
                    menuList,
                    'lampa_suite_movies',
                    'Фильмы',
                    '<rect x="2" y="2" width="20" height="20" rx="2.18" ry="2.18"></rect><line x1="7" y1="2" x2="7" y2="22"></line><line x1="17" y1="2" x2="17" y2="22"></line><line x1="2" y1="12" x2="22" y2="12"></line><line x1="2" y1="7" x2="7" y2="7"></line><line x1="2" y1="17" x2="7" y2="17"></line><line x1="17" y1="17" x2="22" y2="17"></line><line x1="17" y1="7" x2="22" y2="7"></line>',
                    function () { openSuiteSection('movies'); }
                );
                // 4 - Сериалы
                addMenuBtn(
                    menuList,
                    'lampa_suite_tv',
                    'Сериалы',
                    '<rect x="2" y="7" width="20" height="15" rx="2" ry="2"></rect><polyline points="17 2 12 7 7 2"></polyline>',
                    function () { openSuiteSection('tv'); }
                );
                // 5 - Аниме
                addMenuBtn(
                    menuList,
                    'lampa_suite_anime',
                    'Аниме',
                    '<circle cx="12" cy="12" r="9"></circle><path d="M8 10h.01"></path><path d="M16 10h.01"></path><path d="M9 15c1.5 1.2 4.5 1.2 6 0"></path>',
                    function () { openSuiteSection('anime'); }
                );
                // 6 - Дорамы
                addMenuBtn(
                    menuList,
                    'lampa_suite_dorama',
                    'Дорамы',
                    '<path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>',
                    function () { openSuiteSection('dorama'); }
                );
            }

            // 7 - Новости (Пульс 24ч — Взлёт дня)
            addMenuBtn(
                menuList,
                'lampa_suite_news',
                'Новости',
                '<polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline>',
                openPulse24hMenu
            );

            // 8 - Игра (Угадай фильм / аниме по 1 кадру)
            addMenuBtn(
                menuList,
                'lampa_suite_quiz_btn',
                'Игра',
                '<circle cx="12" cy="12" r="10"></circle><circle cx="12" cy="12" r="6"></circle><circle cx="12" cy="12" r="2"></circle>',
                openFrameQuizMenu
            );

            // 9 - Смотрю (внутри также История и Продолжить просмотр)
            addMenuBtn(
                menuList,
                'lampa_suite_watching',
                'Смотрю',
                '<circle cx="12" cy="12" r="10"></circle><polygon points="10 8 16 12 10 16 10 8" fill="currentColor"></polygon>',
                function () { openLibraryScreen('watching'); }
            );

            // 8 - Просмотрено (внутри статистика и Скрытые)
            addMenuBtn(
                menuList,
                'lampa_suite_watched',
                'Просмотрено',
                '<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline>',
                function () { openLibraryScreen('watched'); }
            );

            // 9 - Подборки (внутри Рулетка, Конструктор, Игры, Папки, Календарь)
            if (getSetting('suite_mod_collections')) {
                addMenuBtn(
                    menuList,
                    'lampa_suite_collections',
                    'Подборки',
                    '<rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect>',
                    openCollectionsMenu
                );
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

            var aiHeadBtn = $(
                '<div class="head__action selector lampa-suite-head-btn lampa-suite-ai-head-btn" title="ИИ-поиск по смыслу и сюжету">' +
                    '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
                        '<path d="M12 2l2.4 7.2L22 12l-7.6 2.8L12 22l-2.4-7.2L2 12l7.6-2.8z"></path>' +
                    '</svg>' +
                '</div>'
            );
            aiHeadBtn.on('hover:enter', openAiSearchHub);

            var turboHeadBtn = $(
                '<div class="head__action selector lampa-suite-head-btn lampa-suite-turbo-btn" title="Турбо-режим VIDAA (Вкл/Выкл)">' +
                    '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
                        '<path d="M12 14l4-4"></path>' +
                        '<path d="M3.34 19a10 10 0 1 1 17.32 0"></path>' +
                    '</svg>' +
                '</div>'
            );
            turboHeadBtn.on('hover:enter click', toggleTurboMode);

            if (!getSetting('suite_clean_header')) {
                headActions.prepend(sleepBtn);
            }
            headActions.prepend(hubBtn);
            headActions.prepend(turboHeadBtn);
            headActions.prepend(aiHeadBtn);
            updateSleepIconState();
            updateTurboIconState();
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
    // НАСТРОЙКИ В LAMPA (6 ЛОГИЧНЫХ ПОДРАЗДЕЛОВ — БЕЗ БЕСКОНЕЧНОЙ ПРОКРУТКИ)
    // =========================================================================
    function addSettings() {
        if (!Lampa.SettingsApi || !Lampa.SettingsApi.addComponent) return;

        var SUB_UI = PLUGIN_ID + '_ui';
        var SUB_PLAYER = PLUGIN_ID + '_player';
        var SUB_CARDS = PLUGIN_ID + '_cards';
        var SUB_AI = PLUGIN_ID + '_ai';
        var SUB_MODULES = PLUGIN_ID + '_modules';
        var SUB_SYSTEM = PLUGIN_ID + '_system';

        // Регистрация шаблонов для всех 6 подразделов (устраняет Template [...] not found)
        var subPages = [SUB_UI, SUB_PLAYER, SUB_CARDS, SUB_AI, SUB_MODULES, SUB_SYSTEM];
        if (Lampa.Template && Lampa.Template.add) {
            subPages.forEach(function (sid) {
                Lampa.Template.add('settings_' + sid, '<div></div>');
            });
        }

        function openSubSettings(subId) {
            if (Lampa.Template && Lampa.Template.add) {
                Lampa.Template.add('settings_' + subId, '<div></div>');
            }
            if (Lampa.Settings && Lampa.Settings.create) {
                Lampa.Settings.create(subId, {
                    onBack: function () {
                        Lampa.Settings.create(PLUGIN_ID);
                    }
                });
            }
        }

        Lampa.SettingsApi.addComponent({
            component: PLUGIN_ID,
            name: 'Lampa Suite v' + PLUGIN_VERSION,
            icon: '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>'
        });

        // --- ГЛАВНОЕ МЕНЮ НАСТРОЕК (ТОЛЬКО 6 КАТЕГОРИЙ!) ---
        Lampa.SettingsApi.addParam({
            component: PLUGIN_ID,
            param: { name: 'suite_cat_ui', type: 'button' },
            field: { name: '🎨 Интерфейс и Оболочка', description: 'TOKYO+, темы, акценты, скругление, шрифт, диммер, Zen и меню' },
            onChange: function () { openSubSettings(SUB_UI); }
        });

        Lampa.SettingsApi.addParam({
            component: PLUGIN_ID,
            param: { name: 'suite_cat_player', type: 'button' },
            field: { name: '🎬 Плеер, Звук и Картинка', description: 'Скин плеера, пресеты видео, звук, автоскрытие, анти-зависание' },
            onChange: function () { openSubSettings(SUB_PLAYER); }
        });

        Lampa.SettingsApi.addParam({
            component: PLUGIN_ID,
            param: { name: 'suite_cat_cards', type: 'button' },
            field: { name: '🃏 Карточки и Каталог', description: 'Кнопки карточки, логотипы, бейджи онгоингов, светофор, антиспойлер' },
            onChange: function () { openSubSettings(SUB_CARDS); }
        });

        Lampa.SettingsApi.addParam({
            component: PLUGIN_ID,
            param: { name: 'suite_cat_ai', type: 'button' },
            field: { name: '🤖 ИИ (Gemini AI)', description: 'Ввод и проверка API-ключа, ИИ-поиск, подборка под вкус' },
            onChange: function () { openSubSettings(SUB_AI); }
        });

        Lampa.SettingsApi.addParam({
            component: PLUGIN_ID,
            param: { name: 'suite_cat_modules', type: 'button' },
            field: { name: '🎛️ Модули, Пульт и Звуки', description: 'Включение модулей, цветные кнопки пульта, эмбиент, скринсейвер, FPS' },
            onChange: function () { openSubSettings(SUB_MODULES); }
        });

        Lampa.SettingsApi.addParam({
            component: PLUGIN_ID,
            param: { name: 'suite_cat_system', type: 'button' },
            field: { name: '💾 Бэкап, Quick Hub и Сброс', description: 'Экспорт/импорт JSON, очистка чёрного списка, сброс настроек' },
            onChange: function () { openSubSettings(SUB_SYSTEM); }
        });

        // =====================================================================
        // 1. ПОДРАЗДЕЛ: ИНТЕРФЕЙС И ОБОЛОЧКА
        // =====================================================================
        Lampa.SettingsApi.addParam({
            component: SUB_UI,
            param: {
                name: 'suite_full_skin',
                type: 'select',
                values: {
                    tokyo_winter: '🎄 TOKYO+ NEW YEAR (Мао Мао Зима)',
                    tokyo_jade: '🌿 TOKYO+ JADE (Мао Мао Нефрит)',
                    tokyo: '🌸 TOKYO+ Sakura (Аниме и Дорамы)',
                    appletv: '🍎 Vision TV (Apple TV+)',
                    netflix: '🔴 Cinema+ (Netflix Dark)',
                    cyber: '⚡ Neon OS (Киберпанк)',
                    gold: '🏆 Gold Cinema (IMAX Luxury)',
                    ps5: '🎮 Console OS (PS5 Style)',
                    off: 'Стандартная Lampa'
                },
                default: DEFAULTS.suite_full_skin
            },
            field: { name: '🎨 Полная оболочка (Full Skin)', description: 'Полностью переписывает внешний вид Lampa под новую ОС' },
            onChange: applyStyles
        });

        Lampa.SettingsApi.addParam({
            component: SUB_UI,
            param: {
                name: 'suite_bg_pack',
                type: 'select',
                values: {
                    all_winter: '🎄 Микс: 7 аниме + Мао Мао (Зима)',
                    maomao_only: '🌿 Монолог фармацевта (Мао Мао)',
                    frieren: '❄️ Фрирен',
                    solo: '⚔️ Поднятие уровня в одиночку',
                    eminence: '🌑 Восхождение в тени',
                    sao: '🗡️ SAO (Мастера меча онлайн)',
                    deathnote: '📓 Тетрадь смерти',
                    naruto: '🍥 Наруто',
                    my_custom_wallpapers: '⭐ Только мои добавленные обои',
                    custom: '🔗 Свой URL обоев',
                    off: 'Без фоновых обоев'
                },
                default: DEFAULTS.suite_bg_pack
            },
            field: { name: '🖼️ Новогодние фоны (7 аниме)', description: 'Новогодний арт Мао Мао + по 4 HD-бэкдропа с TMDB для каждого аниме' },
            onChange: function () { bgPlaylistIdx = 0; applyStyles(); }
        });

        Lampa.SettingsApi.addParam({
            component: SUB_UI,
            param: {
                name: 'suite_bg_interval',
                type: 'select',
                values: { '30': 'Каждые 30 сек', '45': 'Каждые 45 сек', '90': 'Каждые 1.5 мин', '180': 'Каждые 3 мин', '0': 'Не менять автоматически' },
                default: DEFAULTS.suite_bg_interval
            },
            field: { name: '⏱️ Интервал смены фона', description: 'Как часто плавно переключать аниме-фон' },
            onChange: syncAnimeBackground
        });

        Lampa.SettingsApi.addParam({
            component: SUB_UI,
            param: {
                name: 'suite_bg_dim',
                type: 'select',
                values: { light: 'Лёгкое (фон ярче)', mid: 'Среднее (баланс)', strong: 'Сильное (максимум читаемости)' },
                default: DEFAULTS.suite_bg_dim
            },
            field: { name: '🌗 Затемнение фона', description: 'Асимметричная виньетка слева и снизу под карточки' },
            onChange: applyBgVignette
        });

        Lampa.SettingsApi.addParam({
            component: SUB_UI,
            param: {
                name: 'suite_season_fx',
                type: 'select',
                values: {
                    auto: '🔄 Авто по месяцу (Зима/Весна/Лето/Осень)',
                    winter: '❄️ Зима (снег + золото)',
                    spring: '🌸 Весна (лепестки сакуры)',
                    summer: '✨ Лето (золотые светлячки)',
                    autumn: '🍁 Осень (кленовые листья)',
                    off: 'Выключено'
                },
                default: DEFAULTS.suite_season_fx
            },
            field: { name: '🌸 Живые времена года (16 GPU-частиц)', description: 'Лёгкий эффект без box-shadow, ставится на паузу при видео' },
            onChange: syncAnimeBackground
        });

        Lampa.SettingsApi.addParam({
            component: SUB_UI,
            param: { name: 'suite_boot_intro', type: 'trigger', default: DEFAULTS.suite_boot_intro },
            field: { name: '🎇 Консольное интро TOKYO+ при старте', description: 'Короткая заставка 1.6 сек + вечерняя сводка «Смотрю»' }
        });

        Lampa.SettingsApi.addParam({
            component: SUB_UI,
            param: { name: 'suite_hero_banner', type: 'trigger', default: DEFAULTS.suite_hero_banner },
            field: { name: '🖼️ Hero-баннер вверху разделов', description: 'Крупный слайдер хитов над первой лентой в Фильмах/Аниме/Дорамах' }
        });

        Lampa.SettingsApi.addParam({
            component: SUB_UI,
            param: { name: 'suite_snowfall', type: 'trigger', default: DEFAULTS.suite_snowfall },
            field: { name: 'Включить сезонные частицы', description: 'Главный выключатель снега / сакуры / светлячков / листьев' },
            onChange: syncAnimeBackground
        });

        Lampa.SettingsApi.addParam({
            component: SUB_UI,
            param: { name: 'suite_bg_next_btn', type: 'button' },
            field: { name: '🔄 Сменить фон прямо сейчас', description: 'Переключает на следующий арт из выбранного набора' },
            onChange: function () { rotateAnimeBackgroundNow(true); }
        });

        Lampa.SettingsApi.addParam({
            component: SUB_UI,
            param: { name: 'suite_bg_custom_btn', type: 'button' },
            field: { name: '🔗 Задать свой URL обоев', description: 'Вставьте прямую ссылку на JPG/PNG картинку' },
            onChange: function () {
                if (!Lampa.Input || !Lampa.Input.edit) return;
                Lampa.Input.edit({
                    title: 'URL своих обоев (https://...)',
                    value: getSetting('suite_custom_bg_url') || '',
                    free: true,
                    nosave: true
                }, function (val) {
                    var clean = (val || '').trim();
                    if (!clean) return;
                    Lampa.Storage.set('suite_custom_bg_url', clean);
                    Lampa.Storage.set('suite_bg_pack', 'custom');
                    bgPlaylistIdx = 0;
                    applyStyles();
                    notify('🖼️ Свои обои установлены!');
                });
            }
        });

        Lampa.SettingsApi.addParam({
            component: SUB_UI,
            param: { name: 'suite_clean_header', type: 'trigger', default: DEFAULTS.suite_clean_header },
            field: { name: 'Чистая шапка (убрать 🔔, 👤, 🔄, 🌙)', description: 'Оставляет только ИИ, Quick Hub, Поиск, Настройки и часы' },
            onChange: function () { applyStyles(); syncMenuAndHeader(); }
        });

        Lampa.SettingsApi.addParam({
            component: SUB_UI,
            param: { name: 'suite_compact_cards', type: 'trigger', default: DEFAULTS.suite_compact_cards },
            field: { name: 'Компактные карточки (2 полных ряда)', description: 'Уменьшает карточки и отступы, чтобы 2 ряда влезали целиком' },
            onChange: applyStyles
        });

        Lampa.SettingsApi.addParam({
            component: SUB_UI,
            param: { name: 'suite_clean_menu', type: 'trigger', default: DEFAULTS.suite_clean_menu },
            field: { name: 'Чистое левое меню', description: 'Оставляет только Главную + пункты Lampa Suite' },
            onChange: applyStyles
        });

        Lampa.SettingsApi.addParam({
            component: SUB_UI,
            param: { name: 'suite_force_tmdb', type: 'trigger', default: DEFAULTS.suite_force_tmdb },
            field: { name: 'Закрепить TMDB по умолчанию (убрать Filmix)', description: 'Главная, подборки и поиск работают через чистый TMDB' },
            onChange: function () {
                if (getSetting('suite_force_tmdb')) Lampa.Storage.set('source', 'tmdb');
                notify('TMDB закреплён как источник по умолчанию');
            }
        });

        Lampa.SettingsApi.addParam({
            component: SUB_UI,
            param: { name: 'suite_hide_mods_tv_home', type: 'trigger', default: DEFAULTS.suite_hide_mods_tv_home },
            field: { name: 'Скрыть ленту MODS\'s TV с Главной', description: 'Убирает каналы с Главной (они доступны в «📺 ТВ МОДС»)' },
            onChange: applyDomCatalogFilters
        });

        Lampa.SettingsApi.addParam({
            component: SUB_UI,
            param: { name: 'suite_clean_home_rows', type: 'trigger', default: DEFAULTS.suite_clean_home_rows },
            field: { name: 'Убрать Shots и «Продолжить» с Главной', description: 'Убирает сломанную ленту Shots и дубль Продолжить (остаётся в «Смотрю»)' },
            onChange: function () {
                syncHomeContentRowsStorage();
                applyStyles();
                applyDomCatalogFilters(true);
            }
        });

        Lampa.SettingsApi.addParam({
            component: SUB_UI,
            param: { name: 'suite_mods_tv_bind_btn', type: 'button' },
            field: { name: '📺 Привязка кнопки «ТВ МОДС»', description: 'Выберите вручную, какой пункт MODS открывать из меню' },
            onChange: function () {
                var found = findModsTvMenuItems();
                if (!found.length) {
                    notify('Сторонние пункты меню пока не найдены');
                    return;
                }
                Lampa.Select.show({
                    title: '📺 Выберите пункт IPTV / MODS\'s',
                    items: found.map(function (it) {
                        return { title: it.title, subtitle: 'data-action: ' + it.action, val: it.action || it.title };
                    }),
                    onSelect: function (sel) {
                        Lampa.Storage.set('suite_mods_tv_action', sel.val);
                        notify('✅ Кнопка «ТВ МОДС» привязана к: ' + sel.title);
                    },
                    onBack: function () { Lampa.Settings.create(SUB_UI); }
                });
            }
        });

        Lampa.SettingsApi.addParam({
            component: SUB_UI,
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
            component: SUB_UI,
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
            component: SUB_UI,
            param: { name: 'suite_custom_accent', type: 'input', values: '', default: DEFAULTS.suite_custom_accent },
            field: { name: 'Свой HEX-цвет акцента', description: 'Например #ff5500 (оставьте пустым для пресета выше)' },
            onChange: applyStyles
        });

        Lampa.SettingsApi.addParam({
            component: SUB_UI,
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
            component: SUB_UI,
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
            component: SUB_UI,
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
            component: SUB_UI,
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
            component: SUB_UI,
            param: { name: 'suite_auto_night', type: 'trigger', default: DEFAULTS.suite_auto_night },
            field: { name: 'Авто-ночной режим (22:00–07:00)', description: 'Автоматически включает OLED-тему и мягкий диммер ночью' },
            onChange: applyStyles
        });

        Lampa.SettingsApi.addParam({
            component: SUB_UI,
            param: { name: 'suite_zen_mode', type: 'trigger', default: DEFAULTS.suite_zen_mode },
            field: { name: 'Zen-режим (Чистый экран)', description: 'Убирает лишние иконки шапки, часы и мелкие метки' },
            onChange: applyStyles
        });

        Lampa.SettingsApi.addParam({
            component: SUB_UI,
            param: { name: 'suite_hide_card_meta', type: 'trigger', default: DEFAULTS.suite_hide_card_meta },
            field: { name: 'Скрыть метки на постерах', description: 'Убирает рейтинг, возраст и тип с карточек' },
            onChange: applyStyles
        });

        Lampa.SettingsApi.addParam({
            component: SUB_UI,
            param: { name: 'suite_hide_clock', type: 'trigger', default: DEFAULTS.suite_hide_clock },
            field: { name: 'Скрыть часы в шапке', description: 'Убирает отображение времени в правом верхнем углу' },
            onChange: applyStyles
        });

        Lampa.SettingsApi.addParam({
            component: SUB_UI,
            param: { name: 'suite_reduce_motion', type: 'trigger', default: DEFAULTS.suite_reduce_motion },
            field: { name: 'Режим без анимаций', description: 'Ускоряет отклик на слабых ТВ' },
            onChange: applyStyles
        });

        Lampa.SettingsApi.addParam({
            component: SUB_UI,
            param: { name: 'suite_custom_css', type: 'input', values: '', default: DEFAULTS.suite_custom_css },
            field: { name: 'Произвольный CSS', description: 'Свои CSS-правила поверх интерфейса Lampa' },
            onChange: applyStyles
        });

        // =====================================================================
        // 2. ПОДРАЗДЕЛ: ПЛЕЕР, ЗВУК И КАРТИНКА
        // =====================================================================
        Lampa.SettingsApi.addParam({
            component: SUB_PLAYER,
            param: {
                name: 'suite_player_skin',
                type: 'select',
                values: {
                    tokyo_jade: '🌿 TOKYO+ JADE / Winter Player',
                    tokyo: '🌸 TOKYO+ Player (Sakura)',
                    appletv: '🍎 Vision Player (Apple TV+ Minimal)',
                    netflix: '🔴 Cinema+ Player (Netflix Pro)',
                    off: 'Стандартный плеер Lampa'
                },
                default: DEFAULTS.suite_player_skin
            },
            field: { name: '🎬 Редизайн плеера (HUD)', description: 'Компактная док-панель, градиентный таймлайн и чистые кнопки' },
            onChange: applyStyles
        });

        Lampa.SettingsApi.addParam({
            component: SUB_PLAYER,
            param: {
                name: 'suite_video_picture',
                type: 'select',
                values: {
                    off: 'Стандартная картинка (без фильтра)',
                    night: '🌙 Ночной комфорт (затемнение -38%)',
                    night_deep: '🌑 Глубокая ночь (-56% + тепло)',
                    warm: '🎬 Тёплый кинотеатр (янтарный + виньетка)',
                    cinema_vignette: '🎥 IMAX Виньетка (чёрные края)',
                    cool: '❄️ Холодный сапфир (убирает желтизну)',
                    shadows: '🔦 Мягкая подсветка тёмных сцен'
                },
                default: DEFAULTS.suite_video_picture
            },
            field: { name: '🎨 Оптический фильтр плеера', description: 'Реально работает поверх видео на VIDAA; контраст/резкость/HDR — в меню ТВ Hisense' },
            onChange: function () { applyStyles(); applyInlineVideoPicture(); }
        });

        Lampa.SettingsApi.addParam({
            component: SUB_PLAYER,
            param: {
                name: 'suite_audio_mode',
                type: 'select',
                values: {
                    night: '🌙 Ночной (Голос + Анти-взрывы)',
                    voice: '🗣️ Усиление голоса (Voice Boost)',
                    off: 'Выключен (оригинальный звук)'
                },
                default: DEFAULTS.suite_audio_mode
            },
            field: { name: '🎚️ Умный звук (DSP)', description: 'Работает на потоках с CORS; для остальных используйте «Чёткий голос» на ТВ' }
        });

        Lampa.SettingsApi.addParam({
            component: SUB_PLAYER,
            param: { name: 'suite_auto_picture', type: 'trigger', default: DEFAULTS.suite_auto_picture },
            field: { name: '🎨 Авто-пресет картинки', description: 'Аниме → Vivid, Фильм → HDR+ Boost, после 23:00 → Ночной' }
        });

        Lampa.SettingsApi.addParam({
            component: SUB_PLAYER,
            param: { name: 'suite_auto_status', type: 'trigger', default: DEFAULTS.suite_auto_status },
            field: { name: '📌 Автостатус «Смотрю / Просмотрено»', description: '3+ мин → Смотрю, 88%+ → запрос «Отметить как просмотрено?»' }
        });

        Lampa.SettingsApi.addParam({
            component: SUB_PLAYER,
            param: { name: 'suite_player_autohide', type: 'trigger', default: DEFAULTS.suite_player_autohide },
            field: { name: 'Автоскрытие панели через 5 сек', description: 'Полностью скрывает панель плеера при бездействии' }
        });

        Lampa.SettingsApi.addParam({
            component: SUB_PLAYER,
            param: { name: 'suite_player_num_seek', type: 'trigger', default: DEFAULTS.suite_player_num_seek },
            field: { name: '🔢 Перемотка цифрами 0–9 (как YouTube)', description: '1 = 10%, 5 = 50%, 9 = 90%, 0 = в начало' }
        });

        Lampa.SettingsApi.addParam({
            component: SUB_PLAYER,
            param: { name: 'suite_player_clean_badges', type: 'trigger', default: DEFAULTS.suite_player_clean_badges },
            field: { name: 'Умная очистка тех-бейджей', description: 'Сворачивает длинные строки качества в чистые теги 4K / HDR / DV' }
        });

        Lampa.SettingsApi.addParam({
            component: SUB_PLAYER,
            param: { name: 'suite_player_pause_dim', type: 'trigger', default: DEFAULTS.suite_player_pause_dim },
            field: { name: 'Мягкое затемнение при паузе', description: 'Затемняет кадр при постановке на паузу' }
        });

        Lampa.SettingsApi.addParam({
            component: SUB_PLAYER,
            param: { name: 'suite_anti_stall', type: 'trigger', default: DEFAULTS.suite_anti_stall },
            field: { name: '⚡ Анти-зависание буфера', description: 'Подталкивает поток, если плеер замер на 8+ сек' }
        });

        Lampa.SettingsApi.addParam({
            component: SUB_PLAYER,
            param: { name: 'suite_next_ep_countdown', type: 'trigger', default: DEFAULTS.suite_next_ep_countdown },
            field: { name: '«Следующая серия через 5 сек»', description: 'Обратный отсчёт в конце серии' }
        });

        Lampa.SettingsApi.addParam({
            component: SUB_PLAYER,
            param: {
                name: 'suite_binge_limit',
                type: 'select',
                values: { '0': 'Выключен', '2': '2 видео за вечер', '3': '3 видео за вечер', '4': '4 видео за вечер' },
                default: DEFAULTS.suite_binge_limit
            },
            field: { name: 'Контроль марафона (Binge Guard)', description: 'Напоминание при превышении лимита серий за вечер' }
        });

        // =====================================================================
        // 3. ПОДРАЗДЕЛ: КАРТОЧКИ И КАТАЛОГ
        // =====================================================================
        Lampa.SettingsApi.addParam({
            component: SUB_CARDS,
            param: { name: 'suite_clean_card_buttons', type: 'trigger', default: DEFAULTS.suite_clean_card_buttons },
            field: { name: 'Убрать лишние кнопки в карточке', description: 'Оставляет только кнопку просмотра (MODS), ИИ-анализ и Suite' },
            onChange: applyStyles
        });

        Lampa.SettingsApi.addParam({
            component: SUB_CARDS,
            param: { name: 'suite_show_finish_time', type: 'trigger', default: DEFAULTS.suite_show_finish_time },
            field: { name: 'Время окончания фильма', description: 'Показывать «Закончится в ЧЧ:ММ»' }
        });

        Lampa.SettingsApi.addParam({
            component: SUB_CARDS,
            param: { name: 'suite_show_smart_badges', type: 'trigger', default: DEFAULTS.suite_show_smart_badges },
            field: { name: 'Умные бейджи (ТОП, Новинка, Статус)', description: 'Золотой бейдж 8.0+, Новинка и статус сериала' }
        });

        Lampa.SettingsApi.addParam({
            component: SUB_CARDS,
            param: { name: 'suite_card_verdict', type: 'trigger', default: DEFAULTS.suite_card_verdict },
            field: { name: '🧪 Экспресс-вердикт «Стоит ли смотреть?»', description: 'Честный вердикт прямо под рейтингом' }
        });

        Lampa.SettingsApi.addParam({
            component: SUB_CARDS,
            param: { name: 'suite_show_logos', type: 'trigger', default: DEFAULTS.suite_show_logos },
            field: { name: 'PNG-логотипы фильмов (TMDB)', description: 'Официальный логотип вместо текстового названия' }
        });

        Lampa.SettingsApi.addParam({
            component: SUB_CARDS,
            param: { name: 'suite_digital_badges', type: 'trigger', default: DEFAULTS.suite_digital_badges },
            field: { name: '💿 Цифра/Экранка и сцены после титров', description: 'Показывает WEB-DL релиз и напоминает о сценах после титров' }
        });

        Lampa.SettingsApi.addParam({
            component: SUB_CARDS,
            param: { name: 'suite_anilist_catalog', type: 'trigger', default: DEFAULTS.suite_anilist_catalog },
            field: { name: '🎌 Каталог Аниме через AniList → TMDB', description: 'Свежие сезоны и онгоинги из AniList с автокроссом в TMDB' }
        });

        Lampa.SettingsApi.addParam({
            component: SUB_CARDS,
            param: { name: 'suite_ongoing_badges', type: 'trigger', default: DEFAULTS.suite_ongoing_badges },
            field: { name: 'Бейджи онгоингов («8 из 12 • 28 дек»)', description: 'На карточках Аниме/Сериалов, которые ещё выходят' }
        });

        Lampa.SettingsApi.addParam({
            component: SUB_CARDS,
            param: { name: 'suite_rating_traffic', type: 'trigger', default: DEFAULTS.suite_rating_traffic },
            field: { name: 'Рейтинг-светофор на постерах', description: 'Золотой (8+), зелёный (7+), жёлтый (6+), красный (<6)' },
            onChange: colorizeAllRatings
        });

        Lampa.SettingsApi.addParam({
            component: SUB_CARDS,
            param: { name: 'suite_antispoiler', type: 'trigger', default: DEFAULTS.suite_antispoiler },
            field: { name: 'Антиспойлер для сериалов', description: 'Размывает описания и кадры серий до наведения' },
            onChange: applyStyles
        });

        Lampa.SettingsApi.addParam({
            component: SUB_CARDS,
            param: { name: 'suite_card_trailer', type: 'trigger', default: DEFAULTS.suite_card_trailer },
            field: { name: 'Кнопка «Трейлер» в карточке', description: 'Быстрый запуск официального трейлера из TMDB' }
        });

        Lampa.SettingsApi.addParam({
            component: SUB_CARDS,
            param: { name: 'suite_card_ambilight', type: 'trigger', default: DEFAULTS.suite_card_ambilight },
            field: { name: '🎨 Динамический Ambilight в карточке', description: 'Подстраивает акцент кнопок под доминирующий цвет постера' }
        });

        Lampa.SettingsApi.addParam({
            component: SUB_CARDS,
            param: { name: 'suite_auto_translate', type: 'trigger', default: DEFAULTS.suite_auto_translate },
            field: { name: '🌐 Авто-перевод иностранных описаний (ИИ)', description: 'Переводит английские описания на русский и кэширует на ТВ' }
        });

        // =====================================================================
        // 4. ПОДРАЗДЕЛ: ИИ (GEMINI AI)
        // =====================================================================
        Lampa.SettingsApi.addParam({
            component: SUB_AI,
            param: { name: 'suite_gemini_key_btn', type: 'button' },
            field: { name: '🔑 Ввести / Проверить Gemini API Key', description: 'Сохраняет ключ локально на ТВ и сразу проверяет связь' },
            onChange: function () {
                var cur = String(getSetting('suite_gemini_key') || '');
                if (!Lampa.Input || !Lampa.Input.edit) return;
                Lampa.Input.edit({
                    title: 'Вставьте Gemini API Key (AQ... или AIza...)',
                    value: cur,
                    free: true,
                    nosave: true
                }, function (val) {
                    var clean = String(val || '').replace(/[\s\u0022\u0027\u200B-\u200D\uFEFF]/g, '');
                    Lampa.Storage.set('suite_gemini_key', clean);
                    if (!clean) {
                        notify('Ключ Gemini AI очищен');
                        return;
                    }
                    notify('🤖 Проверяем ключ (' + clean.slice(0, 6) + '...' + clean.slice(-4) + ', длина ' + clean.length + ')...');
                    callGeminiAi('Ответь одним словом: ОК', function () {
                        notify('✅ Gemini AI подключён и работает!');
                    }, function (err) {
                        notify('❌ Ошибка проверки (' + err + ')');
                    });
                });
            }
        });

        Lampa.SettingsApi.addParam({
            component: SUB_AI,
            param: { name: 'suite_ai_open_hub', type: 'button' },
            field: { name: '✨ Открыть ИИ-Поиск и Подбор', description: 'Советник по описанию и поиск фильма по сюжету' },
            onChange: openAiSearchHub
        });

        Lampa.SettingsApi.addParam({
            component: SUB_AI,
            param: { name: 'suite_ai_open_taste', type: 'button' },
            field: { name: '🎯 ИИ-Подборка под мой вкус', description: 'Анализирует историю просмотров и находит 5 скрытых хитов' },
            onChange: openAiPersonalCurator
        });

        Lampa.SettingsApi.addParam({
            component: SUB_AI,
            param: { name: 'suite_ai_open_showcase', type: 'button' },
            field: { name: '🤖 Мои ИИ-витрины (генератор одной фразой)', description: 'Создать и сохранить полку из 12 тайтлов по вайбу' },
            onChange: openSavedAiShowcases
        });

        Lampa.SettingsApi.addParam({
            component: SUB_AI,
            param: { name: 'suite_ai_open_digest', type: 'button' },
            field: { name: '📰 Еженедельный ИИ-Дайджест премьер', description: 'Сводка свежих фильмов, дорам и аниме на выходные' },
            onChange: openWeeklyAiDigest
        });

        // =====================================================================
        // 5. ПОДРАЗДЕЛ: МОДУЛИ, ПУЛЬТ И ЗВУКИ
        // =====================================================================
        Lampa.SettingsApi.addParam({
            component: SUB_MODULES,
            param: { name: 'suite_color_keys', type: 'trigger', default: DEFAULTS.suite_color_keys },
            field: { name: '🔴🟢🟡🔵 Цветные кнопки пульта Hisense', description: 'Красная: ТВ МОДС • Зелёная: Смотрю • Жёлтая: ИИ-Поиск • Синяя: Quick Hub' },
            onChange: syncLampaRemoteFavoritesHook
        });

        Lampa.SettingsApi.addParam({
            component: SUB_MODULES,
            param: { name: 'suite_key_test_btn', type: 'button' },
            field: { name: '🔧 Тест кнопок пульта (15 сек)', description: 'Нажмите любую цветную кнопку, чтобы увидеть её код на ТВ' },
            onChange: function () {
                remoteKeyTestUntil = Date.now() + 15000;
                notify('🔧 Тест пульта включён на 15 сек — нажмите красную/зелёную/жёлтую/синюю кнопку!');
            }
        });

        Lampa.SettingsApi.addParam({
            component: SUB_MODULES,
            param: { name: 'suite_menu_ambient', type: 'trigger', default: DEFAULTS.suite_menu_ambient },
            field: { name: '🔊 Фоновый эмбиент меню (PS5 Vibes)', description: 'Мягкий атмосферный фон в меню, затухает при запуске видео' },
            onChange: syncMenuAmbientAudio
        });

        Lampa.SettingsApi.addParam({
            component: SUB_MODULES,
            param: { name: 'suite_ui_sounds', type: 'trigger', default: DEFAULTS.suite_ui_sounds },
            field: { name: '🕹️ Тактильные звуки пульта', description: 'Мягкий клик при навигации по меню' }
        });

        Lampa.SettingsApi.addParam({
            component: SUB_MODULES,
            param: { name: 'suite_radar_on_start', type: 'trigger', default: DEFAULTS.suite_radar_on_start },
            field: { name: '📡 Радар новинок при запуске', description: 'Уведомлять о новых сериях сериалов из Избранного' }
        });

        Lampa.SettingsApi.addParam({
            component: SUB_MODULES,
            param: {
                name: 'suite_screensaver',
                type: 'select',
                values: { '0': 'Выключен', '3': 'Через 3 минуты', '5': 'Через 5 минут', '10': 'Через 10 минут' },
                default: DEFAULTS.suite_screensaver
            },
            field: { name: '4K-Скринсейвер при простое', description: 'Слайд-шоу из 4K-фонов и крупные часы' },
            onChange: resetScreensaverIdle
        });

        Lampa.SettingsApi.addParam({
            component: SUB_MODULES,
            param: { name: 'suite_show_fps', type: 'trigger', default: DEFAULTS.suite_show_fps },
            field: { name: 'Индикатор FPS (отладка)', description: 'Счётчик кадров в правом нижнем углу' },
            onChange: applyFpsCounter
        });

        Lampa.SettingsApi.addParam({
            component: SUB_MODULES,
            param: { name: 'suite_ram_boost', type: 'trigger', default: DEFAULTS.suite_ram_boost },
            field: { name: '🧹 Авто-очистка памяти (Hisense VIDAA RAM Boost)', description: 'Каждые 6 переходов выгружает скрытые старые экраны и подрезает кэши' }
        });

        Lampa.SettingsApi.addParam({
            component: SUB_MODULES,
            param: { name: 'suite_turbo_mode', type: 'trigger', default: DEFAULTS.suite_turbo_mode },
            field: { name: '🚀 Турбо-режим VIDAA (кнопка в шапке)', description: 'Убирает анимации, частицы, тени, ротацию обоев и фоновые запросы без смены дизайна' },
            onChange: function () {
                applyStyles();
                updateTurboIconState();
                if (getSetting('suite_turbo_mode')) runVidaaRamBoost(false);
            }
        });

        Lampa.SettingsApi.addParam({
            component: SUB_MODULES,
            param: { name: 'suite_mod_ui', type: 'trigger', default: DEFAULTS.suite_mod_ui },
            field: { name: 'Модуль: Интерфейс и Оболочки', description: 'Вкл/Выкл все стили интерфейса' },
            onChange: applyStyles
        });

        Lampa.SettingsApi.addParam({
            component: SUB_MODULES,
            param: { name: 'suite_mod_collections', type: 'trigger', default: DEFAULTS.suite_mod_collections },
            field: { name: 'Модуль: Разделы (Фильмы/Сериалы/Аниме/Дорамы/Подборки)', description: 'Вкл/Выкл каталоги в левом меню' },
            onChange: syncMenuAndHeader
        });

        Lampa.SettingsApi.addParam({
            component: SUB_MODULES,
            param: { name: 'suite_mod_games', type: 'trigger', default: DEFAULTS.suite_mod_games },
            field: { name: 'Модуль: Рулетка, Психолог, Баттл, Тиндер', description: 'Вкл/Выкл раздел «Рулетка»' },
            onChange: syncMenuAndHeader
        });

        Lampa.SettingsApi.addParam({
            component: SUB_MODULES,
            param: { name: 'suite_mod_card_info', type: 'trigger', default: DEFAULTS.suite_mod_card_info },
            field: { name: 'Модуль: Умная карточка 2.0', description: 'Вкл/Выкл улучшения на странице фильма' }
        });

        Lampa.SettingsApi.addParam({
            component: SUB_MODULES,
            param: { name: 'suite_mod_tools', type: 'trigger', default: DEFAULTS.suite_mod_tools },
            field: { name: 'Модуль: Кнопки шапки (ИИ, Quick Hub, Таймер сна)', description: 'Вкл/Выкл быстрые кнопки вверху' },
            onChange: function () { syncMenuAndHeader(); applyFpsCounter(); }
        });

        // =====================================================================
        // 6. ПОДРАЗДЕЛ: БЭКАП, QUICK HUB И СБРОС
        // =====================================================================
        Lampa.SettingsApi.addParam({
            component: SUB_SYSTEM,
            param: { name: 'suite_btn_hub', type: 'button' },
            field: { name: '⚡ Открыть Quick Hub', description: 'Быстрый доступ ко всем функциям Lampa Suite' },
            onChange: openQuickHub
        });

        Lampa.SettingsApi.addParam({
            component: SUB_SYSTEM,
            param: { name: 'suite_btn_ram_boost', type: 'button' },
            field: { name: '🧹 Очистка памяти ТВ (RAM Boost)', description: 'Освободить RAM телевизора Hisense VIDAA прямо сейчас' },
            onChange: function () { runVidaaRamBoost(true); }
        });

        Lampa.SettingsApi.addParam({
            component: SUB_SYSTEM,
            param: { name: 'suite_btn_speedtest', type: 'button' },
            field: { name: '📡 Тест сети и скорости (мс / Мбит/с)', description: 'Пинг TMDB / AniList / Gemini / GitHub и замер канала' },
            onChange: openNetworkSpeedTest
        });

        Lampa.SettingsApi.addParam({
            component: SUB_SYSTEM,
            param: { name: 'suite_btn_export', type: 'button' },
            field: { name: '💾 Экспорт бэкапа (JSON)', description: 'Сохранить настройки, папки, заметки и чёрный список' },
            onChange: exportBackup
        });

        Lampa.SettingsApi.addParam({
            component: SUB_SYSTEM,
            param: { name: 'suite_btn_import', type: 'button' },
            field: { name: '📥 Импорт бэкапа (JSON)', description: 'Восстановить настройки с другого устройства' },
            onChange: importBackup
        });

        Lampa.SettingsApi.addParam({
            component: SUB_SYSTEM,
            param: { name: 'suite_btn_clear_bl', type: 'button' },
            field: { name: '🧹 Очистить Чёрный список', description: 'Разрешить скрытым фильмам снова выпадать в рулетке' },
            onChange: function () {
                Lampa.Storage.set(STORAGE_BLACKLIST, []);
                notify('🧹 Чёрный список очищен');
            }
        });

        Lampa.SettingsApi.addParam({
            component: SUB_SYSTEM,
            param: { name: 'suite_reset_all', type: 'button' },
            field: { name: 'Сбросить все настройки', description: 'Вернуть все параметры Lampa Suite к стандартным' },
            onChange: resetAllSettings
        });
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
            var isTurbo = !!getSetting('suite_turbo_mode');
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

    // --- ПЛЕЕР PRO: ОЧИСТКА ТЕХ-БЕЙДЖЕЙ, ЗАТЕМНЕНИЕ ПАУЗЫ, АВТОСКРЫТИЕ 5 СЕК, НОЧНОЙ ЗВУК, ОБРАТНЫЙ ОТСЧЁТ ---
    var pauseDimEl = null;
    var nextToastEl = null;
    var nextEpCanceled = false;
    var audioCtxRef = null;
    var playerHudTimer = null;
    var playerActiveFlag = false;
    var manualPicOverride = false;
    var lastHudPingTs = 0;
    var streamStartTs = 0;
    var streamTtfbMs = 0;
    var streamStallCount = 0;

    function resetPlayerHudAutoHide() {
        var now = Date.now();
        var wasHidden = document.body.classList.contains('lampa-suite-hud-hidden');
        if (!wasHidden && now - lastHudPingTs < 500) return;
        lastHudPingTs = now;
        document.body.classList.remove('lampa-suite-hud-hidden');
        if (playerHudTimer) {
            clearTimeout(playerHudTimer);
            playerHudTimer = null;
        }
        if (!playerActiveFlag || !getSetting('suite_player_autohide')) return;
        playerHudTimer = setTimeout(function () {
            if (!playerActiveFlag || !getSetting('suite_player_autohide')) return;
            document.body.classList.add('lampa-suite-hud-hidden');
            if (pauseDimEl) pauseDimEl.style.display = 'none';
        }, 5000);
    }

    function cleanPlayerTechBadges() {
        if (!getSetting('suite_player_clean_badges')) return;
        var container = document.querySelector('.player-info__values');
        if (!container) return;
        var children = container.children;
        var tags = [];
        var rawAll = '';

        for (var i = 0; i < children.length; i++) {
            var txt = (children[i].textContent || '').trim();
            if (!txt) {
                children[i].style.display = 'none';
                continue;
            }
            rawAll += ' ' + txt;
        }

        if (/3840|3832|2160|4K/i.test(rawAll)) tags.push('4K');
        else if (/1920|1080/i.test(rawAll)) tags.push('1080p');
        else if (/1280|720/i.test(rawAll)) tags.push('720p');

        if (/DV|Dolby\s*Vision/i.test(rawAll)) tags.push('Dolby Vision');
        if (/HDR/i.test(rawAll)) tags.push('HDR');
        if (/60\s*fps/i.test(rawAll)) tags.push('60 FPS');

        if (tags.length) {
            for (var k = 0; k < children.length; k++) {
                if (k < tags.length) {
                    children[k].textContent = tags[k];
                    children[k].style.display = '';
                } else {
                    children[k].textContent = '';
                    children[k].style.display = 'none';
                }
            }
        }
    }

    var audioDspNodes = null;

    function updateLiveAudioDsp() {
        if (!audioDspNodes) return;
        var mode = getSetting('suite_audio_mode');
        try {
            if (mode === 'off') {
                audioDspNodes.hp.frequency.value = 10;
                audioDspNodes.voiceEq.gain.value = 0;
                audioDspNodes.comp.threshold.value = 0;
                audioDspNodes.comp.ratio.value = 1;
                audioDspNodes.gain.gain.value = 1.0;
            } else if (mode === 'voice') {
                audioDspNodes.hp.frequency.value = 70;
                audioDspNodes.voiceEq.gain.value = 6.0;
                audioDspNodes.comp.threshold.value = -24;
                audioDspNodes.comp.ratio.value = 6;
                audioDspNodes.gain.gain.value = 1.15;
            } else {
                audioDspNodes.hp.frequency.value = 95;
                audioDspNodes.voiceEq.gain.value = 5.0;
                audioDspNodes.comp.threshold.value = -32;
                audioDspNodes.comp.ratio.value = 14;
                audioDspNodes.gain.gain.value = 1.35;
            }
        } catch (e) {}
    }

    function attachNightAudio(video) {
        if (getSetting('suite_turbo_mode')) return;
        var mode = getSetting('suite_audio_mode');
        if (!mode || mode === 'off' || !video) return;
        if (video._lampaSuiteAudioBound) {
            updateLiveAudioDsp();
            return;
        }
        try {
            var AC = window.AudioContext || window.webkitAudioContext;
            if (!AC) return;
            if (!audioCtxRef) audioCtxRef = new AC();
            if (audioCtxRef.state === 'suspended' && audioCtxRef.resume) {
                audioCtxRef.resume();
            }
            var src = audioCtxRef.createMediaElementSource(video);

            var hp = audioCtxRef.createBiquadFilter();
            hp.type = 'highpass';

            var voiceEq = audioCtxRef.createBiquadFilter();
            voiceEq.type = 'peaking';
            voiceEq.frequency.value = 2200;
            voiceEq.Q.value = 1.05;

            var comp = audioCtxRef.createDynamicsCompressor();
            comp.knee.value = 24;
            comp.attack.value = 0.003;
            comp.release.value = 0.18;

            var gain = audioCtxRef.createGain();

            src.connect(hp);
            hp.connect(voiceEq);
            voiceEq.connect(comp);
            comp.connect(gain);
            gain.connect(audioCtxRef.destination);

            audioDspNodes = { hp: hp, voiceEq: voiceEq, comp: comp, gain: gain };
            video._lampaSuiteAudioBound = true;
            updateLiveAudioDsp();
        } catch (err) {
            // Кросс-доменные потоки без CORS безопасно пропускаем
        }
    }

    var videoFilterWatchId = null;
    var videoFilterWatchTicks = 0;

    var videoFxOverlayEl = null;

    function ensureVideoFxOverlay() {
        if (!videoFxOverlayEl) {
            videoFxOverlayEl = document.getElementById('lampa-suite-video-fx');
        }
        if (!videoFxOverlayEl) {
            videoFxOverlayEl = document.createElement('div');
            videoFxOverlayEl.id = 'lampa-suite-video-fx';
            document.body.appendChild(videoFxOverlayEl);
        }
        return videoFxOverlayEl;
    }

    function applyInlineVideoPicture() {
        var vidPic = normalizeVideoPictureKey(getSetting('suite_video_picture') || 'off');
        var cfg = VIDEO_PICTURE_PRESETS[vidPic] || VIDEO_PICTURE_PRESETS.off;

        // Гарантированно сбрасываем неработающие CSS-фильтры с <video> и обёртки (100% аппаратный декодер 4K)
        var wraps = document.querySelectorAll('.player-video, .player-video__video');
        for (var w = 0; w < wraps.length; w++) {
            wraps[w].style.filter = '';
            wraps[w].style.webkitFilter = '';
            wraps[w].style.transform = '';
        }
        var vids = document.querySelectorAll('video');
        for (var i = 0; i < vids.length; i++) {
            vids[i].style.opacity = '';
            vids[i].style.transform = '';
            vids[i].style.filter = '';
            vids[i].style.webkitFilter = '';
        }

        // Оптический OSD-слой поверх видео (работает на 100% прошивок VIDAA)
        var fxEl = ensureVideoFxOverlay();
        if (playerActiveFlag && vidPic !== 'off' && cfg.overlayBg) {
            fxEl.style.background = cfg.overlayBg;
            fxEl.style.display = 'block';
        } else {
            fxEl.style.display = 'none';
            fxEl.style.background = 'none';
        }
    }

    function openPlayerPictureMenu() {
        var cur = normalizeVideoPictureKey(getSetting('suite_video_picture') || 'off');
        Lampa.Select.show({
            title: '🎨 Оптический фильтр плеера',
            items: [
                { title: (cur === 'off' ? '✅ ' : '') + 'Стандартная картинка (без фильтра)', val: 'off' },
                { title: (cur === 'night' ? '✅ ' : '') + '🌙 Ночной комфорт (затемнение -38%)', val: 'night' },
                { title: (cur === 'night_deep' ? '✅ ' : '') + '🌑 Глубокая ночь (-56% + тепло)', val: 'night_deep' },
                { title: (cur === 'warm' ? '✅ ' : '') + '🎬 Тёплый кинотеатр (янтарный + виньетка)', val: 'warm' },
                { title: (cur === 'cinema_vignette' ? '✅ ' : '') + '🎥 IMAX Виньетка (глубокие чёрные края)', val: 'cinema_vignette' },
                { title: (cur === 'cool' ? '✅ ' : '') + '❄️ Холодный сапфир (убирает желтизну)', val: 'cool' },
                { title: (cur === 'shadows' ? '✅ ' : '') + '🔦 Мягкая подсветка тёмных сцен', val: 'shadows' },
                { title: 'ℹ️ Контраст / Резкость / HDR меняются в меню самого ТВ Hisense', val: '__info__' }
            ],
            onSelect: function (sel) {
                if (sel.val === '__info__') {
                    notify('💡 На VIDAA видео идёт в обход браузерных фильтров — HDR, контраст и резкость настраиваются в меню изображения ТВ Hisense');
                    if (playerActiveFlag) Lampa.Controller.toggle('player');
                    return;
                }
                manualPicOverride = true;
                Lampa.Storage.set('suite_video_picture', sel.val);
                applyInlineVideoPicture();
                notify('🎨 Фильтр: ' + sel.title.replace('✅ ', ''));
                if (playerActiveFlag) Lampa.Controller.toggle('player');
            },
            onBack: function () {
                if (playerActiveFlag) Lampa.Controller.toggle('player');
            }
        });
    }

    function getBufferedAheadSeconds(video) {
        if (!video || !video.buffered || !video.buffered.length) return 0;
        var ct = video.currentTime || 0;
        for (var i = 0; i < video.buffered.length; i++) {
            if (video.buffered.start(i) <= ct + 0.5 && video.buffered.end(i) >= ct) {
                return Math.max(0, Math.round(video.buffered.end(i) - ct));
            }
        }
        return 0;
    }

    function openPlayerAudioMenu() {
        var cur = getSetting('suite_audio_mode');
        var v = document.querySelector('video');
        var curVol = v ? Math.round((v.volume || 1) * 100) : 100;
        var bufSec = getBufferedAheadSeconds(v);
        var streamInfo = '📡 Старт: ' + (streamTtfbMs ? streamTtfbMs + ' мс' : '—') + ' • Буфер: +' + bufSec + ' сек • Зависаний: ' + streamStallCount;
        Lampa.Select.show({
            title: '🎚️ Звук и Статус потока',
            items: [
                { title: streamInfo, subtitle: 'Нажмите для полного теста сети ТВ (мс + Мбит/с)', kind: 'speedtest' },
                { title: (cur === 'night' ? '✅ ' : '') + '🌙 DSP: Ночной (Голос + Анти-взрывы)', val: 'night', kind: 'dsp' },
                { title: (cur === 'voice' ? '✅ ' : '') + '🗣️ DSP: Усиление голоса', val: 'voice', kind: 'dsp' },
                { title: (cur === 'off' ? '✅ ' : '') + 'DSP: Выключен', val: 'off', kind: 'dsp' },
                { title: '🔊 Громкость потока: 100%' + (curVol >= 95 ? ' ✅' : ''), vol: 1.0, kind: 'vol' },
                { title: '🔉 Громкость потока: 75%' + (curVol >= 70 && curVol < 95 ? ' ✅' : ''), vol: 0.75, kind: 'vol' },
                { title: '🔈 Громкость потока: 50%' + (curVol < 70 ? ' ✅' : ''), vol: 0.5, kind: 'vol' }
            ],
            onSelect: function (sel) {
                if (sel.kind === 'speedtest') {
                    openNetworkSpeedTest();
                    return;
                }
                var vid = document.querySelector('video');
                if (sel.kind === 'vol') {
                    if (vid) vid.volume = sel.vol;
                    notify('🔊 Громкость потока: ' + Math.round(sel.vol * 100) + '%');
                } else {
                    Lampa.Storage.set('suite_audio_mode', sel.val);
                    if (vid) attachNightAudio(vid);
                    updateLiveAudioDsp();
                    if (sel.val !== 'off' && !audioDspNodes) {
                        notify('⚠️ Поток защищён CORS — для выравнивания включите «Чёткий голос / Автогромкость» в меню самого ТВ Hisense');
                    } else {
                        notify('🎚️ Звук: ' + sel.title.replace('✅ ', ''));
                    }
                }
                Lampa.Controller.toggle('player');
            },
            onBack: function () {
                Lampa.Controller.toggle('player');
            }
        });
    }

    function injectPlayerDockButtons() {
        var leftBar = $('.player-panel__left').first();
        if (!leftBar.length) return;
        if (leftBar.find('.lampa-suite-pbtn').length) return;

        var picBtn = $(
            '<div class="player-panel__button button selector lampa-suite-pbtn" title="Пресет картинки">' +
                '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
                    '<circle cx="12" cy="12" r="5"></circle>' +
                    '<line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line>' +
                    '<line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>' +
                    '<line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line>' +
                    '<line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>' +
                '</svg>' +
            '</div>'
        );
        picBtn.on('hover:enter click', openPlayerPictureMenu);

        var audBtn = $(
            '<div class="player-panel__button button selector lampa-suite-pbtn" title="Звук и громкость">' +
                '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
                    '<line x1="4" y1="21" x2="4" y2="14"></line><line x1="4" y1="10" x2="4" y2="3"></line>' +
                    '<line x1="12" y1="21" x2="12" y2="12"></line><line x1="12" y1="8" x2="12" y2="3"></line>' +
                    '<line x1="20" y1="21" x2="20" y2="16"></line><line x1="20" y1="12" x2="20" y2="3"></line>' +
                    '<line x1="1" y1="14" x2="7" y2="14"></line><line x1="9" y1="8" x2="15" y2="8"></line><line x1="17" y1="16" x2="23" y2="16"></line>' +
                '</svg>' +
            '</div>'
        );
        audBtn.on('hover:enter click', openPlayerAudioMenu);

        leftBar.append(picBtn);
        leftBar.append(audBtn);

        // Регистрируем кнопки в контроллере пульта Lampa, чтобы они 100% нажимались!
        try {
            if (Lampa.Controller && Lampa.Controller.collectionAppend) {
                Lampa.Controller.collectionAppend(picBtn);
                Lampa.Controller.collectionAppend(audBtn);
            }
        } catch (e) {}

        applyInlineVideoPicture();
    }

    function initPlayerProFeatures() {
        if (!pauseDimEl) {
            pauseDimEl = document.createElement('div');
            pauseDimEl.id = 'lampa-suite-pause-dim';
            document.body.appendChild(pauseDimEl);
        }
        if (!nextToastEl) {
            nextToastEl = document.createElement('div');
            nextToastEl.id = 'lampa-suite-next-toast';
            nextToastEl.addEventListener('click', function () {
                nextEpCanceled = true;
                nextToastEl.style.display = 'none';
            });
            document.body.appendChild(nextToastEl);
        }

        if (!Lampa.Player || !Lampa.Player.listener) return;

        ['keydown', 'click', 'touchstart'].forEach(function (evt) {
            window.addEventListener(evt, function () {
                if (playerActiveFlag) resetPlayerHudAutoHide();
            }, true);
        });

        var autoWatchingDone = false;
        var reachedWatchedPct = false;
        var postCreditNotified = false;
        var currentPlayData = null;
        var epRecordedThisPlay = false;
        var hadNextEpInPlay = false;

        function hasNextEpisodeNow() {
            var nextBtn = document.querySelector('.player-panel__next');
            if (nextBtn && !nextBtn.classList.contains('hide') && nextBtn.style.display !== 'none') {
                return true;
            }
            try {
                if (Lampa.PlayerPlaylist && Lampa.PlayerPlaylist.get) {
                    var pl = Lampa.PlayerPlaylist.get();
                    if (Array.isArray(pl) && pl.length > 1) {
                        var curUrl = currentPlayData && currentPlayData.url ? currentPlayData.url : '';
                        if (curUrl) {
                            for (var i = 0; i < pl.length - 1; i++) {
                                if (pl[i] && pl[i].url === curUrl) return true;
                            }
                        } else {
                            return true;
                        }
                    }
                }
            } catch (e) {}
            return false;
        }

        Lampa.Player.listener.follow('start', function (playData) {
            playerActiveFlag = true;
            nextEpCanceled = false;
            autoWatchingDone = false;
            reachedWatchedPct = false;
            postCreditNotified = false;
            currentPlayData = playData || null;
            epRecordedThisPlay = false;
            hadNextEpInPlay = hasNextEpisodeNow();
            streamStartTs = Date.now();
            streamTtfbMs = 0;
            streamStallCount = 0;
            if (pauseDimEl) pauseDimEl.style.display = 'none';
            if (nextToastEl) nextToastEl.style.display = 'none';
            applyInlineVideoPicture();
            resetPlayerHudAutoHide();

            // Авто-пресет картинки (только если включён пользователем и он не выбирал вручную)
            if (getSetting('suite_auto_picture') && !manualPicOverride) {
                var hr = new Date().getHours();
                var autoPic = 'hdr';
                if (hr >= 23 || hr < 7) autoPic = 'night';
                else if (lastOpenedMovie && inferLibCategory(lastOpenedMovie) === 'anime') autoPic = 'anime';
                Lampa.Storage.set('suite_video_picture', autoPic);
                applyStyles();
                applyInlineVideoPicture();
                notify('🎨 Авто-пресет картинки: ' + autoPic);
            }

            setTimeout(cleanPlayerTechBadges, 400);
            setTimeout(cleanPlayerTechBadges, 1500);
            setTimeout(injectPlayerDockButtons, 450);
            setTimeout(injectPlayerDockButtons, 1400);
            if (videoFilterWatchId) clearInterval(videoFilterWatchId);
            videoFilterWatchTicks = 0;
            videoFilterWatchId = setInterval(function () {
                videoFilterWatchTicks++;
                if (!playerActiveFlag) {
                    clearInterval(videoFilterWatchId);
                    videoFilterWatchId = null;
                    return;
                }
                applyInlineVideoPicture();
                injectPlayerDockButtons();
                var hasVid = !!document.querySelector('video');
                var hasBtns = !!document.querySelector('.lampa-suite-pbtn');
                if ((hasVid && hasBtns && videoFilterWatchTicks >= 2) || videoFilterWatchTicks >= 6) {
                    clearInterval(videoFilterWatchId);
                    videoFilterWatchId = null;
                }
            }, 1500);

            setTimeout(function () {
                var video = document.querySelector('video');
                if (!video || video._lampaSuiteBound) return;
                video._lampaSuiteBound = true;

                applyInlineVideoPicture();
                attachNightAudio(video);
                video.addEventListener('loadeddata', applyInlineVideoPicture);
                video.addEventListener('playing', function () {
                    if (!streamTtfbMs && streamStartTs) {
                        streamTtfbMs = Date.now() - streamStartTs;
                    }
                    applyInlineVideoPicture();
                });

                video.addEventListener('pause', function () {
                    resetPlayerHudAutoHide();
                    if (getSetting('suite_player_pause_dim') && pauseDimEl) {
                        pauseDimEl.style.display = 'block';
                    }
                });

                video.addEventListener('play', function () {
                    resetPlayerHudAutoHide();
                    if (pauseDimEl) pauseDimEl.style.display = 'none';
                });

                video.addEventListener('seeked', function () {
                    resetPlayerHudAutoHide();
                });

                // Анти-зависание буфера плеера (если поток замер > 8 сек)
                var stallTimer = null;
                function startStallWatch() {
                    streamStallCount++;
                    if (!getSetting('suite_anti_stall')) return;
                    if (stallTimer) clearTimeout(stallTimer);
                    stallTimer = setTimeout(function () {
                        if (!video || video.paused || video.ended) return;
                        try {
                            if (video.readyState < 3 && video.currentTime > 1) {
                                video.currentTime = video.currentTime + 0.15;
                                var pr = video.play();
                                if (pr && pr.catch) pr.catch(function () {});
                                notify('⚡ Буфер восстановлен');
                            }
                        } catch (e) {}
                    }, 8000);
                }
                function clearStallWatch() {
                    if (stallTimer) { clearTimeout(stallTimer); stallTimer = null; }
                }
                video.addEventListener('waiting', startStallWatch);
                video.addEventListener('stalled', startStallWatch);
                video.addEventListener('playing', clearStallWatch);
                video.addEventListener('pause', clearStallWatch);

                var lastTimeUpdateTs = 0;
                video.addEventListener('timeupdate', function () {
                    var remSec = (video.duration && video.duration > 120) ? (video.duration - video.currentTime) : 999;
                    var nowTs = Date.now();
                    if (remSec > 10 && nowTs - lastTimeUpdateTs < 2000) return;
                    lastTimeUpdateTs = nowTs;

                    // 1. Автостатус: 3+ минуты просмотра → добавляем в «Смотрю»
                    if (getSetting('suite_auto_status') && !autoWatchingDone && video.currentTime >= 180 && lastOpenedMovie && lastOpenedMovie.id) {
                        var curSt = getMovieStatus(lastOpenedMovie.id);
                        if (curSt !== 'watching' && curSt !== 'watched') {
                            setMovieStatus(lastOpenedMovie, 'watching', { silent: true });
                            notify('▶️ Автодобавлено в «Смотрю»: ' + (lastOpenedMovie.title || lastOpenedMovie.name || ''));
                        }
                        autoWatchingDone = true;
                    }

                    // 2. Отслеживаем наличие следующей серии и прогресс (85%+ = серия просмотрена)
                    if (hasNextEpisodeNow()) hadNextEpInPlay = true;

                    if (video.duration && video.duration > 300 && (video.currentTime / video.duration) >= 0.85) {
                        reachedWatchedPct = true;
                        var isPlayingTv = !!(lastOpenedMovie && (lastOpenedMovie.first_air_date || lastOpenedMovie.number_of_seasons || (lastOpenedMovie.name && !lastOpenedMovie.title)));
                        if (isPlayingTv && !epRecordedThisPlay && lastOpenedMovie && lastOpenedMovie.id) {
                            epRecordedThisPlay = true;
                            var epInfo = parseEpisodeFromPlayData(currentPlayData);
                            var progText = recordWatchedEpisode(lastOpenedMovie, epInfo);
                            if (progText) {
                                notify('📺 Прогресс обновлён: ' + progText);
                            }
                        }
                    }

                    // 3. Напоминание о сцене после титров на 92% фильма
                    if (!postCreditNotified && lastOpenedMovie && postCreditCache[lastOpenedMovie.id] && video.duration && video.duration > 300 && (video.currentTime / video.duration) >= 0.92) {
                        postCreditNotified = true;
                        notify('🎬 Есть сцена после титров — не выключай!');
                    }

                    // 4. Следующая серия через 5-8 сек
                    if (!getSetting('suite_next_ep_countdown') || nextEpCanceled) return;
                    if (!video.duration || video.duration < 120) return;
                    var left = Math.ceil(video.duration - video.currentTime);
                    if (left <= 8 && left >= 1) {
                        var hasNext = !!document.querySelector('.player-panel__next');
                        if (hasNext && nextToastEl) {
                            nextToastEl.textContent = '⏭ Следующая серия через ' + left + ' сек... (нажмите для отмены)';
                            nextToastEl.style.display = 'block';
                        }
                    } else if (nextToastEl && nextToastEl.style.display === 'block') {
                        nextToastEl.style.display = 'none';
                    }
                });
            }, 600);
        });

        Lampa.Player.listener.follow('destroy', function () {
            playerActiveFlag = false;
            document.body.classList.remove('lampa-suite-hud-hidden');
            if (playerHudTimer) { clearTimeout(playerHudTimer); playerHudTimer = null; }
            if (videoFilterWatchId) { clearInterval(videoFilterWatchId); videoFilterWatchId = null; }
            if (pauseDimEl) pauseDimEl.style.display = 'none';
            if (nextToastEl) nextToastEl.style.display = 'none';
            if (videoFxOverlayEl) { videoFxOverlayEl.style.display = 'none'; videoFxOverlayEl.style.background = 'none'; }

            if (getSetting('suite_auto_status') && reachedWatchedPct && lastOpenedMovie && lastOpenedMovie.id) {
                var finishedMovie = lastOpenedMovie;
                var wasHadNext = hadNextEpInPlay;
                var isTvFin = !!(finishedMovie.first_air_date || finishedMovie.number_of_seasons || (finishedMovie.name && !finishedMovie.title));

                setTimeout(function () {
                    // Если Lampa сама переключила на следующую серию — ничего не спрашиваем!
                    if (playerActiveFlag) return;
                    var libEntry = getLibraryItem(finishedMovie.id);
                    if (libEntry && (libEntry.status === 'watched' || libEntry.promptedWatched)) return;

                    if (isTvFin) {
                        // Для сериалов/аниме/дорам спрашиваем ТОЛЬКО на реальной финальной серии ПОСЛЕДНЕГО сезона!
                        if (wasHadNext) return;
                        var isEnded = finishedMovie.status === 'Ended' || finishedMovie.status === 'Canceled';
                        if (!isEnded) return;
                        var totalSeasons = finishedMovie.number_of_seasons || (libEntry ? libEntry.seasons : 0) || 1;
                        var curSeason = (libEntry && libEntry.lastSeasonWatched) ? libEntry.lastSeasonWatched : 0;
                        var curEp = (libEntry && libEntry.lastEpWatched) ? libEntry.lastEpWatched : 0;
                        var totalEps = finishedMovie.number_of_episodes || (libEntry ? libEntry.episodes : 0) || 0;
                        var doneEps = libEntry ? Math.max(curEp, libEntry.watchedCount || 0) : 0;

                        if (totalSeasons > 1) {
                            // Если сезонов больше 1 — НИКОГДА не спрашиваем на 1-м, 2-м и т.д. сезоне!
                            if (!curSeason || curSeason < totalSeasons) return;
                            var finalSeasonEps = 0;
                            if (Array.isArray(finishedMovie.seasons)) {
                                for (var si = 0; si < finishedMovie.seasons.length; si++) {
                                    if (finishedMovie.seasons[si] && finishedMovie.seasons[si].season_number === totalSeasons) {
                                        finalSeasonEps = finishedMovie.seasons[si].episode_count || 0;
                                        break;
                                    }
                                }
                            }
                            if (!finalSeasonEps || !curEp || curEp < finalSeasonEps) return;
                        } else {
                            if (!totalEps || doneEps < totalEps) return;
                        }
                    }

                    Lampa.Select.show({
                        title: '✅ Отметить «' + (finishedMovie.title || finishedMovie.name || '') + '» как просмотрено?',
                        items: [
                            { title: '✅ Да, перенести в «Просмотрено»', yes: true },
                            { title: 'Нет, оставить в «Смотрю»', yes: false }
                        ],
                        onSelect: function (s) {
                            if (s.yes) {
                                setMovieStatus(finishedMovie, 'watched');
                            } else {
                                var m = getLibraryMap();
                                if (m[String(finishedMovie.id)]) {
                                    m[String(finishedMovie.id)].promptedWatched = true;
                                    saveLibraryMap(m);
                                }
                            }
                            Lampa.Controller.toggle('content');
                        },
                        onBack: function () { Lampa.Controller.toggle('content'); }
                    });
                }, 1200);
            }
        });
    }

    // --- 4K-СКРИНСЕЙВЕР ПРИ ПРОСТОЕ ---
    var ssIdleTimer = null;
    var ssRotateTimer = null;
    var ssSlides = [];
    var ssIndex = 0;
    var ssEl = null;

    function hideScreensaver() {
        if (ssEl) ssEl.style.display = 'none';
        if (ssRotateTimer) { clearInterval(ssRotateTimer); ssRotateTimer = null; }
    }

    function showScreensaverSlide() {
        if (!ssEl || !ssSlides.length) return;
        var item = ssSlides[ssIndex % ssSlides.length];
        ssIndex++;
        var imgUrl = Lampa.TMDB.image('t/p/original' + item.backdrop_path);
        var now = new Date();
        var hh = (now.getHours() < 10 ? '0' : '') + now.getHours();
        var mm = (now.getMinutes() < 10 ? '0' : '') + now.getMinutes();

        ssEl.style.backgroundImage = 'url("' + imgUrl + '")';
        ssEl.querySelector('.lampa-ss-clock').textContent = hh + ':' + mm;
        ssEl.querySelector('.lampa-ss-title').textContent = item.title || item.name || '';
        ssEl.style.display = 'block';
    }

    function startScreensaver() {
        // Не запускать во время воспроизведения видео
        var v = document.querySelector('video');
        if (v && !v.paused) {
            resetScreensaverIdle();
            return;
        }
        if (!ssEl) {
            ssEl = document.createElement('div');
            ssEl.id = 'lampa-suite-screensaver';
            ssEl.innerHTML = '<div class="lampa-ss-overlay"><div class="lampa-ss-clock">00:00</div><div class="lampa-ss-title"></div><div class="lampa-ss-hint">Нажмите любую кнопку пульта, чтобы вернуться</div></div>';
            document.body.appendChild(ssEl);
        }
        if (ssSlides.length) {
            showScreensaverSlide();
            ssRotateTimer = setInterval(showScreensaverSlide, 12000);
            return;
        }
        fetchTmdb('trending/all/week', 1, function (data) {
            var res = (data && data.results) ? data.results : [];
            ssSlides = res.filter(function (x) { return !!x.backdrop_path; }).slice(0, 12);
            if (ssSlides.length) {
                showScreensaverSlide();
                ssRotateTimer = setInterval(showScreensaverSlide, 12000);
            }
        });
    }

    var lastSsPingTs = 0;

    function resetScreensaverIdle() {
        var now = Date.now();
        var visible = !!(ssEl && ssEl.style.display === 'block');
        if (!visible && now - lastSsPingTs < 1000) return;
        lastSsPingTs = now;
        if (visible) hideScreensaver();
        if (ssIdleTimer) { clearTimeout(ssIdleTimer); ssIdleTimer = null; }
        var mins = parseInt(getSetting('suite_screensaver'), 10) || 0;
        if (mins <= 0 || playerActiveFlag) return;
        ssIdleTimer = setTimeout(startScreensaver, mins * 60000);
    }

    function initScreensaver() {
        ['keydown', 'click', 'touchstart'].forEach(function (evt) {
            window.addEventListener(evt, resetScreensaverIdle, true);
        });
        resetScreensaverIdle();
    }

    // =========================================================================
    // НОВЫЕ ТОП-МОДУЛИ v2.8: КИНО-ПСИХОЛОГ, МУЛЬТИВСЕЛЕННЫЕ, КИНО-КАРТА, ПЛИТКИ НА ГЛАВНОЙ
    // =========================================================================

    // --- #1 КИНО-ПСИХОЛОГ (4 ВОПРОСА -> 3 ИДЕАЛЬНЫХ ПОПАДАНИЯ) ---
    function openCinemaPsychologist() {
        var ans = { energy: '', vibe: '', company: '', format: 'movie' };

        function showResult() {
            notify('🧠 Кино-психолог подбирает 3 идеальных варианта...');
            var isAnime = ans.format === 'anime';
            var media = (ans.format === 'tv' || isAnime) ? 'tv' : 'movie';
            var params = ['vote_average.gte=7.0', 'sort_by=popularity.desc'];

            var genreList = [];
            if (isAnime) {
                genreList.push('16');
                params.push('with_origin_country=JP');
                params.push('vote_count.gte=50');
            } else {
                params.push('without_genres=16');
                params.push(media === 'tv' ? 'vote_count.gte=120' : 'vote_count.gte=400');
            }

            if (ans.vibe === 'dark') genreList.push(media === 'tv' ? '9648' : '53');
            else if (ans.vibe === 'fun') genreList.push('35');
            else if (ans.vibe === 'epic') genreList.push(media === 'tv' ? '10765' : '878');
            else if (ans.vibe === 'warm') genreList.push('18');

            if (ans.energy === 'adrenaline' && !isAnime) genreList.push(media === 'tv' ? '10759' : '28');
            if (ans.format === 'short' && media === 'movie') params.push('with_runtime.lte=98&with_runtime.gte=65');

            if (genreList.length) params.push('with_genres=' + genreList.join(','));

            var page = Math.floor(Math.random() * 4) + 1;
            var url = 'discover/' + media + '?' + params.join('&');

            fetchTmdb(url, page, function (data) {
                var list = filterOutBlacklisted((data && data.results) ? data.results : []);
                if (list.length < 3) {
                    fetchTmdb(url, 1, function (fb) {
                        presentTop3(filterOutBlacklisted((fb && fb.results) ? fb.results : []), media);
                    }, function () { notify('Ошибка TMDB'); });
                    return;
                }
                presentTop3(list, media);
            }, function () {
                notify('Ошибка подключения к TMDB');
            });
        }

        function presentTop3(list, media) {
            if (!list.length) {
                notify('Не нашлось совпадений — попробуйте другие ответы');
                return;
            }
            list.sort(function () { return Math.random() - 0.5; });
            var top3 = list.slice(0, 3);
            var items = top3.map(function (m, i) {
                var yr = (m.release_date || m.first_air_date || '').slice(0, 4);
                var rt = m.vote_average ? m.vote_average.toFixed(1) : '?';
                return {
                    title: (i + 1) + '. ' + (m.title || m.name) + (yr ? ' (' + yr + ')' : '') + ' • ★ ' + rt,
                    subtitle: (m.overview || 'Идеально подходит под твой настрой').slice(0, 115),
                    movie: m
                };
            });
            items.push({ title: '🔄 Подобрать ещё 3 варианта', again: true });

            Lampa.Select.show({
                title: '🧠 Твои 3 идеальных попадания',
                items: items,
                onSelect: function (sel) {
                    if (sel.again) showResult();
                    else openCardDirectly(sel.movie, media);
                },
                onBack: function () {
                    Lampa.Controller.toggle('content');
                }
            });
        }

        function q4() {
            Lampa.Select.show({
                title: '🧠 Кино-психолог (4/4): Сколько есть времени?',
                items: [
                    { title: '⏱️ Короткий фильм (до 95 мин)', val: 'short' },
                    { title: '🎬 Полноценный фильм', val: 'movie' },
                    { title: '📺 Залипнуть в сериал', val: 'tv' },
                    { title: '🎌 Залипнуть в аниме', val: 'anime' }
                ],
                onSelect: function (s) { ans.format = s.val; showResult(); },
                onBack: q3
            });
        }

        function q3() {
            Lampa.Select.show({
                title: '🧠 Кино-психолог (3/4): С кем смотришь?',
                items: [
                    { title: '🎧 Один — полное погружение', val: 'solo' },
                    { title: '💑 Вдвоём', val: 'pair' },
                    { title: '🎉 С друзьями / компанией', val: 'party' }
                ],
                onSelect: function (s) { ans.company = s.val; q4(); },
                onBack: q2
            });
        }

        function q2() {
            Lampa.Select.show({
                title: '🧠 Кино-психолог (2/4): Какую атмосферу хочешь?',
                items: [
                    { title: '🌑 Мрачную, с интригой и твистами', val: 'dark' },
                    { title: '🚀 Эпичную (Sci-Fi / Фэнтези / Космос)', val: 'epic' },
                    { title: '😂 Лёгкую и весёлую', val: 'fun' },
                    { title: '❤️ Душевную и глубокую', val: 'warm' }
                ],
                onSelect: function (s) { ans.vibe = s.val; q3(); },
                onBack: q1
            });
        }

        function q1() {
            Lampa.Select.show({
                title: '🧠 Кино-психолог (1/4): Как ты себя чувствуешь?',
                items: [
                    { title: '⚡ Хочу адреналин и драйв', val: 'adrenaline' },
                    { title: '🛋️ Устал, хочу отключить мозг', val: 'chill' },
                    { title: '🧩 Бодрый, хочу поломать голову', val: 'smart' },
                    { title: '🌧️ Хочу сильных эмоций', val: 'feel' }
                ],
                onSelect: function (s) { ans.energy = s.val; q2(); },
                onBack: function () { Lampa.Controller.toggle('content'); }
            });
        }

        q1();
    }

    // --- #4 ГИД ПО МУЛЬТИВСЕЛЕННЫМ И ХРОНОЛОГИИ ---
    var MULTIVERSE_GUIDES = [
        {
            title: '⚔️ Fate (Аниме — правильный порядок)',
            subtitle: '5 ключевых частей без спойлеров',
            steps: [
                { label: '1. Fate/stay night: Unlimited Blade Works (2014)', q: 'Fate/stay night: Unlimited Blade Works', media: 'tv' },
                { label: '2. Fate/stay night: Heaven\'s Feel I. Presage Flower', q: 'Fate/stay night: Heaven\'s Feel', media: 'movie' },
                { label: '3. Fate/stay night: Heaven\'s Feel II. Lost Butterfly', q: 'Lost Butterfly', media: 'movie' },
                { label: '4. Fate/stay night: Heaven\'s Feel III. Spring Song', q: 'Spring Song', media: 'movie' },
                { label: '5. Fate/Zero (Приквел — смотреть после основного)', q: 'Fate/Zero', media: 'tv' }
            ]
        },
        {
            title: '🌸 Monogatari Series (Аниме — порядок выхода)',
            subtitle: 'Главные арки истории Арараги',
            steps: [
                { label: '1. Bakemonogatari (Истории монстров)', q: 'Bakemonogatari', media: 'tv' },
                { label: '2. Kizumonogatari I: Tekketsu (Фильм 1)', q: 'Kizumonogatari', media: 'movie' },
                { label: '3. Nisemonogatari (Истории подделок)', q: 'Nisemonogatari', media: 'tv' },
                { label: '4. Monogatari Series: Second Season', q: 'Monogatari Series: Second Season', media: 'tv' },
                { label: '5. Owarimonogatari (Истории финала)', q: 'Owarimonogatari', media: 'tv' }
            ]
        },
        {
            title: '⭐ Невероятные приключения ДжоДжо (JoJo)',
            subtitle: 'Все части по порядку от Джонатана до Джолин',
            steps: [
                { label: '1. JoJo\'s Bizarre Adventure (Части 1–2: Phantom Blood & Battle Tendency)', q: 'JoJo\'s Bizarre Adventure', media: 'tv' },
                { label: '2. Stardust Crusaders (Часть 3)', q: 'Stardust Crusaders', media: 'tv' },
                { label: '3. Diamond Is Unbreakable (Часть 4)', q: 'Diamond Is Unbreakable', media: 'tv' },
                { label: '4. Golden Wind (Часть 5)', q: 'Golden Wind', media: 'tv' },
                { label: '5. Stone Ocean (Часть 6)', q: 'Stone Ocean', media: 'tv' }
            ]
        },
        {
            title: '💍 Средиземье: Хоббит + Властелин колец (Хронология)',
            subtitle: '6 фильмов от похода Бильбо до Роковой горы',
            steps: [
                { label: '1. Хоббит: Нежданное путешествие (2012)', q: 'The Hobbit: An Unexpected Journey', media: 'movie' },
                { label: '2. Хоббит: Пустошь Смауга (2013)', q: 'The Hobbit: The Desolation of Smaug', media: 'movie' },
                { label: '3. Хоббит: Битва пяти воинств (2014)', q: 'The Hobbit: The Battle of the Five Armies', media: 'movie' },
                { label: '4. Властелин колец: Братство кольца (2001)', q: 'The Lord of the Rings: The Fellowship of the Ring', media: 'movie' },
                { label: '5. Властелин колец: Две крепости (2002)', q: 'The Lord of the Rings: The Two Towers', media: 'movie' },
                { label: '6. Властелин колец: Возвращение короля (2003)', q: 'The Lord of the Rings: The Return of the King', media: 'movie' }
            ]
        },
        {
            title: '🌌 Звёздные войны (Хронология сюжета)',
            subtitle: 'От Эпизода I и Изгоя-один до Эпизода IX',
            steps: [
                { label: '1. Эпизод I: Скрытая угроза (1999)', q: 'Star Wars: Episode I - The Phantom Menace', media: 'movie' },
                { label: '2. Эпизод II: Атака клонов (2002)', q: 'Star Wars: Episode II - Attack of the Clones', media: 'movie' },
                { label: '3. Эпизод III: Месть ситхов (2005)', q: 'Star Wars: Episode III - Revenge of the Sith', media: 'movie' },
                { label: '4. Изгой-один: Звёздные войны (2016)', q: 'Rogue One: A Star Wars Story', media: 'movie' },
                { label: '5. Эпизод IV: Новая надежда (1977)', q: 'Star Wars', media: 'movie' },
                { label: '6. Эпизод V: Империя наносит ответный удар (1980)', q: 'The Empire Strikes Back', media: 'movie' },
                { label: '7. Эпизод VI: Возвращение джедая (1983)', q: 'Return of the Jedi', media: 'movie' }
            ]
        },
        {
            title: '🛡️ Marvel (MCU — Сага Бесконечности, главные фильмы)',
            subtitle: 'Ключевые главы от Железного человека до Финала',
            steps: [
                { label: '1. Первый мститель (2011)', q: 'Captain America: The First Avenger', media: 'movie' },
                { label: '2. Железный человек (2008)', q: 'Iron Man', media: 'movie' },
                { label: '3. Мстители (2012)', q: 'The Avengers', media: 'movie' },
                { label: '4. Стражи Галактики (2014)', q: 'Guardians of the Galaxy', media: 'movie' },
                { label: '5. Первый мститель: Противостояние (2016)', q: 'Captain America: Civil War', media: 'movie' },
                { label: '6. Тор: Рагнарёк (2017)', q: 'Thor: Ragnarok', media: 'movie' },
                { label: '7. Мстители: Война бесконечности (2018)', q: 'Avengers: Infinity War', media: 'movie' },
                { label: '8. Мстители: Финал (2019)', q: 'Avengers: Endgame', media: 'movie' }
            ]
        },
        {
            title: '👻 Вселенная Заклятия (Хронология ужасов)',
            subtitle: 'От Проклятия монахини до Заклятия 3',
            steps: [
                { label: '1. Проклятие монахини (2018)', q: 'The Nun', media: 'movie' },
                { label: '2. Проклятие Аннабель: Зарождение зла (2017)', q: 'Annabelle: Creation', media: 'movie' },
                { label: '3. Проклятие Аннабель (2014)', q: 'Annabelle', media: 'movie' },
                { label: '4. Заклятие (2013)', q: 'The Conjuring', media: 'movie' },
                { label: '5. Заклятие 2 (2016)', q: 'The Conjuring 2', media: 'movie' },
                { label: '6. Заклятие 3: По воле дьявола (2021)', q: 'The Conjuring: The Devil Made Me Do It', media: 'movie' }
            ]
        }
    ];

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

    function initHomeQuickTiles() {
        // Убрали некликабельную вставку на Главной — все быстрые кнопки уже нативно работают в верхней шапке и левом меню
        $('.lampa-suite-tiles-wrap, .lampa-suite-cw-section').remove();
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

    function openAiAdvisor() {
        if (!Lampa.Input || !Lampa.Input.edit) {
            notify('Ввод текста недоступен');
            return;
        }
        Lampa.Input.edit({
            title: '🤖 ИИ-Советник: опишите, что хотите посмотреть',
            value: '',
            free: true,
            nosave: true
        }, function (query) {
            if (!query || !query.trim()) return;
            notify('🤖 Gemini AI подбирает 5 вариантов...');

            var prompt = 'Ты эксперт по кино, сериалам, аниме и дорамам. Пользователь просит: "' + query.trim() + '". ' +
                'Подбери ровно 5 самых точных рекомендаций. Верни ТОЛЬКО валидный JSON-массив без markdown и лишнего текста в формате: ' +
                '[{"title":"Русское название","search":"Original English or Japanese title for TMDB","media":"movie или tv","reason":"Коротко до 90 символов на русском, почему подходит"}]';

            callGeminiAi(prompt, function (text) {
                var arr = parseAiJsonArray(text);
                if (!arr || !arr.length) {
                    notify('ИИ вернул нестандартный ответ, попробуйте переформулировать');
                    return;
                }
                var items = arr.map(function (it, idx) {
                    return {
                        title: (idx + 1) + '. ' + (it.title || it.search),
                        subtitle: it.reason || '',
                        aiItem: it
                    };
                });
                Lampa.Select.show({
                    title: '🤖 Рекомендации Gemini AI',
                    items: items,
                    onSelect: function (sel) {
                        openAiPickedTitle(sel.aiItem);
                    },
                    onBack: function () {
                        Lampa.Controller.toggle('content');
                    }
                });
            }, function (err) {
                if (err !== 'no_key') notify('❌ Ошибка Gemini AI (' + err + ')');
            });
        });
    }

    function openAiPlotFinder() {
        if (!Lampa.Input || !Lampa.Input.edit) return;
        Lampa.Input.edit({
            title: '🔍 ИИ-Поиск по сюжету: опишите сцену или идею',
            value: '',
            free: true,
            nosave: true
        }, function (query) {
            if (!query || !query.trim()) return;
            notify('🔍 Gemini AI ищет по вашему описанию...');

            var prompt = 'Пользователь пытается вспомнить фильм, сериал, аниме или дораму по описанию: "' + query.trim() + '". ' +
                'Назови 3 наиболее вероятных варианта. Верни ТОЛЬКО валидный JSON-массив без markdown: ' +
                '[{"title":"Русское название (Год)","search":"Original title for TMDB","media":"movie или tv","reason":"Почему это именно он (до 95 символов)"}]';

            callGeminiAi(prompt, function (text) {
                var arr = parseAiJsonArray(text);
                if (!arr || !arr.length) {
                    notify('Не удалось распознать ответ ИИ');
                    return;
                }
                var items = arr.map(function (it, idx) {
                    return {
                        title: (idx + 1) + '. ' + (it.title || it.search),
                        subtitle: it.reason || '',
                        aiItem: it
                    };
                });
                Lampa.Select.show({
                    title: '🔍 Найденные варианты (Gemini AI)',
                    items: items,
                    onSelect: function (sel) {
                        openAiPickedTitle(sel.aiItem);
                    },
                    onBack: function () {
                        Lampa.Controller.toggle('content');
                    }
                });
            }, function (err) {
                if (err !== 'no_key') notify('❌ Ошибка Gemini AI (' + err + ')');
            });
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

    function openAiSearchHub() {
        Lampa.Select.show({
            title: '✨ ИИ-Поиск и Подбор (Gemini AI)',
            items: [
                { title: '🔎 Быстрый поиск (чипы + история TMDB)', subtitle: 'Находит всё, включая Просмотрено и Смотрю', act: 'quick_search' },
                { title: '🤖 Мои ИИ-витрины (генератор одной фразой)', subtitle: 'Создать полку из 12 карточек и сохранить в Подборках', act: 'showcases' },
                { title: '📰 Еженедельный ИИ-Дайджест премьер', subtitle: 'Новинки недели кино, дорам и аниме', act: 'digest' },
                { title: '🎯 ИИ-Подборка строго под мой вкус', subtitle: 'Анализирует твою Историю/Избранное → 5 скрытых шедевров', act: 'taste' },
                { title: '🤖 Подобрать по смыслу / описанию', subtitle: 'Например: «мрачное аниме где гг скрывает силу»', act: 'advisor' },
                { title: '🔍 Найти фильм по сюжету / сцене', subtitle: 'Опишите, что помните — ИИ угадает название', act: 'plot' }
            ],
            onSelect: function (sel) {
                if (sel.act === 'quick_search') openQuickSearchChips();
                else if (sel.act === 'showcases') openSavedAiShowcases();
                else if (sel.act === 'digest') openWeeklyAiDigest();
                else if (sel.act === 'taste') openAiPersonalCurator();
                else if (sel.act === 'advisor') openAiAdvisor();
                else openAiPlotFinder();
            },
            onBack: function () {
                Lampa.Controller.toggle('content');
            }
        });
    }

    function openAiPersonalCurator() {
        var list = getContinueWatchingList('all');
        if (!list.length) {
            var fav = Lampa.Storage.get('favorite', {});
            list = (fav && Array.isArray(fav.card)) ? fav.card.slice(0, 10) : [];
        }
        if (!list.length) {
            notify('Сначала посмотрите или добавьте в Избранное хотя бы пару фильмов/аниме');
            return;
        }
        var titles = list.slice(0, 10).map(function (c) {
            return (c.title || c.name || '') + ' (' + (c.release_date || c.first_air_date || '').slice(0, 4) + ')';
        }).join(', ');

        notify('🎯 Gemini AI изучает твой вкус и ищет 5 шедевров...');
        var prompt = 'Вот последние фильмы, сериалы и аниме, которые смотрел пользователь: ' + titles + '. ' +
            'На основе этого вкуса подбери ровно 5 сильных, но НЕ очевидных рекомендаций (которых нет в списке выше). ' +
            'Верни ТОЛЬКО валидный JSON-массив без markdown: ' +
            '[{"title":"Русское название","search":"Original title for TMDB","media":"movie или tv","reason":"Почему точно зайдёт (до 90 символов)"}]';

        callGeminiAi(prompt, function (text) {
            var arr = parseAiJsonArray(text);
            if (!arr || !arr.length) {
                notify('Не удалось разобрать ответ ИИ, попробуйте снова');
                return;
            }
            var items = arr.map(function (it, idx) {
                return {
                    title: (idx + 1) + '. ' + (it.title || it.search),
                    subtitle: it.reason || '',
                    aiItem: it
                };
            });
            Lampa.Select.show({
                title: '🎯 ИИ-Подборка под твой вкус',
                items: items,
                onSelect: function (sel) { openAiPickedTitle(sel.aiItem); },
                onBack: function () { Lampa.Controller.toggle('content'); }
            });
        }, function (err) {
            if (err !== 'no_key') notify('❌ Ошибка Gemini AI (' + err + ')');
        });
    }

    function openAiSeasonRecap(movie) {
        var title = movie.title || movie.name || '';
        var seasons = movie.number_of_seasons || 1;
        var libItem = getLibraryItem(movie.id);
        var curS = (libItem && libItem.lastSeasonWatched) ? libItem.lastSeasonWatched : 0;
        var curE = (libItem && libItem.lastEpWatched) ? libItem.lastEpWatched : 0;

        function runRecapPrompt(limitLabel, strictRule) {
            notify('📖 Gemini AI готовит пересказ «' + title + '»' + (limitLabel ? ' (' + limitLabel + ')' : '') + '...');
            var prompt = 'Сделай краткий, понятный и увлекательный пересказ сюжета сериала/аниме "' + title + '" ' +
                '(всего сезонов: ' + seasons + '). ' + strictRule +
                ' Без markdown-звёздочек, 4 коротких абзаца на русском языке.';
            callGeminiAi(prompt, function (text) {
                showAiTextModal('📖 Пересказ' + (limitLabel ? ' ' + limitLabel : '') + ': ' + title, text);
            }, function (err) {
                if (err !== 'no_key') notify('❌ Ошибка Gemini AI (' + err + ')');
            });
        }

        if (curS > 0 || curE > 0) {
            var label = 'до S' + (curS || 1) + (curE ? 'E' + curE : '');
            runRecapPrompt(
                label,
                'СТРОГОЕ ОГРАНИЧЕНИЕ: зритель остановился ровно на Сезоне ' + (curS || 1) + (curE ? ', Серии ' + curE : '') +
                '. Перескажи ТОЛЬКО события ДО этой серии включительно. СТРОГО ЗАПРЕЩЕНО упоминать любые события, повороты или смерти персонажей ПОСЛЕ этой точки (0% спойлеров вперёд)!'
            );
            return;
        }

        var items = [{ title: '🌱 Вводный пересказ (без спойлеров)', sNum: 0 }];
        for (var i = 1; i <= Math.min(seasons, 10); i++) {
            items.push({ title: '📖 Пересказ строго до конца Сезона ' + i, sNum: i });
        }
        Lampa.Select.show({
            title: '📖 До какого места пересказать?',
            items: items,
            onSelect: function (sel) {
                if (sel.sNum === 0) {
                    runRecapPrompt('без спойлеров', 'Перескажи только завязку и основной мир без спойлеров к развитию сюжета.');
                } else {
                    runRecapPrompt(
                        'до S' + sel.sNum,
                        'Перескажи ТОЛЬКО события с начала и строго до конца Сезона ' + sel.sNum + '. СТРОГО БЕЗ спойлеров к Сезону ' + (sel.sNum + 1) + ' и далее!'
                    );
                }
            },
            onBack: function () { Lampa.Controller.toggle('content'); }
        });
    }

    function openAiEndingExplainer(movie) {
        var title = movie.title || movie.name || '';
        var yr = (movie.release_date || movie.first_air_date || '').slice(0, 4);

        Lampa.Select.show({
            title: '⚠️ Осторожно: СПОЙЛЕРЫ!',
            items: [
                { title: '🧩 Да, я уже смотрел — объяснить концовку', go: true },
                { title: '← Отмена', go: false }
            ],
            onSelect: function (sel) {
                if (!sel.go) {
                    Lampa.Controller.toggle('content');
                    return;
                }
                notify('🧩 Gemini AI разбирает финал «' + title + '»...');
                var prompt = 'Объясни подробно, но ёмко смысл концовки фильма/сериала/аниме "' + title + '" (' + yr + ') на русском языке. ' +
                    'Разбери главные детали и скрытый смысл финала (без markdown-звёздочек, 4 коротких абзаца).';

                callGeminiAi(prompt, function (text) {
                    showAiTextModal('🧩 Разбор финала: ' + title, text);
                }, function (err) {
                    if (err !== 'no_key') notify('❌ Ошибка Gemini AI (' + err + ')');
                });
            },
            onBack: function () { Lampa.Controller.toggle('content'); }
        });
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

    // --- ФОНОВЫЙ ЭМБИЕНТ МЕНЮ (PS5 VIBES) + ТАКТИЛЬНЫЕ ЗВУКИ ПУЛЬТА ---
    var uiAudioCtx = null;
    var ambientGain = null;
    var ambientOscs = [];

    function getUiAudioCtx() {
        try {
            var AC = window.AudioContext || window.webkitAudioContext;
            if (!AC) return null;
            if (!uiAudioCtx) uiAudioCtx = new AC();
            if (uiAudioCtx.state === 'suspended' && uiAudioCtx.resume) uiAudioCtx.resume();
            return uiAudioCtx;
        } catch (e) {
            return null;
        }
    }

    function stopMenuAmbientAudio() {
        try {
            if (ambientGain && uiAudioCtx) {
                ambientGain.gain.setTargetAtTime(0.0001, uiAudioCtx.currentTime, 0.3);
            }
            setTimeout(function () {
                ambientOscs.forEach(function (o) { try { o.stop(); } catch (e) {} });
                ambientOscs = [];
            }, 600);
        } catch (e) {}
    }

    function syncMenuAmbientAudio() {
        var enabled = !!getSetting('suite_menu_ambient');
        if (!enabled || playerActiveFlag) {
            stopMenuAmbientAudio();
            return;
        }
        if (ambientOscs.length) return;

        var ctx = getUiAudioCtx();
        if (!ctx) return;

        try {
            var filter = ctx.createBiquadFilter();
            filter.type = 'lowpass';
            filter.frequency.value = 340;

            ambientGain = ctx.createGain();
            ambientGain.gain.value = 0.001;
            ambientGain.gain.setTargetAtTime(0.025, ctx.currentTime, 1.2);

            filter.connect(ambientGain);
            ambientGain.connect(ctx.destination);

            // Тёплый космический аккорд (C2 + G2 + B2)
            [65.41, 98.0, 123.47].forEach(function (freq) {
                var osc = ctx.createOscillator();
                osc.type = 'sine';
                osc.frequency.value = freq;
                osc.connect(filter);
                osc.start();
                ambientOscs.push(osc);
            });
        } catch (e) {}
    }

    function playTactileClick(isEnter) {
        if (!getSetting('suite_ui_sounds') || playerActiveFlag) return;
        var ctx = getUiAudioCtx();
        if (!ctx) return;
        try {
            var osc = ctx.createOscillator();
            var g = ctx.createGain();
            osc.type = 'sine';
            osc.frequency.value = isEnter ? 540 : 320;
            g.gain.setValueAtTime(0.035, ctx.currentTime);
            g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + (isEnter ? 0.055 : 0.03));
            osc.connect(g);
            g.connect(ctx.destination);
            osc.start();
            osc.stop(ctx.currentTime + 0.06);
        } catch (e) {}
    }

    function formatSecondsClock(sec) {
        sec = Math.max(0, Math.floor(sec || 0));
        var h = Math.floor(sec / 3600);
        var m = Math.floor((sec % 3600) / 60);
        var s = sec % 60;
        return (h > 0 ? (h < 10 ? '0' : '') + h + ':' : '') + (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s;
    }

    function handlePlayerDigitSeek(code) {
        if (!playerActiveFlag || !getSetting('suite_player_num_seek')) return false;
        var digit = -1;
        if (code >= 48 && code <= 57) digit = code - 48;
        else if (code >= 96 && code <= 105) digit = code - 96;
        if (digit === -1) return false;
        var v = document.querySelector('video');
        if (!v || !v.duration || v.duration < 30 || isNaN(v.duration)) return false;
        var pct = digit * 10;
        var target = v.duration * (pct / 100);
        try {
            v.currentTime = target;
            resetPlayerHudAutoHide();
            notify('⏩ ' + pct + '% (' + formatSecondsClock(target) + ')');
            return true;
        } catch (e) {
            return false;
        }
    }

    var removedColorListeners = [];

    // Хирургическое отключение/восстановление встроенного src/services/remote_favorites.js в Lampa.Keypad.listener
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

    function initUiSounds() {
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
            if ($('body').hasClass('settings--open') && (color === 'red' || color === 'green')) {
                try {
                    if (Lampa.Controller && Lampa.Controller.enabled && Lampa.Controller.enabled().name === 'settings') {
                        Lampa.Controller.back();
                    }
                } catch (eS) {}
            }
            try {
                if (color === 'red') openModsTvIptv();
                else if (color === 'green') openLibraryScreen('watching');
                else if (color === 'yellow') openAiSearchHub();
                else if (color === 'blue') openQuickHub();
            } catch (eAct) {}
        }

        // Уровень 0: отключаем встроенный remote_favorites.js (403=book, 404=like, 405=wath, 406=history) + повторно на 1.5с/4с
        syncLampaRemoteFavoritesHook();
        setTimeout(syncLampaRemoteFavoritesHook, 1500);
        setTimeout(syncLampaRemoteFavoritesHook, 4000);

        // Прямая подписка на Lampa.Keypad.listener (резерв, если обёртка send не сработает)
        try {
            if (Lampa.Keypad && Lampa.Keypad.listener && typeof Lampa.Keypad.listener.follow === 'function' && !Lampa.Keypad.listener._suiteColorSub) {
                Lampa.Keypad.listener._suiteColorSub = true;
                var suiteColorHandler = function (e) {
                    var code = (e && (e.code || e.keyCode)) || 0;
                    var color = detectColorButton(code, '');
                    var modalOpen = isOverlayModalOpen();
                    if (color && getSetting('suite_color_keys') && !playerActiveFlag && !modalOpen) {
                        suppressFavoriteUntil = Date.now() + 500;
                        triggerColorButtonAction(color);
                    }
                };
                suiteColorHandler._isSuiteColor = true;
                Lampa.Keypad.listener.follow('keydown', suiteColorHandler);
            }
        } catch (eKpSub) {}

        // Уровень 1: перехват Lampa.Keypad.listener.send до того, как событие получат Lampa / MODS's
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
                    var modalOpen = isOverlayModalOpen();
                    if (color && getSetting('suite_color_keys') && !playerActiveFlag && !modalOpen && (eventName === 'keydown' || eventName === 'keyup')) {
                        suppressFavoriteUntil = Date.now() + 500;
                        if (eventName === 'keydown') triggerColorButtonAction(color);
                        return;
                    }
                    return origSend.apply(this, arguments);
                };
            }
        } catch (eKp) {}

        // Уровень 3: блокировка паразитного перехода в «Избранное / Просмотры / Закладки» (favorite/bookmarks) в течение 500 мс после нажатия цветной кнопки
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

        // Уровень 2: глобальный capture на window
        function handleGlobalRemoteKey(e) {
            var code = e.keyCode || e.which || 0;
            var keyName = String(e.key || '');

            if (Date.now() < remoteKeyTestUntil && e.type === 'keydown' && code !== 13 && code !== 37 && code !== 38 && code !== 39 && code !== 40) {
                notify('🔧 Пульт: keyCode=' + code + ', key=' + keyName);
            }

            var modalOpen = isOverlayModalOpen();

            // Перемотка по цифрам 0–9 в плеере (как на YouTube)
            if (e.type === 'keydown' && playerActiveFlag && !modalOpen) {
                if (handlePlayerDigitSeek(code)) {
                    e.preventDefault();
                    e.stopPropagation();
                    return;
                }
            }

            var color = detectColorButton(code, keyName);
            if (getSetting('suite_color_keys') && !playerActiveFlag && !modalOpen && color) {
                e.preventDefault();
                e.stopPropagation();
                if (e.stopImmediatePropagation) e.stopImmediatePropagation();
                suppressFavoriteUntil = Date.now() + 500;
                if (e.type === 'keydown') triggerColorButtonAction(color);
                return;
            }

            if (e.type === 'keydown') {
                markRemoteActivity();
                if (code === 13) playTactileClick(true);
                else if (code === 37 || code === 38 || code === 39 || code === 40) playTactileClick(false);
                if (getSetting('suite_menu_ambient') && !playerActiveFlag && !ambientOscs.length) {
                    syncMenuAmbientAudio();
                }
            }
        }

        window.addEventListener('keydown', handleGlobalRemoteKey, true);
        window.addEventListener('keyup', handleGlobalRemoteKey, true);

        if (Lampa.Player && Lampa.Player.listener) {
            Lampa.Player.listener.follow('start', stopMenuAmbientAudio);
            Lampa.Player.listener.follow('destroy', function () {
                setTimeout(syncMenuAmbientAudio, 500);
            });
        }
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

    // =========================================================================
    // V5.0.0 — HISENSE VIDAA 9.09 RAM BOOST, ИНТРО, HERO, СВЯЗИ, ФИЛЛЕРЫ,
    // НАГРАДЫ, AMBILIGHT, ПЕРЕВОД, X-RAY, ТЕСТ СЕТИ, ВИТРИНЫ ИИ, КВИЗ, ДАЙДЖЕСТ, ПУЛЬС 24Ч
    // =========================================================================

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

    function runVidaaRamBoost(showToast) {
        var clearedImgs = 0;
        try {
            var inactive = document.querySelectorAll('.activity:not(.activity--active)');
            if (inactive.length > 1) {
                for (var i = 0; i < inactive.length - 1; i++) {
                    var imgs = inactive[i].querySelectorAll('img');
                    for (var j = 0; j < imgs.length; j++) {
                        if (imgs[j].getAttribute('src') && imgs[j].getAttribute('src').indexOf('data:image') !== 0) {
                            imgs[j].setAttribute('data-src', imgs[j].getAttribute('src'));
                            imgs[j].removeAttribute('src');
                            clearedImgs++;
                        }
                    }
                }
            }
            var ongoingKeys = Object.keys(tvOngoingCache);
            if (ongoingKeys.length > 180) {
                tvOngoingCache = {};
            }
            var trCache = Lampa.Storage.get(STORAGE_TR_CACHE, {});
            if (trimCacheObject(trCache, 80, 50)) Lampa.Storage.set(STORAGE_TR_CACHE, trCache);
            var awCache = Lampa.Storage.get(STORAGE_AWARDS_CACHE, {});
            if (trimCacheObject(awCache, 80, 50)) Lampa.Storage.set(STORAGE_AWARDS_CACHE, awCache);
            if ((parseInt(getSetting('suite_screensaver'), 10) || 0) === 0 && ssSlides.length) {
                ssSlides = [];
            }
        } catch (e) {}
        if (showToast) {
            notify('🧹 RAM Boost выполнен! Выгружено текстур: ' + clearedImgs + ', кэши оптимизированы');
        }
    }

    function runBootIntro() {
        if (!getSetting('suite_boot_intro') || getSetting('suite_reduce_motion') || getSetting('suite_turbo_mode')) return;
        if (document.getElementById('lampa-suite-boot')) return;
        var hr = new Date().getHours();
        var greet = hr < 6 ? 'Доброй ночи' : (hr < 12 ? 'Доброе утро' : (hr < 18 ? 'Добрый день' : 'Добрый вечер'));
        var watching = getLibraryList('watching', 'all');
        var newEps = watching.filter(function (x) { return x.hasNewEp || x.hasNewSeason; }).length;
        var summary = watching.length
            ? ('В «Смотрю»: ' + watching.length + (newEps ? (' • 🆕 Новых серий: ' + newEps) : ' • Всё актуально'))
            : 'Ваша консоль кино и аниме готова к вечеру';

        var el = document.createElement('div');
        el.id = 'lampa-suite-boot';
        el.innerHTML =
            '<div class="lampa-suite-boot-logo">TOKYO+</div>' +
            '<div class="lampa-suite-boot-sub">' + greet + ' • Lampa Suite v' + PLUGIN_VERSION + '</div>' +
            '<div class="lampa-suite-boot-meta">' + summary + '</div>';
        document.body.appendChild(el);

        setTimeout(function () {
            el.classList.add('hide');
            setTimeout(function () {
                if (el && el.parentNode) el.parentNode.removeChild(el);
            }, 520);
        }, 1650);
    }

    // --- ГИД ПО ПЕРЕВОДУ ОПИСАНИЙ (GEMINI AI + КЭШ) ---
    function needsRussianTranslation(text) {
        var s = String(text || '').trim();
        if (s.length < 25) return false;
        return !/[А-Яа-яЁё]{3,}/.test(s);
    }

    function applyTranslationToCardDom(render, ruText) {
        if (!render || !render.length || !ruText) return;
        var descr = render.find('.full-descr__text, .full-start-new__description, .full-start__description').first();
        if (descr.length) {
            descr.text(ruText + '  [🌐 ИИ]');
        }
    }

    function applyCachedOrAutoTranslation(movie, render) {
        if (!movie || !movie.id) return;
        var cache = Lampa.Storage.get(STORAGE_TR_CACHE, {});
        if (cache && cache[movie.id] && cache[movie.id].text) {
            applyTranslationToCardDom(render, cache[movie.id].text);
            return;
        }
        if (getSetting('suite_auto_translate') && String(getSetting('suite_gemini_key') || '').trim() && needsRussianTranslation(movie.overview)) {
            translateCardOverview(movie, render, true);
        }
    }

    function translateCardOverview(movie, render, silent) {
        var raw = String((movie && movie.overview) || '').trim();
        if (!raw) {
            if (!silent) notify('Описание отсутствует');
            return;
        }
        var cache = Lampa.Storage.get(STORAGE_TR_CACHE, {});
        if (cache && cache[movie.id] && cache[movie.id].text) {
            applyTranslationToCardDom(render, cache[movie.id].text);
            if (!silent) showAiTextModal('🌐 Перевод: ' + (movie.title || movie.name || ''), cache[movie.id].text);
            return;
        }
        if (!silent) notify('🌐 Переводим описание через Gemini AI...');
        var prompt = 'Переведи следующее описание фильма/сериала/аниме на естественный русский язык. Верни ТОЛЬКО перевод без вступлений и кавычек:\n' + raw.slice(0, 1200);
        callGeminiAi(prompt, function (ruText) {
            var clean = String(ruText || '').replace(/\*\*/g, '').trim();
            if (!clean) return;
            var c2 = Lampa.Storage.get(STORAGE_TR_CACHE, {});
            c2[movie.id] = { ts: Date.now(), text: clean };
            trimCacheObject(c2, 80, 50);
            Lampa.Storage.set(STORAGE_TR_CACHE, c2);
            applyTranslationToCardDom(render, clean);
            if (!silent) showAiTextModal('🌐 Перевод: ' + (movie.title || movie.name || ''), clean);
        }, function (err) {
            if (!silent && err !== 'no_key') notify('❌ Ошибка перевода (' + err + ')');
        });
    }

    // --- ДИНАМИЧЕСКИЙ AMBILIGHT / MATERIAL YOU В КАРТОЧКЕ ---
    var ambilightCache = {};

    function applyCardAmbilight(movie, render) {
        if (getSetting('suite_turbo_mode') || !getSetting('suite_card_ambilight') || !movie || !movie.id || !movie.poster_path || !render || !render.length) return;
        function applyHex(rgb) {
            if (!rgb) return;
            render[0].style.setProperty('--suite-card-accent', rgb);
            render[0].classList.add('lampa-suite-ambilight');
        }
        if (ambilightCache[movie.id]) {
            applyHex(ambilightCache[movie.id]);
            return;
        }
        try {
            var img = new Image();
            img.crossOrigin = 'anonymous';
            img.onload = function () {
                try {
                    var canvas = document.createElement('canvas');
                    canvas.width = 12;
                    canvas.height = 12;
                    var ctx = canvas.getContext('2d');
                    if (!ctx) return;
                    ctx.drawImage(img, 0, 0, 12, 12);
                    var data = ctx.getImageData(0, 0, 12, 12).data;
                    var r = 0, g = 0, b = 0, n = 0;
                    for (var i = 0; i < data.length; i += 4) {
                        var cr = data[i], cg = data[i + 1], cb = data[i + 2];
                        var max = Math.max(cr, cg, cb);
                        var min = Math.min(cr, cg, cb);
                        if (max > 45 && max - min > 22) {
                            r += cr; g += cg; b += cb; n++;
                        }
                    }
                    if (!n) return;
                    r = Math.min(235, Math.max(95, Math.round(r / n)));
                    g = Math.min(235, Math.max(95, Math.round(g / n)));
                    b = Math.min(235, Math.max(95, Math.round(b / n)));
                    var rgbStr = 'rgb(' + r + ',' + g + ',' + b + ')';
                    ambilightCache[movie.id] = rgbStr;
                    applyHex(rgbStr);
                } catch (e2) {}
            };
            img.src = Lampa.TMDB.image('t/p/w92' + movie.poster_path);
        } catch (e) {}
    }

    // --- ДОРОЖНАЯ КАРТА СЕЗОНОВ И ОРАКУЛ ОНГОИНГОВ ---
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

    // --- БЕЙДЖ И КАРТОЧКА НАГРАД ---
    var AWARDS_QUICK_MAP = {
        '27205': '🏆 4 Оскара',
        '157336': '🏆 Оскар',
        '155': '🏆 2 Оскара',
        '496243': '🏆 4 Оскара • Канны',
        '872585': '🏆 7 Оскаров',
        '129': '🏆 Оскар (Анимация)',
        '372058': '🏆 Хит проката',
        '1396': '🏆 16 Эмми',
        '1399': '🏆 59 Эмми',
        '66732': '🏆 12 Эмми',
        '94605': '🏆 4 Эмми',
        '127532': '🏆 Anime of the Year',
        '209867': '🏆 Топ AniList',
        '220542': '🏆 Хит Японии',
        '1429': '🏆 Культовое аниме',
        '95479': '🏆 Anime of the Year',
        '114410': '🏆 Топ сезона',
        '60059': '🏆 Хит Netflix',
        '497': '🏆 4 номинации Оскар',
        '278': '🏆 7 номинаций Оскар',
        '238': '🏆 3 Оскара',
        '120': '🏆 4 Оскара',
        '122': '🏆 11 Оскаров',
        '680': '🏆 Оскар • Канны',
        '550': '🏆 Культовый хит',
        '438631': '🏆 6 Оскаров',
        '693134': '🏆 2 Оскара',
        '324857': '🏆 Оскар (Анимация)',
        '389': '🏆 Культовая классика'
    };

    function getCachedAwardBadge(movieId) {
        if (!movieId) return '';
        if (AWARDS_QUICK_MAP[String(movieId)]) return AWARDS_QUICK_MAP[String(movieId)];
        var awCache = Lampa.Storage.get(STORAGE_AWARDS_CACHE, {});
        if (awCache && awCache[movieId] && awCache[movieId].badge) return awCache[movieId].badge;
        return '';
    }

    function openCardAwardsModal(movie) {
        var title = movie.title || movie.name || '';
        var yr = (movie.release_date || movie.first_air_date || '').slice(0, 4);
        var awCache = Lampa.Storage.get(STORAGE_AWARDS_CACHE, {});
        if (awCache && awCache[movie.id] && awCache[movie.id].text) {
            showAiTextModal('🏆 Награды: ' + title, awCache[movie.id].text);
            return;
        }
        notify('🏆 Собираем награды и номинации...');
        var prompt = 'Перечисли главные награды и номинации (Оскар, Золотой глобус, Канны, Венеция, Эмми, BAFTA, Crunchyroll Anime Awards) для "' + title + '" (' + yr + '). Коротко, на русском, без markdown-звёздочек. В первой строке укажи главный бейдж (до 24 символов) или "Нет крупных премий".';
        callGeminiAi(prompt, function (text) {
            var clean = String(text || '').replace(/\*\*/g, '').trim();
            var firstLine = (clean.split('\n')[0] || '').slice(0, 28);
            var badge = /оскар|канн|эмми|глобус|anime|bafta/i.test(firstLine) ? ('🏆 ' + firstLine.replace(/^🏆\s*/, '')) : '';
            var c2 = Lampa.Storage.get(STORAGE_AWARDS_CACHE, {});
            c2[movie.id] = { ts: Date.now(), badge: badge, text: clean };
            trimCacheObject(c2, 80, 50);
            Lampa.Storage.set(STORAGE_AWARDS_CACHE, c2);
            showAiTextModal('🏆 Награды: ' + title, clean);
        }, function (err) {
            if (err === 'no_key' && AWARDS_QUICK_MAP[String(movie.id)]) {
                showAiTextModal('🏆 Награды: ' + title, AWARDS_QUICK_MAP[String(movie.id)] + '\n\nПодключи Gemini API Key в настройках для полного списка премий.');
            } else if (err !== 'no_key') {
                notify('❌ Ошибка Gemini AI (' + err + ')');
            }
        });
    }

    // --- ЖИВЫЕ СВЯЗИ АНИМЕ (ANILIST RELATIONS -> TMDB) ---
    function openAnimeRelationsMenu(movie) {
        var q = movie.original_name || movie.original_title || movie.name || movie.title || '';
        if (!q) return;
        notify('🧭 Ищем связи в AniList...');
        var query = 'query($s:String){Media(search:$s,type:ANIME){title{romaji english}relations{edges{relationType node{id format seasonYear title{romaji english}}}}}}';
        var xhr = new XMLHttpRequest();
        xhr.open('POST', 'https://graphql.anilist.co', true);
        xhr.setRequestHeader('Content-Type', 'application/json');
        xhr.timeout = 8000;
        xhr.onreadystatechange = function () {
            if (xhr.readyState !== 4) return;
            if (xhr.status < 200 || xhr.status >= 300 || !xhr.responseText) {
                notify('Не удалось связаться с AniList');
                return;
            }
            try {
                var parsed = JSON.parse(xhr.responseText);
                var edges = parsed && parsed.data && parsed.data.Media && parsed.data.Media.relations && parsed.data.Media.relations.edges ? parsed.data.Media.relations.edges : [];
                var relLabels = {
                    PREQUEL: '⏪ Приквел',
                    SEQUEL: '⏩ Сиквел',
                    SIDE_STORY: '🌿 Спин-офф / OVA',
                    PARENT: '🏠 Основа',
                    SPIN_OFF: '✨ Спин-офф',
                    ALTERNATIVE: '🔁 Альтернатива'
                };
                var items = [];
                for (var i = 0; i < edges.length; i++) {
                    var ed = edges[i];
                    if (!ed || !ed.node || !relLabels[ed.relationType]) continue;
                    var nd = ed.node;
                    var t = (nd.title && (nd.title.english || nd.title.romaji)) || '';
                    if (!t) continue;
                    items.push({
                        title: relLabels[ed.relationType] + ': ' + t + (nd.seasonYear ? ' (' + nd.seasonYear + ')' : ''),
                        subtitle: nd.format || '',
                        search: nd.title.romaji || t,
                        media: nd.format === 'MOVIE' ? 'movie' : 'tv'
                    });
                }
                if (!items.length) {
                    notify('Связей в AniList не найдено');
                    return;
                }
                Lampa.Select.show({
                    title: '🧭 Связи аниме (AniList)',
                    items: items,
                    onSelect: function (sel) {
                        openAiPickedTitle({ title: sel.title, search: sel.search, media: sel.media });
                    },
                    onBack: function () { Lampa.Controller.toggle('content'); }
                });
            } catch (e) {
                notify('Ошибка обработки ответа AniList');
            }
        };
        xhr.onerror = function () { notify('Ошибка сети AniList'); };
        xhr.send(JSON.stringify({ query: query, variables: { s: q } }));
    }

    // --- ГИД БЕЗ ФИЛЛЕРОВ (ОФФЛАЙН БАЗА + GEMINI FALLBACK) ---
    var FILLER_GUIDES = {
        '46260': { name: 'Наруто', pct: '41%', skip: '26, 97, 101–106, 136–140, 143–219', note: 'После 135 серии почти всё до 219 — филлеры (смотрите финал 220).' },
        '31910': { name: 'Наруто: Ураганные хроники', pct: '40%', skip: '57–71, 90–112, 144–151, 170–171, 176–196, 223–242, 257–260, 271, 279–281, 284–289, 290–295, 303–320, 347–361, 376–377, 388–390, 394–413, 416–417, 422–423, 427–450, 464–469, 480–483', note: 'Филлеры можно полностью пропускать без потери сюжета.' },
        '30984': { name: 'Блич', pct: '45%', skip: '33, 50, 64–109, 128–137, 147–149, 168–189, 204–205, 213–214, 228–266, 287, 298–299, 303–305, 311–341, 355', note: 'Арки Баунто (64–109), Зампакто (230–265) и Капитан Амагой — филлеры.' },
        '37854': { name: 'Ван Пис', pct: '9%', skip: '54–61, 98–99, 102, 131–143, 196–206, 220–226, 279–283, 291–292, 303, 317–319, 326–336, 382–384, 406–407, 426–429, 457–458, 492, 542, 575–578, 590, 626–628, 747–750, 780–782, 895–896, 907, 1029–1030', note: 'Арка G-8 (196–206) считается лучшим филлером в истории аниме.' },
        '70881': { name: 'Боруто', pct: '74%', skip: 'Смело выбирайте только манга-канон: 19–24, 51–66, 148–151, 181–220, 287–293', note: 'Остальное — аниме-канон и филлеры.' },
        '46261': { name: 'Хвост Феи', pct: '21%', skip: '9, 19, 50, 69–75, 125–150, 204–226, 268', note: 'Арки Ключ Звёздного Неба и Затмение духов — филлеры.' },
        '73223': { name: 'Чёрный клевер', pct: '10%', skip: '29, 55–56, 66, 68, 82, 123–125, 131–157 (кроме 151)', note: 'После 158 серии начинается мощный канон.' },
        '57041': { name: 'Гинтама', pct: '6%', skip: '1–2, 50, 57, 75, 100, 114, 124–125, 150, 171, 209, 252', note: '1–2 серии лучше пропустить и начать сразу с 3-й!' }
    };

    function openFillerGuideModal(movie) {
        var title = movie.title || movie.name || '';
        var entry = FILLER_GUIDES[String(movie.id)];
        if (entry) {
            showAiTextModal(
                '✂️ Гид без филлеров: ' + entry.name,
                'Доля филлеров: ' + entry.pct + '\n\nМожно пропустить серии:\n' + entry.skip + '\n\nСовет:\n' + entry.note
            );
            return;
        }
        notify('✂️ Спрашиваем Gemini AI про филлеры «' + title + '»...');
        var prompt = 'Дай краткий гид без филлеров для аниме "' + title + '": сколько примерно % филлеров, какие конкретно номера серий можно пропустить и стоит ли смотреть OVA. На русском, коротко, без markdown-звёздочек.';
        callGeminiAi(prompt, function (text) {
            showAiTextModal('✂️ Гид без филлеров: ' + title, text);
        }, function (err) {
            if (err === 'no_key') notify('В оффлайн-базе этого аниме нет — добавьте Gemini API Key для авторазбора');
            else notify('❌ Ошибка Gemini AI (' + err + ')');
        });
    }

    // --- ДИАГНОСТИКА СЕТИ ТВ (ПИНГ МС + СКОРОСТЬ МБИТ/С) ---
    function pingEndpointMs(url, cb) {
        var t0 = Date.now();
        var done = false;
        var xhr = new XMLHttpRequest();
        function fin(ok) {
            if (done) return;
            done = true;
            cb(ok ? (Date.now() - t0) : -1);
        }
        try {
            xhr.open('GET', url, true);
            xhr.timeout = 6000;
            xhr.onreadystatechange = function () {
                if (xhr.readyState === 4) fin(xhr.status > 0);
            };
            xhr.onerror = function () { fin(false); };
            xhr.ontimeout = function () { fin(false); };
            xhr.send();
        } catch (e) { fin(false); }
    }

    function openNetworkSpeedTest() {
        notify('📡 Тестируем пинг сервисов и скорость канала ТВ...');
        var tmdbUrl = Lampa.TMDB && Lampa.TMDB.api ? Lampa.TMDB.api('configuration?api_key=' + Lampa.TMDB.key()) : 'https://api.themoviedb.org/3/';
        var targets = [
            { name: 'TMDB API', url: tmdbUrl },
            { name: 'GitHub Pages (Lampa Suite)', url: 'https://wabaka69.github.io/lampa-suite/bg-maomao-winter.jpg?t=' + Date.now() },
            { name: 'AniList GraphQL', url: 'https://graphql.anilist.co' },
            { name: 'Gemini AI API', url: 'https://generativelanguage.googleapis.com' }
        ];
        var lines = [];
        var pending = targets.length + 1;
        var mbpsText = 'не удалось замерить';

        function finish() {
            pending--;
            if (pending > 0) return;
            var out = 'Пинг (задержка ответа):\n' + lines.join('\n') + '\n\nСкорость загрузки (CDN): ' + mbpsText;
            var v = document.querySelector('video');
            if (playerActiveFlag && v) {
                out += '\n\nТекущий поток плеера:\n• Старт (TTFB): ' + (streamTtfbMs ? streamTtfbMs + ' мс' : '—') +
                    '\n• Запас буфера: +' + getBufferedAheadSeconds(v) + ' сек\n• Зависаний: ' + streamStallCount;
            }
            showAiTextModal('📡 Диагностика сети Hisense ТВ', out);
        }

        targets.forEach(function (t, idx) {
            pingEndpointMs(t.url, function (ms) {
                lines[idx] = '• ' + t.name + ': ' + (ms >= 0 ? (ms + ' мс') : 'недоступен');
                finish();
            });
        });

        // Замер пропускной способности (загружаем 204 KB обоев с GitHub Pages без кэша)
        var s0 = Date.now();
        var bx = new XMLHttpRequest();
        bx.open('GET', 'https://wabaka69.github.io/lampa-suite/bg-maomao-winter.jpg?spd=' + Date.now(), true);
        bx.responseType = 'arraybuffer';
        bx.timeout = 9000;
        bx.onreadystatechange = function () {
            if (bx.readyState !== 4) return;
            if (bx.status >= 200 && bx.status < 300 && bx.response) {
                var bytes = bx.response.byteLength || 0;
                var sec = Math.max(0.05, (Date.now() - s0) / 1000);
                var mbps = ((bytes * 8) / 1000000 / sec);
                var verdict = mbps >= 20 ? '✅ 4K HDR готов' : (mbps >= 8 ? '✅ FullHD 1080p OK' : '⚠️ Слабый канал');
                mbpsText = mbps.toFixed(1) + ' Мбит/с (' + verdict + ')';
            }
            finish();
        };
        bx.onerror = finish;
        bx.ontimeout = finish;
        bx.send();
    }

    // --- ГЕРОИЧЕСКИЙ HERO-БАННЕР С ПОЛНОЙ ПОДДЕРЖКОЙ ПУЛЬТА ТВ ---
    function attachSectionHeroBanner(comp, heroPool, sectionTitle, defaultMedia) {
        if (!comp || !heroPool || !heroPool.length) return;
        var root = typeof comp.render === 'function' ? comp.render() : null;
        if (!root || !root.length) return;
        root.find('.lampa-suite-hero-wrap').remove();

        var idx = 0;
        var lastHeroFocusAct = 'open';
        var wrap = $('<div class="lampa-suite-hero-wrap"></div>');
        var bg = $('<div class="lampa-suite-hero-bg"></div>');
        var grad = $('<div class="lampa-suite-hero-grad"></div>');
        var body = $('<div class="lampa-suite-hero-body"></div>');
        wrap.append(bg).append(grad).append(body);

        function paintHero(restoreFocus) {
            var item = heroPool[idx % heroPool.length];
            var media = defaultMedia || (item.name && !item.title ? 'tv' : 'movie');
            var t = item.title || item.name || '';
            var yr = (item.release_date || item.first_air_date || '').slice(0, 4);
            var rate = item.vote_average ? Number(item.vote_average).toFixed(1) : '—';
            bg.css('background-image', 'url("' + Lampa.TMDB.image('t/p/w1280' + item.backdrop_path) + '")');
            body.html(
                '<div class="lampa-suite-hero-kicker">✨ ' + sectionTitle + ' • Хит #' + ((idx % heroPool.length) + 1) + '</div>' +
                '<div class="lampa-suite-hero-title">' + t + '</div>' +
                '<div class="lampa-suite-hero-meta">★ ' + rate + (yr ? ' • ' + yr : '') + '</div>' +
                '<div class="lampa-suite-hero-desc">' + String(item.overview || '').slice(0, 160) + '</div>' +
                '<div class="lampa-suite-hero-btns">' +
                    '<div class="lampa-suite-hero-btn selector" data-act="open">▶ Открыть</div>' +
                    '<div class="lampa-suite-hero-btn selector" data-act="ai">✨ ИИ-анализ</div>' +
                    '<div class="lampa-suite-hero-btn selector" data-act="next">⏭ Далее (' + ((idx % heroPool.length) + 1) + '/' + heroPool.length + ')</div>' +
                '</div>'
            );
            body.find('[data-act="open"]').on('hover:enter click', function () {
                lastHeroFocusAct = 'open';
                openCardDirectly(item, media);
            });
            body.find('[data-act="ai"]').on('hover:enter click', function () {
                lastHeroFocusAct = 'ai';
                openAiCardReview(item);
            });
            body.find('[data-act="next"]').on('hover:enter click', function () {
                lastHeroFocusAct = 'next';
                idx = (idx + 1) % heroPool.length;
                paintHero(true);
            });
            body.find('.selector').on('hover:focus', function () {
                lastHeroFocusAct = $(this).attr('data-act') || 'open';
            });

            if (restoreFocus && Lampa.Controller && Lampa.Controller.collectionSet) {
                Lampa.Controller.collectionSet(wrap);
                var targetBtn = body.find('[data-act="' + lastHeroFocusAct + '"]')[0] || body.find('.selector')[0];
                if (targetBtn) Lampa.Controller.collectionFocus(targetBtn, wrap);
            }
        }
        paintHero(false);

        var firstLineEl = root.find('.items-line').first();
        if (firstLineEl.length) firstLineEl.before(wrap);
        else if (comp.scroll && typeof comp.scroll.append === 'function') comp.scroll.append(wrap);

        // Интеграция с навигацией пульта Lampa.InteractionMain
        var origFirstLine = (Array.isArray(comp.items) && comp.items.length) ? comp.items[0] : null;
        var heroItem = {
            render: function () { return wrap; },
            destroy: function () { wrap.remove(); },
            toggle: function () {
                if (comp.scroll) {
                    try { if (typeof comp.scroll.reset === 'function') comp.scroll.reset(); } catch (e) {}
                    try { if (typeof comp.scroll.update === 'function') comp.scroll.update(wrap, true); } catch (e2) {}
                }
                Lampa.Controller.add('content', {
                    toggle: function () {
                        Lampa.Controller.collectionSet(wrap);
                        var targetBtn = body.find('[data-act="' + lastHeroFocusAct + '"]')[0] || body.find('.selector')[0];
                        if (targetBtn) Lampa.Controller.collectionFocus(targetBtn, wrap);
                    },
                    left: function () {
                        if (Navigator.canmove('left')) Navigator.move('left');
                        else Lampa.Controller.toggle('menu');
                    },
                    right: function () { Navigator.move('right'); },
                    up: function () { Lampa.Controller.toggle('head'); },
                    down: function () {
                        if (origFirstLine && typeof origFirstLine.toggle === 'function') {
                            comp.active = 1;
                            origFirstLine.toggle();
                            if (comp.scroll && typeof comp.scroll.update === 'function') {
                                comp.scroll.update(origFirstLine.render(), true);
                            }
                        }
                    },
                    back: function () { Lampa.Activity.backward(); }
                });
                Lampa.Controller.toggle('content');
            }
        };

        if (Array.isArray(comp.items) && origFirstLine) {
            comp.items.unshift(heroItem);
            comp.active = 1;
            origFirstLine.onUp = function () {
                comp.active = 0;
                heroItem.toggle();
            };
        }
    }

    function openHeroShowcaseModal() {
        notify('🖼️ Собираем топ-5 хитов дня для Hero-витрины...');
        fetchTmdb('trending/all/day', 1, function (data) {
            var pool = ((data && data.results) ? data.results : []).filter(function (x) { return x && x.backdrop_path && !isHiddenFromCatalog(x.id); }).slice(0, 5);
            if (!pool.length) {
                notify('Не удалось загрузить хиты дня');
                return;
            }
            var idx = 0;
            var box = $('<div></div>');
            var wrap = $('<div class="lampa-suite-hero-wrap" style="margin:0;min-height:17em;"></div>');
            var bg = $('<div class="lampa-suite-hero-bg"></div>');
            var grad = $('<div class="lampa-suite-hero-grad"></div>');
            var body = $('<div class="lampa-suite-hero-body" style="max-width:85%;"></div>');
            wrap.append(bg).append(grad).append(body);
            box.append(wrap);

            function draw() {
                var it = pool[idx];
                var media = (it.media_type === 'tv' || (it.name && !it.title)) ? 'tv' : 'movie';
                bg.css('background-image', 'url("' + Lampa.TMDB.image('t/p/w1280' + it.backdrop_path) + '")');
                body.html(
                    '<div class="lampa-suite-hero-kicker">✨ ВИТРИНА ДНЯ • ' + (idx + 1) + ' / ' + pool.length + '</div>' +
                    '<div class="lampa-suite-hero-title">' + (it.title || it.name || '') + '</div>' +
                    '<div class="lampa-suite-hero-meta">★ ' + (it.vote_average ? Number(it.vote_average).toFixed(1) : '—') + '</div>' +
                    '<div class="lampa-suite-hero-desc">' + String(it.overview || '').slice(0, 180) + '</div>' +
                    '<div class="lampa-suite-hero-btns">' +
                        '<div class="lampa-suite-hero-btn selector" data-h="open">▶ Открыть карточку</div>' +
                        '<div class="lampa-suite-hero-btn selector" data-h="ai">✨ ИИ-анализ</div>' +
                        '<div class="lampa-suite-hero-btn selector" data-h="next">⏭ Следующий хит</div>' +
                        '<div class="lampa-suite-hero-btn selector" data-h="close">✕ Закрыть</div>' +
                    '</div>'
                );
                body.find('[data-h="open"]').on('hover:enter click', function () {
                    if (Lampa.Modal && Lampa.Modal.close) Lampa.Modal.close();
                    openCardDirectly(it, media);
                });
                body.find('[data-h="ai"]').on('hover:enter click', function () {
                    if (Lampa.Modal && Lampa.Modal.close) Lampa.Modal.close();
                    openAiCardReview(it);
                });
                body.find('[data-h="next"]').on('hover:enter click', function () {
                    idx = (idx + 1) % pool.length;
                    draw();
                    if (Lampa.Controller && Lampa.Controller.collectionSet) {
                        Lampa.Controller.collectionSet(box);
                        Lampa.Controller.collectionFocus(body.find('[data-h="next"]')[0], box);
                    }
                });
                body.find('[data-h="close"]').on('hover:enter click', function () {
                    if (Lampa.Modal && Lampa.Modal.close) Lampa.Modal.close();
                    Lampa.Controller.toggle('content');
                });
            }
            draw();
            if (Lampa.Modal && Lampa.Modal.open) {
                Lampa.Modal.open({
                    title: '🖼️ Витрина дня (Hero)',
                    html: box,
                    size: 'large',
                    onBack: function () { Lampa.Modal.close(); Lampa.Controller.toggle('content'); }
                });
            }
        });
    }

    // --- ИИ-ГЕНЕРАТОР ЛИЧНЫХ ВИТРИН ОДНОЙ ФРАЗОЙ ---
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
    function openWeeklyAiDigest() {
        notify('📰 Собираем свежий дайджест кино, дорам и аниме...');
        var moviesList = [];
        var animeList = [];
        var pending = 2;
        function done() {
            pending--;
            if (pending > 0) return;
            var all = moviesList.slice(0, 6).concat(animeList.slice(0, 6));
            if (!all.length) {
                notify('Не удалось загрузить премьеры недели');
                return;
            }
            var rawSummary = all.map(function (it) {
                return (it.title || it.name) + ' (★' + (it.vote_average ? Number(it.vote_average).toFixed(1) : '?') + ')';
            }).join(', ');
            function showListPicker(aiNote) {
                var items = [];
                if (aiNote) {
                    items.push({ title: '📰 Читать полный ИИ-дайджест выходных', subtitle: aiNote.slice(0, 90), readAi: true });
                }
                all.forEach(function (it) {
                    var isTv = !!(it.name && !it.title);
                    items.push({
                        title: (isTv ? '🎌 ' : '🎬 ') + (it.title || it.name),
                        subtitle: '★ ' + (it.vote_average ? Number(it.vote_average).toFixed(1) : '—'),
                        movie: it,
                        media: isTv ? 'tv' : 'movie'
                    });
                });
                Lampa.Select.show({
                    title: '📰 Дайджест премьер недели',
                    items: items,
                    onSelect: function (sel) {
                        if (sel.readAi) showAiTextModal('📰 Еженедельный ИИ-Дайджест', aiNote);
                        else openCardDirectly(sel.movie, sel.media);
                    },
                    onBack: function () { Lampa.Controller.toggle('content'); }
                });
            }
            if (!String(getSetting('suite_gemini_key') || '').trim()) {
                showListPicker('');
                return;
            }
            var prompt = 'Составь короткий живой дайджест "Что смотреть в эти выходные" (3–4 абзаца без markdown-звёздочек) на русском на основе свежих релизов: ' + rawSummary;
            callGeminiAi(prompt, function (text) { showListPicker(text); }, function () { showListPicker(''); });
        }
        fetchTmdb('movie/now_playing', 1, function (r) {
            moviesList = filterOutBlacklisted((r && r.results) ? r.results : []);
            done();
        }, done);
        fetchAniListAnimeRow('season_popular', 'discover/tv?with_genres=16&with_origin_country=JP&sort_by=popularity.desc', function (r) {
            animeList = r || [];
            done();
        });
    }

    // --- 🚀 НОВОСТИ • ПУЛЬС 24Ч (ОТДЕЛЬНАЯ ВКЛАДКА С ПОДРОБНЫМИ ПОДПИСЯМИ) ---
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
        initBingeGuard();
        initPlayerProFeatures();
        initRatingTrafficLight();
        initScreensaver();
        initHomeQuickTiles();
        initUiSounds();
        syncMenuAndHeader();
        runBootIntro();

        // Первичная очистка Главной сразу после старта (даже если main уже успел открыться или включён Турбо-режим)
        setTimeout(function () { applyDomCatalogFilters(true); }, 250);
        setTimeout(function () { applyDomCatalogFilters(true); }, 900);
        setTimeout(function () { applyDomCatalogFilters(true); }, 2000);
        setTimeout(function () { applyDomCatalogFilters(false); }, 3800);

        // Фильтрация отмеченных фильмов + авто-очистка памяти VIDAA RAM Boost каждые 6 переходов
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
                    var boostStep = getSetting('suite_turbo_mode') ? 3 : 6;
                    if (getSetting('suite_ram_boost') && activityTransitionCount % boostStep === 0) {
                        setTimeout(function () { runVidaaRamBoost(false); }, 900);
                    }
                }
            });
        }

        // Авто-возврат из «Просмотрено» в «Смотрю», если вышел новый сезон
        setTimeout(checkWatchedNewSeasons, 8000);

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
