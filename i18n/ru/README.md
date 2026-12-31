<p align="center">
  <img src="https://builder.syvixor.com/apple-touch-icon.png" width="90" height="90" alt="Skills Icons" />
</p>
<h1 align="center">Skills Icons</h1>
<p align="center">
  <a href="https://www.npmjs.com/package/@syvixor/skills-icons" target="_blank">
    <img src="https://img.shields.io/npm/v/%40syvixor%2Fskills-icons?style=flat-square&label=VERSION&color=%2334A2EB" alt="NPM Version" />
  </a>
  <a href="https://github.com/syvixor/skills-icons" target="_blank">
    <img src="https://img.shields.io/github/stars/syvixor/skills-icons?style=flat-square&label=STARS&color=%23EBAE34" alt="Github Stars" />
  </a>
  <a href="https://github.com/syvixor/skills-icons/issues" target="_blank">
    <img src="https://img.shields.io/github/issues/syvixor/skills-icons?style=flat-square&label=ISSUES&color=%23F25633" alt="Github Stars" />
  </a>
</p>

<p align="center">
Продемонстрируйте свой стэк технологий с четкими, кастомизированными иконками. Просто перечислите его, разделяя запятыми.
</p>

> [!IMPORTANT]
> Мы будем очень признательны, если вы поставите ⭐ нашему репозиторию! Это большая поддержка для проекта.

### Доступные языки 🌐

- 🇬🇧 [English](../../README.md)
- 🇨🇳 [中文 (Chinese)](../zh/README.md)
- 🇪🇸 [Español (Spanish)](../es/README.md)
- 🇪🇸 [Català (Català 🇨🇹)](../ca/README.md)
- 🇮🇹 [Italiano (Italian)](../it/README.md)
- 🇷🇺 Русский (Russian) ⬅
- 🇺🇦 [Українська (Ukrainian)](../uk/README.md)
- 🇹🇷 [Türkçe (Turkish)](../tr/README.md)
- 🇵🇹 [Português (Portuguese)](../pt/README.md)
- 🇩🇪 [Deutsch (German)](../de/README.md)
- 🇰🇷 [한국어 (Korean)](../ko/README.md)
- 🇯🇵 [日本語 (Japanese)](../ja/README.md)
- 🇮🇳 [हिन्दी (Hindi)](../hin/README.md)
- 🇮🇳 [മലയാളം (Malayalam)](../ml/README.md)
- 🇮🇳 [ಕನ್ನಡ (Kannada)](../kn/README.md)
- 🇬🇷 [Ελληνικά (Greek)](../el/README.md)
- 🇧🇷 [Português Brasileiro (Brazilian Portuguese)](../pt-BR/README.md)
- 🇲🇾 [Bahasa Melayu (Malay)](../ms/README.md)
- 🇧🇩 [বাংলা (Bengali)](../bn/README.md)
- 🇮🇩 [Bahasa Indonesia (Indonesian)](../id/README.md)
- 🇳🇱 [Nederlands (Dutch)](../nl/README.md)

#### Главные ссылки 🔗

- https://skills.syvixor.com
- https://skills-icons.vercel.app

##### Пример ❔

```markdown
[![Skills](https://skills.syvixor.com/api/icons?i=ts,node,expressjs,react,tailwindcss,postgresql,prisma,zustand)](https://github.com/syvixor/skills-icons)
```

##### Предпросмотр 🌄

[![Skills](https://skills.syvixor.com/api/icons?i=ts,node,expressjs,react,tailwindcss,postgresql,prisma,zustand)](https://github.com/syvixor/skills-icons)

### Параметры конфигурации 🛠️

| Параметр  | Описание                                     | Обязателен | По умолчанию |
| --------- | -------------------------------------------- | ---------- | ------------ |
| `i`       | Названия иконок, разделенные запятой         | Да         | /            |
| `perline` | Количество иконок на каждой линии            | Нет        | 15           |
| `radius`  | Радиус углов иконки (значение между 25 и 85) | Нет        | 40           |

### Тёмная и светлая тема 🌗

`Skills Icons` теперь поддерживает автоматическое определение темы — иконки плавно адаптируются к тёмному 🌙 или светлому ☀️ режиму вашей системы без параметров и ручной настройки.

Это работает благодаря встроенному медиазапросу `CSS` `prefers-color-scheme`, который определяет текущие предпочтения пользователя по теме и соответствующим образом изменяет цвета SVG.

### Доступные иконки 🎨

Чтобы посмотреть все доступные иконки, используйте [URL Builder](https://builder.syvixor.com). С помощью него можно легко просматривать, искать и настраивать иконки.

### Вклад в проект 🎖️

Мы будем рады любому, кто захочет сделать вклад в проект! Если вы хотите помочь, пожалуйста, посмотрите подробный гайд в нашем [файле по вкладу в проект](./CONTRIBUTING.md)

#### Варианты вклада в проект

- Добавление новых иконок: Отправить Pull Requests чтобы расширить нашу коллекцию иконок.
- Исправление багов: Помочь нам выявить и пофиксить баг.
- Документация: Помочь нам улучшить документацию.

#### Настройка девелопмента

```bash
# Клонирование репозитория
git clone https://github.com/syvixor/skills-icons.git

# Установка зависимостей
yarn install

# Запуск девелоперского сервера
yarn dev

# Запуск тестов
yarn test
```

Больше гайдов вы найдете в нашем [файле по вкладу в проект](./CONTRIBUTING.md)

### Использование Docker 🐳

В этой секции вы узнаете, как собрать и запустить `Skills Icons` с помощью Docker. Следуйте шагам ниже для удобной контейнеризации и управления приложением.

#### Зависимости

- Docker (версия 18.09 или выше)

#### Сборка Docker-образа

Чтобы собрать Docker-образ для `Skills Icons`, выполните следующие шаги:

1. Откройте терминал и перейдите в директорию проекта.
2. Выполните одну из команд:

```bash
docker build -t skills-icons .
# или
sudo docker build -t skills-icons .
```

#### Запуск контейнера

После сборки образа вы можете запустить его в контейнере:

```bash
docker run -p 3000:3000 skills-icons
# или
sudo docker run -p 3000:3000 skills-icons
```

Эта команда пробросит порт 3000 вашей хост-машины на порт 3000 контейнера, что позволит открыть Skills Icons по адресу: http://localhost:3000

### Запрос на удаление иконки 🚫

Мы стремимся соблюдать все правила брендинга и права интеллектуальной собственности. Если вы представляете компанию, чья иконка включена в этот проект, и вы хотите, чтобы она была удалена, или если вы считаете, что мы использовали ее таким образом, что он нарушает правила вашего бренда, пожалуйста, откройте соответствующую issue в этом репозитории, подробно описав ваш запрос. Мы оперативно рассмотрим ваш запрос и примем соответствующие меры. Благодарим вас за понимание и сотрудничество.

### Поддержка 💝

Если вам помог этот проект, рассмотрите возможность:

- Поставить ⭐ репозиторию
- Поделиться с другими
- Сделать вклад в его разработку

### Спасибо всем, кто сделал вклад в проект 🙏

[![Contributors](https://contrib.rocks/image?repo=syvixor/skills-icons)](https://github.com/syvixor/skills-icons/graphs/contributors)

### Лицензия 📝

Этот проект распространяется под [лицензией MIT](../../LICENSE)
