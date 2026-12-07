// Ассортимент и цены из прайс-листа Евгении в Telegram.
const products = [
  {id:'single-herbs', category:1, name:'Монотравы', size:'50 г', price:300, image:'catalog-mono', herbs:'Душица, мята, мелисса, календула и другие травы по наличию.'},
  {id:'flowering-herbs', category:1, name:'Цветы и пряные травы', size:'50 г', price:350, image:'catalog-blooms', herbs:'Липовый цвет, чубушник, белая акация, чабрец или барбарис. Вид уточните при заказе.'},
  {id:'rosehips', category:1, name:'Шиповник', size:'50 г', price:250, image:'catalog-rosehips', herbs:'Сушёные плоды шиповника.'},
  {id:'fireweed', category:2, name:'Иван-чай с травами на выбор', size:'50 г', price:350, image:'catalog-fireweed', herbs:'Иван-чай и травы по Вашему вкусу.'},
  {id:'herbal-blend-50', category:2, name:'Травяной сбор', size:'50 г', price:250, image:'catalog-pouches', herbs:'Состав уточните у Евгении.'},
  {id:'herbal-blend-200', category:2, name:'Травяной сбор', size:'200 г', price:1000, image:'catalog-pouches', herbs:'Состав уточните у Евгении.'},
  {id:'special-blend-whole', category:2, name:'Сбор «Антипаразитарный»', size:'200 г, неперемолотый', price:1000, image:'catalog-pouches', herbs:'Название из прайс-листа. Состав уточните у Евгении.'},
  {id:'special-blend-ground-50', category:2, name:'Сбор «Антипаразитарный»', size:'50 г, перемолотый', price:260, image:'catalog-pouches', herbs:'Название из прайс-листа. Состав уточните у Евгении.'},
  {id:'special-blend-ground-200', category:2, name:'Сбор «Антипаразитарный»', size:'200 г, перемолотый', price:1400, image:'catalog-pouches', herbs:'Название из прайс-листа. Состав уточните у Евгении.'},
  {id:'roots-whole', category:3, name:'Корни', size:'50 г, неперемолотые', price:350, image:'catalog-roots', herbs:'Лопух, алтей, одуванчик, кровохлёбка и другие на выбор.'},
  {id:'roots-ground', category:3, name:'Корни', size:'50 г, перемолотые', price:400, image:'catalog-roots', herbs:'Лопух, алтей, одуванчик, кровохлёбка и другие на выбор.'},
  {id:'bark-whole', category:3, name:'Кора и чага', size:'50 г, неперемолотые', price:350, image:'catalog-bark', herbs:'Кора осины, кора дуба или чага.'},
  {id:'bark-ground', category:3, name:'Кора и чага', size:'50 г, перемолотые', price:400, image:'catalog-bark', herbs:'Кора осины, кора дуба или чага.'},
  {id:'tinctures', category:4, name:'Настойки', size:'500 мл', price:1500, image:'catalog-tincture', herbs:'Сирень, каштан, зелёные шишки сосны. Другие варианты уточните у Евгении.'},
  {id:'greens-100', category:4, name:'Витаминно-пряная смесь', size:'100 г', price:700, image:'catalog-greens', herbs:'Порошок из дикоросов, брокколи и пряных трав.'},
  {id:'greens-200', category:4, name:'Витаминно-пряная смесь', size:'200 г', price:1400, image:'catalog-greens', herbs:'Порошок из дикоросов, брокколи и пряных трав.'},
  {id:'hydrolates', category:4, name:'Гидролаты', size:'100 мл', price:500, image:'catalog-hydrolat', herbs:'Какое растение использовано, уточните у Евгении.'}
];
const categories = ['Вся лавка','Монотравы и ягоды','Чаи и сборы','Корни, кора и чага','Другая продукция'];
// Демонстрационное расписание.
const tours = [
  ['2027-06-19','19 июня','Первая тропа','Учимся узнавать луговые травы, обедаем в поле и составляем первый купаж.',2900],
  ['2027-07-17','17 июля','Время цветения','Знакомимся с мелиссой и душицей, обедаем на лугу и завариваем травы разными способами.',3200],
  ['2027-08-14','14 августа','Сохраняем лето','Собираем травы на прогулке, устраиваем полевой обед и учимся сушить и хранить купажи.',3200]
];
const calendar = [
  ['Май','Молодая зелень',[['Иван-чай','Молодые листья дают мягкий травянистый настой.'],['Мята','Добавляет прохладную ноту.']]],
  ['Июнь','Цветочное начало лета',[['Ромашка','Даёт мягкий цветочный аромат.'],['Липа','Добавляет настою медовую ноту.']]],
  ['Июль','Разнотравье в цвету',[['Душица','Даёт тёплый пряный аромат.'],['Иван-чай','После ферментации приобретает насыщенный вкус.'],['Зверобой','В дневнике отмечаем цветение и учимся узнавать растение на тропе.']]],
  ['Август','Пора пряных трав',[['Чабрец','Придаёт купажу тёплый пряный запах.'],['Душица','Хорошо сочетается с мягким вкусом иван-чая.']]],
  ['Сентябрь','Первые осенние купажи',[['Шиповник','Даёт фруктовую кислинку.'],['Лист смородины','Добавляет аромат ягодного сада.']]]
];
const questions = [
  ['Как проходит Ваш вечер?',['Хочется спокойно завершить день','Обычно с чашкой чая и книгой','Каждый раз по-разному']],
  ['Когда Вам чаще хочется сделать паузу?',['Ближе к вечеру','Днём, между делами','В выходные']],
  ['Какие вкусы Вам по душе?',['Мягкие','Ягодные','Цветочные','Терпкие']],
  ['Для какого случая ищете сбор?',['Для вечернего чаепития','Для дневной паузы','Для подарка','Хочу сначала обсудить с Евгенией']]
];
const $ = selector => document.querySelector(selector);
const price = amount => new Intl.NumberFormat('ru-RU').format(amount) + ' ₽';
const evgeniyaTelegram = "https://t.me/EvgeniaRubanova";
const modal = $('#modal');
const modalBody = $('#modal-body');
const title = $('#modal-title');
let cart = readCart();
let answers = [];
let lastFocus;
let noticeTimer;

