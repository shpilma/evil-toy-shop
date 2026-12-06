/* ============================================================
   app.js — Логика магазина + Локализация (RU, EN, LA)
   ============================================================ */

/* ---------- СЛОВАРИ ПЕРЕВОДОВ ---------- */
const I18N = {
    ru: {
        nav_home: "Главная", nav_catalog: "Каталог", nav_evil: "Про Evil Man", nav_gallery: "Галерея", nav_cart: "Корзина", nav_account: "Кабинет", nav_toys: "Игрушки", nav_contacts: "Контакты",
        btn_catalog: "🎁 Каталог", btn_cart: "🛒 Корзина", btn_login: "👤 Войти", btn_profile: "👤 Профиль",
        toys_title: "Наши игрушки", toys_desc1: "Только самые <strong>злые</strong> игрушки в городе!",
        toys_slogan: "Наш слоган: <i>«Играй, пока молодой»</i>, и это <em>очень важно</em>.",
        toys_work: "Мы работаем <u>без выходных</u>. Нам <strong>НЕ</strong> платят. <br>Заходите в любое время!",
        toys_formula: "Формула радости: N<sub>2</sub>O + игрушка = счастье.", toys_area: "Площадь магазина: ∞ м<sup>2</sup>.",
        toys_quote: "«Игрушка - это <cite>маленькая жизнь</cite>», — сказал Evil Man.",
        toys_abbr: "Сокращение <abbr title=\"Evil Toy Shop\">ETS (Evil Toy Shop)</abbr> не используется в документах.",
        toys_list1: "Игрушка", toys_list2: "Мягкая", toys_list3: "Плюшевая", toys_list4: "Злая (EVIL)",
        toys_list5: "Игрулечка", toys_list6: "Игромир", toys_list7: "Игрик",
        btn_full_catalog: "Перейти в полный каталог →",
        sales_title: "Новогодние акции", sales_desc1: "Скидка <strong>20%</strong> на все EVIL-игрушки!", sales_desc2: "При покупке двух — третья в подарок 🎁",
        sales_hours: "Режим работы", sales_time1: "Пн–Пт: 8:00–22:00", sales_time2: "Сб–Вс: 10:00–20:00", sales_time3: "Глорка-Флоркамвиль: 82:64–100:64",
        seven_title: "Семь игрушек", seven_hint: "Нажмите на игрушку — она сразу попадёт в корзину 🛒",
        gallery_title: "Галерея", gallery_caption: "Наш магазин", gallery_frog: "Click here to frog",
        evil_word: "Слово Evil Man", evil_btn: "Click here to go to beginning", evil_sales: "Не забудьте: при покупке двух — третья в подарок 🎁",
        evil_delivery: "Заказы мы не доставляем. Мы их отдаём. Лично. Злобно.", evil_reg: "Регистрация бесплатна. Как и доброта. Но мы этим не пользуемся.",
        footer_dev: "Разработчик:", footer_phone: "Телефон:", footer_end: "-The end of Shpil_ma's EVIL Shawp",
        cat_title: "Каталог игрушек", cat_desc: "Семь злых игрушек. Каждая — со своим характером. Нажмите «В корзину» — и она ваша.",
        btn_add_cart: "В корзину 🛒", btn_more: "Подробнее", btn_to_cart: "Перейти в корзину",
        bread_main: "Главная", bread_cat: "Каталог", product_not_found: "Игрушка не найдена", product_sold: "Похоже, Evil Man уже продал её кому-то другому.", btn_back_cat: "← В каталог",
        cart_title: "Корзина", cart_empty: "Пока пусто. Evil Man грустит.", cart_go_cat: "В каталог →", cart_items: "Товаров:", cart_total: "Итого:",
        cart_checkout: "Оформить заказ 🎄", cart_clear: "Очистить корзину", cart_success: "Заказ оформлен! 🎉",
        cart_success_desc: "Спасибо, <strong>{name}</strong>! Evil Man уже собирает ваши злые игрушки.", btn_my_orders: "Мои заказы",
        cart_login_req: "Чтобы оформить заказ, <a href=\"account.html?next=cart.html\">войдите</a> или <a href=\"account.html?tab=register&next=cart.html\">зарегистрируйтесь</a>.",
        acc_title: "Личный кабинет", acc_hi: "Привет, <strong>{name}</strong>! 👋", acc_email: "Email: <span>{email}</span>",
        acc_orders: "Мои заказы", acc_no_orders: "Заказов пока нет. Самое время исправить! 🎁", acc_logout: "Выйти",
        acc_login_tab: "Вход", acc_reg_tab: "Регистрация", acc_email_lbl: "Email", acc_pass_lbl: "Пароль",
        acc_name_lbl: "Имя", acc_confirm_lbl: "Повторите пароль", acc_login_btn: "Войти", acc_reg_btn: "Зарегистрироваться",
        val_fill_all: "Заполните все поля", val_name_short: "Имя должно быть не короче 2 символов", val_email_bad: "Введите корректный email",
        val_pass_short: "Пароль должен быть не короче 4 символов", val_pass_match: "Пароли не совпадают",
        toast_welcome: "Добро пожаловать!", toast_acc_created: "Аккаунт создан! 🎉", toast_logout: "Вы вышли из аккаунта",
        toast_added: "«{name}» добавлена в корзину", toast_go_cart: "Перейти в корзину →", toast_removed: "Товар удалён из корзины",
        p_blue: "Синяя игрушка", p_purple: "Фиолетовая игрушка", p_lightblue: "Голубая игрушка", p_red: "Главная красная игрушка",
        p_yellow: "Жёлтая игрушка", p_green: "Зелёная игрушка", p_orange: "Оранжевая игрушка",
        d_blue: "Классический плюшевый медведь с очень злым характером. Обнимает крепко — отпускать не захочешь.",
        d_purple: "Единорог. Рог острый, характер ещё острее. Мечтает только о злом.",
        d_lightblue: "Дельфин. Умеет плавать прямо в воздухе. Не спрашивайте, как это работает.",
        d_red: "ГЛАВНАЯ игрушка магазина. Внутри — сюрприз. Сюрприз — злой.",
        d_yellow: "Звезда. Светит ярко, но только для своих. Остальным — тускло.",
        d_green: "Ёлка. Колется. Пахнет Новым годом и небольшим злом.",
        d_orange: "Лис. Хитрый. Очень хитрый. Чересчур хитрый. Купите его первым."
    },
    en: {
        nav_home: "Home", nav_catalog: "Catalog", nav_evil: "About Evil Man", nav_gallery: "Gallery", nav_cart: "Cart", nav_account: "Account", nav_toys: "Toys", nav_contacts: "Contacts",
        btn_catalog: "🎁 Catalog", btn_cart: "🛒 Cart", btn_login: "👤 Log in", btn_profile: "👤 Profile",
        toys_title: "Our toys", toys_desc1: "Only the most <strong>EVIL</strong> toys in town!",
        toys_slogan: "Our slogan: <i>“Play while you're young”</i>, and it's <em>very important</em>.",
        toys_work: "We work <u>without days off</u>. We are <strong>NOT</strong> paid. <br>Come anytime!",
        toys_formula: "Formula of joy: N<sub>2</sub>O + toy = happiness.", toys_area: "Shop area: ∞ m<sup>2</sup>.",
        toys_quote: "“A toy is a <cite>little life</cite>”, — said Evil Man.",
        toys_abbr: "The abbreviation <abbr title=\"Evil Toy Shop\">ETS (Evil Toy Shop)</abbr> is not used in documents.",
        toys_list1: "Toy", toys_list2: "Soft", toys_list3: "Plush", toys_list4: "Evil (EVIL)",
        toys_list5: "Toylet", toys_list6: "Toyworld", toys_list7: "Toyk",
        btn_full_catalog: "Go to full catalog →",
        sales_title: "New Year's promotions", sales_desc1: "<strong>20%</strong> discount on all EVIL toys!", sales_desc2: "Buy two — get the third as a gift 🎁",
        sales_hours: "Working hours", sales_time1: "Mon–Fri: 8:00–22:00", sales_time2: "Sat–Sun: 10:00–20:00", sales_time3: "Glorca-Florkamville: 82:64–100:64",
        seven_title: "Seven toys", seven_hint: "Click on a toy — it will go straight to the cart 🛒",
        gallery_title: "Gallery", gallery_caption: "Our shop", gallery_frog: "Click here to frog",
        evil_word: "Evil Man's word", evil_btn: "Click here to go to beginning", evil_sales: "Don't forget: buy two — get the third as a gift 🎁",
        evil_delivery: "We don't deliver orders. We hand them over. Personally. Evilly.", evil_reg: "Registration is free. Just like kindness. But we don't use it.",
        footer_dev: "Developer:", footer_phone: "Phone:", footer_end: "-The end of Shpil_ma's EVIL Shawp",
        cat_title: "Toy catalog", cat_desc: "Seven evil toys. Each with its own character. Click “Add to cart” — and it's yours.",
        btn_add_cart: "Add to cart 🛒", btn_more: "Details", btn_to_cart: "Go to cart",
        bread_main: "Home", bread_cat: "Catalog", product_not_found: "Toy not found", product_sold: "Looks like Evil Man already sold it to someone else.", btn_back_cat: "← Back to catalog",
        cart_title: "Cart", cart_empty: "Empty for now. Evil Man is sad.", cart_go_cat: "To catalog →", cart_items: "Items:", cart_total: "Total:",
        cart_checkout: "Checkout 🎄", cart_clear: "Clear cart", cart_success: "Order placed! 🎉",
        cart_success_desc: "Thank you, <strong>{name}</strong>! Evil Man is already packing your evil toys.", btn_my_orders: "My orders",
        cart_login_req: "To checkout, <a href=\"account.html?next=cart.html\">log in</a> or <a href=\"account.html?tab=register&next=cart.html\">register</a>.",
        acc_title: "My Account", acc_hi: "Hi, <strong>{name}</strong>! 👋", acc_email: "Email: <span>{email}</span>",
        acc_orders: "My orders", acc_no_orders: "No orders yet. Time to fix that! 🎁", acc_logout: "Log out",
        acc_login_tab: "Log in", acc_reg_tab: "Register", acc_email_lbl: "Email", acc_pass_lbl: "Password",
        acc_name_lbl: "Name", acc_confirm_lbl: "Confirm password", acc_login_btn: "Log in", acc_reg_btn: "Register",
        val_fill_all: "Fill in all fields", val_name_short: "Name must be at least 2 characters", val_email_bad: "Enter a valid email",
        val_pass_short: "Password must be at least 4 characters", val_pass_match: "Passwords do not match",
        toast_welcome: "Welcome!", toast_acc_created: "Account created! 🎉", toast_logout: "You logged out",
        toast_added: "“{name}” added to cart", toast_go_cart: "Go to cart →", toast_removed: "Item removed from cart",
        p_blue: "Blue toy", p_purple: "Purple toy", p_lightblue: "Light blue toy", p_red: "Main red toy",
        p_yellow: "Yellow toy", p_green: "Green toy", p_orange: "Orange toy",
        d_blue: "A classic plush bear with a very evil character. Hugs tight — you won't want to let go.",
        d_purple: "Unicorn. The horn is sharp, the character is even sharper. Dreams only of evil.",
        d_lightblue: "Dolphin. Can swim right through the air. Don't ask how it works.",
        d_red: "The MAIN toy of the shop. There's a surprise inside. The surprise is evil.",
        d_yellow: "Star. Shines bright, but only for its own. For others — dim.",
        d_green: "Christmas tree. Prickly. Smells like New Year and a bit of evil.",
        d_orange: "Fox. Sly. Very sly. Too sly. Buy it first."
    },
    la: {
        nav_home: "Domus", nav_catalog: "Catalogus", nav_evil: "De Evil Man", nav_gallery: "Pinacotheca", nav_cart: "Cartella", nav_account: "Ratio", nav_toys: "Nugae", nav_contacts: "Contactus",
        btn_catalog: "🎁 Catalogus", btn_cart: "🛒 Cartella", btn_login: "👤 Intra", btn_profile: "👤 Profilium",
        toys_title: "Nugas nostrae", toys_desc1: "Tantum nugas <strong>malignissimas</strong> in urbe!",
        toys_slogan: "Nostra sententia: <i>«Lude, dum iuvenis es»</i>, et hoc est <em>valde magni momenti</em>.",
        toys_work: "Laboramus <u>sine diebus festis</u>. Nobis <strong>NON</strong> solvitur. <br>Veni quolibet tempore!",
        toys_formula: "Formula gaudii: N<sub>2</sub>O + nuga = felicitas.", toys_area: "Area tabernae: ∞ m<sup>2</sup>.",
        toys_quote: "«Nuga est <cite>parva vita</cite>», — dixit Evil Man.",
        toys_abbr: "Abbreviatio <abbr title=\"Evil Toy Shop\">ETS (Evil Toy Shop)</abbr> in documentis non adhibetur.",
        toys_list1: "Nuga", toys_list2: "Mollis", toys_list3: "Villosa", toys_list4: "Maligna (EVIL)",
        toys_list5: "Nugula", toys_list6: "Nugamundus", toys_list7: "Nugicus",
        btn_full_catalog: "Ad catalogum plenum ire →",
        sales_title: "Promotiones Anni Novi", sales_desc1: "<strong>20%</strong> deminutio in omnibus nugis EVIL!", sales_desc2: "Cum emeris duos — tertius in donum 🎁",
        sales_hours: "Horae laboris", sales_time1: "Lun–Ven: 8:00–22:00", sales_time2: "Sat–Dom: 10:00–20:00", sales_time3: "Glorca-Florkamvilla: 82:64–100:64",
        seven_title: "Septem nugae", seven_hint: "Preme nugam — statim in cartellam ibit 🛒",
        gallery_title: "Pinacotheca", gallery_caption: "Taberna nostra", gallery_frog: "Click here to frog",
        evil_word: "Verbum Evil Man", evil_btn: "Click here to go to beginning", evil_sales: "Noli oblivisci: cum emeris duos — tertius in donum 🎁",
        evil_delivery: "Mandata non tradimus. Ea damus. Personaliter. Maligne.", evil_reg: "Inscriptio gratuita est. Sicut benignitas. Sed ea non utimur.",
        footer_dev: "Creator:", footer_phone: "Telephonum:", footer_end: "-The end of Shpil_ma's EVIL Shawp",
        cat_title: "Catalogus nugarum", cat_desc: "Septem nugae malignae. Quaeque suo ingenio. Preme «In cartellam» — et tua est.",
        btn_add_cart: "In cartellam 🛒", btn_more: "Plura", btn_to_cart: "Ad cartellam ire",
        bread_main: "Domus", bread_cat: "Catalogus", product_not_found: "Nuga non inventa est", product_sold: "Videtur Evil Man eam iam alicui vendidisse.", btn_back_cat: "← Ad catalogum",
        cart_title: "Cartella", cart_empty: "Inanis adhuc. Evil Man tristis est.", cart_go_cat: "Ad catalogum →", cart_items: "Res:", cart_total: "Summa:",
        cart_checkout: "Perfice mandatum 🎄", cart_clear: "Purgare cartellam", cart_success: "Mandatum perfectum! 🎉",
        cart_success_desc: "Gratias tibi, <strong>{name}</strong>! Evil Man iam nugas malignas tuas colligit.", btn_my_orders: "Mandata mea",
        cart_login_req: "Ut mandatum perficias, <a href=\"account.html?next=cart.html\">intra</a> vel <a href=\"account.html?tab=register&next=cart.html\">inscribe te</a>.",
        acc_title: "Ratio personalis", acc_hi: "Salve, <strong>{name}</strong>! 👋", acc_email: "Inscriptio electronica: <span>{email}</span>",
        acc_orders: "Mandata mea", acc_no_orders: "Nulla mandata adhuc. Tempus est id corrigere! 🎁", acc_logout: "Exire",
        acc_login_tab: "Intra", acc_reg_tab: "Inscribe te", acc_email_lbl: "Inscriptio electronica", acc_pass_lbl: "Tessera",
        acc_name_lbl: "Nomen", acc_confirm_lbl: "Confirma tesseram", acc_login_btn: "Intra", acc_reg_btn: "Inscribe te",
        val_fill_all: "Imple omnia campi", val_name_short: "Nomen saltem 2 litteras habere debet", val_email_bad: "Inscriptionem validam electronicam trade",
        val_pass_short: "Tessera saltem 4 litteras habere debet", val_pass_match: "Tesserae non congruunt",
        toast_welcome: "Salve!", toast_acc_created: "Ratio creata! 🎉", toast_logout: "Existi",
        toast_added: "«{name}» in cartellam addita est", toast_go_cart: "Ad cartellam ire →", toast_removed: "Res ex cartella remota est",
        p_blue: "Nuga caerulea", p_purple: "Nuga purpurea", p_lightblue: "Nuga cyanea", p_red: "Nuga rubra principalis",
        p_yellow: "Nuga flava", p_green: "Nuga viridis", p_orange: "Nuga aurantiaca",
        d_blue: "Ursus villosus classicus ingenio malignissimo. Artissime amplectitur — dimittere noles.",
        d_purple: "Unicornis. Cornu acutum, ingenium acutius. Tantum malum somniat.",
        d_lightblue: "Delphinus. Natare potest in aere ipso. Noli quaerere quomodo id operetur.",
        d_red: "NUGA principalis tabernae. Intus — mirum. Mirum — malignum.",
        d_yellow: "Stella. Lucet clare, sed solum suis. Ceteris — obscure.",
        d_green: "Arbor natalicia. Pungit. Olet Annum Novum et malum parvum.",
        d_orange: "Vulpes. Callida. Valde callida. Nimis callida. Eam primam eme."
    }
};

