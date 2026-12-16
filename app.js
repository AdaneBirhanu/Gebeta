// GebetaGo frontend interactions. Data is stored only in this browser for this demo.
const data = window.FOOD_DATA;
const money = value => `${Number(value).toLocaleString()} ETB`;
const getCart = () => JSON.parse(localStorage.getItem("foodexpress-cart") || "[]");
const saveCart = cart => { localStorage.setItem("foodexpress-cart", JSON.stringify(cart)); updateCartCount(); };
function updateCartCount(){ const el=document.getElementById("cart-count"); if(el) el.textContent=getCart().reduce((sum,item)=>sum+item.qty,0); }
function toast(message){ const el=document.getElementById("toast"); if(!el)return; el.textContent=message; el.classList.add("show"); setTimeout(()=>el.classList.remove("show"),2400); }
function restaurantCard(r){return `<article class="restaurant-card"><a class="restaurant-image" href="menu.html?id=${encodeURIComponent(r.id)}"><img src="${r.image}" alt="${r.name}" loading="lazy"><span class="image-tag">${r.category}</span></a><div class="restaurant-info"><div class="restaurant-title"><h3>${r.name}</h3><span>★ ${r.rating}</span></div><p>${r.description}</p><div class="restaurant-meta"><span>◷ ${r.time}</span><span>Delivery ${money(r.fee)}</span></div><a class="card-arrow" href="menu.html?id=${encodeURIComponent(r.id)}">View menu <b>→</b></a></div></article>`;}
function foodCard(item){return `<article class="food-card"><img src="${item.image}" alt="${item.name}" loading="lazy"><div class="food-info"><h3>${item.name}</h3><p>${item.description}</p><div class="food-bottom"><strong>${money(item.price)}</strong><button class="add-button" data-add="${item.id}" aria-label="Add ${item.name} to cart">+</button></div></div></article>`;}
function addToCart(id){const item=data.menu.find(x=>x.id===id);if(!item)return;let cart=getCart();const existing=cart.find(x=>x.id===id);if(existing)existing.qty++;else cart.push({...item,qty:1});saveCart(cart);toast(`${item.name} added to your basket`);}
function renderCart(){const list=document.getElementById("cart-items"),summary=document.getElementById("cart-summary");if(!list||!summary)return;const cart=getCart();if(!cart.length){list.innerHTML='<div class="empty-state"><span>🛍️</span><h2>Your basket is empty.</h2><p>Find something delicious to get started.</p><a class="button button-primary" href="restaurants.html">Explore restaurants</a></div>';summary.innerHTML='<h3>Order summary</h3><p class="muted">Your order total will appear here.</p>';return;}list.innerHTML=cart.map(item=>`<article class="cart-row"><img src="${item.image}" alt=""><div class="cart-row-info"><h3>${item.name}</h3><small>${money(item.price)} each</small><button class="remove-link" data-remove="${item.id}">Remove</button></div><div class="quantity"><button data-qty="${item.id}" data-change="-1">−</button><strong>${item.qty}</strong><button data-qty="${item.id}" data-change="1">+</button></div><strong>${money(item.price*item.qty)}</strong></article>`).join("");const subtotal=cart.reduce((s,x)=>s+x.price*x.qty,0);const delivery=data.restaurants.find(r=>r.id===cart[0].restaurantId).fee;summary.innerHTML=`<h3>Order summary</h3><div class="summary-line"><span>Subtotal</span><strong>${money(subtotal)}</strong></div><div class="summary-line"><span>Estimated delivery</span><strong>${money(delivery)}</strong></div><div class="summary-line total-line"><span>Total</span><strong>${money(subtotal+delivery)}</strong></div><label class="checkout-label">Delivery address<input class="input" id="delivery-address" placeholder="Enter your delivery address"></label><button class="button button-primary full-width" id="place-order">Continue to checkout →</button><small class="muted">Demo checkout only. No payment will be collected.</small>`;}
function renderMenu(){const params=new URLSearchParams(location.search),id=params.get("id")||data.restaurants[0].id;const r=data.restaurants.find(x=>x.id===id)||data.restaurants[0];const head=document.getElementById("menu-restaurant"),items=document.getElementById("menu-items");if(!head||!items)return;head.innerHTML=`<img src="${r.image}" alt="${r.name}"><div><span class="eyebrow">${r.category.toUpperCase()} · ★ ${r.rating}</span><h1>${r.name}</h1><p>${r.description}</p><span class="muted">◷ ${r.time} · Delivery ${money(r.fee)}</span></div>`;items.innerHTML=data.menu.filter(x=>x.restaurantId===r.id).map(foodCard).join("");}
function renderRestaurants(){const list=document.getElementById("restaurant-list");if(!list)return;const search=document.getElementById("restaurant-search"),filter=document.getElementById("category-filter");const params=new URLSearchParams(location.search);if(params.get("category"))filter.value=params.get("category");const draw=()=>{const q=search.value.toLowerCase(),cat=filter.value;const found=data.restaurants.filter(r=>(!cat||r.category===cat)&&(`${r.name} ${r.category} ${r.description}`).toLowerCase().includes(q));list.innerHTML=found.length?found.map(restaurantCard).join(""):'<div class="empty-state"><h2>No restaurants found.</h2><p>Try another search or category.</p></div>';};search.addEventListener("input",draw);filter.addEventListener("change",draw);draw();}
document.addEventListener("click",e=>{const add=e.target.closest("[data-add]");if(add)addToCart(add.dataset.add);const remove=e.target.closest("[data-remove]");if(remove){saveCart(getCart().filter(x=>x.id!==remove.dataset.remove));renderCart();}const qty=e.target.closest("[data-qty]");if(qty){let cart=getCart(),item=cart.find(x=>x.id===qty.dataset.qty);if(item)item.qty+=Number(qty.dataset.change);saveCart(cart.filter(x=>x.qty>0));renderCart();}if(e.target.closest("#place-order")){const address=document.getElementById("delivery-address");if(!address.value.trim()){toast("Please enter a delivery address");address.focus();return;}toast("Demo order placed! Backend checkout comes in a later phase.");localStorage.removeItem("foodexpress-cart");updateCartCount();renderCart();setTimeout(()=>location.href="tracking.html",1200);}if(e.target.closest(".approve-demo")){e.target.textContent="Approved";e.target.disabled=true;e.target.classList.add("approved");toast("Demo application approved");}if(e.target.closest("#add-menu-demo"))toast("Menu editing will be added in a later phase.");});
document.addEventListener("DOMContentLoaded",()=>{updateCartCount();const featured=document.getElementById("featured-restaurants");if(featured)featured.innerHTML=data.restaurants.filter(r=>r.featured).map(restaurantCard).join("");renderRestaurants();renderMenu();renderCart();const toggle=document.querySelector(".menu-toggle"),nav=document.querySelector(".main-nav");if(toggle&&nav)toggle.addEventListener("click",()=>{const open=nav.classList.toggle("nav-open");toggle.setAttribute("aria-expanded",String(open));});setupAccounts();});

