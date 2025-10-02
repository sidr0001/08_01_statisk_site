console.log("siden loaded...");
let categoryContainer = document.querySelector("#categoryContainer");
// categoryContainer.innerHTML = ".category_list_container";

getData("https://kea-alt-del.dk/t7/api/categories");
function getData(url) {
  fetch(url).then((res) => res.json().then((data) => showCategories(data)));
}

function showCategories(categories) {
  console.log("showCategories loaded....", categories);

  categories.forEach((category) => {
    console.log("loopet", category);

    categoryContainer.innerHTML += `
            <button onclick="location.href='produktliste.html?category=${category.category}'">${category.category}</button>
        `;
  });
}