/* ---------- ТОВАРЫ ---------- */
const PRODUCTS = [
    { id:'blue',      color:'#2196F3', emoji:'🧸', price:499 },
    { id:'purple',    color:'#9C27B0', emoji:'🦄', price:899 },
    { id:'lightblue', color:'#00BCD4', emoji:'🐬', price:649 },
    { id:'red',       color:'#F44336', emoji:'🎁', price:1299 },
    { id:'yellow',    color:'#FFEB3B', emoji:'⭐', price:349 },
    { id:'green',     color:'#4CAF50', emoji:'🌲', price:749 },
    { id:'orange',    color:'#FF9800', emoji:'🦊', price:599 }
];

/* ---------- ЯЗЫК ---------- */
let currentLang = localStorage.getItem('ets_lang') || 'ru';

function t(key) {
    return I18N[currentLang][key] || I18N['ru'][key] || key;
}

function changeLanguage(lang) {
    if (!I18N[lang]) return;
    currentLang = lang;
    localStorage.setItem('ets_lang', lang);
    
    const select = document.getElementById('langSelect');
    if (select) select.value = lang;

    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        el.innerHTML = t(key);
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const key = el.getAttribute('data-i18n-placeholder');
        el.placeholder = t(key);
    });

    // Перерисовываем динамические компоненты
    if (typeof renderCatalog === 'function') renderCatalog();
    if (typeof renderCart === 'function') renderCart();
    if (typeof renderProduct === 'function') renderProduct();
    if (typeof renderAccount === 'function') renderAccount();
    
    updateAccountWidget(); // Обновляем кнопку Войти/Профиль
}

