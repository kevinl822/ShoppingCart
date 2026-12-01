//Instead of pushing prices into a list, push the actual pokemon **DONE
//maybe try to add stocks, mutliples, and coupon codes
//Define the pokemon and cart array//

cart = []

pokemon = [
    {name: "Arbok", ogRegion:"Kanto", dexNum:24, price:5500, img:"0024Arbok.png"},
    {name: "Pikachu", ogRegion:"Kanto", dexNum:25, price:100000, img:"0025Pikachu.png"},
    {name: "Nidorino", ogRegion:"Kanto", dexNum:33, price:4500, img:"0033Nidorino.png"},
    {name: "Meowth", ogRegion:"Kanto", dexNum:52, price:2000, img:"0052Meowth.png"},
    {name: "Arcanine", ogRegion:"Kanto", dexNum:59, price:8000, img:"0059Arcanine.png"},
    {name: "Cubone", ogRegion:"Kanto", dexNum:104, price:4000, img:"0104Cubone.png"},
    {name: "Eevee", ogRegion:"Kanto", dexNum:133, price:1500, img:"0133Eevee.png"},
    {name: "Porygon", ogRegion:"Kanto", dexNum:137, price:9000, img:"0137Porygon.png"},
    {name: "Kabuto", ogRegion:"Kanto", dexNum:140, price:6000, img:"0140Kabuto.png"},
    {name: "Dratini", ogRegion:"Kanto", dexNum:147, price:7500, img:"0147Dratini.png"},
    {name: "Furret", ogRegion:"Johto", dexNum:162, price:5500, img:"0162Furret.png"},
    {name: "Crobat", ogRegion:"Johto", dexNum:169, price:6000, img:"0169Crobat.png"},
    {name: "Lanturn", ogRegion:"Johto", dexNum:171, price:4500, img:"0171Lanturn.png"},
    {name: "Politoed", ogRegion:"Johto", dexNum:186, price:5000, img:"0186Politoed.png"},
    {name: "Hoppip", ogRegion:"Johto", dexNum:187, price:2000, img:"0187Hoppip.png"},
    {name: "Espeon", ogRegion:"Johto", dexNum:196, price:4500, img:"0196Espeon.png"},
    {name: "Umbreon", ogRegion:"Johto", dexNum:197, price:4500, img:"0197Umbreon.png"},
    {name: "Forretress", ogRegion:"Johto", dexNum:205, price:3500, img:"0205Forretress.png"},
    {name: "Granbull", ogRegion:"Johto", dexNum:210, price:4000, img:"0210Granbull.png"},
    {name: "Gholdengo", ogRegion:"Paldea", dexNum:1000, price:250000, img:"1000Gholdengo.png"},
]

//Inject "shops" into the container in index.html //

function injectShops(item) {
  const container = document.querySelector(".container");
  container.insertAdjacentHTML(
    "beforeend",
    `<div class="shop" data-region ="${item.ogRegion}">
        <h3 class="text"> ${item.name} </h3>
        <h3 class="text"> No. ${item.dexNum}</h3>
        <h3 class="text"> ${item.ogRegion}</h3>
        <img class="img" src= ${item.img} alt= ${item.name} width="300">
        <button type="button" class="addButton" data-id ="${item.dexNum}" >Add to Cart for ${item.price} Pokédollars</button>
    </div>`
  );
}

pokemon.forEach((mon) => injectShops(mon))

//Injects items into the cart w/ remove buttons//

function injectCart(item) {
  const HTMLcart = document.querySelector(".cart");
  HTMLcart.insertAdjacentHTML(
    "beforeend",
    `<p class="text item"> 
    ${item.name} ${item.price} Pokédollars 
    <button type= "button" class="removeButton" data-id=" ${item.dexNum}" > Remove </button> 
    </p>`
  );
}

//Update cart for removal and adding to cart

function updateCart(id,type){
  if (type === "add"){
    cart.push(id);
    //take stock if i want to implement that
  } else if (type === "remove") {
    const index = cart.findIndex(cartId => cartId === id);
    if (index !== -1) {
    cart.splice(index, 1);
    //put back stock if i want to implement that
    }
  }
  let subtotal = 0;
  for (let i = 0; i < cart.length; i++) {
    let currentPokemon = pokemon.find((p) => p.dexNum === cart[i])
    subtotal += currentPokemon.price
    }
  document.getElementById("total").innerHTML = subtotal
}

//Adds items into cart, and also push prices to cart//

const buttons = document.querySelectorAll(".addButton")
buttons.forEach((button) =>
  button.addEventListener("click", function (event) {
    const id = Number(button.getAttribute("data-id"));
    const selectedPokemon = pokemon.find((p) => p.dexNum === id);
    if (selectedPokemon) {
      updateCart(selectedPokemon.dexNum,"add");
      injectCart(selectedPokemon);
      console.log(selectedPokemon); //for testing purposes
    }
  }))

//Remove button, grab ammount removed, and push it to cart as negative, and recalculate total//

document.querySelector(".cart").addEventListener("click", function (event) {
  const button = event.target.closest(".removeButton");
  if (!button) return;
  button.closest(".item").remove();
  const removal = Number(button.getAttribute("data-id"));
  updateCart(removal,"remove")
});

//Filter function and event listener for filter clicks

function filterByReg(region) {
  document.querySelectorAll(".shop").forEach((shop) =>  {
    let shopReg = shop.getAttribute("data-region");
    if (shopReg === region || region === "all"){
      shop.style.display = "";
    } else {
      shop.style.display = "none";
    }    
 });
}

const filterbuttons = document.querySelectorAll(".filterButton");
filterbuttons.forEach((button) =>
  button.addEventListener("click", function (event) {
    const filtering = String(button.getAttribute("data-filter"))
    filterByReg(filtering)
}))






