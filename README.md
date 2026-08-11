# Clothing API + ARCA storefront

Учебный маркетплейс женской одежды.

**Стек:** Node + Express + Prisma + SQLite · React + Vite + Framer Motion

## Запуск

```bash
# API
npm run db:push
npm run db:seed
npm run dev

# Сайт (второй терминал)
cd web && npm install && npm run dev
```

- API: http://localhost:3000  
- Сайт: http://localhost:5173  

## Что внутри

- Каталог (~110 товаров), теги, фильтры  
- Корзина (localStorage)  
- Регистрация / вход (JWT)  
- Свои магазины и витрины  
- Создание товаров продавцом  
- Адаптив + анимации  

## Демо

Пароль везде: `demo1234`

- mila@arca.shop → Ателье Арка  
- sofi@nocturne.shop → Ноктюрн Клуб  
- lena@velvet.shop → Комната Вельвет  
- anya@lumen.shop → Люмен  
- kira@pulse.shop → Пульс  
