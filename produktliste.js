console.log("siden loaded...");
const productlist = document.querySelector("#product_list");

const category = new URLSearchParams(window.location.search).get("category");
// console.log("id", id);

// filter
let allData;
document.querySelectorAll(".buttons button").forEach((btn) => {
  btn.addEventListener("click", filterKlik);
});

function filterKlik(evt) {
  showFiltered(evt.currentTarget.dataset.gender);
  // console.log("Filter Klik", evt.currentTarget.dataset.gender);
}
function showFiltered(filter) {
  if (filter === "All") {
    showProduct(allData);
  } else {
    const filteredProductsArr = allData.filter((products) => products.gender === filter);
    showProduct(filteredProductsArr);
  }
  console.log("showFiltered", filter);
  console.log(allData.filter((products) => products.gender === filter));
}
// filter slut

console.log("category", category);
getData(`https://kea-alt-del.dk/t7/api/products?category=${category}`);

// getData("https://kea-alt-del.dk/t7/api/products");
function getData(url) {
  fetch(url).then((res) =>
    res.json().then((data) => {
      allData = data;
      showProduct(data);
    })
  );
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
    <article class=" ${products.soldout === 1 ? "soldOut" : ""} ${products.discount ? "discount" : ""}">
                <div class="imageContainer">
                    <img src="https://kea-alt-del.dk/t7/images/webp/640/${products.id}.webp" alt="top">
                    <p>Sold Out</p>
                </div>
                <h2>${products.productdisplayname}</h2>
                <p>${products.brandname}</p>
                <p class="price">DKK ${products.price} ,-</p>
                <div class="discounted_container">
        <p>
          Now DKK <span>${products.price - (products.price * products.discount) / 100}</span>,-
        </p>
        <p>
          <span>${products.discount}</span> %
        </p>
      </div>
                <a href="produkt.html?id=${products.id}">Read More</a>
            </article>
            </section> `;
  });
}
