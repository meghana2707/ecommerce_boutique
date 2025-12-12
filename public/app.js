let products = [];
let cart = [];

async function fetchProducts(){
  const res = await fetch('/api/products');
  products = await res.json();
  renderProducts();
}

function renderProducts(){
  const el = document.getElementById('products');
  el.innerHTML = '';
  products.forEach(p=>{
    const div = document.createElement('div');
    div.className = 'card';
    div.innerHTML = `
      <img src="${p.image || '/public/images/placeholder.png'}" alt="${p.title}">
      <h3>${p.title}</h3>
      <p>${p.description}</p>
      <p><strong>₹ ${p.price}</strong></p>
      <button onclick="addToCart(${p.id})">Add to cart</button>
    `;
    el.appendChild(div);
  });
}

function addToCart(id){
  const prod = products.find(p=>p.id===id);
  const item = cart.find(i=>i.product_id===id);
  if (item) item.quantity++;
  else cart.push({product_id:id,quantity:1,price:prod.price,title:prod.title});
  updateCartUI();
}

function updateCartUI(){
  document.getElementById('cart-count').innerText = 'Cart: ' + cart.reduce((s,i)=>s+i.quantity,0);
  const panel = document.getElementById('cart-panel');
  const items = document.getElementById('cart-items');
  items.innerHTML = cart.map(i=>`<div><strong>${i.title}</strong> x ${i.quantity} — ₹ ${i.price*i.quantity}</div>`).join('');
  panel.classList.remove('hidden');
}

document.getElementById('checkout-btn').addEventListener('click', async ()=>{
  const token = localStorage.getItem('token');
  if (!token){
    alert('Please register/login first via /public/admin.html (quick demo).');
    return;
  }
  const address = prompt('Enter shipping address');
  if (!address) return;
  const res = await fetch('/api/orders', {
    method:'POST',
    headers: { 'Content-Type':'application/json','Authorization':'Bearer '+token },
    body: JSON.stringify({ cart, address })
  });
  const data = await res.json();
  if (res.ok){
    alert('Order placed: ' + data.orderId);
    cart = [];
    updateCartUI();
  } else alert(data.message || 'Error');
});

fetchProducts();
