// SUPABASE REST API SOZLAMALARI
// Bu yerga Supabase Project Settings -> API dan URL va anon key kiriting.
const SUPABASE_URL = "YOUR_SUPABASE_URL";
const SUPABASE_ANON_KEY = "YOUR_SUPABASE_ANON_KEY";
const USD_TO_UZS = 12800;

const STORAGE_KEYS = {
    users: "marketnova_users",
    session: "marketnova_session",
    products: "marketnova_products",
    orders: "marketnova_orders",
    cart: "marketnova_cart",
    wishlist: "marketnova_wishlist",
    reviews: "marketnova_reviews",
    chats: "marketnova_chats",
    promos: "marketnova_promos",
    views: "marketnova_views",
    language: "marketnova_language",
    currency: "marketnova_currency"
};

const translations = {
    uz: {
        "Til va valyuta":"Til va valyuta","Til":"Til","Valyuta":"Valyuta",
        "Kirish / Ro'yxatdan o'tish":"Kirish / Ro'yxatdan o'tish","Sotuvchi kabineti":"Sotuvchi kabineti",
        "Buyurtmalarim":"Buyurtmalarim","Super-Admin":"Super-Admin","Tizimdan chiqish":"Tizimdan chiqish",
        "Sevimlilar":"Sevimlilar","Savatcha":"Savatcha","Barchasi":"Barchasi","Smartfonlar":"Smartfonlar",
        "Noutbuklar":"Noutbuklar","Aksessuarlar":"Aksessuarlar","Gadjetlar":"Gadjetlar",
        "Kiyim-kechak":"Kiyim-kechak","Uy-ro'zg'or":"Uy-ro'zg'or","Ko'p sotuvchili bozor":"Ko'p sotuvchili bozor",
        "Har bir xarid":"Har bir xarid","o'ziga mos.":"o'ziga mos.","Ishonchli do'konlar, minglab mahsulotlar va qulay yetkazib berish.":"Ishonchli do'konlar, minglab mahsulotlar va qulay yetkazib berish.",
        "Xaridni boshlash":"Xaridni boshlash","Barcha sotuvchilar":"Barcha sotuvchilar",
        "Tanlangan mahsulotlar":"Tanlangan mahsulotlar","Barcha do'konlar":"Barcha do'konlar",
        "Tavsiya etiladi":"Tavsiya etiladi","Arzonidan qimmatiga":"Arzonidan qimmatiga",
        "Qimmatidan arzoniga":"Qimmatidan arzoniga","Do'kon sahifasi":"Do'kon sahifasi",
        "Barcha tovarlar":"Barcha tovarlar","mahsulot":"mahsulot","O'rtacha reyting":"O'rtacha reyting",
        "Mahsulot yoki do'kon qidirish":"Mahsulot yoki do'kon qidirish","Qidiruv":"Qidiruv","Izlash":"Izlash",
        "Kirish":"Kirish","Mijoz bo'lish":"Mijoz bo'lish","Sotuvchi bo'lish":"Sotuvchi bo'lish","Admin":"Admin",
        "Xush kelibsiz":"Xush kelibsiz","Email":"Email","Parol":"Parol","Ism-familiya":"Ism-familiya",
        "Telefon raqam":"Telefon raqam","Ro'yxatdan o'tish":"Ro'yxatdan o'tish",
        "Sotuvchi ismi":"Sotuvchi ismi","Do'kon":"Do'kon","Do'kon nomi":"Do'kon nomi","Do'kon tavsifi":"Do'kon tavsifi",
        "Hamkor bo'lish":"Hamkor bo'lish","Admin kabineti":"Admin kabineti","Kabinet":"Kabinet",
        "Shaxsiy kabinet":"Shaxsiy kabinet","Mening buyurtmalarim":"Mening buyurtmalarim",
        "Buyurtmalar tarixi":"Buyurtmalar tarixi","Xabarlarim":"Xabarlarim","Buyurtma ma'lumotlari":"Buyurtma ma'lumotlari",
        "Yetkazib berish manzili":"Yetkazib berish manzili","To'lov turi":"To'lov turi",
        "Buyurtmani tasdiqlash":"Buyurtmani tasdiqlash","Naqd":"Naqd","Karta":"Karta","Nasiya":"Nasiya",
        "Sotuvchiga yozish":"Sotuvchiga yozish","Yuborish":"Yuborish","Izohingiz...":"Izohingiz...",
        "Mijozlar izohlari":"Mijozlar izohlari","Hozircha izoh yo'q.":"Hozircha izoh yo'q.",
        "Sotuvda yo'q":"Sotuvda yo'q","Savatchaga":"Savatchaga","1 klikda xarid":"1 klikda xarid",
        "O'chirish":"O'chirish","Jami":"Jami","Promokod":"Promokod","Qo'llash":"Qo'llash",
        "Buyurtma berish":"Buyurtma berish","Savatcha bo'sh":"Savatcha bo'sh",
        "Sevimlilar ro'yxati bo'sh":"Sevimlilar ro'yxati bo'sh","Statistika":"Statistika",
        "Mening tovarlarim":"Mening tovarlarim","Yangi tovar":"Yangi tovar","Buyurtmalar":"Buyurtmalar",
        "Promokodlar":"Promokodlar","Mijozlar chati":"Mijozlar chati","Yangi tovar qo'shish":"Yangi tovar qo'shish",
        "Tovar nomi":"Tovar nomi","Kategoriya":"Kategoriya","Narxi (so'm)":"Narxi (so'm)",
        "Eski narxi (so'm)":"Eski narxi (so'm)","Rasm havolasi":"Rasm havolasi","Yoki rasm tanlash":"Yoki rasm tanlash",
        "Ombordagi soni":"Ombordagi soni","Batafsil tavsif":"Batafsil tavsif","Tovarni qo'shish":"Tovarni qo'shish",
        "Tahrirlash":"Tahrirlash","Yetkazildi":"Yetkazildi","Yangi":"Yangi","Yo'lda":"Yo'lda",
        "Faol":"Faol","O'chirilgan":"O'chirilgan","Yaratish":"Yaratish","Chegirma turi":"Chegirma turi",
        "Foiz (%)":"Foiz (%)","Aniq summa":"Aniq summa","Yordam":"Yordam",
        "Yetkazib berish":"Yetkazib berish","Qaytarish siyosati":"Qaytarish siyosati",
        "Aloqa":"Aloqa","Mahsulot topilmadi.":"Mahsulot topilmadi.",
        "Do'kon:":"Do'kon:","Do'kon haqida ma'lumot mavjud emas.":"Do'kon haqida ma'lumot mavjud emas.",
        "Sotuvchi":"Sotuvchi","Mijoz":"Mijoz","Foydalanuvchi":"Foydalanuvchi","Mening do'konim":"Mening do'konim",
        "Savatchaga qo'shildi.":"Savatchaga qo'shildi.","Buyurtma tasdiqlandi.":"Buyurtma tasdiqlandi.",
        "Buyurtma qabul qilindi.":"Buyurtma qabul qilindi.","Savatcha bo'sh.":"Savatcha bo'sh.",
        "Xush kelibsiz, ":"Xush kelibsiz, ","Mahsulot topilmadi.":"Mahsulot topilmadi.",
        "Hisob bloklangan.":"Hisob bloklangan.","Email yoki parol noto'g'ri.":"Email yoki parol noto'g'ri.",
        "Bu mahsulot sotuvda yo'q.":"Bu mahsulot sotuvda yo'q.",
        "Kategoriyalar":"Kategoriyalar","Do'kon bo'yicha filter":"Do'kon bo'yicha filter",
        "Narx bo'yicha saralash":"Narx bo'yicha saralash","Original":"Original","Savat":"Savat",
        "Ko'p sotuvchili onlayn marketplace.":"Ko'p sotuvchili onlayn marketplace.",
        "2026 MarketNova. Barcha huquqlar himoyalangan.":"2026 MarketNova. Barcha huquqlar himoyalangan.",
        "Tovarlar":"Tovarlar","Yopish":"Yopish","Kamaytirish":"Kamaytirish","Ko'paytirish":"Ko'paytirish",
        "Mahsulot":"Mahsulot","chegirma":"chegirma","Promokod qo'llandi: ":"Promokod qo'llandi: ",
        "Mijoz kabineti":"Mijoz kabineti","Platforma nazorati":"Platforma nazorati",
        "Jami tushum":"Jami tushum","Sotilgan tovarlar":"Sotilgan tovarlar","Faol buyurtmalar":"Faol buyurtmalar",
        "Eng ko'p ko'rilgan":"Eng ko'p ko'rilgan","Eng ko'p sotilgan":"Eng ko'p sotilgan",
        "Umumiy aylanma":"Umumiy aylanma","Jami foydalanuvchilar":"Jami foydalanuvchilar",
        "Jami buyurtmalar":"Jami buyurtmalar","Sotuvchilar":"Sotuvchilar","Umumiy statistika":"Umumiy statistika",
        "Buyurtma holati yangilandi.":"Buyurtma holati yangilandi.","Promokod yaratildi.":"Promokod yaratildi.",
        "Yangi tovar qo'shildi.":"Yangi tovar qo'shildi.","Izoh qoldirildi.":"Izoh qoldirildi.",
        "Rasm URL (ixtiyoriy)":"Rasm URL (ixtiyoriy)","Rasmlarni shu yerga sudrab tashlang":"Rasmlarni shu yerga sudrab tashlang",
        "Yoki 1–4 ta rasm tanlang. JPEG, PNG, WebP va boshqa image/* formatlari.":"Yoki 1–4 ta rasm tanlang. JPEG, PNG, WebP va boshqa image/* formatlari.",
        "Rasmlarni tanlash":"Rasmlarni tanlash","Rasmlar tanlanmagan. URL kiriting yoki fayl tanlang.":"Rasmlar tanlanmagan. URL kiriting yoki fayl tanlang.",
        "Asosiy rasm":"Asosiy rasm","Asosiy qilish":"Asosiy qilish","Rasmni o‘chirish":"Rasmni o‘chirish",
        "Rasm qayta ishlanmoqda...":"Rasm qayta ishlanmoqda...","Tayyor: ":"Tayyor: ",
        "URL rasm":"URL rasm","Saqlangan rasm":"Saqlangan rasm","O'zgarishlarni saqlash":"O'zgarishlarni saqlash"
    },
    ru: {
        "Til va valyuta":"Язык и валюта","Til":"Язык","Valyuta":"Валюта",
        "Kirish / Ro'yxatdan o'tish":"Войти / Регистрация","Sotuvchi kabineti":"Кабинет продавца",
        "Buyurtmalarim":"Мои заказы","Super-Admin":"Супер-админ","Tizimdan chiqish":"Выйти",
        "Sevimlilar":"Избранное","Savatcha":"Корзина","Barchasi":"Все","Smartfonlar":"Смартфоны",
        "Noutbuklar":"Ноутбуки","Aksessuarlar":"Аксессуары","Gadjetlar":"Гаджеты",
        "Kiyim-kechak":"Одежда","Uy-ro'zg'or":"Для дома","Ko'p sotuvchili bozor":"Маркетплейс",
        "Har bir xarid":"Каждая покупка","o'ziga mos.":"по вкусу.","Ishonchli do'konlar, minglab mahsulotlar va qulay yetkazib berish.":"Надёжные магазины, тысячи товаров и удобная доставка.",
        "Xaridni boshlash":"Начать покупки","Barcha sotuvchilar":"Все продавцы",
        "Tanlangan mahsulotlar":"Популярные товары","Barcha do'konlar":"Все магазины",
        "Tavsiya etiladi":"Рекомендуемые","Arzonidan qimmatiga":"Сначала дешевле",
        "Qimmatidan arzoniga":"Сначала дороже","Do'kon sahifasi":"Страница магазина",
        "Barcha tovarlar":"Все товары","mahsulot":"товаров","O'rtacha reyting":"Средний рейтинг",
        "Mahsulot yoki do'kon qidirish":"Поиск товара или магазина","Qidiruv":"Поиск","Izlash":"Найти",
        "Kirish":"Войти","Mijoz bo'lish":"Покупатель","Sotuvchi bo'lish":"Продавец","Admin":"Админ",
        "Xush kelibsiz":"Добро пожаловать","Email":"Эл. почта","Parol":"Пароль","Ism-familiya":"Имя и фамилия",
        "Telefon raqam":"Номер телефона","Ro'yxatdan o'tish":"Зарегистрироваться",
        "Sotuvchi ismi":"Имя продавца","Do'kon":"Магазин","Do'kon nomi":"Название магазина","Do'kon tavsifi":"Описание магазина",
        "Hamkor bo'lish":"Стать партнёром","Admin kabineti":"Кабинет админа","Kabinet":"Кабинет",
        "Shaxsiy kabinet":"Личный кабинет","Mening buyurtmalarim":"Мои заказы",
        "Buyurtmalar tarixi":"История заказов","Xabarlarim":"Мои сообщения","Buyurtma ma'lumotlari":"Данные заказа",
        "Yetkazib berish manzili":"Адрес доставки","To'lov turi":"Способ оплаты",
        "Buyurtmani tasdiqlash":"Подтвердить заказ","Naqd":"Наличные","Karta":"Карта","Nasiya":"Рассрочка",
        "Sotuvchiga yozish":"Написать продавцу","Yuborish":"Отправить","Izohingiz...":"Ваш отзыв...",
        "Mijozlar izohlari":"Отзывы покупателей","Hozircha izoh yo'q.":"Пока нет отзывов.",
        "Sotuvda yo'q":"Нет в наличии","Savatchaga":"В корзину","1 klikda xarid":"Купить в 1 клик",
        "O'chirish":"Удалить","Jami":"Итого","Promokod":"Промокод","Qo'llash":"Применить",
        "Buyurtma berish":"Оформить заказ","Savatcha bo'sh":"Корзина пуста",
        "Sevimlilar ro'yxati bo'sh":"Список избранного пуст","Statistika":"Статистика",
        "Mening tovarlarim":"Мои товары","Yangi tovar":"Новый товар","Buyurtmalar":"Заказы",
        "Promokodlar":"Промокоды","Mijozlar chati":"Чаты с клиентами","Yangi tovar qo'shish":"Добавить товар",
        "Tovar nomi":"Название товара","Kategoriya":"Категория","Narxi (so'm)":"Цена (сум)",
        "Eski narxi (so'm)":"Старая цена (сум)","Rasm havolasi":"Ссылка на изображение","Yoki rasm tanlash":"Или выбрать изображение",
        "Ombordagi soni":"Количество на складе","Batafsil tavsif":"Подробное описание","Tovarni qo'shish":"Добавить товар",
        "Tahrirlash":"Изменить","Yetkazildi":"Доставлен","Yangi":"Новый","Yo'lda":"В пути",
        "Faol":"Активен","O'chirilgan":"Отключен","Yaratish":"Создать","Chegirma turi":"Тип скидки",
        "Foiz (%)":"Процент (%)","Aniq summa":"Фиксированная сумма","Yordam":"Помощь",
        "Yetkazib berish":"Доставка","Qaytarish siyosati":"Условия возврата",
        "Aloqa":"Контакты","Mahsulot topilmadi.":"Товары не найдены.",
        "Do'kon:":"Магазин:","Do'kon haqida ma'lumot mavjud emas.":"Описание магазина недоступно.",
        "Sotuvchi":"Продавец","Mijoz":"Покупатель","Foydalanuvchi":"Пользователь","Mening do'konim":"Мой магазин",
        "Savatchaga qo'shildi.":"Добавлено в корзину.","Buyurtma tasdiqlandi.":"Заказ подтверждён.",
        "Buyurtma qabul qilindi.":"Заказ принят.","Savatcha bo'sh.":"Корзина пуста.",
        "Mahsulot topilmadi.":"Товары не найдены.","Hisob bloklangan.":"Аккаунт заблокирован.",
        "Email yoki parol noto'g'ri.":"Неверный email или пароль.","Bu mahsulot sotuvda yo'q.":"Товар отсутствует.",
        "Kategoriyalar":"Категории","Do'kon bo'yicha filter":"Фильтр по магазину",
        "Narx bo'yicha saralash":"Сортировка по цене","Original":"Оригинал","Savat":"Корзина",
        "Ko'p sotuvchili onlayn marketplace.":"Многопродавцовый онлайн-маркетплейс.",
        "2026 MarketNova. Barcha huquqlar himoyalangan.":"2026 MarketNova. Все права защищены.",
        "Tovarlar":"Товары","Yopish":"Закрыть","Kamaytirish":"Уменьшить","Ko'paytirish":"Увеличить",
        "Mahsulot":"Товар","chegirma":"скидка","Promokod qo'llandi: ":"Промокод применён: ",
        "Mijoz kabineti":"Кабинет покупателя","Platforma nazorati":"Управление платформой",
        "Jami tushum":"Общий доход","Sotilgan tovarlar":"Продано товаров","Faol buyurtmalar":"Активные заказы",
        "Eng ko'p ko'rilgan":"Самые просматриваемые","Eng ko'p sotilgan":"Лидеры продаж",
        "Umumiy aylanma":"Общий оборот","Jami foydalanuvchilar":"Всего пользователей",
        "Jami buyurtmalar":"Всего заказов","Sotuvchilar":"Продавцы","Umumiy statistika":"Общая статистика",
        "Buyurtma holati yangilandi.":"Статус заказа обновлён.","Promokod yaratildi.":"Промокод создан.",
        "Yangi tovar qo'shildi.":"Новый товар добавлен.","Izoh qoldirildi.":"Отзыв добавлен.",
        "Rasm URL (ixtiyoriy)":"URL изображения (необязательно)","Rasmlarni shu yerga sudrab tashlang":"Перетащите изображения сюда",
        "Yoki 1–4 ta rasm tanlang. JPEG, PNG, WebP va boshqa image/* formatlari.":"Или выберите 1–4 изображения. JPEG, PNG, WebP и другие форматы image/*.",
        "Rasmlarni tanlash":"Выбрать изображения","Rasmlar tanlanmagan. URL kiriting yoki fayl tanlang.":"Изображения не выбраны. Введите URL или выберите файлы.",
        "Asosiy rasm":"Главное изображение","Asosiy qilish":"Сделать главным","Rasmni o‘chirish":"Удалить изображение",
        "Rasm qayta ishlanmoqda...":"Обработка изображения...","Tayyor: ":"Готово: ",
        "URL rasm":"Изображение по URL","Saqlangan rasm":"Сохранённое изображение","O'zgarishlarni saqlash":"Сохранить изменения"
    },
    en: {
        "Til va valyuta":"Language and currency","Til":"Language","Valyuta":"Currency",
        "Kirish / Ro'yxatdan o'tish":"Sign in / Register","Sotuvchi kabineti":"Seller dashboard",
        "Buyurtmalarim":"My orders","Super-Admin":"Super Admin","Tizimdan chiqish":"Sign out",
        "Sevimlilar":"Wishlist","Savatcha":"Cart","Barchasi":"All","Smartfonlar":"Smartphones",
        "Noutbuklar":"Laptops","Aksessuarlar":"Accessories","Gadjetlar":"Gadgets",
        "Kiyim-kechak":"Clothing","Uy-ro'zg'or":"Home","Ko'p sotuvchili bozor":"Multi-vendor marketplace",
        "Har bir xarid":"Every purchase","o'ziga mos.":"made for you.","Ishonchli do'konlar, minglab mahsulotlar va qulay yetkazib berish.":"Trusted stores, thousands of products, and convenient delivery.",
        "Xaridni boshlash":"Start shopping","Barcha sotuvchilar":"All sellers",
        "Tanlangan mahsulotlar":"Featured products","Barcha do'konlar":"All stores",
        "Tavsiya etiladi":"Recommended","Arzonidan qimmatiga":"Price: low to high",
        "Qimmatidan arzoniga":"Price: high to low","Do'kon sahifasi":"Storefront",
        "Barcha tovarlar":"All products","mahsulot":"products","O'rtacha reyting":"Average rating",
        "Mahsulot yoki do'kon qidirish":"Search products or stores","Qidiruv":"Search","Izlash":"Search",
        "Kirish":"Sign in","Mijoz bo'lish":"Customer","Sotuvchi bo'lish":"Seller","Admin":"Admin",
        "Xush kelibsiz":"Welcome","Email":"Email","Parol":"Password","Ism-familiya":"Full name",
        "Telefon raqam":"Phone number","Ro'yxatdan o'tish":"Register",
        "Sotuvchi ismi":"Seller name","Do'kon":"Store","Do'kon nomi":"Store name","Do'kon tavsifi":"Store description",
        "Hamkor bo'lish":"Become a partner","Admin kabineti":"Admin dashboard","Kabinet":"Dashboard",
        "Shaxsiy kabinet":"Account","Mening buyurtmalarim":"My orders",
        "Buyurtmalar tarixi":"Order history","Xabarlarim":"My messages","Buyurtma ma'lumotlari":"Order details",
        "Yetkazib berish manzili":"Delivery address","To'lov turi":"Payment method",
        "Buyurtmani tasdiqlash":"Confirm order","Naqd":"Cash","Karta":"Card","Nasiya":"Installments",
        "Sotuvchiga yozish":"Message seller","Yuborish":"Send","Izohingiz...":"Your review...",
        "Mijozlar izohlari":"Customer reviews","Hozircha izoh yo'q.":"No reviews yet.",
        "Sotuvda yo'q":"Out of stock","Savatchaga":"Add to cart","1 klikda xarid":"Buy in 1 click",
        "O'chirish":"Remove","Jami":"Total","Promokod":"Promo code","Qo'llash":"Apply",
        "Buyurtma berish":"Checkout","Savatcha bo'sh":"Your cart is empty",
        "Sevimlilar ro'yxati bo'sh":"Your wishlist is empty","Statistika":"Analytics",
        "Mening tovarlarim":"My products","Yangi tovar":"New product","Buyurtmalar":"Orders",
        "Promokodlar":"Promo codes","Mijozlar chati":"Customer chats","Yangi tovar qo'shish":"Add a product",
        "Tovar nomi":"Product name","Kategoriya":"Category","Narxi (so'm)":"Price (UZS)",
        "Eski narxi (so'm)":"Old price (UZS)","Rasm havolasi":"Image URL","Yoki rasm tanlash":"Or choose an image",
        "Ombordagi soni":"Stock quantity","Batafsil tavsif":"Description","Tovarni qo'shish":"Add product",
        "Tahrirlash":"Edit","Yetkazildi":"Delivered","Yangi":"New","Yo'lda":"In transit",
        "Faol":"Active","O'chirilgan":"Disabled","Yaratish":"Create","Chegirma turi":"Discount type",
        "Foiz (%)":"Percent (%)","Aniq summa":"Fixed amount","Yordam":"Help",
        "Yetkazib berish":"Delivery","Qaytarish siyosati":"Return policy",
        "Aloqa":"Contact","Mahsulot topilmadi.":"No products found.",
        "Do'kon:":"Store:","Do'kon haqida ma'lumot mavjud emas.":"Store information is unavailable.",
        "Sotuvchi":"Seller","Mijoz":"Customer","Foydalanuvchi":"User","Mening do'konim":"My store",
        "Savatchaga qo'shildi.":"Added to cart.","Buyurtma tasdiqlandi.":"Order confirmed.",
        "Buyurtma qabul qilindi.":"Order received.","Savatcha bo'sh.":"Your cart is empty.",
        "Mahsulot topilmadi.":"No products found.","Hisob bloklangan.":"Account is blocked.",
        "Email yoki parol noto'g'ri.":"Incorrect email or password.","Bu mahsulot sotuvda yo'q.":"This product is out of stock.",
        "Kategoriyalar":"Categories","Do'kon bo'yicha filter":"Filter by store",
        "Narx bo'yicha saralash":"Sort by price","Original":"Original","Savat":"Cart",
        "Ko'p sotuvchili onlayn marketplace.":"Multi-vendor online marketplace.",
        "2026 MarketNova. Barcha huquqlar himoyalangan.":"2026 MarketNova. All rights reserved.",
        "Tovarlar":"Products","Yopish":"Close","Kamaytirish":"Decrease","Ko'paytirish":"Increase",
        "Mahsulot":"Product","chegirma":"discount","Promokod qo'llandi: ":"Promo applied: ",
        "Mijoz kabineti":"Customer dashboard","Platforma nazorati":"Platform control",
        "Jami tushum":"Total revenue","Sotilgan tovarlar":"Items sold","Faol buyurtmalar":"Active orders",
        "Eng ko'p ko'rilgan":"Most viewed","Eng ko'p sotilgan":"Best sellers",
        "Umumiy aylanma":"Total turnover","Jami foydalanuvchilar":"Total users",
        "Jami buyurtmalar":"Total orders","Sotuvchilar":"Sellers","Umumiy statistika":"Overall statistics",
        "Buyurtma holati yangilandi.":"Order status updated.","Promokod yaratildi.":"Promo code created.",
        "Yangi tovar qo'shildi.":"Product added.","Izoh qoldirildi.":"Review posted.",
        "Rasm URL (ixtiyoriy)":"Image URL (optional)","Rasmlarni shu yerga sudrab tashlang":"Drag images here",
        "Yoki 1–4 ta rasm tanlang. JPEG, PNG, WebP va boshqa image/* formatlari.":"Or choose 1–4 images. JPEG, PNG, WebP, and other image/* formats.",
        "Rasmlarni tanlash":"Choose images","Rasmlar tanlanmagan. URL kiriting yoki fayl tanlang.":"No images selected. Enter a URL or choose files.",
        "Asosiy rasm":"Main image","Asosiy qilish":"Make primary","Rasmni o‘chirish":"Remove image",
        "Rasm qayta ishlanmoqda...":"Processing image...","Tayyor: ":"Ready: ",
        "URL rasm":"URL image","Saqlangan rasm":"Saved image","O'zgarishlarni saqlash":"Save changes"
    }
};

