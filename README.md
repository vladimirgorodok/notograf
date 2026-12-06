# Нотограф — музыка начинается с текста

Поиск музыкальных записей в открытых архивах Internet Archive по тексту.

## Что это

Автономное приложение без привязки к внешним платформам и аккаунтам.
Android-сборка (Capacitor) включает интерфейс внутрь APK.

## Возможности

- Разбор текста на исполнителей и названия.
- Поиск и прослушивание записей из Internet Archive.
- Фильтр по формату и качеству, сохранение в папку или ZIP.
- Учитывает лицензии источников (CC).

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
`splash.png`. Из них `android/make_icons.py` рисует все плотности.

## Технологии

Next.js 16, React 19, TypeScript, Tailwind CSS, shadcn/ui, Capacitor 7.

## Лицензия

MIT — см. [LICENSE](LICENSE).
