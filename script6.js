const products=[

{
name:"Wireless Headphones",
category:"Electronics",
price:1999,
image:"https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"
},

{
name:"Running Shoes",
category:"Shoes",
price:2499,
image:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500"
},

{
name:"Smart Watch",
category:"Electronics",
price:3499,
image:"https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500"
},

{
name:"Leather Handbag",
category:"Accessories",
price:1799,
image:"https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500"
},

{
name:"Men T-Shirt",
category:"Fashion",
price:899,
image:"https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500"
},

{
name:"Women's Jacket",
category:"Fashion",
price:1999,
image:"https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=500"
},

{
name:"Sneakers",
category:"Shoes",
price:2999,
image:"https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500"
},

{
name:"Sunglasses",
category:"Accessories",
price:1299,
image:"https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500"
}

];

const container=document.getElementById("product-container");
const search=document.getElementById("search");
const buttons=document.querySelectorAll(".filters button");

let cart=0;

function displayProducts(items){

container.innerHTML="";

items.forEach(product=>{

container.innerHTML+=`

<div class="card">

<img src="${product.image}" alt="">

<div class="details">

<h3>${product.name}</h3>

<p class="category">${product.category}</p>

<p class="price">₹${product.price}</p>

<button class="buy">Add to Cart</button>

</div>

</div>

`;

});

addCartFunction();

}

displayProducts(products);

buttons.forEach(button=>{

button.onclick=()=>{

document.querySelector(".active").classList.remove("active");
button.classList.add("active");

const category=button.dataset.category;

if(category==="All"){
displayProducts(products);
}
else{

const filtered=products.filter(item=>item.category===category);

displayProducts(filtered);

}

}

});

search.addEventListener("keyup",()=>{

const value=search.value.toLowerCase();

const filtered=products.filter(product=>

product.name.toLowerCase().includes(value)

);

displayProducts(filtered);

});

function addCartFunction(){

const buyButtons=document.querySelectorAll(".buy");

buyButtons.forEach(button=>{

button.onclick=()=>{

cart++;

document.getElementById("cart-count").innerText=cart;

button.innerHTML="Added ✓";

button.style.background="green";

setTimeout(()=>{

button.innerHTML="Add to Cart";
button.style.background="#2563eb";

},1000);

}

});

}