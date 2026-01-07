const themeBtn = document.querySelector("header > button");
const contentDiv = document.querySelector(".content");
const search = document.querySelector("form > input");

themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    themeBtn.querySelector("i").classList.remove("fa-moon");
    themeBtn.querySelector("i").classList.add("fa-sun");
    themeBtn.querySelector("span").textContent = "Light Mode";
  } else {
    themeBtn.querySelector("i").classList.remove("fa-sun");
    themeBtn.querySelector("i").classList.add("fa-moon");
    themeBtn.querySelector("span").textContent = "Dark Mode";
  }
});

let data;
let filtered;

async function fetchData() {
  const res = await fetch("./data.json");
  data = await res.json();
  filtered = data;
  render(filtered);
}

function render(f) {
  contentDiv.textContent = "";
  f.map((item) => {
    console.log(item);
    const itemDiv = document.createElement("div");
    itemDiv.className = "country";
    const img = document.createElement("img");
    img.src = item.flag;
    const name = document.createElement("h3");
    name.textContent = item.name;
    const pop = document.createElement("p");
    pop.textContent = `Population: ${item.population.toLocaleString()}`;
    const region = document.createElement("p");
    region.textContent = `Region: ${item.region}`;
    const capital = document.createElement("p");
    capital.textContent = `Population: ${item.capital}`;
    itemDiv.append(img, name, pop, region, capital);
    contentDiv.append(itemDiv);
  });
}

fetchData();

search.addEventListener("input", () => {
  const input = search.value;
  filtered = data.filter((item) => item.name.includes(input));
  console.log("filtered:",filtered)
  render(filtered);
});
