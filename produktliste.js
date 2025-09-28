console.log("siden loaded...");
const productlist = document.querySelector("#product_list");

getData("https://kea-alt-del.dk/t7/api/products");
function getData(url) {
  fetch(url).then((res) => res.json().then((data) => showProduct(data)));
}

function showProduct(products) {
  console.log("products", products);
  productlist.innerHTML = "";
  products.forEach((products) => {
    console.log(products.brandname);
    // let soldOutClass = "";
    // if (cars.soldout) {
    //   soldOutClass = "soldOut";
    // }

    productlist.innerHTML += `
    <section class="product_list_container">
    <article class=" ${products.soldout === 1 ? "soldOut" : ""}">
                <div class="imageContainer">
                    <img src="https://kea-alt-del.dk/t7/images/webp/640/${products.id}.webp" alt="top">
                    <p>Sold Out</p>
                </div>
                <h2>${products.productdisplayname}</h2>
                <p>${products.brandname}</p>
                <p>DKK ${products.price} ,-</p>
                <a href="produkt.html">Read More</a>
            </article>
            </section> `;
  });
}