/* ---------- МЕЛОЧИ ---------- */
function money(n){ return Number(n).toLocaleString(currentLang === 'ru' ? 'ru-RU' : 'en-US') + (currentLang === 'ru' ? ' ₽' : ' RUB'); }
function productById(id){ return PRODUCTS.find(p => p.id === id) || null; }
function getPName(id){ return t('p_' + id); }
function getPDesc(id){ return t('d_' + id); }

/* ---------- УВЕДОМЛЕНИЯ (TOAST) ---------- */
function toast(msg, isCart = false) {
    let toastEl = document.getElementById('etsToast');
    if (!toastEl){
        toastEl = document.createElement('div');
        toastEl.id = 'etsToast';
        toastEl.className = 'toast';
        document.body.appendChild(toastEl);
    }
    
    if (isCart) {
        toastEl.innerHTML = `<span>${msg}</span> <br> <span style="text-decoration:underline; font-size:0.9em; margin-top:5px; display:inline-block;">${t('toast_go_cart')}</span>`;
        toastEl.onclick = () => window.location.href = 'cart.html';
        toastEl.classList.add('clickable');
    } else {
        toastEl.innerHTML = msg;
        toastEl.onclick = null;
        toastEl.classList.remove('clickable');
    }
    
    toastEl.classList.add('show');
    clearTimeout(toastEl._timer);
    toastEl._timer = setTimeout(() => toastEl.classList.remove('show'), 3500);
}