// Demo accounts. Staff accounts are created by the company office, not by registration.
const STAFF = [
  {email:"owner@gebetago.com", password:"owner123", role:"owner"},
  {email:"delivery@gebetago.com", password:"delivery123", role:"delivery"},
  {email:"admin@gebetago.com", password:"admin123", role:"admin"}
];
const HOME = {customer:"index.html", owner:"owner.html", delivery:"delivery.html", admin:"admin.html"};
const getCustomers = () => JSON.parse(localStorage.getItem("gebetago-customers") || "[]");

function setupAccounts(){
  const login=document.getElementById("login-form"), register=document.getElementById("register-form");
  if(login) login.addEventListener("submit", e=>{
    e.preventDefault();
    const email=login.querySelector('[type="email"]').value.trim().toLowerCase();
    const password=login.querySelector('[type="password"]').value;
    const user=[...STAFF, ...getCustomers()].find(u=>u.email===email && u.password===password);
    if(!user){ toast("Wrong email or password"); return; }
    sessionStorage.setItem("gebetago-role", user.role);
    location.href=HOME[user.role];
  });
  if(register) register.addEventListener("submit", e=>{
    e.preventDefault();
    const email=register.querySelector('[type="email"]').value.trim().toLowerCase();
    const password=register.querySelector('[type="password"]').value;
    const customers=getCustomers();
    if([...STAFF, ...customers].some(u=>u.email===email)){ toast("This email already has an account"); return; }
    customers.push({email, password, role:"customer"});
    localStorage.setItem("gebetago-customers", JSON.stringify(customers));
    toast("Account created. Please sign in.");
    setTimeout(()=>location.href="login.html", 1200);
  });
  const signOut=document.getElementById("sign-out");
  if(signOut) signOut.addEventListener("click", ()=>sessionStorage.removeItem("gebetago-role"));
}

// Tell partners they must be approved by the company office before signing in.
document.addEventListener("DOMContentLoaded",()=>{
  const form=document.getElementById("login-form"), role=new URLSearchParams(location.search).get("role");
  const names={owner:"restaurant owners", delivery:"delivery persons", admin:"admins"};
  if(!form || !Object.hasOwn(names, role)) return;
  form.insertAdjacentHTML("beforebegin", `<p class="form-note"><strong>For ${names[role]}:</strong> sign in only after you have met the requirements and been approved at the company office. You will receive your account there.</p>`);
});