// Корзина хранит только идентификаторы сборов и количество.
function readCart() {
  try {
    const saved = JSON.parse(localStorage.getItem('volga-cart') || '{}');
    return Object.fromEntries(products.filter(item => Number.isInteger(saved?.[item.id]) && saved[item.id] > 0).map(item => [item.id, Math.min(99, saved[item.id])]));
  } catch {
    return {};
  }
}
// Плавающая кнопка показывается, пока её место на экране находится внутри лавки.
const quickOrder = $('#quick-order');
const shopSection = $('#shop');
function updateQuickOrderVisibility() {
  const shop = shopSection.getBoundingClientRect();
  const withinShop = shop.top <= window.innerHeight - 70 && shop.bottom >= window.innerHeight - 16;
  quickOrder.hidden = Object.keys(cart).length === 0 || !withinShop;
}
window.addEventListener('scroll', updateQuickOrderVisibility, {passive:true});
window.addEventListener('resize', updateQuickOrderVisibility);
function updateCart() {
  try { localStorage.setItem('volga-cart', JSON.stringify(cart)); } catch {}
  const count = Object.values(cart).reduce((sum, value) => sum + value, 0);
  $('#cart-count').textContent = count;
  quickOrder.textContent = 'Перейти к заказу (' + count + ')';
  updateQuickOrderVisibility();
  $('.bag').setAttribute('aria-label', 'Корзина, товаров: ' + count);
}
function say(message) {
  $('#notice').textContent = message;
  clearTimeout(noticeTimer);
  noticeTimer = setTimeout(() => { $('#notice').textContent = ''; }, 2400);
}
function show(titleText, body, drawer = false) {
  title.textContent = titleText;
  modalBody.innerHTML = body;
  modal.classList.toggle('drawer', drawer);
  if (!modal.open) {
    lastFocus = document.activeElement;
    modal.showModal();
  }
  $('.close').focus();
}
$('.close').addEventListener('click', () => modal.close());
modal.addEventListener('click', event => { if (event.target === modal) {
  const box = modal.getBoundingClientRect();
  if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) modal.close();
}});
modal.addEventListener('close', () => lastFocus?.focus());