function makeDemoImage(label, kind, colorStart, colorEnd) {
    let artwork = "";
    if (kind === "phone") {
        artwork = '<rect x="260" y="58" width="180" height="286" rx="28" fill="#121622" stroke="#d8e2ff" stroke-width="5"/><rect x="272" y="72" width="156" height="254" rx="20" fill="url(#screen)"/><circle cx="350" cy="324" r="5" fill="#d8e2ff"/>';
    } else if (kind === "laptop") {
        artwork = '<rect x="220" y="85" width="260" height="180" rx="15" fill="#dfe7fb"/><rect x="232" y="97" width="236" height="154" rx="8" fill="url(#screen)"/><path d="M190 274h320l30 20c5 4 2 12-5 12H165c-7 0-10-8-5-12z" fill="#abb8d2"/>';
    } else if (kind === "earbuds") {
        artwork = '<rect x="245" y="238" width="210" height="95" rx="38" fill="#f3f6ff"/><path d="M286 85c-26 0-45 21-45 47v47c0 21 17 38 38 38s38-17 38-38v-47c0-26-13-47-31-47zM406 85c26 0 45 21 45 47v47c0 21-17 38-38 38s-38-17-38-38v-47c0-26 13-47 31-47z" fill="#f7f8fc"/><circle cx="293" cy="151" r="9" fill="#a5b9ef"/><circle cx="399" cy="151" r="9" fill="#a5b9ef"/>';
    } else if (kind === "watch") {
        artwork = '<path d="M310 65h80l18 75h-116zM292 285h116l-18 76h-80z" fill="#c6d2ed"/><rect x="255" y="125" width="190" height="175" rx="48" fill="#141925" stroke="#e1e9ff" stroke-width="6"/><rect x="273" y="143" width="154" height="139" rx="34" fill="url(#screen)"/><circle cx="350" cy="212" r="42" fill="none" stroke="#9fc5ff" stroke-width="8"/>';
    } else if (kind === "jacket") {
        artwork = '<path d="M260 110l-73 48-36 138 88 24 20-89v105h182V231l20 89 88-24-36-138-73-48-45 45h-90z" fill="url(#screen)" stroke="#dce6ff" stroke-width="5"/><path d="M350 155v180M286 124l34 31M414 124l-34 31" stroke="#f4f6ff" stroke-width="5" opacity=".8"/>';
    } else {
        artwork = '<circle cx="350" cy="205" r="112" fill="url(#screen)"/><path d="M280 221l45 44 97-111" fill="none" stroke="#f0f4ff" stroke-width="17" stroke-linecap="round" stroke-linejoin="round"/>';
    }
    const svg = '<svg xmlns="http://www.w3.org/2000/svg" width="700" height="420" viewBox="0 0 700 420"><defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop stop-color="' + colorStart + '"/><stop offset="1" stop-color="' + colorEnd + '"/></linearGradient><linearGradient id="screen" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#f6f8ff"/><stop offset="1" stop-color="#8298c6"/></linearGradient><radialGradient id="glow"><stop stop-color="#fff" stop-opacity=".22"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs><rect width="700" height="420" rx="28" fill="url(#bg)"/><circle cx="570" cy="70" r="180" fill="url(#glow)"/><g>' + artwork + '</g><text x="34" y="382" fill="#f5f7ff" font-family="Arial,sans-serif" font-size="24" font-weight="700">' + escapeHTML(label) + '</text><text x="666" y="382" text-anchor="end" fill="#d4ddf2" font-family="Arial,sans-serif" font-size="13">MARKETNOVA · DEMO</text></svg>';
    return "data:image/svg+xml;base64," + btoa(svg);
}

const DEMO_SELLER_PASSWORD = "seller123";
const DEMO_CUSTOMER_PASSWORD = "mijoz123";

const demoUsers = [
    { id:"seller-1", role:"seller", name:"Jamshid Karimov", storeName:"Apple Zone", storeDescription:"Original texnika do'koni", phone:"+998901112233", email:"seller@marketnova.uz", password:DEMO_SELLER_PASSWORD, blocked:false, approved:true },
    { id:"seller-2", role:"seller", name:"Dilnoza Saidova", storeName:"Tech House", storeDescription:"Smartfonlar va gadjetlar", phone:"+998933332211", email:"tech@marketnova.uz", password:DEMO_SELLER_PASSWORD, blocked:false, approved:true },
    { id:"customer-1", role:"customer", name:"Aziz Azizov", phone:"+998909998877", email:"mijoz@marketnova.uz", password:DEMO_CUSTOMER_PASSWORD, blocked:false },
    { id:"admin-1", role:"admin", name:"Super-Admin", email:"admin", password:"admin123", phone:"", blocked:false }
];

