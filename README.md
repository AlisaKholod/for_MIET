# for_MIET

Одностраничный сайт для абитуриентов МИЭТ: 10 перспективных направлений простым языком — кем ты станешь, где будешь работать, какие ЕГЭ сдавать.

## Структура

```
index.html      — страница
css/style.css   — общие стили (классы .dots, .chip)
js/main.js      — фильтр «Что тебе нравится?»
```

Зависимостей и сборки нет: откройте `index.html` в браузере. Шрифты (Unbounded, Inter) подгружаются с Google Fonts.

## Публикация на GitHub Pages

Settings → Pages → Source: *Deploy from a branch* → `main` / `(root)`.

## Деплой и аналитика на Vercel

1. vercel.com → Add New → Project → импортировать `AlisaKholod/for_MIET`. Framework Preset: **Other**, Build Command и Output Directory оставить пустыми.
2. В проекте: **Analytics → Enable**.
3. Сделать новый деплой (любой коммит в `main` деплоится автоматически).

Скрипт аналитики уже подключён в `index.html` (`/_vercel/insights/script.js`). Он работает только на домене Vercel — локально и на GitHub Pages запросы не уходят.

Кастомные события (в `js/main.js`) — работают на тарифах Pro/Enterprise:
- `filter` — клик по фильтру интересов, `data.interest`
- `cta_click` — клик по ссылкам/кнопкам, `data.target`

## Данные

ucheba.ru (кампания 2026), mos.ru, «Ведомости». Баллы и места указаны там, где были свежие данные; перед подачей сверяйтесь с miet.ru. Неофициальный гид.