function showProducts(category = 0) {
  $('#filters').innerHTML = categories.map((name, index) => `<button data-filter="${index}" aria-pressed="${category === index}">${name}</button>`).join('');
  $('#products').innerHTML = products.filter(item => !category || item.category === category).map(item => `
    <article class="product"><div class="product-image"><img src="assets/${item.image}.jpg" alt="Иллюстрация: ${item.name}" loading="lazy"></div>
    <div class="product-copy"><h3>${item.name}</h3><p class="product-size">${item.size}</p><p>${item.herbs}</p>
    
    <div class="price-row"><strong>${price(item.price)}</strong><button class="button small" data-add="${item.id}" aria-label="В корзину: ${item.name}, ${item.size}">В корзину</button></div></div></article>`).join('');
}
function showCart(refresh = false) {
  const items = products.filter(item => cart[item.id]);
  const total = items.reduce((sum, item) => sum + item.price * cart[item.id], 0);
  const lines = items.map(item => `<div class="cart-line" data-line="${item.id}"><div><h3>${item.name}</h3><p>${item.size}</p><p data-line-price>${price(item.price * cart[item.id])}</p></div>
     <div class="quantity"><button data-change="-1" data-id="${item.id}" aria-label="Уменьшить количество: ${item.name}">−</button><span data-quantity>${cart[item.id]}</span><button data-change="1" data-id="${item.id}" aria-label="Увеличить количество: ${item.name}">+</button></div></div>`).join('');
  if (refresh && items.length) {
    modalBody.querySelectorAll('[data-line]').forEach(line => {
      const item = items.find(product => product.id === line.dataset.line);
      if (!item) {
        const hadFocus = line.contains(document.activeElement);
        line.remove();
        if (hadFocus) (modalBody.querySelector('[data-change]') || $('.close')).focus();
        return;
      }
      line.querySelector('[data-quantity]').textContent = cart[item.id];
      line.querySelector('[data-line-price]').textContent = price(item.price * cart[item.id]);
    });
    $('.total').textContent = 'Итого за сборы ' + price(total);
    updateOrderDraft(items);
    return;
  }
  show('Корзина', items.length ? `${lines}<p class="total" aria-live="polite">Итого за сборы ${price(total)}</p>
    <div class="dialog-form">
      <label>Сообщение для Евгении:<textarea id="order-draft" rows="7" readonly></textarea></label>
      <p>Кнопка откроет личный чат с Евгенией и подставит этот текст. В Telegram нажмите «Отправить». Евгения подтвердит наличие и итоговую стоимость.</p>
      <a id="order-telegram" class="button primary" href="${evgeniyaTelegram}" target="_blank" rel="noopener noreferrer">Отправить заказ в Telegram</a>
    </div>` : '<p>В корзине пока пусто.</p><p><a class="text-link" href="#shop" data-dismiss>Перейти в лавку</a></p>', true);
  if (items.length) updateOrderDraft(items);
}


// Корзина готовит черновик, который покупатель отправляет сам.
function updateOrderDraft(items) {
  const lines = items.map(item => `• ${item.name} (${item.size}) – ${cart[item.id]} шт.`);
  const message = [
    'Евгения, здравствуйте! Хочу заказать сборы из лавки «Русское поле».',
    '',
    ...lines,
    '',
    'Подскажите, пожалуйста, какие сборы есть в наличии, сколько они стоят и как их можно получить?'
  ].join('\n');
  $('#order-draft').value = message;
  $('#order-telegram').href = evgeniyaTelegram + '?text=' + encodeURIComponent(message);
}
// Квиз подбирает купаж для чаепития по ответам и вкусовым предпочтениям.
function showQuiz() {
  const step = answers.length;
  if (step < questions.length) {
    const [question, options] = questions[step];
    show('Подбор сбора', `<p>Вопрос ${step + 1} из 4</p><h3>${question}</h3><div class="quiz-options">${options.map((option, i) => `<button data-answer="${i}">${option}</button>`).join('')}</div>${step ? '<button class="text-link" data-back>Предыдущий вопрос</button>' : ''}`);
    modalBody.querySelector('[data-answer]').focus();
    return;
  }
  const [evening, pause, taste, goal] = answers;
  if (goal === 3) {
    show('Личная консультация', '<p>Начните с разговора о том, какие травы и вкусы Вам подходят.</p><div class="quiz-options"><button data-consult>Открыть форму консультации</button></div><button class="text-link" data-back>Предыдущий вопрос</button>');
    return;
  }
  const tasteOptions = ["fireweed", "rosehips", "flowering-herbs", "flowering-herbs"];
  const matched = products.find(item => item.id === tasteOptions[taste]);
  const occasionId = goal === 2 ? "flowering-herbs" : goal === 0 || evening === 0 || pause === 0 ? "fireweed" : "rosehips";
  const occasion = products.find(item => item.id === occasionId);
  const recommendations = [...new Set([matched, occasion])];
  show('Купажи для Вашего чаепития', `<p>Подобраны по вкусу и случаю.</p>${recommendations.map(item => `<div class="cart-line"><div><h3>${item.name}</h3><p>${item.size} · ${price(item.price)}</p></div><button class="button small" data-add="${item.id}">В корзину</button></div>`).join('')}<div class="quiz-options"><button data-cart>Открыть корзину</button><button data-consult>Обсудить подбор с Евгенией</button></div>`);
}
function enquiry(tour) {
  const booking = Number.isInteger(tour);
  show(booking ? 'Бронирование тура' : 'Личная консультация', `
    <p>${booking ? tours[tour][1] + ' 2027 · ' + tours[tour][2] : 'Расскажите о Ваших пожеланиях к сбору.'}</p>
    <form class="dialog-form" data-form="${booking ? 'booking' : 'consult'}">
      <label>Ваше имя<input name="name" autocomplete="name" required></label>
      <label>Электронная почта<input type="email" name="email" autocomplete="email" required></label>
      ${booking ? '<label>Количество мест<input type="number" name="places" min="1" max="8" value="1" required></label>' : '<label>Пожелания к сбору<textarea name="message" rows="3"></textarea></label>'}
      <p>Демонстрационная форма. Данные остаются в браузере.</p><button class="button primary">${booking ? 'Проверить бронирование' : 'Проверить заявку'}</button>
    </form>`);
}
function showMonth(index) {
  const [, heading, herbs] = calendar[index];
  $('#months').innerHTML = calendar.map(([name], i) => `<button data-month="${i}" aria-pressed="${i === index}">${name}</button>`).join('');
  $('#calendar').innerHTML = `<h3>${heading}</h3><ul>${herbs.map(([name, description]) => `<li><strong>${name}.</strong> ${description}</li>`).join('')}</ul>`;
}

