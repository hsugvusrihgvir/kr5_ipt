# Контрольная работа 5 (Карточки животных)

Express-приложение, которое хранит список карточек животных и предоставляет API для работы с ними

---

### 1) GET список животных
<img src="screenshots/1.jpg" width="300">

в `Body` приходит массив объектов животных (поля `id`, `name`, `species`, `age`, `description`, `imageUrl`, `isFavorite`)

---

### 2) GET с query-параметрами
**Пример:** `GET http://localhost:3000/api/animals?species=dog&search=бо`  

- `species` — фильтр по виду
- `search` — поиск по имени/описанию

**На скрине должно быть видно:**
- URL с `?species=...&search=...`
- статус **200**
- выдача отфильтрована

<img src="screenshots/2.jpg" width="300">

---

### 3) GET по id
**Пример:** `GET http://localhost:3000/api/animals/1`

<img src="screenshots/3.jpg" width="300">

---

### 4) POST создание карточки + загрузка картинки
**Пример:** `POST http://localhost:3000/api/animals/upload`
поля:

    - `name` (Text) — например `Боб`
    - `species` (Text) — например `cat`
    - `age` (Text) — например `100`
    - `description` (Text) — например `Боб`
    - `isFavorite` (Text) — `true` или `false`
    - `image` (**File**) — выбрать картинку с компьютера (необязательно)

<img src="screenshots/4.jpg" width="300">

---

Небольшая страница-демонстрация:
- вывод списка
- фильтрация
- создание карточки с загрузкой изображения файлом
![img_1.png](screenshots/5.jpg)
![img_1.png](screenshots/6.jpg)


---

## Как скопировать проект себе

```bash
git clone https://github.com/hsugvusrihgvir/kr5_ipt
cd <ПАПКА_ПРОЕКТА>
npm i
npm start
```

После запуска:
- UI: `http://localhost:3000/`
- API: `http://localhost:3000/api/animals`



## Примечание про картинки

- Картинка загружается пользователем -> сервер сохраняет файл в `src/images/`
- В карточке хранится только путь `imageUrl: "/images/<имя_файла>"`
- Отдача картинок работает благодаря `express.static()` по маршруту `/images`
