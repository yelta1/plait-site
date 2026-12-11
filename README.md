# Plait — сайт-визитка

Статичный сайт, без сборки.

## Что поменять перед запуском
Всё в начале файла `site.js`, в блоке `CONFIG`:
- `whatsapp` — номер WhatsApp, только цифры (77001234567)
- `phone`, `phoneLabel` — телефон для звонка и как он показан на сайте
- `instagram` — аккаунт без @
- `metaPixelId` — ID пикселя Meta (пусто = пиксель выключен). События: `Lead` (отправка формы), `Contact` (клики по WhatsApp, Instagram, телефону)

Фото — временные с Unsplash, лежат в папке `img/`. Замените файлы на свои работы с теми же именами.
Картинка для соцсетей: положите `share.jpg` (1200×630) рядом с `index.html` и добавьте в `<head>`:
`<meta property="og:image" content="https://www.plait.kz/share.jpg">`

## Деплой на Vercel
1. Залить папку в репозиторий GitHub.
2. Vercel → Add New Project → выбрать репозиторий → Framework: Other → Deploy.
3. Settings → Domains → добавить `plait.kz` и прописать DNS-записи, которые покажет Vercel.

Казахская версия открывается переключателем RU/KZ или по ссылке `https://www.plait.kz/#kz`.