document.addEventListener('click', event => {
  const trigger = event.target.closest('button, [data-dismiss]');
  if (!trigger) return;
  const data = trigger.dataset;
  if ('filter' in data) { showProducts(Number(data.filter)); $(`[data-filter="${data.filter}"]`).focus(); }
  if ('month' in data) { showMonth(Number(data.month)); $(`[data-month="${data.month}"]`).focus(); }
  if ('cart' in data) showCart();
  if ('quiz' in data) { answers = []; showQuiz(); }
  if ('answer' in data) { answers.push(Number(data.answer)); showQuiz(); }
  if ('back' in data) { answers.pop(); showQuiz(); }
  if ('consult' in data) enquiry();
  if ('tour' in data) enquiry(Number(data.tour));
  if ('dismiss' in data) modal.close();
  if ('add' in data) {
    cart[data.add] = Math.min(99, (cart[data.add] || 0) + 1);
    updateCart();
    if (modal.open) {
      trigger.textContent = 'Добавлено';
      setTimeout(() => { trigger.textContent = 'В корзину'; }, 1700);
    } else say('Сбор добавлен в корзину');
  }
  if ('change' in data) {
    cart[data.id] = Math.min(99, (cart[data.id] || 0) + Number(data.change));
    if (!cart[data.id]) delete cart[data.id];
    updateCart();
    showCart(true);
  }
});
modal.addEventListener('submit', event => {
  const kind = event.target.dataset.form;
  if (!kind) return;
  event.preventDefault();
  const headings = {booking:'Форма бронирования проверена', consult:'Форма консультации проверена'};
  show(headings[kind], '<p role="status">Поля заполнены. Данные не отправлены.</p><div class="quiz-options"><button data-dismiss>Вернуться на сайт</button></div>');
});

const menu = $('.menu-toggle');
const navigation = $('#navigation');
menu.addEventListener('click', () => menu.setAttribute('aria-expanded', navigation.classList.toggle('open')));
navigation.addEventListener('click', event => {
  if (event.target.closest('a')) { navigation.classList.remove('open'); menu.setAttribute('aria-expanded','false'); }
});
$('#tour-list').innerHTML = tours.map(([date, label, name, description, amount], i) => `<article class="tour"><time datetime="${date}">${label} 2027</time><h3>${name}</h3><p>${description}</p><div class="price-row"><strong>${price(amount)}</strong><button class="button outline" data-tour="${i}">Забронировать место</button></div></article>`).join('');
showProducts();
showMonth(0);
updateCart();

// Движение изображения объединяет позицию указателя и прокрутку в одном кадре.
const photo = $('.hero-photo');
const motion = matchMedia('(prefers-reduced-motion: reduce)');
let mouseX = 0;
let mouseY = 0;
let frame = 0;
function schedulePhoto() {
  if (frame || motion.matches) return;
  frame = requestAnimationFrame(() => {
    frame = 0;
    const scrollOffset = Math.min(window.scrollY * .025, 10);
    photo.style.setProperty('--photo-x', mouseX + 'px');
    photo.style.setProperty('--photo-y', mouseY + scrollOffset + 'px');
  });
}
$('.hero').addEventListener('pointermove', event => {
  if (event.pointerType !== 'mouse') return;
  mouseX = (event.clientX / innerWidth - .5) * 14;
  mouseY = (event.clientY / innerHeight - .5) * 10;
  schedulePhoto();
}, {passive:true});
$('.hero').addEventListener('pointerleave', () => { mouseX = 0; mouseY = 0; schedulePhoto(); });
window.addEventListener('scroll', schedulePhoto, {passive:true});