const demoProducts = [
    { id:"demo-1", name:"iPhone 16 Pro", category:"Smartfonlar", price:13000000, oldPrice:14500000, stock:8, rating:4.9, storeName:"Apple Zone", sellerId:"seller-1", description:"A18 Pro chipli, 48 MP kamera tizimli premium smartfon.", image:makeDemoImage("iPhone 16 Pro","phone","#192c55","#8054ad") },
    { id:"demo-2", name:"MacBook Air M3", category:"Noutbuklar", price:14500000, oldPrice:16000000, stock:2, rating:4.8, storeName:"Apple Zone", sellerId:"seller-1", description:"Yengil noutbuk, kuchli M3 chip va uzoq batareya.", image:makeDemoImage("MacBook Air M3","laptop","#263b52","#507899") },
    { id:"demo-3", name:"AirPods Pro 2", category:"Aksessuarlar", price:3000000, oldPrice:3400000, stock:15, rating:4.7, storeName:"Tech House", sellerId:"seller-2", description:"H2 chipli faol shovqinni kamaytirish tizimi.", image:makeDemoImage("AirPods Pro 2","earbuds","#3b285b","#b46782") },
    { id:"demo-4", name:"Smart Watch S10", category:"Gadjetlar", price:1950000, oldPrice:2200000, stock:3, rating:4.6, storeName:"Tech House", sellerId:"seller-2", description:"Sog'liq, sport va bildirishnomalar uchun aqlli soat.", image:makeDemoImage("Smart Watch S10","watch","#25434b","#508a85") },
    { id:"demo-5", name:"Bomber kurtka", category:"Kiyim-kechak", price:580000, oldPrice:720000, stock:12, rating:4.5, storeName:"Style Market", sellerId:"seller-3", description:"Issiq, qulay va kundalik kiyishga mos kurtka.", image:makeDemoImage("Bomber kurtka","jacket","#583647","#a96c5a") },
    { id:"demo-6", name:"Premium changyutgich", category:"Uy-ro'zg'or", price:2400000, oldPrice:2800000, stock:7, rating:4.8, storeName:"Uy Market", sellerId:"seller-4", description:"Simsiz, kuchli va yengil uy changyutgichi.", image:makeDemoImage("Premium uy jihozi","other","#24324f","#6e62a5") }
];

const MAX_PRODUCT_IMAGES = 4;
const MAX_IMAGE_DATA_BYTES = 90 * 1024;
const IMAGE_FALLBACK = makeDemoImage("Rasm mavjud emas","other","#28344f","#6e62a5");

function getProductImages(product) {
    if (!product) return [IMAGE_FALLBACK];
    const candidates = Array.isArray(product.images) ? product.images.slice() : [];
    if (product.image) candidates.unshift(product.image);
    const unique = [];
    candidates.forEach(function (source) {
        const value = safeImageSource(source);
        if (value !== IMAGE_FALLBACK && !unique.includes(value) && unique.length < MAX_PRODUCT_IMAGES) unique.push(value);
    });
    return unique.length ? unique : [IMAGE_FALLBACK];
}

function safeImageSource(source) {
    const value = String(source || "").trim();
    if (/^data:image\/(?:jpeg|png|webp|svg\+xml);base64,[A-Za-z0-9+/=]+$/i.test(value)) return value;
    try {
        const parsed = new URL(value, window.location.href);
        if (parsed.protocol === "https:" || parsed.protocol === "http:") return parsed.href;
    } catch (error) {
        return IMAGE_FALLBACK;
    }
    return IMAGE_FALLBACK;
}

function imageDataBytes(dataUrl) {
    const payload = String(dataUrl || "").split(",")[1] || "";
    const padding = payload.endsWith("==") ? 2 : payload.endsWith("=") ? 1 : 0;
    return Math.max(0, Math.floor(payload.length * 3 / 4) - padding);
}

function formatImageSize(bytes) {
    if (bytes >= 1024 * 1024) return (bytes / (1024 * 1024)).toFixed(2) + " MB";
    return Math.max(1, Math.round(bytes / 1024)) + " KB";
}

function renderImagePreviews() {
    const container = el("imagePreviewGrid");
    if (!container) return;
    if (!productImageDraft.length) {
        container.innerHTML = '<p class="image-preview-empty">Rasmlar tanlanmagan. URL kiriting yoki fayl tanlang.</p>';
        return;
    }
    container.innerHTML = productImageDraft.map(function (image, index) {
        const primary = index === 0;
        const size = image.bytes ? formatImageSize(image.bytes) : (image.sourceType === "url" ? "URL rasm" : "Saqlangan rasm");
        return '<article class="image-preview-card' + (primary ? " is-primary" : "") + '">' +
            '<img src="' + escapeHTML(safeImageSource(image.src)) + '" alt="Rasm " loading="lazy">' +
            '<span class="image-preview-size">' + escapeHTML(size) + '</span>' +
            (primary ? '<span class="image-primary-label">Asosiy rasm</span>' : "") +
            '<div class="image-preview-actions">' +
            '<button type="button" data-image-action="main" data-image-index="' + index + '"' + (primary ? " disabled" : "") + '>Asosiy qilish</button>' +
            '<button type="button" class="image-remove-button" data-image-action="remove" data-image-index="' + index + '" aria-label="Rasmni o‘chirish">×</button>' +
            '</div></article>';
    }).join("");
}

function syncImageUrlDraft(value) {
    productImageDraft = productImageDraft.filter(function (image) { return image.sourceType !== "url"; });
    const url = String(value || "").trim();
    if (!url) {
        renderImagePreviews();
        return;
    }
    const safeUrl = safeImageSource(url);
    if (safeUrl === IMAGE_FALLBACK) {
        showToast("Rasm havolasi http yoki https manzili bo‘lishi kerak.");
        renderImagePreviews();
        return;
    }
    if (productImageDraft.length >= MAX_PRODUCT_IMAGES) {
        showToast("Bitta mahsulotga ko‘pi bilan 4 ta rasm qo‘shiladi.");
        renderImagePreviews();
        return;
    }
    productImageDraft.push({ src:safeUrl, bytes:0, sourceType:"url", label:"URL" });
    renderImagePreviews();
}

async function addSelectedImages(fileList) {
    const files = Array.from(fileList || []);
    if (!files.length) return;
    if (isCompressingImages) {
        showToast("Rasm qayta ishlanmoqda. Biroz kuting.");
        return;
    }
    const status = el("imageUploadStatus");
    const validFiles = [];
    files.forEach(function (file) {
        if (!file.type || !file.type.startsWith("image/")) {
            showToast("Faqat image/* formatidagi rasmlarni tanlang.");
        } else if (file.size > 25 * 1024 * 1024) {
            showToast("Rasm hajmi 25 MB dan kichik bo‘lishi kerak.");
        } else {
            validFiles.push(file);
        }
    });
    const available = MAX_PRODUCT_IMAGES - productImageDraft.length;
    if (validFiles.length > available) showToast("Jami 4 tagacha rasm qo‘shish mumkin.");
    const queue = validFiles.slice(0, Math.max(available, 0));
    if (!queue.length) {
        const input = el("productImageFiles");
        if (input) input.value = "";
        return;
    }
    isCompressingImages = true;
    try {
        for (let index = 0; index < queue.length; index += 1) {
            if (status) status.textContent = t("Rasm qayta ishlanmoqda...") + " " + (index + 1) + "/" + queue.length;
            const dataUrl = await compressImage(queue[index]);
            productImageDraft.push({
                src:dataUrl,
                bytes:imageDataBytes(dataUrl),
                sourceType:"upload",
                label:queue[index].name
            });
            renderImagePreviews();
        }
        if (status) {
            status.textContent = t("Tayyor: ") + productImageDraft.map(function (image) {
                return image.bytes ? formatImageSize(image.bytes) : "";
            }).filter(Boolean).join(", ");
        }
    } catch (error) {
        showToast(error.message || "Rasmni qayta ishlashda xatolik yuz berdi.");
    } finally {
        isCompressingImages = false;
        const input = el("productImageFiles");
        if (input) input.value = "";
    }
}

const demoPromos = [
    { id:"promo-demo", sellerId:"seller-1", code:"YANGI2026", type:"percent", value:10, active:true }
];

let useSupabase = SUPABASE_URL !== "YOUR_SUPABASE_URL" && SUPABASE_ANON_KEY !== "YOUR_SUPABASE_ANON_KEY";
let currentUser = null;
let cart = {};
let wishlist = [];
let selectedCategory = "Barchasi";
let selectedStore = "Barchasi";
let sortMode = "default";
let appliedPromo = null;
let activeChatId = null;
let activeChatSellerId = null;
let activeChatProductId = null;
let quickBuyProductId = null;
let currentLanguage = "uz";
let currentCurrency = "UZS";
let activeProductId = null;
let selectedStoreId = null;
let activeDashboardTab = null;
let productImageDraft = [];
let editingProduct = null;
let isCompressingImages = false;
let currentGalleryImages = [];
let currentGalleryIndex = 0;
const originalTextNodes = new WeakMap();
const originalAttributes = new WeakMap();

function t(phrase) {
    const language = translations[currentLanguage] || translations.uz;
    if (language[phrase] !== undefined) return language[phrase];
    const key = Object.keys(translations.uz).find(function (source) {
        return translations.uz[source] === phrase || translations.ru[source] === phrase || translations.en[source] === phrase;
    });
    return key ? language[key] : phrase;
}

function applyTranslations(root) {
    const scope = root || document.body;
    const walker = document.createTreeWalker(scope, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
        if (!originalTextNodes.has(node)) originalTextNodes.set(node, node.nodeValue);
        const original = originalTextNodes.get(node);
        const trimmed = original.trim();
        if (!trimmed) continue;
        const translated = t(trimmed);
        if (translated !== trimmed) {
            const start = original.indexOf(trimmed);
            node.nodeValue = original.slice(0, start) + translated + original.slice(start + trimmed.length);
        } else if (node.nodeValue !== original) {
            node.nodeValue = original;
        }
    }
    if (scope.nodeType === Node.ELEMENT_NODE) {
        const elements = [scope].concat(Array.from(scope.querySelectorAll("*")));
        elements.forEach(function (element) {
            ["placeholder","aria-label","title"].forEach(function (attribute) {
                if (!element.hasAttribute(attribute)) return;
                let values = originalAttributes.get(element);
                if (!values) {
                    values = {};
                    originalAttributes.set(element, values);
                }
                if (values[attribute] === undefined) values[attribute] = element.getAttribute(attribute);
                element.setAttribute(attribute, t(values[attribute]));
            });
        });
    }
}

function setLanguage(language) {
    if (!translations[language]) return;
    currentLanguage = language;
    safeSet(STORAGE_KEYS.language, language);
    document.documentElement.lang = language;
    const selector = el("languageSelector");
    if (selector) selector.value = language;
    applyTranslations();
    if (appliedPromo) applyPromo();
    renderStorefront();
}

function setCurrency(currency) {
    if (currency !== "UZS" && currency !== "USD") return;
    currentCurrency = currency;
    safeSet(STORAGE_KEYS.currency, currency);
    const selector = el("currencySelector");
    if (selector) selector.value = currency;
    renderProducts();
    renderCart();
    renderWishlist();
    if (appliedPromo) applyPromo();
    const productModal = el("productModal");
    if (activeProductId && productModal && productModal.classList.contains("open")) openProductDetail(activeProductId, false);
    if (currentUser && el("dashboardModal") && el("dashboardModal").classList.contains("open")) {
        if (currentUser.role === "seller") switchSellerTab(activeDashboardTab || "sellerAnalytics");
        else if (currentUser.role === "customer") switchCustomerTab(activeDashboardTab || "customerOrders");
        else if (currentUser.role === "admin") switchAdminTab(activeDashboardTab || "adminStats");
    }
}

function el(id) {
    return document.getElementById(id);
}

function escapeHTML(value) {
    return String(value == null ? "" : value)
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#039;");
}

function safeGet(key, fallback) {
    try {
        const value = localStorage.getItem(key);
        return value === null ? fallback : JSON.parse(value);
    } catch (error) {
        showToast("Xotira ma'lumotini o'qishda xatolik.");
        return fallback;
    }
}

function safeSet(key, value) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
        return true;
    } catch (error) {
        if (error.name === "QuotaExceededError") {
            showToast("Xotira to'lgan! Rasmlarni kichraytirib yoki boshqa ma'lumotlarni o'chirib qayta urinib ko'ring.");
        } else {
            showToast("Ma'lumotni saqlab bo'lmadi.");
        }
        return false;
    }
}

function showToast(message) {
    const toast = el("toast");
    const text = el("toastText");
    if (!toast || !text) return;
    text.textContent = t(String(message));
    toast.classList.add("show");
    clearTimeout(showToast.timer);
    showToast.timer = setTimeout(function () {
        toast.classList.remove("show");
    }, 3200);
}

function formatPrice(price) {
    const amount = Math.max(0, Number(price) || 0);
    if (currentCurrency === "USD") {
        return "$" + new Intl.NumberFormat("en-US", { minimumFractionDigits:2, maximumFractionDigits:2 }).format(amount / USD_TO_UZS);
    }
    return new Intl.NumberFormat("uz-UZ").format(amount) + " so'm";
}

function isValidPhone(phone) {
    const cleaned = String(phone || "").replace(/[\s()-]/g, "");
    return /^\+?[0-9]{9,15}$/.test(cleaned);
}

function isValidPrice(value) {
    const number = Number(value);
    return Number.isFinite(number) && number >= 0;
}

function initializeData() {
    if (!localStorage.getItem(STORAGE_KEYS.users)) safeSet(STORAGE_KEYS.users, demoUsers);
    if (!localStorage.getItem(STORAGE_KEYS.products)) {
        safeSet(STORAGE_KEYS.products, demoProducts);
    } else {
        const storedProducts = safeGet(STORAGE_KEYS.products, []);
        let updatedDemoImage = false;
        if (Array.isArray(storedProducts)) {
            storedProducts.forEach(function (product) {
                const demoProduct = demoProducts.find(function (item) { return String(item.id) === String(product.id); });
                if (demoProduct && /^https?:\/\/images\.unsplash\.com\//i.test(String(product.image || ""))) {
                    product.image = demoProduct.image;
                    product.images = [demoProduct.image];
                    updatedDemoImage = true;
                }
            });
        }
        if (updatedDemoImage) safeSet(STORAGE_KEYS.products, storedProducts);
    }
    if (!localStorage.getItem(STORAGE_KEYS.orders)) safeSet(STORAGE_KEYS.orders, []);
    if (!localStorage.getItem(STORAGE_KEYS.reviews)) safeSet(STORAGE_KEYS.reviews, []);
    if (!localStorage.getItem(STORAGE_KEYS.chats)) safeSet(STORAGE_KEYS.chats, []);
    if (!localStorage.getItem(STORAGE_KEYS.promos)) safeSet(STORAGE_KEYS.promos, demoPromos);
    if (!localStorage.getItem(STORAGE_KEYS.views)) safeSet(STORAGE_KEYS.views, {});
    cart = safeGet(STORAGE_KEYS.cart, {});
    wishlist = safeGet(STORAGE_KEYS.wishlist, []);
    currentUser = safeGet(STORAGE_KEYS.session, null);
    const savedLanguage = safeGet(STORAGE_KEYS.language, "uz");
    currentLanguage = translations[savedLanguage] ? savedLanguage : "uz";
    const savedCurrency = safeGet(STORAGE_KEYS.currency, "UZS");
    currentCurrency = savedCurrency === "USD" ? "USD" : "UZS";
}

async function supabaseRequest(path, options) {
    if (!useSupabase) return null;
    const headers = {
        apikey: SUPABASE_ANON_KEY,
        Authorization: "Bearer " + SUPABASE_ANON_KEY,
        "Content-Type": "application/json"
    };
    const response = await fetch(SUPABASE_URL + "/rest/v1/" + path, Object.assign({ headers: headers }, options || {}));
    if (!response.ok) throw new Error(await response.text());
    return response.status === 204 ? null : response.json();
}