/* ---------- КОРЗИНА ---------- */
const CART_KEY    = 'ets_cart';
const USERS_KEY   = 'ets_users';
const CURRENT_KEY = 'ets_current';
const ORDERS_KEY  = 'ets_orders';

function getCart(){ try { return JSON.parse(localStorage.getItem(CART_KEY)) || {}; } catch(e){ return {}; } }
function saveCart(cart){ localStorage.setItem(CART_KEY, JSON.stringify(cart)); updateCartBadge(); }
function addToCart(id, qty){
    if (!productById(id)) return;
    qty = parseInt(qty) || 1;
    const cart = getCart();
    cart[id] = (cart[id] || 0) + qty;
    saveCart(cart);
    toast(t('toast_added').replace('{name}', getPName(id)), true);
}
function setCartQty(id, qty){
    const cart = getCart();
    qty = parseInt(qty);
    if (!qty || qty <= 0) delete cart[id];
    else cart[id] = qty;
    saveCart(cart);
}
function removeFromCart(id){
    const cart = getCart();
    delete cart[id];
    saveCart(cart);
    toast(t('toast_removed'));
}
function clearCart(){ localStorage.removeItem(CART_KEY); updateCartBadge(); }
function cartCount(){ return Object.values(getCart()).reduce((a, b) => a + b, 0); }
function cartTotal(){
    const cart = getCart();
    let sum = 0;
    for (const id in cart){
        const p = productById(id);
        if (p) sum += p.price * cart[id];
    }
    return sum;
}

