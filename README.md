# Нотограф — музыка начинается с текста

[![Build APK](https://github.com/vladimirgorodok/notograf/actions/workflows/build-apk.yml/badge.svg)](https://github.com/vladimirgorodok/notograf/actions/workflows/build-apk.yml)

Поиск музыкальных записей в открытых архивах Internet Archive по тексту.

## Что это

Автономное приложение без привязки к внешним платформам и аккаунтам.
Android-сборка (Capacitor) включает интерфейс внутрь APK.

## Установка (Android)

Готовый APK — на странице релиза:

**[Скачать Нотограф APK](https://github.com/vladimirgorodok/notograf/releases/latest/download/notograf.apk)** · [все релизы](https://github.com/vladimirgorodok/notograf/releases)

APK собирается автоматически в GitHub Actions при каждом изменении
(workflow `build-apk.yml`) и прикладывается к релизу по тегу `v*`.

## Возможности

- Разбор текста на исполнителей и названия (вручную или через ИИ).
- Поиск и прослушивание записей из Internet Archive.
- Фильтр по формату и качеству, сохранение в папку или ZIP.
- Учитывает лицензии источников (CC).

## ИИ-разбор текста

Откройте «Настройки ИИ» и укажите адрес OpenAI-совместимого API, модель и ключ
(например, RouterAI: `https://routerai.ru/api/v1`). Ключ хранится только на
устройстве и уходит лишь на указанный адрес. Без ключа текст разбирается по строкам.

## Разработка

```bash
npm install
npm run dev        # http://localhost:3000
```

## Сборка сайта

```bash
npm run build      # статика в out/
```

## Сборка APK

```bash
npm run android
```

Готовый файл:

```
cap-android/android/app/build/outputs/apk/debug/app-debug.apk
```

## Значки и сплэш

Исходники в `assets/`: `icon.png` (с фоном), `foreground.png` (символ),
`splash.png`. Из них `android/make_graphics.py` рисует adaptive-значок (safe zone и themed-icon на Android 13+), круглый значок и сплэши для всех ориентаций с логотипом и названием.

## Технологии

Next.js 16, React 19, TypeScript, Tailwind CSS, shadcn/ui, Capacitor 7.

## Лицензия

MIT — см. [LICENSE](LICENSE).
