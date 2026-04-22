var heading = document.getElementById("heading");
heading.innerHTML="<h1>Product list</h1>"

async function getAllProducts(){
    const response =await fetch("https://fakestoreapi.com/products");
    console.log("Response:",response)
    const products=await response.json();
    console.log("Products:",products)

    var productCardListEl=document.getElementById("productCardContainer");
var productCards="";
for (var p of products){


 productCards=
  productCards+
 `
    <div class="product-card">
       <div class="product-image">
            <img src="${p.image}" alt="product">
        </div>
      <div class="product-info">
        <div class="title">${p.title}</div>
        <div class="product-price">${p.price}</div>
       </div>
    </div>
 `  ; 
}
productCardListEl.innerHTML=productCards;

}getAllProducts();
