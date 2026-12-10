/* قطمة: كل الـ JavaScript في ملف واحد. كل قسم بيشتغل بس لو عناصره موجودة في الصفحة. */
function $(id) { return document.getElementById(id); }
/* السلة: قراءة وحفظ وعدد */
function getBag() { return JSON.parse(localStorage.getItem('qatma_bag') || '[]'); }
function saveBag(bag) { localStorage.setItem('qatma_bag', JSON.stringify(bag)); }
function bagCount() { var bag = getBag(), n = 0; for (var i = 0; i < bag.length; i++) { n = n + bag[i].qty; } return n; }
/* القائمة على الموبايل + عداد السلة (في كل الصفحات) */
if ($('mobileMenuBtn')) { $('mobileMenuBtn').addEventListener('click', function () { $('mainNav').classList.toggle('open'); }); }
if ($('headerCartCount')) { $('headerCartCount').textContent = bagCount(); }
/* صفحة الحجز: أقل تاريخ + إرسال الحجز على واتساب */
if ($('reservationForm')) {
  function setMinDate() { $('reservationDate').min = new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10); }
  setMinDate();
  $('reservationForm').addEventListener('submit', function (event) {
    event.preventDefault(); var data = new FormData(event.target);
    var message = 'حجز طاولة في قطمة\nالاسم: ' + data.get('name') + '\nالموبايل: ' + data.get('phone') + '\nالتاريخ: ' + data.get('date') + '\nالوقت: ' + data.get('time') + '\nعدد الأفراد: ' + data.get('guests');
    window.open('https://wa.me/201000000000?text=' + encodeURIComponent(message), '_blank');
    $('reservationFeedback').textContent = 'شكرًا يا ' + data.get('name') + '! حجزك جاهز تبعته على واتساب.'; event.target.reset(); setMinDate();
  });
}
/* صفحة الشكاوى: فورم الشكوى + التقييم بالنجوم */
if ($('complaintForm')) {
  var rating = 0, stars = document.querySelectorAll('[data-rating]');
  for (var s = 0; s < stars.length; s++) {
    stars[s].addEventListener('click', function () { rating = Number(this.dataset.rating);
      for (var j = 0; j < stars.length; j++) { stars[j].classList.toggle('selected', Number(stars[j].dataset.rating) <= rating); }
      $('ratingHint').textContent = 'اخترت ' + rating + ' من ٥ نجوم.'; $('ratingFeedback').textContent = '';
    });
  }
  $('submitRating').addEventListener('click', function () { $('ratingFeedback').textContent = rating === 0 ? 'اختار عدد النجوم الأول.' : 'شكرًا على تقييمك!'; });
  $('complaintForm').addEventListener('submit', function (event) {
    event.preventDefault(); $('complaintFeedback').textContent = 'وصلتنا رسالتك، شكرًا إنك قلت لنا. (الفورم تجريبي ومش بيتبعت لسيرفر)'; event.target.reset();
  });
}
/* صفحة المنيو: الكتاب صفحتين صفحتين */
if ($('pageRight')) {
  var menuPages = [], pageIndex = 0; for (var p = 1; p <= 8; p++) { menuPages.push('https://hffcccbugv-arch.github.io/qatma/menu-pages/menu-' + p + '.jpg'); }
  function showPages() {
    $('pageRight').src = menuPages[pageIndex]; $('pageLeft').src = menuPages[pageIndex + 1];
    $('pageNumber').textContent = 'صفحة ' + (pageIndex + 1) + ' - ' + (pageIndex + 2) + ' من ' + menuPages.length; if (pageIndex + 2 < menuPages.length) { new Image().src = menuPages[pageIndex + 2]; new Image().src = menuPages[pageIndex + 3]; }
  }
  function nextPage() { if (pageIndex + 2 < menuPages.length) { pageIndex = pageIndex + 2; showPages(); } }
  function prevPage() { if (pageIndex - 2 >= 0) { pageIndex = pageIndex - 2; showPages(); } }
  showPages();
}
/* صفحة الأوردر: بيانات الأصناف */
var PRODUCTS = [
  {id:1, name:'صينية الشيش', cat:'oriental', price:650, tag:'صواني شرقي', desc:'صينية الشيش على الطريقة الشرقية.'}, {id:2, name:'صينية الشواية', cat:'oriental', price:1200, tag:'صواني شرقي', desc:'تشكيلة مشويات مع الإضافات.'},
  {id:3, name:'شوربة لسان عصفور', cat:'soups', price:35, tag:'الشوربات', desc:'شوربة لسان عصفور.'}, {id:4, name:'شوربة فراخ بالكريمة', cat:'soups', price:140, tag:'الشوربات', desc:'شوربة فراخ بالكريمة.'},
  {id:5, name:'فتة شاورما فراخ', cat:'fattah', price:140, tag:'فتة', desc:'فتة شاورما فراخ.'}, {id:6, name:'فتة شاورما لحم', cat:'fattah', price:165, tag:'فتة', desc:'فتة شاورما لحم.'},
  {id:7, name:'محشي مشكل', cat:'mahshi', price:65, tag:'المحاشي', desc:'سعر يبدأ من 65 جنيه.'}, {id:8, name:'محشي ورق عنب', cat:'mahshi', price:85, tag:'المحاشي', desc:'سعر يبدأ من 85 جنيه.'},
  {id:9, name:'ممبار', cat:'mahshi', price:200, tag:'المحاشي', desc:'ممبار.'}, {id:10, name:'مكرونة بشاميل', cat:'pasta', price:170, tag:'المكرونات', desc:'مكرونة بشاميل.'},
  {id:11, name:'نيجرسكو', cat:'pasta', price:190, tag:'المكرونات', desc:'نيجرسكو.'}, {id:12, name:'فراخ ألفريدو', cat:'pasta', price:190, tag:'المكرونات', desc:'فراخ ألفريدو.'},
  {id:13, name:'أرز', cat:'appetizers', price:35, tag:'المقبلات', desc:'أرز.'}, {id:14, name:'سمبوسة جبنة', cat:'appetizers', price:75, tag:'المقبلات', desc:'سمبوسة جبنة.'},
  {id:15, name:'حواوشي', cat:'appetizers', price:140, tag:'المقبلات', desc:'حواوشي.'}, {id:16, name:'سلطة بلدي', cat:'appetizers', price:35, tag:'المقبلات', desc:'طماطم وخيار وبصل وبقدونس.', img:'https://hffcccbugv-arch.github.io/qatma/images/salad.jpg', pop:true},
  {id:17, name:'حمص بالطحينة', cat:'appetizers', price:30, tag:'المقبلات', desc:'حمص طازة بالطحينة وزيت الزيتون.', img:'https://hffcccbugv-arch.github.io/qatma/images/hummus.jpg', pop:true}, {id:18, name:'طاجن بطاطس سادة', cat:'casseroles', price:45, tag:'الطواجن', desc:'طاجن بطاطس سادة.'},
  {id:19, name:'طاجن ملوخية', cat:'casseroles', price:50, tag:'الطواجن', desc:'طاجن ملوخية.'}, {id:20, name:'طاجن بامية سادة', cat:'casseroles', price:50, tag:'الطواجن', desc:'طاجن بامية سادة.'},
  {id:21, name:'اسكليت فراخ', cat:'skillet', price:210, tag:'اسكليت', desc:'اسكليت فراخ.'}, {id:22, name:'اسكليت كبدة', cat:'skillet', price:260, tag:'اسكليت', desc:'اسكليت كبدة.'},
  {id:23, name:'شيش طاووق', cat:'grills', price:145, tag:'المشويات', desc:'السعر للربع كيلو؛ نصف كيلو 265، كيلو 520.', img:'https://hffcccbugv-arch.github.io/qatma/images/shish.jpg', pop:true}, {id:24, name:'كفتة', cat:'grills', price:255, tag:'المشويات', desc:'السعر للربع كيلو؛ نصف كيلو 500، كيلو 990.', img:'https://hffcccbugv-arch.github.io/qatma/images/kebab.jpg', pop:true},
  {id:25, name:'ريش ضاني', cat:'grills', price:320, tag:'المشويات', desc:'السعر للربع كيلو؛ كيلو 1200.'}, {id:26, name:'فراخ تكا', cat:'grills', price:105, tag:'المشويات', desc:'السعر للربع كيلو؛ نصف كيلو 210، كيلو 410.', img:'https://hffcccbugv-arch.github.io/qatma/images/chicken.jpg', pop:true},
  {id:27, name:'شاورما فراخ', cat:'shawarma', price:80, tag:'الشاورما', desc:'صاج شاورما فراخ.', img:'https://hffcccbugv-arch.github.io/qatma/images/shawarma.jpg', pop:true}, {id:28, name:'شاورما لحم', cat:'shawarma', price:100, tag:'الشاورما', desc:'صاج شاورما لحم.', img:'https://hffcccbugv-arch.github.io/qatma/images/shawarma.jpg'},
  {id:29, name:'بوول شاورما فراخ', cat:'shawarma', price:265, tag:'الشاورما', desc:'طبق شاورما فراخ.'}, {id:30, name:'سندوتش شيش', cat:'sandwiches', price:110, tag:'السندوتشات', desc:'سندوتش شيش.'},
  {id:31, name:'سندوتش كفتة', cat:'sandwiches', price:110, tag:'السندوتشات', desc:'سندوتش كفتة.'}, {id:32, name:'سندوتش بطاطس', cat:'sandwiches', price:45, tag:'السندوتشات', desc:'سندوتش بطاطس.'},
  {id:33, name:'عربي دبل فراخ', cat:'arabi', price:200, tag:'عربي', desc:'عربي دبل فراخ.'}, {id:34, name:'كلاسيك تشيكن برجر', cat:'burgers', price:160, tag:'البرجر', desc:'برجر فراخ كلاسيك.'},
  {id:35, name:'إكستريم بيف برجر', cat:'burgers', price:230, tag:'البرجر', desc:'برجر لحم إكستريم.'}, {id:36, name:'كريسبي 3 قطع', cat:'crispy', price:195, tag:'الكريسبي', desc:'3 قطع كريسبي مع البطاطس والإضافات.'},
  {id:37, name:'بطاطس فريز', cat:'fries', price:35, tag:'البطاطس', desc:'بطاطس فريز.'}, {id:38, name:'براوني شوكولاتة', cat:'desserts', price:105, tag:'الحلويات', desc:'براوني شوكولاتة طري من جوه.'},
  {id:39, name:'تشيز كيك توت', cat:'desserts', price:125, tag:'الحلويات', desc:'تشيز كيك كريمي بصوص التوت.'}, {id:40, name:'آيس كوفي', cat:'icedcoffee', price:75, tag:'الآيس كوفي', desc:'قهوة باردة مع تلج.'}
];
var CATEGORIES = ('oriental|الصواني الشرقية,soups|الشوربات,fattah|الفتة,mahshi|المحاشي,pasta|المكرونات,appetizers|المقبلات والإضافات,' +
  'casseroles|الطواجن,skillet|الإسكليت,grills|المشويات,shawarma|الشاورما,sandwiches|السندوتشات,arabi|العربي,burgers|البرجر,' +
  'crispy|الكريسبي,fries|البطاطس,desserts|الحلويات,icedcoffee|الآيس كوفي').split(',').map(function (item) { return item.split('|'); });
