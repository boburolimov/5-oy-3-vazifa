const elCardTemp = document.getElementById("cardTemp");
const elParent = document.getElementById("parent");
const elLoader = document.getElementById("loader");
const eltrim = document.querySelector(".trim");

function init() {
  elLoader.classList.remove("hidden");
  fetch("https://json-api.uz/api/project/fn43/cars")
    .then((res) => {
      return res.json();
    })
    .then((res) => {
      ui(res.data);
    })
    .catch(() => {})
    .finally(() => {
      elLoader.classList.add("hidden");
    });
}
init();

function ui(cars) {
  elParent.innerText = "";
  cars.forEach((element) => {
    const clone = elCardTemp.cloneNode(true).content;
    const elTitle = (clone.querySelector("h2").innerText =
      "Name: " + element.name);
    const elDescription = (clone.querySelector(".trim").innerText =
      "Trim:" + element.trim);

    const elgeneration = (clone.querySelector(".generation").innerText =
      "generation: " + element.generation);

    const elyear = (clone.querySelector(".year").innerText =
      "year: " + element.year);

    const elcolorName = (clone.querySelector(".colorName").innerText =
      "colorName : " + element.colorName);

    const elcategory = (clone.querySelector(".category").innerText =
      "category : " + element.category);

    const eldoorCount = (clone.querySelector(".doorCount").innerText =
      "doorCount : " + element.doorCount);

    const elseatCount = (clone.querySelector(".seatCount").innerText =
      "seatCount : " + element.seatCount);

    const elmaxSpeed = (clone.querySelector(".maxSpeed").innerText =
      "maxSpeed : " + element.maxSpeed);

    const elacceleration = (clone.querySelector(".acceleration").innerText =
      "acceleration : " + element.acceleration);

    const elengine = (clone.querySelector(".engine").innerText =
      "engine : " + element.engine);

    const elhorsepower = (clone.querySelector(".horsepower").innerText =
      "horsepower : " + element.horsepower);

    const elfuelType = (clone.querySelector(".fuelType").innerText =
      "fuelType : " + element.fuelType);

    const elcountry = (clone.querySelector(".country").innerText =
      "country : " + element.country);

    const elDescriptionn = (clone.querySelector(".description").innerText =
      "description : " + element.description);

    const elid = (clone.querySelector(".id").innerText = "id : " + element.id);

    elParent.appendChild(clone);
  });
}
