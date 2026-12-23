(function () {
    'use strict';

    var PLUGIN_ID = 'lampa_suite';
    var PLUGIN_VERSION = '1.0.1';
    var STYLE_ID = 'lampa-suite-styles';
    var DIMMER_ID = 'lampa-suite-dimmer';

    var DEFAULTS = {
        // Главные переключатели модулей
        suite_mod_ui: true,
        suite_mod_collections: true,
        suite_mod_roulette: true,
        suite_mod_card_info: true,
        suite_mod_sleep_timer: true,

        // Модуль 1: Интерфейс и темы
        suite_theme: 'default',
        suite_accent: 'default',
        suite_radius: '12',
        suite_focus_style: 'glow',
        suite_font_scale: '100',
        suite_glass_ui: false,
        suite_hide_card_meta: false,
        suite_hide_clock: false,
        suite_reduce_motion: false,
        suite_dimmer: '0',
        suite_auto_night: false,

        // Модуль 4: Карточка фильма
        suite_show_finish_time: true,
        suite_show_smart_badges: true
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

    var COLLECTIONS = [
        // Катастрофы и выживание
        {
            group: 'Катастрофы и выживание',
            title: '🔥 Лучшие фильмы-катастрофы',
            subtitle: 'Высокий рейтинг, масштабные бедствия',
            url: 'discover/movie?with_keywords=10596|10685|10349&vote_average.gte=6.4&vote_count.gte=300&sort_by=vote_average.desc'
        },
        {
            group: 'Катастрофы и выживание',
            title: '🌋 Все фильмы-катастрофы',
            subtitle: 'По популярности',
            url: 'discover/movie?with_keywords=10596|10685&vote_count.gte=100&sort_by=popularity.desc'
        },
        {
            group: 'Катастрофы и выживание',
            title: '☢️ Постапокалипсис и выживание',
            subtitle: 'Выживание в экстремальных условиях',
            url: 'discover/movie?with_keywords=4458|10349&vote_average.gte=6.2&vote_count.gte=250&sort_by=popularity.desc'
        },

        // По странам
        {
            group: 'По странам',
            title: '🇰🇷 Южная Корея — Лучшее кино',
            subtitle: 'Триллеры, драмы и хиты K-Cinema',
            url: 'discover/movie?with_origin_country=KR&vote_average.gte=7.0&vote_count.gte=150&sort_by=popularity.desc'
        },
        {
            group: 'По странам',
            title: '🇰🇷 Корейские дорамы (Сериалы)',
            subtitle: 'Популярные сериалы из Кореи',
            url: 'discover/tv?with_origin_country=KR&vote_average.gte=7.2&vote_count.gte=80&sort_by=popularity.desc',
            is_tv: true
        },
        {
            group: 'По странам',
            title: '🇯🇵 Япония — Кино и аниме',
            subtitle: 'Лучшие японские фильмы',
            url: 'discover/movie?with_origin_country=JP&vote_average.gte=7.2&vote_count.gte=150&sort_by=popularity.desc'
        },
        {
            group: 'По странам',
            title: '🇫🇷 Французское кино',
            subtitle: 'Комедии, драмы и детективы',
            url: 'discover/movie?with_origin_country=FR&vote_average.gte=6.8&vote_count.gte=200&sort_by=popularity.desc'
        },
        {
            group: 'По странам',
            title: '🇬🇧 Великобритания',
            subtitle: 'Британские фильмы и детективы',
            url: 'discover/movie?with_origin_country=GB&vote_average.gte=7.0&vote_count.gte=250&sort_by=popularity.desc'
        },
        {
            group: 'По странам',
            title: '🇪🇸 Испания — Триллеры и кино',
            subtitle: 'Остросюжетное испанское кино',
            url: 'discover/movie?with_origin_country=ES&vote_average.gte=6.8&vote_count.gte=150&sort_by=popularity.desc'
        },
        {
            group: 'По странам',
            title: '❄️ Скандинавия (Швеция, Норвегия, Дания)',
            subtitle: 'Атмосферное северное кино и нуар',
            url: 'discover/movie?with_origin_country=SE|NO|DK|FI&vote_average.gte=6.8&vote_count.gte=100&sort_by=popularity.desc'
        },
        {
            group: 'По странам',
            title: '🎞️ Классика СССР',
            subtitle: 'Золотой фонд советского кино',
            url: 'discover/movie?with_origin_country=SU&vote_average.gte=7.0&vote_count.gte=40&sort_by=vote_count.desc'
        },

        // По темам и настроению
        {
            group: 'По темам и настроению',
            title: '🚀 Космос и научная фантастика',
            subtitle: 'Космические путешествия и будущее',
            url: 'discover/movie?with_genres=878&with_keywords=9882|3801&vote_average.gte=6.5&vote_count.gte=200&sort_by=popularity.desc'
        },
        {
            group: 'По темам и настроению',
            title: '🤖 Киберпанк и антиутопия',
            subtitle: 'Мрачное будущее и технологии',
            url: 'discover/movie?with_keywords=12190|4565&vote_average.gte=6.5&vote_count.gte=200&sort_by=popularity.desc'
        },
        {
            group: 'По темам и настроению',
            title: '⏳ Петля времени и путешествия во времени',
            subtitle: 'Запутанные сюжеты со временем',
            url: 'discover/movie?with_keywords=4379|10854&vote_average.gte=6.6&vote_count.gte=200&sort_by=vote_average.desc'
        },
        {
            group: 'По темам и настроению',
            title: '💰 Ограбления и гениальные аферы',
            subtitle: 'Динамичные фильмы про ограбления',
            url: 'discover/movie?with_keywords=10051|642&vote_average.gte=6.7&vote_count.gte=250&sort_by=popularity.desc'
        },
        {
            group: 'По темам и настроению',
            title: '⏱️ На один вечер (до 95 минут)',
            subtitle: 'Короткие, но сильные фильмы 7.0+',
            url: 'discover/movie?with_runtime.lte=95&with_runtime.gte=65&vote_average.gte=7.0&vote_count.gte=300&sort_by=popularity.desc'
        },
        {
            group: 'По темам и настроению',
            title: '💎 Скрытые жемчужины',
            subtitle: 'Высокий рейтинг, но малоизвестные',
            url: 'discover/movie?vote_average.gte=7.6&vote_count.gte=150&vote_count.lte=1500&sort_by=vote_average.desc'
        },
        {
            group: 'По темам и настроению',
            title: '🌙 Мрачный триллер на ночь',
            subtitle: 'Напряжённые детективы и триллеры',
            url: 'discover/movie?with_genres=53,9648&vote_average.gte=7.0&vote_count.gte=300&sort_by=popularity.desc'
        },

        // Студии и платформы
        {
            group: 'Студии и платформы',
            title: '🎬 Студия A24',
            subtitle: 'Авторское кино и культовые хиты',
            url: 'discover/movie?with_companies=41077&vote_count.gte=100&sort_by=popularity.desc'
        },
        {
            group: 'Студии и платформы',
            title: '🌿 Studio Ghibli',
            subtitle: 'Шедевры Хаяо Миядзаки и студии',
            url: 'discover/movie?with_companies=10342&sort_by=vote_average.desc'
        },
        {
            group: 'Студии и платформы',
            title: '✨ Pixar',
            subtitle: 'Лучшие мультфильмы Pixar',
            url: 'discover/movie?with_companies=3&vote_count.gte=200&sort_by=vote_average.desc'
        },
        {
            group: 'Студии и платформы',
            title: '📺 Сериалы HBO',
            subtitle: 'Топовые сериалы HBO',
            url: 'discover/tv?with_networks=49&vote_average.gte=7.3&vote_count.gte=150&sort_by=popularity.desc',
            is_tv: true
        },
        {
            group: 'Студии и платформы',
            title: '🍏 Сериалы Apple TV+',
            subtitle: 'Высокобюджетные сериалы Apple',
            url: 'discover/tv?with_networks=2552&vote_average.gte=7.0&vote_count.gte=80&sort_by=popularity.desc',
            is_tv: true
        }
    ];

    var ROULETTE_MODES = [
        {
            title: '🎲 Случайный хит (7.3+)',
            subtitle: 'Проверенный фильм с высоким рейтингом',
            url: 'discover/movie?vote_average.gte=7.3&vote_count.gte=600&sort_by=popularity.desc'
        },
        {
            title: '🌋 Случайная катастрофа / выживание',
            subtitle: 'Напряжённый фильм-катастрофа',
            url: 'discover/movie?with_keywords=10596|10685|10349&vote_average.gte=6.2&vote_count.gte=150&sort_by=popularity.desc'
        },
        {
            title: '😂 Случайная комедия',
            subtitle: 'Чтобы поднять настроение',
            url: 'discover/movie?with_genres=35&vote_average.gte=6.8&vote_count.gte=400&sort_by=popularity.desc'
        },
        {
            title: '🚀 Случайная фантастика',
            subtitle: 'Sci-Fi и космос',
            url: 'discover/movie?with_genres=878&vote_average.gte=6.8&vote_count.gte=400&sort_by=popularity.desc'
        },
        {
            title: '⏱️ Короткий фильм на вечер (до 95 мин)',
            subtitle: 'Быстрый и интересный вариант',
            url: 'discover/movie?with_runtime.lte=95&with_runtime.gte=65&vote_average.gte=6.9&vote_count.gte=250&sort_by=popularity.desc'
        },
        {
            title: '⭐ Из моего Избранного / Позже',
            subtitle: 'Выбрать случайный из ваших закладок',
            from_favorite: true
        }
    ];

    // Состояние таймера сна
    var sleepTimerId = null;
    var sleepWarnId = null;
    var sleepEndAt = 0;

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

    // =========================================================================
    // МОДУЛЬ 1: ИНТЕРФЕЙС, ТЕМЫ И ДИММЕР
    // =========================================================================
    function buildCss() {
        var css = [];

        // Базовые стили для наших бейджей и кнопок
        css.push('.lampa-suite-badge { display: inline-block; padding: 0.2em 0.6em; margin-right: 0.5em; margin-bottom: 0.3em; border-radius: 6px; font-size: 0.85em; font-weight: 600; vertical-align: middle; }');
        css.push('.lampa-suite-badge--time { background: rgba(255, 255, 255, 0.14); color: #fff; }');
        css.push('.lampa-suite-badge--top { background: linear-gradient(135deg, #f59e0b, #d97706); color: #000; }');
        css.push('.lampa-suite-badge--status { background: rgba(59, 130, 246, 0.25); color: #93c5fd; border: 1px solid rgba(59, 130, 246, 0.45); }');
        css.push('.lampa-suite-sleep-active svg { color: #f59e0b !important; }');

        if (!getSetting('suite_mod_ui')) {
            return css.join('\n');
        }

        var autoNight = !!getSetting('suite_auto_night') && isNightTime();
        var theme = autoNight ? 'oled' : getSetting('suite_theme');
        var accentKey = getSetting('suite_accent');
        var accent = ACCENTS[accentKey] || '';
        var radius = getSetting('suite_radius');
        var focusStyle = getSetting('suite_focus_style');
        var fontScale = parseInt(getSetting('suite_font_scale'), 10) || 100;
        var glassUi = !!getSetting('suite_glass_ui');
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

        // Эффект стекла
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
            var textColor = accent === '#ffffff' ? '#000000' : '#ffffff';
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

        // Скрытие элементов
        if (hideCardMeta) {
            css.push('.card__vote, .card__age, .card__type, .card__quality { display: none !important; }');
        }
        if (hideClock) {
            css.push('.head__time { display: none !important; }');
        }

        // Режим без анимаций
        if (reduceMotion) {
            css.push('*, *::before, *::after { animation-duration: 0.001ms !important; animation-iteration-count: 1 !important; transition-duration: 0.001ms !important; }');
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
            dimmerEl.style.zIndex = '99999';
            document.body.appendChild(dimmerEl);
        }

        dimmerEl.style.backgroundColor = 'rgba(0, 0, 0, ' + (level / 100) + ')';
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
    }

    // =========================================================================
    // МОДУЛЬ 2: ТЕМАТИЧЕСКИЕ ПОДБОРКИ (TMDB)
    // =========================================================================
    function openCollectionCategory(item) {
        Lampa.Activity.push({
            url: item.url,
            title: item.title,
            component: 'category_full',
            source: 'tmdb',
            card_type: true,
            page: 1
        });
    }

    function openCollectionsMenu() {
        var groups = [];
        var groupMap = {};

        COLLECTIONS.forEach(function (col) {
            if (!groupMap[col.group]) {
                groupMap[col.group] = [];
                groups.push(col.group);
            }
            groupMap[col.group].push(col);
        });

        var items = groups.map(function (g) {
            return {
                title: g,
                subtitle: 'Подборок: ' + groupMap[g].length,
                groupName: g
            };
        });

        Lampa.Select.show({
            title: 'Тематические подборки',
            items: items,
            onSelect: function (selectedGroup) {
                var subItems = groupMap[selectedGroup.groupName].map(function (col) {
                    return {
                        title: col.title,
                        subtitle: col.subtitle,
                        collection: col
                    };
                });

                Lampa.Select.show({
                    title: selectedGroup.groupName,
                    items: subItems,
                    onSelect: function (selectedCol) {
                        openCollectionCategory(selectedCol.collection);
                    },
                    onBack: function () {
                        openCollectionsMenu();
                    }
                });
            },
            onBack: function () {
                Lampa.Controller.toggle('menu');
            }
        });
    }

    // =========================================================================
    // МОДУЛЬ 3: КИНО-РУЛЕТКА «ЧТО ПОСМОТРЕТЬ?»
    // =========================================================================
    function openCardDirectly(movie) {
        if (!movie || !movie.id) {
            notify('Не удалось подобрать фильм, попробуйте ещё раз');
            return;
        }
        var title = movie.title || movie.name || 'Случайный фильм';
        notify('🎲 Выпал фильм: ' + title);

        Lampa.Activity.push({
            url: '',
            component: 'full',
            id: movie.id,
            method: movie.name && !movie.title ? 'tv' : 'movie',
            card: movie,
            source: 'tmdb'
        });
    }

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
            if (!pool.length) {
                pool = fav.card;
            }
        }

        if (!pool.length) {
            notify('В Избранном пока нет фильмов');
            return;
        }

        var picked = pool[Math.floor(Math.random() * pool.length)];
        openCardDirectly(picked);
    }

    function fetchTmdbPage(endpoint, page, onSuccess, onError) {
        var network = new Lampa.Reguest();
        var lang = Lampa.Storage.get('language', 'ru');
        var sep = endpoint.indexOf('?') === -1 ? '?' : '&';
        var fullEndpoint = endpoint + sep + 'api_key=' + Lampa.TMDB.key() + '&language=' + lang + '&page=' + page;
        var apiUrl = Lampa.TMDB.api(fullEndpoint);

        network.silent(
            apiUrl,
            function (data) {
                onSuccess(data);
            },
            function (a, c) {
                if (window.console && console.error) {
                    console.error('Lampa Suite Roulette TMDB error:', a, c, apiUrl);
                }
                onError(a, c);
            }
        );
    }

    function spinRoulette(mode) {
        if (mode.from_favorite) {
            spinFromFavorites();
            return;
        }

        if (!Lampa.TMDB || !Lampa.TMDB.api || !Lampa.TMDB.key) {
            notify('TMDB API недоступен в этой версии Lampa');
            return;
        }

        notify('🎲 Крутим рулетку...');
        var randomPage = Math.floor(Math.random() * 5) + 1;

        fetchTmdbPage(
            mode.url,
            randomPage,
            function (data) {
                var results = (data && data.results) ? data.results : [];
                if (!results.length) {
                    fetchTmdbPage(
                        mode.url,
                        1,
                        function (fallback) {
                            var list = (fallback && fallback.results) ? fallback.results : [];
                            if (!list.length) {
                                notify('Ничего не найдено, попробуйте другой режим');
                                return;
                            }
                            openCardDirectly(list[Math.floor(Math.random() * list.length)]);
                        },
                        function () {
                            notify('Ошибка загрузки TMDB (проверьте TMDB Proxy в настройках Lampa)');
                        }
                    );
                    return;
                }
                var picked = results[Math.floor(Math.random() * results.length)];
                openCardDirectly(picked);
            },
            function () {
                notify('Ошибка подключения к TMDB (проверьте TMDB Proxy в настройках Lampa)');
            }
        );
    }

    function openRouletteMenu() {
        Lampa.Select.show({
            title: '🎲 Кино-рулетка — Что посмотреть?',
            items: ROULETTE_MODES,
            onSelect: function (mode) {
                spinRoulette(mode);
            },
            onBack: function () {
                Lampa.Controller.toggle('menu');
            }
        });
    }

    // =========================================================================
    // МОДУЛЬ 4: УЛУЧШЕНИЕ КАРТОЧКИ ФИЛЬМА (ВРЕМЯ ОКОНЧАНИЯ + БЕЙДЖИ)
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

    function initCardEnhancer() {
        Lampa.Listener.follow('full', function (e) {
            if (e.type !== 'complite' && e.type !== 'complete') return;
            if (!getSetting('suite_mod_card_info')) return;
            if (!e.data || !e.data.movie || !e.object || !e.object.activity) return;

            var movie = e.data.movie;
            var render = e.object.activity.render();
            if (!render || !render.length) return;

            // Убираем старый контейнер, если уже вставлен
            render.find('.lampa-suite-card-bar').remove();

            var badges = [];

            // Время окончания фильма
            if (getSetting('suite_show_finish_time')) {
                var runtime = movie.runtime || (movie.episode_run_time && movie.episode_run_time[0]) || 0;
                if (runtime > 0) {
                    var finishStr = formatFinishTime(runtime);
                    var label = movie.runtime ? 'Закончится в ' + finishStr : 'Серия закончится в ' + finishStr;
                    badges.push('<span class="lampa-suite-badge lampa-suite-badge--time">⏱ ' + label + '</span>');
                }
            }

            // Умные бейджи
            if (getSetting('suite_show_smart_badges')) {
                if (movie.vote_average && movie.vote_average >= 8.0) {
                    badges.push('<span class="lampa-suite-badge lampa-suite-badge--top">★ ТОП ' + movie.vote_average.toFixed(1) + '</span>');
                }
                if (movie.status) {
                    var ruStatus = translateStatus(movie.status);
                    if (ruStatus) {
                        badges.push('<span class="lampa-suite-badge lampa-suite-badge--status">' + ruStatus + '</span>');
                    }
                }
            }

            if (!badges.length) return;

            var barHtml = '<div class="lampa-suite-card-bar" style="margin-top: 0.6em; margin-bottom: 0.4em;">' + badges.join('') + '</div>';
            var target = render.find('.full-start-new__details, .full-start__details').first();
            if (target.length) {
                target.after(barHtml);
            }
        });
    }

    // =========================================================================
    // МОДУЛЬ 5: ТАЙМЕР СНА
    // =========================================================================
    function updateSleepIconState() {
        var btn = $('.lampa-suite-sleep-btn');
        if (!btn.length) return;
        if (sleepTimerId) {
            btn.addClass('lampa-suite-sleep-active');
        } else {
            btn.removeClass('lampa-suite-sleep-active');
        }
    }

    function cancelSleepTimer(silent) {
        if (sleepTimerId) {
            clearTimeout(sleepTimerId);
            sleepTimerId = null;
        }
        if (sleepWarnId) {
            clearTimeout(sleepWarnId);
            sleepWarnId = null;
        }
        sleepEndAt = 0;
        updateSleepIconState();
        if (!silent) {
            notify('🌙 Таймер сна отключён');
        }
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

            // Останавливаем видео/плеер
            try {
                var videos = document.querySelectorAll('video');
                for (var i = 0; i < videos.length; i++) {
                    videos[i].pause();
                }
                if (Lampa.Player && Lampa.Player.close) {
                    Lampa.Player.close();
                }
            } catch (err) {
                // ignore
            }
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
            items.unshift({
                title: '❌ Отключить таймер сна',
                subtitle: statusSubtitle,
                cancel: true
            });
        }

        Lampa.Select.show({
            title: '🌙 Таймер сна',
            items: items,
            onSelect: function (item) {
                if (item.cancel) {
                    cancelSleepTimer(false);
                } else {
                    startSleepTimer(item.minutes);
                }
            },
            onBack: function () {
                Lampa.Controller.toggle('content');
            }
        });
    }

    // =========================================================================
    // МЕНЮ И КНОПКИ В ИНТЕРФЕЙСЕ LAMPA
    // =========================================================================
    function syncMenuAndHeader() {
        // Удаляем старые пункты перед перерисовкой
        $('.menu .menu__item.lampa-suite-menu-item').remove();
        $('.head__actions .lampa-suite-sleep-btn').remove();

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

            if (getSetting('suite_mod_roulette')) {
                var rouletteItem = $(
                    '<li class="menu__item selector lampa-suite-menu-item" data-action="lampa_suite_roulette">' +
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
                rouletteItem.on('hover:enter', openRouletteMenu);
                menuList.append(rouletteItem);
            }
        }

        // Кнопка таймера сна в шапке
        if (getSetting('suite_mod_sleep_timer')) {
            var headActions = $('.head__actions');
            if (headActions.length) {
                var sleepBtn = $(
                    '<div class="head__action selector lampa-suite-sleep-btn" title="Таймер сна">' +
                        '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
                            '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>' +
                        '</svg>' +
                    '</div>'
                );
                sleepBtn.on('hover:enter', openSleepTimerMenu);
                headActions.prepend(sleepBtn);
                updateSleepIconState();
            }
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
    // РЕГИСТРАЦИЯ НАСТРОЕК В LAMPA
    // =========================================================================
    function addSettings() {
        if (!Lampa.SettingsApi || !Lampa.SettingsApi.addComponent) return;

        Lampa.SettingsApi.addComponent({
            component: PLUGIN_ID,
            name: 'Lampa Suite v' + PLUGIN_VERSION,
            icon: '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>'
        });

        // --- ПЕРЕКЛЮЧАТЕЛИ МОДУЛЕЙ ---
        Lampa.SettingsApi.addParam({
            component: PLUGIN_ID,
            param: { name: 'suite_mod_ui', type: 'trigger', default: DEFAULTS.suite_mod_ui },
            field: { name: 'Модуль: Интерфейс и темы', description: 'Темы, акценты, скругления, диммер и шрифты' },
            onChange: applyStyles
        });

        Lampa.SettingsApi.addParam({
            component: PLUGIN_ID,
            param: { name: 'suite_mod_collections', type: 'trigger', default: DEFAULTS.suite_mod_collections },
            field: { name: 'Модуль: Подборки (Страны, Катастрофы, Студии)', description: 'Добавляет раздел «Подборки» в левое меню' },
            onChange: syncMenuAndHeader
        });

        Lampa.SettingsApi.addParam({
            component: PLUGIN_ID,
            param: { name: 'suite_mod_roulette', type: 'trigger', default: DEFAULTS.suite_mod_roulette },
            field: { name: 'Модуль: Кино-рулетка', description: 'Добавляет «Кино-рулетку» в левое меню для подбора фильма' },
            onChange: syncMenuAndHeader
        });

        Lampa.SettingsApi.addParam({
            component: PLUGIN_ID,
            param: { name: 'suite_mod_card_info', type: 'trigger', default: DEFAULTS.suite_mod_card_info },
            field: { name: 'Модуль: Улучшения карточек', description: 'Время окончания фильма и умные бейджи в карточке' }
        });

        Lampa.SettingsApi.addParam({
            component: PLUGIN_ID,
            param: { name: 'suite_mod_sleep_timer', type: 'trigger', default: DEFAULTS.suite_mod_sleep_timer },
            field: { name: 'Модуль: Таймер сна', description: 'Кнопка луны в шапке для автоостановки плеера' },
            onChange: syncMenuAndHeader
        });

        // --- НАСТРОЙКИ МОДУЛЯ ИНТЕРФЕЙСА ---
        Lampa.SettingsApi.addParam({
            component: PLUGIN_ID,
            param: {
                name: 'suite_theme',
                type: 'select',
                values: {
                    default: 'Стандартная',
                    oled: 'Чёрная (OLED)',
                    graphite: 'Графит',
                    midnight: 'Полуночный синий'
                },
                default: DEFAULTS.suite_theme
            },
            field: { name: 'Тема фона', description: 'Цветовая схема интерфейса' },
            onChange: applyStyles
        });

        Lampa.SettingsApi.addParam({
            component: PLUGIN_ID,
            param: {
                name: 'suite_accent',
                type: 'select',
                values: {
                    default: 'Стандартный',
                    blue: 'Синий',
                    red: 'Кино-красный',
                    emerald: 'Изумрудный',
                    amber: 'Золотой',
                    purple: 'Фиолетовый',
                    cyan: 'Бирюзовый',
                    white: 'Белый'
                },
                default: DEFAULTS.suite_accent
            },
            field: { name: 'Акцентный цвет', description: 'Цвет фокуса карточек, меню и кнопок' },
            onChange: applyStyles
        });

        Lampa.SettingsApi.addParam({
            component: PLUGIN_ID,
            param: {
                name: 'suite_radius',
                type: 'select',
                values: {
                    default: 'Стандартное',
                    '0': '0px (Острые)',
                    '6': '6px (Лёгкое)',
                    '12': '12px (Среднее)',
                    '20': '20px (Сильное)'
                },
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
                values: {
                    default: 'Стандартный',
                    glow: 'Увеличение + свечение',
                    zoom: 'Только увеличение',
                    minimal: 'Минимализм (без зума)'
                },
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
                values: {
                    '90': '90% (Компактный)',
                    '100': '100% (Стандарт)',
                    '110': '110% (Крупный)',
                    '120': '120% (Очень крупный)'
                },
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
                values: {
                    '0': 'Выключен',
                    '15': 'Лёгкий (15%)',
                    '30': 'Средний (30%)',
                    '45': 'Сильный (45%)'
                },
                default: DEFAULTS.suite_dimmer
            },
            field: { name: 'Ночной диммер экрана', description: 'Мягкое затемнение, чтобы не слепило в темноте' },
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

        // --- НАСТРОЙКИ КАРТОЧЕК И ТАЙМЕРА ---
        Lampa.SettingsApi.addParam({
            component: PLUGIN_ID,
            param: { name: 'suite_show_finish_time', type: 'trigger', default: DEFAULTS.suite_show_finish_time },
            field: { name: 'Время окончания фильма', description: 'Показывать «Закончится в ЧЧ:ММ» в карточке' }
        });

        Lampa.SettingsApi.addParam({
            component: PLUGIN_ID,
            param: { name: 'suite_show_smart_badges', type: 'trigger', default: DEFAULTS.suite_show_smart_badges },
            field: { name: 'Умные бейджи (ТОП 8.0+ и статус)', description: 'Золотой бейдж рейтинга и статус сериала на русском' }
        });

        Lampa.SettingsApi.addParam({
            component: PLUGIN_ID,
            param: { name: 'suite_open_sleep', type: 'button' },
            field: { name: 'Открыть таймер сна', description: 'Задать время автоматической остановки плеера' },
            onChange: openSleepTimerMenu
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
        syncMenuAndHeader();

        // Периодическая проверка авто-ночного режима (раз в 5 минут)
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