async function getProducts() {
    if (useSupabase) {
        try {
            const remote = await supabaseRequest("products?select=*&active=eq.true", { method:"GET" });
            if (Array.isArray(remote)) return remote;
        } catch (error) {
            showToast("Server ma'lumoti olinmayapti. Demo rejim ishlamoqda.");
        }
    }
    const blockedIds = safeGet(STORAGE_KEYS.users, []).filter(function (user) {
        return user.role === "seller" && user.blocked;
    }).map(function (user) {
        return String(user.id);
    });
    return safeGet(STORAGE_KEYS.products, []).filter(function (product) {
        const sellerId = String(product.sellerId || product.seller_id || "");
        return !blockedIds.includes(sellerId);
    });
}

function updateInterface() {
    const guest = el("guestActions");
    const user = el("userActions");
    if (guest) guest.hidden = !!currentUser;
    if (user) user.hidden = !currentUser;
    if (!currentUser) return;
    const name = el("userName");
    const role = el("roleName");
    const avatar = el("userAvatar");
    if (name) name.textContent = currentUser.name || "Foydalanuvchi";
    if (role) role.textContent = currentUser.role === "seller" ? "Sotuvchi" : currentUser.role === "admin" ? "Super-Admin" : "Mijoz";
    if (avatar) avatar.textContent = String(currentUser.name || "U").charAt(0).toUpperCase();
    const sellerButton = el("sellerCabinetButton");
    const customerButton = el("customerCabinetButton");
    const adminButton = el("adminCabinetButton");
    if (sellerButton) sellerButton.hidden = currentUser.role !== "seller";
    if (customerButton) customerButton.hidden = currentUser.role !== "customer";
    if (adminButton) adminButton.hidden = currentUser.role !== "admin";
}

function closeAllPanelsAndModals() {
    const overlay = el("overlay");
    const cartPanel = el("cartPanel");
    const wishlistPanel = el("wishlistPanel");
    if (cartPanel) { cartPanel.classList.remove("open"); cartPanel.setAttribute("aria-hidden", "true"); }
    if (wishlistPanel) { wishlistPanel.classList.remove("open"); wishlistPanel.setAttribute("aria-hidden", "true"); }
    document.querySelectorAll(".modal.open").forEach(function (modal) {
        modal.classList.remove("open");
        modal.setAttribute("aria-hidden", "true");
    });
    if (overlay) overlay.classList.remove("open");
    document.body.classList.remove("modal-open");
}

function openModal(modalId) {
    closeAllPanelsAndModals();
    const modal = el(modalId);
    if (!modal) return;
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
}

function closeModal(modalId) {
    const modal = el(modalId);
    if (modal) {
        modal.classList.remove("open");
        modal.setAttribute("aria-hidden", "true");
    }
    if (!document.querySelector(".modal.open")) document.body.classList.remove("modal-open");
}

function openPanel(panelId) {
    closeAllPanelsAndModals();
    const panel = el(panelId);
    const overlay = el("overlay");
    if (panel) {
        panel.classList.add("open");
        panel.setAttribute("aria-hidden", "false");
    }
    if (overlay) overlay.classList.add("open");
    document.body.classList.add("modal-open");
}

async function renderStorefront() {
    const banner = el("storefrontBanner");
    if (!banner) return;
    if (!selectedStoreId) {
        banner.hidden = true;
        return;
    }
    const products = await getProducts();
    const storeProducts = products.filter(function (product) {
        return String(product.sellerId || product.seller_id || "") === String(selectedStoreId);
    });
    const seller = safeGet(STORAGE_KEYS.users, []).find(function (user) {
        return String(user.id) === String(selectedStoreId);
    });
    const name = seller && seller.storeName ? seller.storeName : (storeProducts[0] && (storeProducts[0].storeName || storeProducts[0].store_name)) || selectedStore;
    const ratings = storeProducts.map(function (product) { return Number(product.rating); }).filter(function (rating) { return Number.isFinite(rating) && rating > 0; });
    const average = ratings.length ? ratings.reduce(function (sum, rating) { return sum + rating; }, 0) / ratings.length : 0;
    const nameElement = el("storefrontName");
    const descriptionElement = el("storefrontDescription");
    const countElement = el("storefrontProductCount");
    const ratingElement = el("storefrontRating");
    if (nameElement) nameElement.textContent = name;
    if (descriptionElement) descriptionElement.textContent = seller && seller.storeDescription ? seller.storeDescription : "Do'kon haqida ma'lumot mavjud emas.";
    if (countElement) countElement.textContent = storeProducts.length + " " + t("mahsulot");
    if (ratingElement) ratingElement.textContent = t("O'rtacha reyting") + ": " + (average ? average.toFixed(1) + " ★" : "—");
    banner.hidden = false;
    applyTranslations(banner);
}

function openStorefront(sellerId, storeName) {
    if (!sellerId) return;
    selectedStoreId = String(sellerId);
    selectedStore = String(storeName || "Barchasi");
    selectedCategory = "Barchasi";
    document.querySelectorAll("[data-category]").forEach(function (button) {
        button.classList.toggle("active", button.dataset.category === "Barchasi");
    });
    const search = el("searchInput");
    if (search) search.value = "";
    const storeFilter = el("storeFilter");
    if (storeFilter) storeFilter.value = "Barchasi";
    renderProducts().then(function () {
        const banner = el("storefrontBanner");
        if (banner) banner.scrollIntoView({ behavior:"smooth", block:"center" });
    });
}

async function renderProducts() {
    const grid = el("productGrid");
    const empty = el("emptyMessage");
    if (!grid) return;
    let products = await getProducts();
    const search = el("searchInput");
    const query = search ? search.value.trim().toLowerCase() : "";
    products = products.filter(function (product) {
        const store = product.storeName || product.store_name || "";
        const categoryMatch = selectedCategory === "Barchasi" || product.category === selectedCategory;
        const storeMatch = selectedStore === "Barchasi" || store === selectedStore;
        const storeIdMatch = !selectedStoreId || String(product.sellerId || product.seller_id || "") === String(selectedStoreId);
        const searchMatch = String(product.name || "").toLowerCase().includes(query) || store.toLowerCase().includes(query);
        return categoryMatch && storeMatch && storeIdMatch && searchMatch && Number(product.stock || 0) >= 0;
    });
    if (sortMode === "low") products.sort(function (a,b) { return Number(a.price)-Number(b.price); });
    if (sortMode === "high") products.sort(function (a,b) { return Number(b.price)-Number(a.price); });
    let html = "";
    products.forEach(function (product) {
        const id = escapeHTML(product.id);
        const name = escapeHTML(product.name);
        const category = escapeHTML(product.category);
        const store = escapeHTML(product.storeName || product.store_name || "MarketNova Sotuvchi");
        const image = escapeHTML(safeImageSource(getProductImages(product)[0]));
        const price = Number(product.price) || 0;
        const oldPrice = Number(product.oldPrice || product.old_price || 0);
        const discount = oldPrice > price ? Math.round((1-price/oldPrice)*100) : 0;
        const stock = Number(product.stock || 0);
        const wished = wishlist.includes(String(product.id));
        html += `
            <article class="product-card" data-product-id="${id}">
                <div class="product-image">
                    ${discount ? '<span class="discount-badge">-' + discount + '%</span>' : ""}
                    <button class="wishlist-heart ${wished ? "active" : ""}" type="button" data-action="wishlist" data-id="${id}" aria-label="Sevimlilar">${wished ? "♥" : "♡"}</button>
                    <img src="${image}" alt="${name}" data-action="detail" data-id="${id}" loading="lazy">
                </div>
                <div class="product-info">
                    <span class="product-category">${category}</span>
                    <h3>${name}</h3>
                    <div class="store-name">${t("Do'kon")}: <button class="store-link" type="button" data-open-store="${escapeHTML(product.sellerId || product.seller_id || "")}" data-store-name="${store}"><strong>${store}</strong></button></div>
                    <div class="rating-row">★ ${Number(product.rating || 4.8).toFixed(1)} · Original</div>
                    ${stock <= 0 ? '<div class="sold-out">Sotuvda yo\'q</div>' : ""}
                    <div class="price-row">
                        <div><span class="product-price">${formatPrice(price)}</span>${oldPrice ? '<span class="old-price">'+formatPrice(oldPrice)+"</span>" : ""}</div>
                        <button class="add-cart" type="button" data-action="add-cart" data-id="${id}" ${stock <= 0 ? "disabled" : ""}>Savatchaga</button>
                    </div>
                    <div class="quick-actions"><button type="button" data-action="quick-buy" data-id="${id}" ${stock <= 0 ? "disabled" : ""}>1 klikda xarid</button></div>
                </div>
            </article>`;
    });
    grid.innerHTML = html;
    if (empty) empty.style.display = products.length ? "none" : "block";
    await updateStoreFilter();
    await renderStorefront();
    applyTranslations(grid);
}

async function updateStoreFilter() {
    const select = el("storeFilter");
    if (!select) return;
    const products = await getProducts();
    const stores = [];
    products.forEach(function (product) {
        const store = product.storeName || product.store_name;
        if (store && !stores.includes(store)) stores.push(store);
    });
    let html = '<option value="Barchasi">Barcha do\'konlar</option>';
    stores.forEach(function (store) {
        html += '<option value="' + escapeHTML(store) + '">' + escapeHTML(store) + "</option>";
    });
    select.innerHTML = html;
    select.value = stores.includes(selectedStore) ? selectedStore : "Barchasi";
}

async function renderCart() {
    const container = el("cartItems");
    const products = await getProducts();
    let count = 0;
    let total = 0;
    let html = "";
    Object.keys(cart).forEach(function (id) {
        const quantity = Number(cart[id]) || 0;
        const product = products.find(function (item) { return String(item.id) === String(id); });
        if (!product || quantity <= 0) return;
        const stock = Number(product.stock || 0);
        const safeQuantity = Math.min(quantity, stock);
        if (safeQuantity <= 0) {
            delete cart[id];
            return;
        }
        if (safeQuantity !== quantity) cart[id] = safeQuantity;
        count += safeQuantity;
        total += (Number(product.price) || 0) * safeQuantity;
        html += `
            <div class="cart-item">
                <img src="${escapeHTML(safeImageSource(getProductImages(product)[0]))}" alt="${escapeHTML(product.name)}" loading="lazy">
                <div><h4>${escapeHTML(product.name)}</h4><p>${formatPrice(product.price)}</p><button class="remove-item" type="button" data-cart-action="remove" data-id="${escapeHTML(product.id)}">O'chirish</button></div>
                <div class="cart-quantity">
                    <button type="button" data-cart-action="minus" data-id="${escapeHTML(product.id)}" aria-label="Kamaytirish">-</button>
                    <strong>${safeQuantity}</strong>
                    <button type="button" data-cart-action="plus" data-id="${escapeHTML(product.id)}" aria-label="Ko'paytirish" ${safeQuantity >= stock ? "disabled" : ""}>+</button>
                </div>
            </div>`;
    });
    if (!count) html = '<div class="cart-empty"><div><div style="font-size:42px">Savat</div><p>Savatcha bo\'sh</p></div></div>';
    let discount = 0;
    if (appliedPromo) {
        discount = appliedPromo.type === "percent" ? Math.round(total * Number(appliedPromo.value) / 100) : Math.min(Number(appliedPromo.value), total);
    }
    if (container) container.innerHTML = html;
    const cartCount = el("cartCount");
    const cartTotal = el("cartTotal");
    if (cartCount) cartCount.textContent = String(count);
    if (cartTotal) cartTotal.textContent = formatPrice(Math.max(total-discount,0));
    safeSet(STORAGE_KEYS.cart, cart);
}

async function renderWishlist() {
    const container = el("wishlistItems");
    const products = await getProducts();
    let html = "";
    wishlist = wishlist.filter(function (id) {
        return products.some(function (product) { return String(product.id) === String(id); });
    });
    wishlist.forEach(function (id) {
        const product = products.find(function (item) { return String(item.id) === String(id); });
        if (!product) return;
        html += `
            <div class="cart-item">
                <img src="${escapeHTML(safeImageSource(getProductImages(product)[0]))}" alt="${escapeHTML(product.name)}" loading="lazy">
                <div><h4>${escapeHTML(product.name)}</h4><p>${formatPrice(product.price)}</p><button class="remove-item" type="button" data-wishlist-action="remove" data-id="${escapeHTML(product.id)}">O'chirish</button></div>
                <button class="add-cart" type="button" data-action="add-cart" data-id="${escapeHTML(product.id)}" ${Number(product.stock)<=0 ? "disabled" : ""}>+</button>
            </div>`;
    });
    if (!html) html = "<div class=\"cart-empty\"><p>Sevimlilar ro'yxati bo'sh</p></div>";
    if (container) container.innerHTML = html;
    const count = el("wishlistCount");
    if (count) count.textContent = String(wishlist.length);
    safeSet(STORAGE_KEYS.wishlist, wishlist);
}

function setCategory(category) {
    selectedCategory = category;
    document.querySelectorAll("[data-category]").forEach(function (button) {
        button.classList.toggle("active", button.dataset.category === category);
    });
    renderProducts();
}