/* ---------- АККАУНТ ---------- */
function hashPass(str){ let h = 5381; for (let i = 0; i < str.length; i++){ h = ((h << 5) + h) + str.charCodeAt(i); h |= 0; } return 'h' + (h >>> 0).toString(36); }
function getUsers(){ try { return JSON.parse(localStorage.getItem(USERS_KEY)) || []; } catch(e){ return []; } }
function saveUsers(users){ localStorage.setItem(USERS_KEY, JSON.stringify(users)); }
function currentUser(){
    const email = localStorage.getItem(CURRENT_KEY);
    return email ? getUsers().find(u => u.email.toLowerCase() === email.toLowerCase()) || null : null;
}
function registerUser(name, email, pass){
    const users = getUsers();
    if (users.some(u => u.email.toLowerCase() === email.toLowerCase())) return { ok:false };
    users.push({ name:name.trim(), email:email.trim(), pass:hashPass(pass), created:Date.now() });
    saveUsers(users);
    localStorage.setItem(CURRENT_KEY, email.trim());
    return { ok:true };
}
function loginUser(email, pass){
    const u = getUsers().find(x => x.email.toLowerCase() === email.trim().toLowerCase());
    if (!u || u.pass !== hashPass(pass)) return { ok:false };
    localStorage.setItem(CURRENT_KEY, u.email);
    return { ok:true };
}
function logoutUser(){ localStorage.removeItem(CURRENT_KEY); updateAccountWidget(); }

