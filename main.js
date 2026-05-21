let form = document.querySelector(`.hero__form`);
let input = document.querySelector(`.hero__input`);
let walk = document.querySelector(`.hero__text-foot`);
let bike = document.querySelector(`.hero__text-bike`);
let car = document.querySelector(`.hero__text-car`);
let plane = document.querySelector(`.hero__text-plane`);
let reset = document.querySelector(`.hero__second-btn`);
form.addEventListener(`submit`, (item) => {
  item.preventDefault();
  let km = input.value;
  walk.textContent = `KM: ${km}` + `   ` + (km / 3).toFixed(1) + ` soat`;
  bike.textContent = `KM: ${km}` + `   ` + (km / 20).toFixed(1) + ` soat`;
  car.textContent = `KM: ${km}` + `   ` + (km / 70).toFixed(1) + ` soat`;
  plane.textContent = `KM: ${km}` + `   ` + (km / 800).toFixed(1) + ` soat`;
});
reset.addEventListener(`click`, () => {
  document.location.reload();
});