async function registerUser(role, form) {
    if (!form) throw new Error("Forma topilmadi.");
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim().toLowerCase();
    const password = String(data.get("password") || "");
    const phone = String(data.get("phone") || "").trim();
    if (name.length < 2) throw new Error("Ism kamida 2 belgidan iborat bo'lishi kerak.");
    if (!isValidPhone(phone)) throw new Error("Telefon raqam +998 formatida noto'g'ri.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new Error("Email noto'g'ri.");
    if (password.length < 6) throw new Error("Parol kamida 6 belgidan iborat bo'lishi kerak.");
    const profile = {
        id:"user-"+Date.now(),
        role:role,
        name:name,
        email:email,
        password:password,
        phone:phone,
        storeName: role === "seller" ? String(data.get("storeName") || "").trim() : "",
        storeDescription: role === "seller" ? String(data.get("storeDescription") || "").trim() : "",
        blocked:false,
        approved: role !== "seller"
    };
    if (role === "seller" && profile.storeName.length < 2) throw new Error("Do'kon nomini kiriting.");
    const users = safeGet(STORAGE_KEYS.users, []);
    if (users.some(function (user) { return String(user.email).toLowerCase() === email; })) {
        throw new Error("Bu email allaqachon ro'yxatdan o'tgan.");
    }
    users.push(profile);
    if (!safeSet(STORAGE_KEYS.users, users)) throw new Error("Ro'yxatdan o'tish ma'lumotini saqlab bo'lmadi.");
    currentUser = { id:profile.id, role:profile.role, name:profile.name, email:profile.email, phone:profile.phone, storeName:profile.storeName };
    safeSet(STORAGE_KEYS.session, currentUser);
}

async function loginUser(email, password) {
    email = String(email || "").trim().toLowerCase();
    const users = safeGet(STORAGE_KEYS.users, []);
    const user = users.find(function (item) {
        return String(item.email).toLowerCase() === email && item.password === password;
    });
    if (!user) throw new Error("Email yoki parol noto'g'ri.");
    if (user.blocked) throw new Error("Hisob bloklangan.");
    currentUser = { id:user.id, role:user.role, name:user.name, email:user.email, phone:user.phone || "", storeName:user.storeName || "" };
    safeSet(STORAGE_KEYS.session, currentUser);
}

function logoutUser() {
    currentUser = null;
    try { localStorage.removeItem(STORAGE_KEYS.session); } catch (error) {}
    updateInterface();
    showToast("Tizimdan chiqdingiz.");
}

function setAuthTab(tabName) {
    document.querySelectorAll(".auth-tab").forEach(function (tab) {
        tab.classList.toggle("active", tab.dataset.authTab === tabName);
    });
    ["login","customerRegister","sellerRegister","adminLogin"].forEach(function (name) {
        const form = el(name === "login" ? "loginForm" : name + "Form");
        if (form) form.hidden = name !== tabName;
    });
}

async function addProduct(form) {
    if (!form) throw new Error("Forma topilmadi.");
    if (isCompressingImages) throw new Error("Rasm qayta ishlanmoqda. Tugashini kuting.");
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const category = String(data.get("category") || "");
    const price = Number(data.get("price"));
    const oldPrice = Number(data.get("oldPrice") || 0);
    const stock = Number(data.get("stock"));
    const description = String(data.get("description") || "").trim();
    const imageUrl = String(data.get("image") || "").trim();
    if (name.length < 2) throw new Error("Mahsulot nomini kiriting.");
    if (!isValidPrice(price) || price <= 0) throw new Error("Narx 0 dan katta bo'lishi kerak.");
    if (!isValidPrice(oldPrice) || oldPrice < 0) throw new Error("Eski narx noto'g'ri.");
    if (!Number.isInteger(stock) || stock < 0) throw new Error("Ombor soni 0 yoki musbat butun son bo'lishi kerak.");
    if (description.length < 5) throw new Error("Batafsil tavsif kamida 5 belgidan iborat bo'lishi kerak.");
    let images = productImageDraft.map(function (item) { return safeImageSource(item.src); }).filter(function (image) { return image !== IMAGE_FALLBACK; });
    if (imageUrl && !images.includes(imageUrl)) {
        const safeUrl = safeImageSource(imageUrl);
        if (safeUrl === IMAGE_FALLBACK) throw new Error("Rasm havolasi http yoki https manzili bo‘lishi kerak.");
        if (images.length >= MAX_PRODUCT_IMAGES) throw new Error("Bitta mahsulotga ko‘pi bilan 4 ta rasm qo‘shiladi.");
        images.push(safeUrl);
    }
    if (!images.length && editingProduct) images = getProductImages(editingProduct);
    if (!images.length) images = [IMAGE_FALLBACK];
    if (images.length > MAX_PRODUCT_IMAGES) throw new Error("Bitta mahsulotga ko‘pi bilan 4 ta rasm qo‘shiladi.");
    if (editingProduct && String(editingProduct.sellerId) !== String(currentUser.id)) throw new Error("Bu mahsulotni tahrirlashga ruxsat yo‘q.");
    const product = Object.assign({}, editingProduct || {}, {
        id:editingProduct ? editingProduct.id : "product-"+Date.now(),
        name:name,
        category:category,
        price:price,
        oldPrice:oldPrice,
        stock:stock,
        description:description,
        image:images[0],
        images:images,
        rating:editingProduct ? Number(editingProduct.rating || 5) : 5,
        sellerId:currentUser.id,
        storeName:currentUser.storeName
    });
    const products = safeGet(STORAGE_KEYS.products, []);
    if (editingProduct) {
        const index = products.findIndex(function (item) {
            return String(item.id) === String(editingProduct.id) && String(item.sellerId) === String(currentUser.id);
        });
        if (index < 0) throw new Error("Tahrirlanadigan tovar topilmadi.");
        products[index] = product;
    } else {
        products.unshift(product);
    }
    if (!safeSet(STORAGE_KEYS.products, products)) throw new Error("Mahsulotni saqlashda xotira xatosi yuz berdi.");
    editingProduct = null;
    productImageDraft = [];
}

async function compressImage(file) {
    if (!file || !file.type || !file.type.startsWith("image/")) throw new Error("Faqat rasm fayli tanlang.");
    return new Promise(function (resolve, reject) {
        const reader = new FileReader();
        reader.onerror = function () { reject(new Error("Rasmni o'qib bo'lmadi.")); };
        reader.onload = function () {
            const image = new Image();
            image.onerror = function () { reject(new Error("Rasm formati noto'g'ri.")); };
            image.onload = function () {
                try {
                    if (!image.width || !image.height) throw new Error("Rasm o‘lchami aniqlanmadi.");
                    const initialRatio = Math.min(1, 750 / Math.max(image.width, image.height));
                    const canvas = document.createElement("canvas");
                    const context = canvas.getContext("2d");
                    if (!context) throw new Error("Rasmni siqish uchun canvas yaratilmadi.");
                    let output = "";
                    const dimensions = [750, 640, 520, 440];
                    const qualities = [0.72, 0.64, 0.56, 0.48, 0.42];
                    for (let sizeIndex = 0; sizeIndex < dimensions.length; sizeIndex += 1) {
                        const ratio = Math.min(initialRatio, dimensions[sizeIndex] / Math.max(image.width, image.height));
                        canvas.width = Math.max(1, Math.round(image.width * ratio));
                        canvas.height = Math.max(1, Math.round(image.height * ratio));
                        context.fillStyle = "#ffffff";
                        context.fillRect(0, 0, canvas.width, canvas.height);
                        context.drawImage(image, 0, 0, canvas.width, canvas.height);
                        for (let qualityIndex = 0; qualityIndex < qualities.length; qualityIndex += 1) {
                            let encoded = canvas.toDataURL("image/webp", qualities[qualityIndex]);
                            if (!encoded.startsWith("data:image/webp")) encoded = canvas.toDataURL("image/jpeg", qualities[qualityIndex]);
                            output = encoded;
                            if (imageDataBytes(encoded) <= MAX_IMAGE_DATA_BYTES) {
                                resolve(encoded);
                                return;
                            }
                        }
                    }
                    if (!output) throw new Error("Rasmni siqib bo‘lmadi.");
                    resolve(output);
                } catch (error) {
                    reject(new Error(error.message || "Rasmni qayta ishlashda xatolik yuz berdi."));
                }
            };
            if (typeof reader.result !== "string") {
                reject(new Error("Rasm faylini o‘qib bo‘lmadi."));
                return;
            }
            image.src = reader.result;
        };
        reader.readAsDataURL(file);
    });
}

async function getSellerProducts() {
    return safeGet(STORAGE_KEYS.products, []).filter(function (product) {
        return String(product.sellerId || "") === String(currentUser ? currentUser.id : "");
    });
}

function deleteProduct(id) {
    const products = safeGet(STORAGE_KEYS.products, []).filter(function (product) {
        return String(product.id) !== String(id);
    });
    if (!safeSet(STORAGE_KEYS.products, products)) throw new Error("Tovar o'chirilmadi.");
    Object.keys(cart).forEach(function (cartId) {
        if (String(cartId) === String(id)) delete cart[cartId];
    });
    wishlist = wishlist.filter(function (wishId) { return String(wishId) !== String(id); });
    safeSet(STORAGE_KEYS.cart, cart);
    safeSet(STORAGE_KEYS.wishlist, wishlist);
}

function updateProduct(id, price, stock) {
    if (!isValidPrice(price) || Number(price) <= 0) throw new Error("Narx noto'g'ri.");
    if (!Number.isInteger(Number(stock)) || Number(stock) < 0) throw new Error("Ombor soni noto'g'ri.");
    const products = safeGet(STORAGE_KEYS.products, []);
    let found = false;
    products.forEach(function (product) {
        if (String(product.id) === String(id) && String(product.sellerId) === String(currentUser.id)) {
            product.price = Number(price);
            product.stock = Number(stock);
            found = true;
        }
    });
    if (!found) throw new Error("Tovar topilmadi.");
    if (!safeSet(STORAGE_KEYS.products, products)) throw new Error("Tovar yangilanmadi.");
}

async function placeOrder(address, payment) {
    if (!currentUser || currentUser.role !== "customer") throw new Error("Avval mijoz sifatida kiring.");
    if (!String(address).trim()) throw new Error("Yetkazib berish manzilini kiriting.");
    const products = await getProducts();
    const items = [];
    const sellerIds = [];
    let total = 0;
    Object.keys(cart).forEach(function (id) {
        const product = products.find(function (item) { return String(item.id) === String(id); });
        if (!product) return;
        const quantity = Math.min(Number(cart[id]) || 0, Number(product.stock || 0));
        if (quantity <= 0) return;
        const sellerId = String(product.sellerId || product.seller_id || "");
        items.push({ productId:product.id, name:product.name, price:Number(product.price), quantity:quantity, sellerId:sellerId, storeName:product.storeName || product.store_name || "" });
        if (!sellerIds.includes(sellerId)) sellerIds.push(sellerId);
        total += Number(product.price) * quantity;
    });
    if (!items.length) throw new Error("Savatcha bo'sh.");
    let discount = 0;
    if (appliedPromo) discount = appliedPromo.type === "percent" ? Math.round(total * Number(appliedPromo.value) / 100) : Math.min(Number(appliedPromo.value), total);
    const order = {
        id:"order-"+Date.now(),
        buyerId:currentUser.id,
        buyerName:currentUser.name,
        phone:currentUser.phone,
        address:String(address).trim(),
        payment:payment,
        items:items,
        sellerIds:sellerIds,
        total:Math.max(total-discount,0),
        discount:discount,
        promoCode:appliedPromo ? appliedPromo.code : "",
        status:"Yangi",
        createdAt:new Date().toISOString()
    };
    const orders = safeGet(STORAGE_KEYS.orders, []);
    orders.unshift(order);
    if (!safeSet(STORAGE_KEYS.orders, orders)) throw new Error("Buyurtmani saqlab bo'lmadi.");
    const productsStorage = safeGet(STORAGE_KEYS.products, []);
    items.forEach(function (item) {
        const product = productsStorage.find(function (value) { return String(value.id) === String(item.productId); });
        if (product) product.stock = Math.max(Number(product.stock || 0)-item.quantity,0);
    });
    safeSet(STORAGE_KEYS.products, productsStorage);
    cart = {};
    appliedPromo = null;
    safeSet(STORAGE_KEYS.cart, cart);
    await renderCart();
    await renderProducts();
}

async function quickBuy(productId, name, phone) {
    if (!isValidPhone(phone)) throw new Error("Telefon raqam +998 formatida noto'g'ri.");
    if (String(name).trim().length < 2) throw new Error("Ismni kiriting.");
    const products = await getProducts();
    const product = products.find(function (item) { return String(item.id) === String(productId); });
    if (!product || Number(product.stock) <= 0) throw new Error("Bu tovar sotuvda yo'q.");
    const sellerId = String(product.sellerId || product.seller_id || "");
    const order = {
        id:"order-"+Date.now(),
        buyerId:currentUser ? currentUser.id : "guest",
        buyerName:name.trim(),
        phone:phone.trim(),
        address:"1 klikda xarid",
        payment:"Tez xarid",
        items:[{ productId:product.id, name:product.name, price:Number(product.price), quantity:1, sellerId:sellerId, storeName:product.storeName || "" }],
        sellerIds:[sellerId],
        total:Number(product.price),
        discount:0,
        promoCode:"",
        status:"Yangi",
        createdAt:new Date().toISOString()
    };
    const orders = safeGet(STORAGE_KEYS.orders, []);
    orders.unshift(order);
    if (!safeSet(STORAGE_KEYS.orders, orders)) throw new Error("Buyurtmani saqlab bo'lmadi.");
    const storageProducts = safeGet(STORAGE_KEYS.products, []);
    storageProducts.forEach(function (item) {
        if (String(item.id) === String(productId)) item.stock = Math.max(Number(item.stock || 0)-1,0);
    });
    safeSet(STORAGE_KEYS.products, storageProducts);
    await renderProducts();
}

function getBuyerOrders() {
    if (!currentUser) return [];
    return safeGet(STORAGE_KEYS.orders, []).filter(function (order) {
        return String(order.buyerId) === String(currentUser.id);
    });
}

function getSellerOrders() {
    if (!currentUser) return [];
    return safeGet(STORAGE_KEYS.orders, []).filter(function (order) {
        return (order.sellerIds || []).map(String).includes(String(currentUser.id));
    });
}

function updateOrderStatus(id, status) {
    const allowed = ["Yangi","Yo'lda","Yetkazildi"];
    if (!allowed.includes(status)) throw new Error("Holat noto'g'ri.");
    const orders = safeGet(STORAGE_KEYS.orders, []);
    let found = false;
    orders.forEach(function (order) {
        if (String(order.id) === String(id) && (order.sellerIds || []).map(String).includes(String(currentUser.id))) {
            order.status = status;
            found = true;
        }
    });
    if (!found) throw new Error("Buyurtma topilmadi.");
    safeSet(STORAGE_KEYS.orders, orders);
}

async function openProductDetail(productId, countView) {
    activeProductId = String(productId);
    if (countView === undefined) countView = true;
    const products = await getProducts();
    const product = products.find(function (item) { return String(item.id) === String(productId); });
    if (!product) return;
    if (countView) {
        const views = safeGet(STORAGE_KEYS.views, {});
        views[productId] = Number(views[productId] || 0) + 1;
        safeSet(STORAGE_KEYS.views, views);
    }
    const store = product.storeName || product.store_name || "MarketNova Sotuvchi";
    const reviews = safeGet(STORAGE_KEYS.reviews, []).filter(function (review) {
        return String(review.productId) === String(productId);
    });
    let reviewHtml = reviews.length ? "" : '<div class="review-item">Hozircha izoh yo\'q.</div>';
    reviews.forEach(function (review) {
        reviewHtml += '<div class="review-item"><strong>' + escapeHTML(review.name) + "</strong> - " + "★".repeat(Number(review.rating) || 5) + "<br>" + escapeHTML(review.text) + "</div>";
    });
    const modalContent = el("productModalContent");
    if (!modalContent) return;
    currentGalleryImages = getProductImages(product);
    currentGalleryIndex = 0;
    const thumbnails = currentGalleryImages.length > 1 ? '<div class="detail-thumbnails">' + currentGalleryImages.map(function (source, index) {
        return '<button class="detail-thumbnail' + (index === 0 ? " active" : "") + '" type="button" data-gallery-index="' + index + '" aria-label="Rasm ' + (index + 1) + '"><img src="' + escapeHTML(safeImageSource(source)) + '" alt="" loading="lazy"></button>';
    }).join("") + "</div>" : "";
    modalContent.innerHTML = `
        <button class="close-button detail-close" type="button" data-close="product" aria-label="Yopish">×</button>
        <div class="product-detail">
            <div class="detail-gallery">
                <div class="detail-image"><img id="detailMainImage" src="${escapeHTML(safeImageSource(currentGalleryImages[0]))}" alt="${escapeHTML(product.name)}" data-image-zoom="true" loading="lazy"></div>
                ${thumbnails}
            </div>
            <div class="detail-info">
                <span class="section-kicker">${escapeHTML(product.category)}</span>
                <h2>${escapeHTML(product.name)}</h2>
                <div class="store-name">${t("Do'kon")}: <button class="store-link" type="button" data-open-store="${escapeHTML(product.sellerId || product.seller_id || "")}" data-store-name="${escapeHTML(store)}"><strong>${escapeHTML(store)}</strong></button></div>
                <div class="detail-price">${formatPrice(product.price)}</div>
                ${Number(product.stock)<=0 ? '<div class="sold-out">Sotuvda yo\'q</div>' : ""}
                <p class="detail-description">${escapeHTML(product.description || "Tavsilotlar mavjud emas.")}</p>
                <strong>Mijozlar izohlari</strong>
                <div class="review-list">${reviewHtml}</div>
                <form class="review-form" id="reviewForm" data-product-id="${escapeHTML(product.id)}">
                    <select name="rating" aria-label="Baho"><option value="5">5 ★</option><option value="4">4 ★</option><option value="3">3 ★</option><option value="2">2 ★</option><option value="1">1 ★</option></select>
                    <input name="text" type="text" required maxlength="500" placeholder="Izohingiz..." ${currentUser && currentUser.role === "customer" ? "" : "disabled"}>
                    <button type="submit" ${currentUser && currentUser.role === "customer" ? "" : "disabled"}>Yuborish</button>
                </form>
                <div class="detail-actions">
                    <button type="button" id="detailChatButton" data-seller="${escapeHTML(product.sellerId || product.seller_id || "")}" data-store="${escapeHTML(store)}" data-id="${escapeHTML(product.id)}">Sotuvchiga yozish</button>
                    <button type="button" id="detailQuickBuyButton" data-id="${escapeHTML(product.id)}" ${Number(product.stock)<=0 ? "disabled" : ""}>1 klikda xarid</button>
                </div>
            </div>
        </div>`;
    openModal("productModal");
}

function setGalleryImage(index) {
    if (!Number.isInteger(index) || index < 0 || index >= currentGalleryImages.length) return;
    currentGalleryIndex = index;
    const mainImage = el("detailMainImage");
    if (mainImage) mainImage.src = safeImageSource(currentGalleryImages[index]);
    document.querySelectorAll(".detail-thumbnail").forEach(function (thumbnail) {
        thumbnail.classList.toggle("active", Number(thumbnail.dataset.galleryIndex) === index);
    });
}

function openImageZoom(source, alt) {
    const image = el("imageZoomView");
    if (image) {
        image.src = safeImageSource(source);
        image.alt = String(alt || "");
        image.loading = "eager";
    }
    const modal = el("imageZoomModal");
    if (modal) {
        modal.classList.add("open");
        modal.setAttribute("aria-hidden", "false");
        document.body.classList.add("modal-open");
    }
}

function openChat(productId, sellerId, storeName) {
    if (!currentUser) {
        openModal("authModal");
        setAuthTab("customerRegister");
        showToast("Chat uchun mijoz sifatida kiring.");
        return;
    }
    if (currentUser.role !== "customer") {
        showToast("Sotuvchiga faqat mijoz yozishi mumkin.");
        return;
    }
    activeChatId = currentUser.id + "_" + sellerId + "_" + productId;
    activeChatSellerId = sellerId;
    activeChatProductId = productId;
    const title = el("chatTitle");
    if (title) title.textContent = storeName;
    openModal("chatModal");
    renderChatMessages();
}

function sendChatMessage(text) {
    text = String(text || "").trim();
    if (!text) return;
    if (text.length > 500) throw new Error("Xabar 500 belgidan oshmasligi kerak.");
    const chats = safeGet(STORAGE_KEYS.chats, []);
    let chat = chats.find(function (item) { return item.id === activeChatId; });
    if (!chat) {
        chat = {
            id:activeChatId,
            customerId:currentUser.role === "customer" ? currentUser.id : "unknown",
            sellerId:activeChatSellerId,
            productId:activeChatProductId,
            unreadSeller:0,
            unreadCustomer:0,
            messages:[]
        };
        chats.push(chat);
    }
    chat.messages.push({
        senderId:currentUser.id,
        senderName:currentUser.name,
        senderRole:currentUser.role,
        text:text,
        time:new Date().toISOString()
    });
    if (currentUser.role === "seller") chat.unreadCustomer = Number(chat.unreadCustomer || 0)+1;
    else chat.unreadSeller = Number(chat.unreadSeller || 0)+1;
    if (!safeSet(STORAGE_KEYS.chats, chats)) throw new Error("Xabar saqlanmadi.");
    renderChatMessages();
}

function renderChatMessages() {
    const container = el("chatMessages");
    if (!container || !activeChatId) return;
    const chat = safeGet(STORAGE_KEYS.chats, []).find(function (item) { return item.id === activeChatId; });
    const messages = chat ? chat.messages : [];
    container.innerHTML = messages.length ? messages.map(function (message) {
        return '<div class="chat-message ' + escapeHTML(message.senderRole) + '"><small>' + escapeHTML(message.senderName) + "</small><p>" + escapeHTML(message.text) + "</p></div>";
    }).join("") : "<p class=\"empty-message\" style=\"display:block\">Hali xabar yo'q.</p>";
    container.scrollTop = container.scrollHeight;
}

function renderChatList(role) {
    const content = el("dashboardContent");
    if (!content) return;
    const chats = safeGet(STORAGE_KEYS.chats, []).filter(function (chat) {
        return role === "seller" ? String(chat.sellerId) === String(currentUser.id) : String(chat.customerId) === String(currentUser.id);
    });
    if (!chats.length) {
        content.innerHTML = "<p class=\"empty-message\" style=\"display:block\">Suhbatlar yo'q.</p>";
        return;
    }
    content.innerHTML = chats.map(function (chat) {
        const product = safeGet(STORAGE_KEYS.products, []).find(function (item) { return String(item.id) === String(chat.productId); });
        const last = chat.messages && chat.messages.length ? chat.messages[chat.messages.length-1] : null;
        const unread = role === "seller" ? Number(chat.unreadSeller || 0) : Number(chat.unreadCustomer || 0);
        return '<button class="chat-list-row" type="button" data-open-chat="' + escapeHTML(chat.id) + '"><span><b>' + escapeHTML(product ? product.name : "Mahsulot") + '</b><small>' + escapeHTML(last ? last.text : "Suhbat") + '</small></span>' + (unread ? '<em>' + unread + ' yangi</em>' : "") + "</button>";
    }).join("");
}

async function renderSellerAnalytics() {
    const content = el("dashboardContent");
    if (!content) return;
    const products = await getSellerProducts();
    const orders = getSellerOrders();
    const delivered = orders.filter(function (order) { return order.status === "Yetkazildi"; });
    let revenue = 0;
    let soldCount = 0;
    delivered.forEach(function (order) {
        (order.items || []).forEach(function (item) {
            if (String(item.sellerId) === String(currentUser.id)) {
                revenue += Number(item.price)*Number(item.quantity);
                soldCount += Number(item.quantity);
            }
        });
    });
    const active = orders.filter(function (order) { return order.status !== "Yetkazildi"; }).length;
    const views = safeGet(STORAGE_KEYS.views, {});
    const lowStock = products.filter(function (product) { return Number(product.stock) <= 3; });
    const viewed = products.map(function (product) {
        return { name:product.name, value:Number(views[product.id] || 0) };
    }).sort(function (a,b) { return b.value-a.value; }).slice(0,5);
    const soldMap = {};
    orders.forEach(function (order) {
        (order.items || []).forEach(function (item) {
            if (String(item.sellerId) === String(currentUser.id)) soldMap[item.name] = (soldMap[item.name] || 0)+Number(item.quantity);
        });
    });
    const sold = Object.keys(soldMap).map(function (name) { return { name:name, value:soldMap[name] }; }).sort(function (a,b) { return b.value-a.value; }).slice(0,5);
    function ranking(items) {
        if (!items.length) return '<p class="empty-message" style="display:block">Ma\'lumot yo\'q.</p>';
        const max = Math.max.apply(null, items.map(function (item) { return item.value; }).concat([1]));
        return items.map(function (item) {
            return '<div class="ranking-row"><div><span>'+escapeHTML(item.name)+"</span><strong>"+item.value+'</strong></div><div class="progress-track"><span style="width:'+Math.round(item.value/max*100)+'%"></span></div></div>';
        }).join("");
    }
    content.innerHTML = `
        <div class="analytics-grid">
            <div class="stat-card"><span>Jami tushum</span><strong>${formatPrice(revenue)}</strong></div>
            <div class="stat-card"><span>Sotilgan tovarlar</span><strong>${soldCount} dona</strong></div>
            <div class="stat-card"><span>Faol buyurtmalar</span><strong>${active}</strong></div>
        </div>
        ${lowStock.length ? '<div class="low-stock-list">'+lowStock.map(function (product) { return '<div class="low-stock"><b>Diqqat!</b> Omborda faqat '+Number(product.stock)+' dona "'+escapeHTML(product.name)+'" qoldi!</div>'; }).join("")+"</div>" : ""}
        <div class="analytics-columns">
            <div class="analytics-box"><h3>Eng ko'p ko'rilgan</h3>${ranking(viewed)}</div>
            <div class="analytics-box"><h3>Eng ko'p sotilgan</h3>${ranking(sold)}</div>
        </div>`;
}

function renderSellerPromos() {
    const content = el("dashboardContent");
    if (!content) return;
    const promos = safeGet(STORAGE_KEYS.promos, []).filter(function (promo) { return String(promo.sellerId) === String(currentUser.id); });
    let rows = promos.map(function (promo) {
        return `<div class="promo-row"><div><strong>${escapeHTML(promo.code)}</strong><p>${promo.type === "percent" ? escapeHTML(promo.value)+"%" : formatPrice(promo.value)} chegirma • ${promo.active ? "Faol" : "O'chirilgan"}</p></div><div class="row-actions"><button type="button" data-promo-action="toggle" data-id="${escapeHTML(promo.id)}">${promo.active ? "O'chirish" : "Faollashtirish"}</button><button class="delete-action" type="button" data-promo-action="delete" data-id="${escapeHTML(promo.id)}">O'chirish</button></div></div>`;
    }).join("");
    content.innerHTML = `
        <form id="promoForm" class="promo-form">
            <label>Promokod<input name="code" type="text" required maxlength="30" placeholder="YANGI2026"></label>
            <label>Chegirma turi<select name="type"><option value="percent">Foiz (%)</option><option value="fixed">Aniq summa</option></select></label>
            <label>Qiymat<input name="value" type="number" min="1" max="100000000" required></label>
            <button class="primary-button" type="submit">Yaratish</button>
        </form>
        <div class="promo-list">${rows || '<p class="empty-message" style="display:block">Promokod yo\'q.</p>'}</div>`;
}

async function switchSellerTab(tabName) {
    if (tabName !== "addProduct" && editingProduct) {
        editingProduct = null;
        productImageDraft = [];
    }
    activeDashboardTab = tabName;
    document.querySelectorAll(".dashboard-tab").forEach(function (tab) {
        tab.classList.toggle("active", tab.dataset.dashboardTab === tabName);
    });
    const content = el("dashboardContent");
    if (!content) return;
    if (tabName === "sellerAnalytics") {
        await renderSellerAnalytics();
    } else if (tabName === "sellerPromos") {
        renderSellerPromos();
    } else if (tabName === "sellerChats") {
        renderChatList("seller");
    } else if (tabName === "sellerOrders") {
        renderSellerOrders();
    } else if (tabName === "sellerProducts") {
        const products = await getSellerProducts();
        if (!products.length) {
            content.innerHTML = "<p class=\"empty-message\" style=\"display:block\">Hozircha tovar qo'shilmagan.</p>";
            return;
        }
        content.innerHTML = products.map(function (product) {
            return `<div class="seller-row"><img src="${escapeHTML(safeImageSource(getProductImages(product)[0]))}" alt="${escapeHTML(product.name)}" loading="lazy"><div><h4>${escapeHTML(product.name)}</h4><p>${escapeHTML(product.category)} • Ombor: ${Number(product.stock)}</p><p><strong>${formatPrice(product.price)}</strong></p></div><div class="row-actions"><button type="button" data-seller-action="edit" data-id="${escapeHTML(product.id)}">Tahrirlash</button><button class="delete-action" type="button" data-seller-action="delete" data-id="${escapeHTML(product.id)}">O'chirish</button></div></div>`;
        }).join("");
    } else if (tabName === "addProduct") {
        const productToEdit = editingProduct;
        content.innerHTML = `
            <form id="sellerProductForm" class="product-form">
                <label>Tovar nomi<input name="name" type="text" required maxlength="120"></label>
                <label>Kategoriya<select name="category" required><option value="Smartfonlar">Smartfonlar</option><option value="Noutbuklar">Noutbuklar</option><option value="Aksessuarlar">Aksessuarlar</option><option value="Gadjetlar">Gadjetlar</option><option value="Kiyim-kechak">Kiyim-kechak</option><option value="Uy-ro'zg'or">Uy-ro'zg'or</option></select></label>
                <label>Narxi (so'm)<input name="price" type="number" min="1" max="1000000000" required></label>
                <label>Eski narxi (so'm)<input name="oldPrice" type="number" min="0" max="1000000000"></label>
                <label>Rasm URL (ixtiyoriy)<input id="productImageUrl" name="image" type="url" maxlength="3000" placeholder="https://example.com/image.jpg"></label>
                <div class="image-drop-zone" id="productImageDropZone">
                    <span class="image-drop-icon">＋</span>
                    <strong>Rasmlarni shu yerga sudrab tashlang</strong>
                    <small>Yoki 1–4 ta rasm tanlang. JPEG, PNG, WebP va boshqa image/* formatlari.</small>
                    <label class="image-file-button">Rasmlarni tanlash<input id="productImageFiles" name="imageFiles" type="file" accept="image/*" multiple></label>
                </div>
                <p class="image-upload-status" id="imageUploadStatus" aria-live="polite"></p>
                <div class="image-preview-grid" id="imagePreviewGrid"></div>
                <label>Ombordagi soni<input name="stock" type="number" min="0" max="100000" value="1" required></label>
                <label>Batafsil tavsif<textarea name="description" required maxlength="1000"></textarea></label>
                <button class="primary-button full-button" id="saveProductButton" type="submit">${productToEdit ? "O'zgarishlarni saqlash" : "Tovarni qo'shish"}</button>
            </form>`;
        const form = el("sellerProductForm");
        if (form && productToEdit) {
            form.elements.name.value = productToEdit.name || "";
            form.elements.category.value = productToEdit.category || "Smartfonlar";
            form.elements.price.value = Number(productToEdit.price) || "";
            form.elements.oldPrice.value = Number(productToEdit.oldPrice || productToEdit.old_price || 0) || "";
            form.elements.stock.value = Number(productToEdit.stock) || 0;
            form.elements.description.value = productToEdit.description || "";
            productImageDraft = getProductImages(productToEdit).map(function (src) {
                return { src:src, bytes:imageDataBytes(src), sourceType:"existing", label:"Saqlangan rasm" };
            });
        } else {
            productImageDraft = [];
        }
        renderImagePreviews();
    }
}

function renderSellerOrders() {
    const content = el("dashboardContent");
    if (!content) return;
    const orders = getSellerOrders();
    if (!orders.length) {
        content.innerHTML = "<p class=\"empty-message\" style=\"display:block\">Menga tushgan buyurtma yo'q.</p>";
        return;
    }
    content.innerHTML = orders.map(function (order) {
        const orderItems = (order.items || []).filter(function (item) {
            return String(item.sellerId) === String(currentUser.id);
        });
        const names = orderItems.map(function (item) { return escapeHTML(item.name)+" × "+Number(item.quantity); }).join(", ");
        const thumbnails = orderItems.map(function (item) {
            return '<img src="' + escapeHTML(getOrderItemImage(item)) + '" alt="' + escapeHTML(item.name) + '" loading="lazy">';
        }).join("");
        return '<div class="order-row"><div><div class="order-thumbnails">'+thumbnails+'</div><h4>'+escapeHTML(order.buyerName)+'</h4><p>'+names+'</p><p>Telefon: '+escapeHTML(order.phone)+'</p><p>Manzil: '+escapeHTML(order.address)+'</p></div><select class="status-button" data-order-id="'+escapeHTML(order.id)+'">'+["Yangi","Yo'lda","Yetkazildi"].map(function (status) { return '<option'+(order.status===status?' selected':"")+">"+escapeHTML(status)+"</option>"; }).join("")+"</select></div>";
    }).join("");
}

function renderCustomerOrders() {
    const content = el("dashboardContent");
    if (!content) return;
    const orders = getBuyerOrders();
    if (!orders.length) {
        content.innerHTML = "<p class=\"empty-message\" style=\"display:block\">Hozircha buyurtma bermagansiz.</p>";
        return;
    }
    content.innerHTML = orders.map(function (order) {
        const names = (order.items || []).map(function (item) {
            return escapeHTML(item.name)+" × "+Number(item.quantity);
        }).join(", ");
        const thumbnails = (order.items || []).map(function (item) {
            return '<img src="' + escapeHTML(getOrderItemImage(item)) + '" alt="' + escapeHTML(item.name) + '" loading="lazy">';
        }).join("");
        return '<div class="order-row"><div><div class="order-thumbnails">'+thumbnails+'</div><h4>Buyurtma #'+escapeHTML(String(order.id).slice(-6))+'</h4><p>'+names+'</p><p>'+escapeHTML(order.address)+'</p><p><strong>'+formatPrice(order.total)+"</strong></p></div><span class=\"order-status\">"+escapeHTML(order.status)+"</span></div>";
    }).join("");
}

function getOrderItemImage(item) {
    const product = safeGet(STORAGE_KEYS.products, []).find(function (entry) {
        return String(entry.id) === String(item.productId);
    });
    return safeImageSource(item.image || (product && getProductImages(product)[0]));
}

function renderCustomerDashboard() {
    const kicker = el("dashboardKicker");
    const title = el("dashboardTitle");
    const tabs = el("dashboardTabs");
    if (kicker) kicker.textContent = "Mijoz kabineti";
    if (title) title.textContent = "Mening buyurtmalarim";
    if (tabs) tabs.innerHTML = '<button class="dashboard-tab active" type="button" data-dashboard-tab="customerOrders">Buyurtmalar tarixi</button><button class="dashboard-tab" type="button" data-dashboard-tab="customerChats">Xabarlarim</button>';
    switchCustomerTab("customerOrders");
}

function switchCustomerTab(tabName) {
    activeDashboardTab = tabName;
    document.querySelectorAll(".dashboard-tab").forEach(function (tab) {
        tab.classList.toggle("active", tab.dataset.dashboardTab === tabName);
    });
    if (tabName === "customerChats") renderChatList("customer");
    else renderCustomerOrders();
}

function openSellerDashboard() {
    if (!currentUser || currentUser.role !== "seller") return;
    const kicker = el("dashboardKicker");
    const title = el("dashboardTitle");
    const tabs = el("dashboardTabs");
    if (kicker) kicker.textContent = "Sotuvchi kabineti";
    if (title) title.textContent = currentUser.storeName || "Mening do'konim";
    if (tabs) tabs.innerHTML =
        '<button class="dashboard-tab active" type="button" data-dashboard-tab="sellerAnalytics">Statistika</button>'+
        '<button class="dashboard-tab" type="button" data-dashboard-tab="sellerProducts">Mening tovarlarim</button>'+
        '<button class="dashboard-tab" type="button" data-dashboard-tab="addProduct">Yangi tovar</button>'+
        '<button class="dashboard-tab" type="button" data-dashboard-tab="sellerOrders">Buyurtmalar</button>'+
        '<button class="dashboard-tab" type="button" data-dashboard-tab="sellerPromos">Promokodlar</button>'+
        '<button class="dashboard-tab" type="button" data-dashboard-tab="sellerChats">Mijozlar chati</button>';
    openModal("dashboardModal");
    switchSellerTab("sellerAnalytics");
}

async function renderAdminDashboard(tabName) {
    if (!currentUser || currentUser.role !== "admin") return;
    const kicker = el("dashboardKicker");
    const title = el("dashboardTitle");
    const tabs = el("dashboardTabs");
    if (kicker) kicker.textContent = "Super-Admin";
    if (title) title.textContent = "Platforma nazorati";
    if (tabs) tabs.innerHTML =
        '<button class="dashboard-tab active" type="button" data-dashboard-tab="adminSellers">Sotuvchilar</button>'+
        '<button class="dashboard-tab" type="button" data-dashboard-tab="adminProducts">Barcha tovarlar</button>'+
        '<button class="dashboard-tab" type="button" data-dashboard-tab="adminStats">Umumiy statistika</button>';
    openModal("dashboardModal");
    await switchAdminTab(tabName || "adminSellers");
}

async function switchAdminTab(tabName) {
    activeDashboardTab = tabName;
    document.querySelectorAll(".dashboard-tab").forEach(function (tab) {
        tab.classList.toggle("active", tab.dataset.dashboardTab === tabName);
    });
    const content = el("dashboardContent");
    if (!content) return;
    if (tabName === "adminSellers") {
        const sellers = safeGet(STORAGE_KEYS.users, []).filter(function (user) { return user.role === "seller"; });
        content.innerHTML = sellers.length ? sellers.map(function (seller) {
            return '<div class="seller-row"><div class="admin-avatar">'+escapeHTML(String(seller.storeName||"S").charAt(0))+'</div><div><h4>'+escapeHTML(seller.storeName)+'</h4><p>'+escapeHTML(seller.name)+" • "+escapeHTML(seller.phone)+'</p><p>'+((seller.blocked) ? "Bloklangan" : "Tasdiqlangan")+'</p></div><div class="row-actions"><button type="button" data-admin-action="'+(seller.blocked ? "approve" : "block")+'" data-id="'+escapeHTML(seller.id)+'">'+(seller.blocked ? "Tasdiqlash" : "Bloklash")+"</button></div></div>";
        }).join("") : '<p class="empty-message" style="display:block">Sotuvchi yo\'q.</p>';
    } else if (tabName === "adminProducts") {
        const products = safeGet(STORAGE_KEYS.products, []);
        content.innerHTML = products.length ? products.map(function (product) {
            return '<div class="seller-row"><img src="'+escapeHTML(safeImageSource(getProductImages(product)[0]))+'" alt="'+escapeHTML(product.name)+'" loading="lazy"><div><h4>'+escapeHTML(product.name)+'</h4><p>'+escapeHTML(product.storeName || "")+" • "+formatPrice(product.price)+'</p></div><div class="row-actions"><button class="delete-action" type="button" data-admin-action="deleteProduct" data-id="'+escapeHTML(product.id)+'">O\'chirish</button></div></div>';
        }).join("") : '<p class="empty-message" style="display:block">Mahsulot yo\'q.</p>';
    } else {
        const users = safeGet(STORAGE_KEYS.users, []);
        const orders = safeGet(STORAGE_KEYS.orders, []);
        const revenue = orders.filter(function (order) { return order.status === "Yetkazildi"; }).reduce(function (sum,order) { return sum+Number(order.total||0); },0);
        content.innerHTML =
            '<div class="analytics-grid"><div class="stat-card"><span>Umumiy aylanma</span><strong>'+formatPrice(revenue)+'</strong></div>'+
            '<div class="stat-card"><span>Jami foydalanuvchilar</span><strong>'+users.length+'</strong></div>'+
            '<div class="stat-card"><span>Jami buyurtmalar</span><strong>'+orders.length+'</strong></div></div>';
    }
}

function applyPromo() {
    const input = el("promoInput");
    const message = el("promoMessage");
    if (!input || !message) return;
    const code = input.value.trim().toUpperCase().replace(/[^A-Z0-9_-]/g,"");
    const promo = safeGet(STORAGE_KEYS.promos, []).find(function (item) {
        return String(item.code).toUpperCase() === code && item.active;
    });
    if (!promo) {
        appliedPromo = null;
        message.className = "promo-message error";
        message.textContent = "Promokod noto'g'ri yoki faol emas.";
        renderCart();
        return;
    }
    appliedPromo = promo;
    message.className = "promo-message success";
    message.textContent = t("Promokod qo'llandi: ") + (promo.type === "percent" ? Number(promo.value)+"%" : formatPrice(promo.value)) + " " + t("chegirma");
    renderCart();
}

function openQuickBuy(productId) {
    quickBuyProductId = productId;
    openModal("quickBuyModal");
}

function setCategoryFromButton(button) {
    if (!button) return;
    setCategory(button.dataset.category);
}

function initializeEvents() {
    document.addEventListener("error", function (event) {
        const image = event.target;
        if (!image || image.tagName !== "IMG" || image.dataset.imageFallbackApplied === "true") return;
        image.dataset.imageFallbackApplied = "true";
        image.src = IMAGE_FALLBACK;
    }, true);

    const languageSelector = el("languageSelector");
    if (languageSelector) languageSelector.addEventListener("change", function () { setLanguage(languageSelector.value); });
    const currencySelector = el("currencySelector");
    if (currencySelector) currencySelector.addEventListener("change", function () { setCurrency(currencySelector.value); });
    const allStoresButton = el("allStoresButton");
    if (allStoresButton) allStoresButton.addEventListener("click", function () {
        selectedStoreId = null;
        selectedStore = "Barchasi";
        const storeFilterControl = el("storeFilter");
        if (storeFilterControl) storeFilterControl.value = "Barchasi";
        renderProducts();
    });

    const authButton = el("authButton");
    if (authButton) authButton.addEventListener("click", function () {
        openModal("authModal");
        setAuthTab("login");
    });

    document.querySelectorAll(".auth-tab").forEach(function (tab) {
        tab.addEventListener("click", function () { setAuthTab(tab.dataset.authTab); });
    });

    const loginForm = el("loginForm");
    if (loginForm) loginForm.addEventListener("submit", async function (event) {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        try {
            await loginUser(data.get("email"), data.get("password"));
            updateInterface();
            closeModal("authModal");
            showToast("Xush kelibsiz, "+currentUser.name+"!");
            event.currentTarget.reset();
        } catch (error) { showToast(error.message); }
    });

    const customerForm = el("customerRegisterForm");
    if (customerForm) customerForm.addEventListener("submit", async function (event) {
        event.preventDefault();
        try {
            await registerUser("customer", event.currentTarget);
            updateInterface();
            closeModal("authModal");
            showToast("Mijoz sifatida ro'yxatdan o'tdingiz.");
            event.currentTarget.reset();
        } catch (error) { showToast(error.message); }
    });

    const sellerForm = el("sellerRegisterForm");
    if (sellerForm) sellerForm.addEventListener("submit", async function (event) {
        event.preventDefault();
        try {
            await registerUser("seller", event.currentTarget);
            updateInterface();
            closeModal("authModal");
            showToast("Sotuvchi kabineti tayyor.");
            event.currentTarget.reset();
        } catch (error) { showToast(error.message); }
    });

    const adminForm = el("adminLoginForm");
    if (adminForm) adminForm.addEventListener("submit", function (event) {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        if (data.get("email") === "admin" && data.get("password") === "admin123") {
            currentUser = { id:"admin-1", role:"admin", name:"Super-Admin", email:"admin", phone:"", storeName:"Platforma" };
            safeSet(STORAGE_KEYS.session, currentUser);
            updateInterface();
            closeModal("authModal");
            showToast("Super-Admin kabineti ochildi.");
        } else {
            showToast("Admin login yoki paroli noto'g'ri.");
        }
    });

    const profile = el("profileButton");
    if (profile) profile.addEventListener("click", function () {
        if (confirm("Tizimdan chiqishni xohlaysizmi?")) logoutUser();
    });
    const sellerButton = el("sellerCabinetButton");
    if (sellerButton) sellerButton.addEventListener("click", openSellerDashboard);
    const customerButton = el("customerCabinetButton");
    if (customerButton) customerButton.addEventListener("click", function () {
        openModal("dashboardModal");
        const tabs = el("dashboardTabs");
        if (tabs) tabs.innerHTML = '<button class="dashboard-tab active" type="button" data-dashboard-tab="customerOrders">Buyurtmalar tarixi</button><button class="dashboard-tab" type="button" data-dashboard-tab="customerChats">Xabarlarim</button>';
        switchCustomerTab("customerOrders");
    });
    const adminButton = el("adminCabinetButton");
    if (adminButton) adminButton.addEventListener("click", function () { renderAdminDashboard("adminSellers"); });

    const categoryNav = el("categoryNav");
    if (categoryNav) categoryNav.addEventListener("click", function (event) {
        const button = event.target.closest("[data-category]");
        setCategoryFromButton(button);
    });
    const searchInput = el("searchInput");
    if (searchInput) searchInput.addEventListener("input", renderProducts);
    const searchButton = el("searchButton");
    if (searchButton) searchButton.addEventListener("click", renderProducts);
    const sortSelect = el("sortSelect");
    if (sortSelect) sortSelect.addEventListener("change", function () {
        sortMode = sortSelect.value;
        renderProducts();
    });
    const storeFilter = el("storeFilter");
    if (storeFilter) storeFilter.addEventListener("change", function () {
        selectedStore = storeFilter.value;
        selectedStoreId = null;
        renderProducts();
    });

    const explore = el("exploreButton");
    if (explore) explore.addEventListener("click", function () {
        const catalog = el("catalog");
        if (catalog) catalog.scrollIntoView({ behavior:"smooth" });
    });
    const home = el("homeLink");
    if (home) home.addEventListener("click", function (event) { event.preventDefault(); });

    const cartButton = el("cartButton");
    if (cartButton) cartButton.addEventListener("click", function () { openPanel("cartPanel"); });
    const wishlistButton = el("wishlistButton");
    if (wishlistButton) wishlistButton.addEventListener("click", function () { renderWishlist(); openPanel("wishlistPanel"); });

    const applyPromoButton = el("applyPromoButton");
    if (applyPromoButton) applyPromoButton.addEventListener("click", applyPromo);
    const promoInput = el("promoInput");
    if (promoInput) promoInput.addEventListener("keydown", function (event) {
        if (event.key === "Enter") applyPromo();
    });

    const checkoutButton = el("checkoutButton");
    if (checkoutButton) checkoutButton.addEventListener("click", function () {
        if (!Object.keys(cart).length) {
            showToast("Savatcha bo'sh.");
            return;
        }
        if (!currentUser) {
            closeAllPanelsAndModals();
            openModal("authModal");
            setAuthTab("customerRegister");
            showToast("Buyurtma uchun mijoz sifatida kiring.");
            return;
        }
        if (currentUser.role !== "customer") {
            showToast("Buyurtmani faqat mijoz berishi mumkin.");
            return;
        }
        openModal("checkoutModal");
    });

    const checkoutForm = el("checkoutForm");
    if (checkoutForm) checkoutForm.addEventListener("submit", async function (event) {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        try {
            await placeOrder(data.get("address"), data.get("payment"));
            event.currentTarget.reset();
            closeModal("checkoutModal");
            showToast("Buyurtma tasdiqlandi.");
        } catch (error) { showToast(error.message); }
    });

    const chatForm = el("chatForm");
    if (chatForm) chatForm.addEventListener("submit", function (event) {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        try {
            sendChatMessage(data.get("message"));
            event.currentTarget.reset();
        } catch (error) { showToast(error.message); }
    });

    const quickForm = el("quickBuyForm");
    if (quickForm) quickForm.addEventListener("submit", async function (event) {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        try {
            await quickBuy(quickBuyProductId, data.get("name"), data.get("phone"));
            event.currentTarget.reset();
            closeModal("quickBuyModal");
            showToast("Buyurtma tez rasmiylashtirildi.");
        } catch (error) { showToast(error.message); }
    });

    const grid = el("productGrid");
    if (grid) grid.addEventListener("click", async function (event) {
        const storeButton = event.target.closest("[data-open-store]");
        if (storeButton) {
            openStorefront(storeButton.dataset.openStore, storeButton.dataset.storeName);
            return;
        }
        const action = event.target.closest("[data-action]");
        if (action) {
            const id = action.dataset.id;
            if (action.dataset.action === "wishlist") {
                const key = String(id);
                if (wishlist.includes(key)) wishlist = wishlist.filter(function (item) { return item !== key; });
                else wishlist.push(key);
                safeSet(STORAGE_KEYS.wishlist, wishlist);
                await renderWishlist();
                await renderProducts();
            } else if (action.dataset.action === "add-cart") {
                const products = await getProducts();
                const product = products.find(function (item) { return String(item.id) === String(id); });
                if (!product || Number(product.stock)<=0) {
                    showToast("Bu mahsulot sotuvda yo'q.");
                    return;
                }
                cart[id] = Math.min((Number(cart[id])||0)+1, Number(product.stock));
                await renderCart();
                showToast("Savatchaga qo'shildi.");
            } else if (action.dataset.action === "quick-buy") {
                openQuickBuy(id);
            } else if (action.dataset.action === "detail") {
                await openProductDetail(id);
            }
            return;
        }
        const image = event.target.closest("img[data-id]");
        if (image) await openProductDetail(image.dataset.id);
    });

    const cartItems = el("cartItems");
    if (cartItems) cartItems.addEventListener("click", function (event) {
        const button = event.target.closest("[data-cart-action]");
        if (!button) return;
        const id = button.dataset.id;
        if (button.dataset.cartAction === "plus") cart[id] = Number(cart[id]||0)+1;
        if (button.dataset.cartAction === "minus") {
            cart[id] = Number(cart[id]||0)-1;
            if (cart[id]<=0) delete cart[id];
        }
        if (button.dataset.cartAction === "remove") delete cart[id];
        renderCart();
    });

    const wishlistItems = el("wishlistItems");
    if (wishlistItems) wishlistItems.addEventListener("click", async function (event) {
        const remove = event.target.closest("[data-wishlist-action]");
        if (remove) {
            wishlist = wishlist.filter(function (id) { return String(id)!==String(remove.dataset.id); });
            safeSet(STORAGE_KEYS.wishlist,wishlist);
            await renderWishlist();
            await renderProducts();
        }
    });

    const dashboardTabs = el("dashboardTabs");
    if (dashboardTabs) dashboardTabs.addEventListener("click", function (event) {
        const tab = event.target.closest("[data-dashboard-tab]");
        if (!tab) return;
        if (tab.dataset.dashboardTab.indexOf("admin") === 0) switchAdminTab(tab.dataset.dashboardTab);
        else if (tab.dataset.dashboardTab.indexOf("seller") === 0 || tab.dataset.dashboardTab === "addProduct") switchSellerTab(tab.dataset.dashboardTab);
        else switchCustomerTab(tab.dataset.dashboardTab);
    });

    const dashboardContent = el("dashboardContent");
    if (dashboardContent) {
        dashboardContent.addEventListener("submit", async function (event) {
            if (event.target.id === "sellerProductForm") {
                event.preventDefault();
                const wasEditing = Boolean(editingProduct);
                try {
                    await addProduct(event.target);
                    event.target.reset();
                    await renderProducts();
                    await renderCart();
                    await renderWishlist();
                    await switchSellerTab("sellerProducts");
                    showToast(wasEditing ? "Tovar yangilandi." : "Yangi tovar qo'shildi.");
                } catch (error) { showToast(error.message); }

                document.querySelectorAll("[data-close]").forEach(function (button) {
                    button.addEventListener("click", function () {
                        const type = button.dataset.close;
                        if (type === "cart" || type === "wishlist") closeAllPanelsAndModals();
                        else if (type === "product") closeModal("productModal");
                        else if (type === "auth") closeModal("authModal");
                        else if (type === "dashboard") closeModal("dashboardModal");
                        else if (type === "checkout") closeModal("checkoutModal");
                        else if (type === "chat") closeModal("chatModal");
                        else if (type === "quickBuy") closeModal("quickBuyModal");
                    });
                });

                document.querySelectorAll(".modal").forEach(function (modal) {
                    modal.addEventListener("click", function (event) {
                        if (event.target === modal) closeAllPanelsAndModals();
                    });
                });
                const overlay = el("overlay");
                if (overlay) overlay.addEventListener("click", closeAllPanelsAndModals);
                document.addEventListener("keydown", function (event) {
                    if (event.key === "Escape") closeAllPanelsAndModals();
                });

                const productModalContent = el("productModalContent");
                if (productModalContent) {
                    productModalContent.addEventListener("click", function (event) {
                        const thumbnail = event.target.closest("[data-gallery-index]");
                        if (thumbnail) {
                            setGalleryImage(Number(thumbnail.dataset.galleryIndex));
                            return;
                        }
                        const zoomTarget = event.target.closest("[data-image-zoom]");
                        if (zoomTarget) {
                            openImageZoom(zoomTarget.src, zoomTarget.alt);
                            return;
                        }
                        const storeButton = event.target.closest("[data-open-store]");
                        if (storeButton) {
                            closeModal("productModal");
                            openStorefront(storeButton.dataset.openStore, storeButton.dataset.storeName);
                            return;
                        }
                        if (event.target.id === "detailChatButton") {
                            closeModal("productModal");
                            openChat(event.target.dataset.id, event.target.dataset.seller, event.target.dataset.store);
                        }
                        if (event.target.id === "detailQuickBuyButton") {
                            closeModal("productModal");
                            openQuickBuy(event.target.dataset.id);
                        }
                        if (event.target.matches("[data-close='product']")) closeModal("productModal");
                    });
                    productModalContent.addEventListener("submit", function (event) {
                        if (event.target.id !== "reviewForm") return;
                        event.preventDefault();
                        if (!currentUser || currentUser.role !== "customer") {
                            showToast("Izoh uchun mijoz sifatida kiring.");
                            return;
                        }
                        const data = new FormData(event.target);
                        const text = String(data.get("text")||"").trim();
                        if (!text) return;
                        const reviews = safeGet(STORAGE_KEYS.reviews, []);
                        reviews.unshift({ productId:event.target.dataset.productId, name:currentUser.name, rating:Number(data.get("rating")), text:text });
                        safeSet(STORAGE_KEYS.reviews,reviews);
                        openProductDetail(event.target.dataset.productId);
                        showToast("Izoh qoldirildi.");
                    });
                }
            } else if (event.target.id === "promoForm") {
                event.preventDefault();
                const data = new FormData(event.target);
                const code = String(data.get("code")||"").trim().toUpperCase().replace(/[^A-Z0-9_-]/g,"");
                const type = data.get("type");
                const value = Number(data.get("value"));
                if (!code || !Number.isFinite(value) || value <= 0) {
                    showToast("Promokod ma'lumotlari noto'g'ri.");
                    return;
                }
                if (type === "percent" && value > 100) {
                    showToast("Foiz 100 dan oshmasligi kerak.");
                    return;
                }
                const promos = safeGet(STORAGE_KEYS.promos, []);
                promos.unshift({ id:"promo-"+Date.now(), sellerId:currentUser.id, code:code, type:type, value:value, active:true });
                safeSet(STORAGE_KEYS.promos,promos);
                renderSellerPromos();
                showToast("Promokod yaratildi.");
            }
        });

        dashboardContent.addEventListener("click", async function (event) {
            const imageAction = event.target.closest("[data-image-action]");
            if (imageAction) {
                const index = Number(imageAction.dataset.imageIndex);
                if (!Number.isInteger(index) || index < 0 || index >= productImageDraft.length) return;
                if (imageAction.dataset.imageAction === "main" && index > 0) {
                    productImageDraft.unshift(productImageDraft.splice(index, 1)[0]);
                } else if (imageAction.dataset.imageAction === "remove") {
                    const removed = productImageDraft.splice(index, 1)[0];
                    if (removed && removed.sourceType === "url") {
                        const urlInput = el("productImageUrl");
                        if (urlInput) urlInput.value = "";
                    }
                }
                renderImagePreviews();
                return;
            }
            const sellerAction = event.target.closest("[data-seller-action]");
            if (sellerAction) {
                try {
                    if (sellerAction.dataset.sellerAction === "delete") {
                        if (!confirm("Tovar o'chirilsinmi?")) return;
                        deleteProduct(sellerAction.dataset.id);
                        await renderProducts();
                        await renderCart();
                        await renderWishlist();
                        await switchSellerTab("sellerProducts");
                        showToast("Tovar o'chirildi.");
                    } else {
                        const product = (await getSellerProducts()).find(function (item) { return String(item.id) === String(sellerAction.dataset.id); });
                        if (!product) return;
                        editingProduct = product;
                        await switchSellerTab("addProduct");
                    }
                } catch (error) { showToast(error.message); }
                return;
            }

            const promoAction = event.target.closest("[data-promo-action]");
            if (promoAction) {
                const promos = safeGet(STORAGE_KEYS.promos, []);
                const promo = promos.find(function (item) { return item.id === promoAction.dataset.id; });
                if (promoAction.dataset.promoAction === "delete") {
                    safeSet(STORAGE_KEYS.promos,promos.filter(function (item) { return item.id !== promoAction.dataset.id; }));
                } else if (promo) {
                    promo.active = !promo.active;
                    safeSet(STORAGE_KEYS.promos,promos);
                }
                renderSellerPromos();
                return;
            }

            const adminAction = event.target.closest("[data-admin-action]");
            if (adminAction) {
                if (adminAction.dataset.adminAction === "deleteProduct") {
                    if (!confirm("Tovar platformadan o'chirilsinmi?")) return;
                    const products = safeGet(STORAGE_KEYS.products, []).filter(function (product) { return String(product.id)!==String(adminAction.dataset.id); });
                    safeSet(STORAGE_KEYS.products,products);
                    wishlist = wishlist.filter(function (id) { return String(id)!==String(adminAction.dataset.id); });
                    delete cart[adminAction.dataset.id];
                    safeSet(STORAGE_KEYS.wishlist,wishlist);
                    safeSet(STORAGE_KEYS.cart,cart);
                    await renderProducts();
                    await renderCart();
                    await renderWishlist();
                    switchAdminTab("adminProducts");
                } else {
                    const users = safeGet(STORAGE_KEYS.users, []);
                    const seller = users.find(function (user) { return String(user.id)===String(adminAction.dataset.id); });
                    if (seller) {
                        seller.blocked = adminAction.dataset.adminAction === "block";
                        safeSet(STORAGE_KEYS.users,users);
                        await renderProducts();
                        await renderCart();
                        await renderWishlist();
                        switchAdminTab("adminSellers");
                        showToast(seller.blocked ? "Sotuvchi bloklandi." : "Sotuvchi tasdiqlandi.");
                    }
                }
                return;
            }

            const chatList = event.target.closest("[data-open-chat]");
            if (chatList) {
                const chats = safeGet(STORAGE_KEYS.chats, []);
                const chat = chats.find(function (item) { return item.id === chatList.dataset.openChat; });
                if (!chat) return;
                activeChatId = chat.id;
                activeChatSellerId = chat.sellerId;
                activeChatProductId = chat.productId;
                if (currentUser.role === "seller") chat.unreadSeller = 0;
                else chat.unreadCustomer = 0;
                safeSet(STORAGE_KEYS.chats,chats);
                closeModal("dashboardModal");
                openModal("chatModal");
                renderChatMessages();
            }
        });

        dashboardContent.addEventListener("change", function (event) {
            if (event.target.id === "productImageFiles") {
                addSelectedImages(event.target.files);
                return;
            }
            if (event.target.id === "productImageUrl") {
                syncImageUrlDraft(event.target.value);
                return;
            }
            const select = event.target.closest("[data-order-id]");
            if (!select) return;
            try {
                updateOrderStatus(select.dataset.orderId, select.value);
                showToast("Buyurtma holati yangilandi.");
            } catch (error) { showToast(error.message); }
        });

        dashboardContent.addEventListener("dragover", function (event) {
            const dropZone = event.target.closest("#productImageDropZone");
            if (!dropZone) return;
            event.preventDefault();
            dropZone.classList.add("drag-over");
        });
        dashboardContent.addEventListener("dragleave", function (event) {
            const dropZone = event.target.closest("#productImageDropZone");
            if (dropZone && !dropZone.contains(event.relatedTarget)) dropZone.classList.remove("drag-over");
        });
        dashboardContent.addEventListener("drop", function (event) {
            const dropZone = event.target.closest("#productImageDropZone");
            if (!dropZone) return;
            event.preventDefault();
            dropZone.classList.remove("drag-over");
            addSelectedImages(event.dataTransfer && event.dataTransfer.files);
        });
    }

    document.querySelectorAll("[data-close]").forEach(function (button) {
        button.addEventListener("click", function () {
            const type = button.dataset.close;
            if (type === "cart" || type === "wishlist") closeAllPanelsAndModals();
            else closeModal(type+"Modal");
        });
    });

    document.querySelectorAll(".modal").forEach(function (modal) {
        modal.addEventListener("click", function (event) {
            if (event.target === modal) closeAllPanelsAndModals();
        });
    });

    const overlay = el("overlay");
    if (overlay) overlay.addEventListener("click", closeAllPanelsAndModals);
    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") closeAllPanelsAndModals();
    });

    const productModalContent = el("productModalContent");
    if (productModalContent) {
        productModalContent.addEventListener("click", function (event) {
            const thumbnail = event.target.closest("[data-gallery-index]");
            if (thumbnail) {
                setGalleryImage(Number(thumbnail.dataset.galleryIndex));
                return;
            }
            const zoomTarget = event.target.closest("[data-image-zoom]");
            if (zoomTarget) {
                openImageZoom(zoomTarget.src, zoomTarget.alt);
                return;
            }
            const storeButton = event.target.closest("[data-open-store]");
            if (storeButton) {
                closeModal("productModal");
                openStorefront(storeButton.dataset.openStore, storeButton.dataset.storeName);
                return;
            }
            if (event.target.id === "detailChatButton") {
                closeModal("productModal");
                openChat(event.target.dataset.id, event.target.dataset.seller, event.target.dataset.store);
            }
            if (event.target.id === "detailQuickBuyButton") {
                closeModal("productModal");
                openQuickBuy(event.target.dataset.id);
            }
        });
        productModalContent.addEventListener("submit", function (event) {
            if (event.target.id !== "reviewForm") return;
            event.preventDefault();
            if (!currentUser || currentUser.role !== "customer") {
                showToast("Izoh uchun mijoz sifatida kiring.");
                return;
            }
            const data = new FormData(event.target);
            const text = String(data.get("text") || "").trim();
            if (!text) return;
            const reviews = safeGet(STORAGE_KEYS.reviews, []);
            reviews.unshift({ productId:event.target.dataset.productId, name:currentUser.name, rating:Number(data.get("rating")), text:text });
            safeSet(STORAGE_KEYS.reviews,reviews);
            openProductDetail(event.target.dataset.productId);
            showToast("Izoh qoldirildi.");
        });
    }
}

(async function initializeApp() {
    initializeData();
    initializeEvents();
    const languageSelector = el("languageSelector");
    const currencySelector = el("currencySelector");
    if (languageSelector) languageSelector.value = currentLanguage;
    if (currencySelector) currencySelector.value = currentCurrency;
    document.documentElement.lang = currentLanguage;
    applyTranslations();
    const translationObserver = new MutationObserver(function (mutations) {
        if (mutations.some(function (mutation) { return mutation.addedNodes.length > 0; })) applyTranslations();
    });
    translationObserver.observe(document.body, { childList:true, subtree:true });
    updateInterface();
    await renderProducts();
    await renderCart();
    await renderWishlist();
})();