/* ---------- ЗАКАЗЫ ---------- */
function getOrders(){ try { return JSON.parse(localStorage.getItem(ORDERS_KEY)) || []; } catch(e){ return []; } }
function saveOrder(order){ const all = getOrders(); all.unshift(order); localStorage.setItem(ORDERS_KEY, JSON.stringify(all)); }

/* ---------- ОБНОВЛЕНИЕ ШАПКИ ---------- */
function updateCartBadge(){
    document.querySelectorAll('[data-cart-count]').forEach(el => { el.textContent = cartCount(); });
}
function updateAccountWidget(){
    const u = currentUser();
    document.querySelectorAll('[data-account-label]').forEach(el => {
        el.innerHTML = u ? t('btn_profile') : t('btn_login');
    });
}

/* ---------- ИНИЦИАЛИЗАЦИЯ ---------- */
document.addEventListener('DOMContentLoaded', () => {
    // Внедряем выпадающий список языков и кнопку темы
    const tools = document.querySelector('.header-tools');
    if (tools) {
        // 1. Переключатель языков
        const langSwitch = document.createElement('div');
        langSwitch.className = 'lang-switch';
        langSwitch.innerHTML = `
            <select id="langSelect" aria-label="Language">
                <option value="ru">🇷🇺 Русский</option>
                <option value="en">🇬🇧 English</option>
                <option value="la">🏛️ Latina</option>
            </select>
        `;
        tools.appendChild(langSwitch);

        const select = document.getElementById('langSelect');
        select.value = currentLang;
        select.addEventListener('change', (e) => {
            changeLanguage(e.target.value);
        });

        // 2. Переключатель тёмной/светлой темы
        const themeBtn = document.createElement('button');
        themeBtn.className = 'tool-btn';
        themeBtn.id = 'themeToggleBtn';
        
        // Проверяем сохраненную тему при загрузке страницы
        if (localStorage.getItem('ets_theme') === 'dark') {
            document.body.classList.add('dark-theme');
            themeBtn.innerHTML = '☀️ Тема';
        } else {
            themeBtn.innerHTML = '🌙 Тема';
        }

        tools.appendChild(themeBtn);

        // Обработчик клика по кнопке смены темы
        themeBtn.addEventListener('click', () => {
            document.body.classList.toggle('dark-theme');
            
            if (document.body.classList.contains('dark-theme')) {
                localStorage.setItem('ets_theme', 'dark');
                themeBtn.innerHTML = '☀️ Тема';
            } else {
                localStorage.setItem('ets_theme', 'light');
                themeBtn.innerHTML = '🌙 Тема';
            }
        });
    }

    // Применяем язык, обновляем счетчики и виджет аккаунта
    changeLanguage(currentLang);
    updateCartBadge();
    updateAccountWidget();

    // Делегирование событий для добавления в корзину
    document.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-add-to-cart]');
        if (!btn) return;
        const id = btn.getAttribute('data-add-to-cart');
        const wrap = btn.closest('[data-qty-wrap]');
        const input = wrap ? wrap.querySelector('input[type="number"]') : null;
        addToCart(id, input ? input.value : 1);
    });
});