var DELIVERY_FEE = 35, activeCategory = 'popular';
/* صفحة الأوردر: حسابات السلة */
function money(value) { return value.toLocaleString('en-EG') + ' ج.م'; }
function findProduct(id) { for (var i = 0; i < PRODUCTS.length; i++) { if (PRODUCTS[i].id === id) { return PRODUCTS[i]; } } return null; }
function quantityOf(id) { var bag = getBag(); for (var i = 0; i < bag.length; i++) { if (bag[i].id === id) { return bag[i].qty; } } return 0; }
function subtotal() { var bag = getBag(), total = 0; for (var i = 0; i < bag.length; i++) { total = total + findProduct(bag[i].id).price * bag[i].qty; } return total; }
function refresh(bag) { saveBag(bag); renderProducts(); renderBag(); }
/* صفحة الأوردر: كروت الأصناف والتصنيفات */
function productCard(product) {
  var photo = product.img ? '<div class="product-photo" style="background-image:url(' + product.img + ')"><span class="product-label">' + product.tag + '</span></div>'
    : '<div class="product-text-banner"><span class="product-label">' + product.tag + '</span><span class="product-monogram">ق</span></div>';
  return '<article class="delivery-card">' + photo + '<div class="product-details"><div class="product-title-line"><h3>' + product.name +
    '</h3><span class="product-price">' + money(product.price) + '</span></div><p>' + product.desc + '</p><div class="product-actions"><div class="quantity-stepper">' +
    '<button type="button" onclick="changeQty(' + product.id + ', -1)">−</button><span>' + quantityOf(product.id) + '</span>' +
    '<button type="button" onclick="changeQty(' + product.id + ', 1)">+</button></div>' +
    '<button class="add-cart-btn" type="button" onclick="addItem(' + product.id + ')">أضف إلى السلة +</button></div></div></article>';
}
function renderTabs() {
  var html = '<button type="button" class="' + (activeCategory === 'popular' ? 'active' : '') + '" onclick="setCategory(\'popular\')">الأكثر طلبًا</button>' +
    '<button type="button" class="' + (activeCategory === 'all' ? 'active' : '') + '" onclick="setCategory(\'all\')">كل الأصناف</button>';
  for (var i = 0; i < CATEGORIES.length; i++) { html += '<button type="button" class="' + (activeCategory === CATEGORIES[i][0] ? 'active' : '') + '" onclick="setCategory(\'' + CATEGORIES[i][0] + '\')">' + CATEGORIES[i][1] + '</button>'; }
  $('categoryTabs').innerHTML = html;
}
function renderProducts() {
  var html = '';
  for (var i = 0; i < PRODUCTS.length; i++) { var product = PRODUCTS[i]; if ((activeCategory === 'popular' && product.pop) || activeCategory === 'all' || product.cat === activeCategory) { html += productCard(product); } }
  $('deliveryGrid').innerHTML = html || '<div class="empty-category">لا توجد أصناف في هذا التصنيف.</div>';
  renderTabs();
}
function setCategory(category) { activeCategory = category; renderProducts(); }
/* صفحة الأوردر: زيادة ونقص الكمية */
function changeQty(id, delta) {
  var bag = getBag(), found = false;
  for (var i = 0; i < bag.length; i++) { if (bag[i].id === id) { bag[i].qty = bag[i].qty + delta; found = true; if (bag[i].qty <= 0) { bag.splice(i, 1); } break; } }
  if (!found && delta > 0) { bag.push({ id: id, qty: 1 }); } refresh(bag);
}
function addItem(id) {
  var bag = getBag(), found = false;
  for (var i = 0; i < bag.length; i++) { if (bag[i].id === id) { bag[i].qty = bag[i].qty + 1; found = true; } }
  if (!found) { bag.push({ id: id, qty: 1 }); } refresh(bag); showToast('اتضاف للسلة.');
}
/* صفحة الأوردر: رسم السلة والدرج */
function renderBag() {
  var bag = getBag(), count = bagCount(), sub = subtotal(), fee = count ? DELIVERY_FEE : 0;
  $('headerCartCount').textContent = count; $('drawerCount').textContent = count + ' صنف';
  $('subtotal').textContent = money(sub); $('deliveryFee').textContent = money(fee); $('grandTotal').textContent = money(sub + fee);
  $('checkoutSubtotal').textContent = money(sub); $('checkoutDelivery').textContent = money(fee); $('checkoutGrandTotal').textContent = money(sub + fee);
  if (bag.length === 0) { $('cartItems').innerHTML = '<div class="empty-bag"><span>♡</span><b>السلة فاضية.</b><small>ضيف حاجة حلوة من المنيو.</small></div>'; return; }
  var html = '';
  for (var i = 0; i < bag.length; i++) { var product = findProduct(bag[i].id);
    html += '<div class="cart-line"><div><h4>' + product.name + '</h4><small>' + money(product.price) + ' للواحد · ' + money(product.price * bag[i].qty) +
      '</small></div><div class="cart-line-right"><div class="quantity-stepper"><button type="button" onclick="changeQty(' + product.id + ', -1)">−</button><span>' +
      bag[i].qty + '</span><button type="button" onclick="changeQty(' + product.id + ', 1)">+</button></div></div></div>';
  }
  $('cartItems').innerHTML = html;
}
function openCart() { $('cartDrawer').classList.add('open'); $('drawerShade').classList.add('show'); }
function closeCart() { $('cartDrawer').classList.remove('open'); $('drawerShade').classList.remove('show'); }
function showToast(message) { $('toast').textContent = message; $('toast').classList.add('show'); setTimeout(function () { $('toast').classList.remove('show'); }, 2100); }
/* صفحة الأوردر: أزرار السلة وفورم الدفع */
if ($('deliveryGrid')) {
  $('openCart').addEventListener('click', openCart); $('closeCart').addEventListener('click', closeCart); $('drawerShade').addEventListener('click', closeCart);
  $('goCheckout').addEventListener('click', function () {
    if (bagCount() === 0) { showToast('السلة فاضية، اختار طبق الأول.'); return; }
    closeCart(); $('checkoutShade').classList.add('show');
  });
  $('closeCheckout').addEventListener('click', function () { $('checkoutShade').classList.remove('show'); });
  $('checkoutForm').addEventListener('submit', function (event) {
    event.preventDefault(); var data = new FormData(event.target), bag = getBag();
    var message = 'أوردر جديد من موقع قطمة\n----------------\n';
    for (var i = 0; i < bag.length; i++) { var product = findProduct(bag[i].id); message += '• ' + product.name + ' × ' + bag[i].qty + ' = ' + money(product.price * bag[i].qty) + '\n'; }
    message += '----------------\nالمجموع: ' + money(subtotal()) + '\nالتوصيل: ' + money(DELIVERY_FEE) + '\nالإجمالي: ' + money(subtotal() + DELIVERY_FEE) +
      '\nالاسم: ' + data.get('name') + '\nالموبايل: ' + data.get('phone') + '\nالعنوان: ' + data.get('address') + '\n';
    if (data.get('notes')) { message += 'ملاحظات: ' + data.get('notes') + '\n'; } window.open('https://wa.me/201000000000?text=' + encodeURIComponent(message), '_blank');
    $('checkoutFeedback').innerHTML = '<b>شكرًا يا ' + data.get('name') + '!</b><br>طلبك جاهز تبعته على واتساب.';
    saveBag([]); renderProducts(); renderBag(); event.target.reset();
  });
  renderProducts(); renderBag();
}
