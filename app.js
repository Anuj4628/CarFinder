const cars = [
  {
    carName: "Mahindra Scorpio N",
    carType: "SUV",
    carColor: [
      { "name": "Napoli Black", "hex": "#000000" },
      { "name": "Everest White", "hex": "#FFFFFF" },
      { "name": "Dazzling Silver", "hex": "#C0C0C0" },
      { "name": "Red Rage", "hex": "#FF0000" }
    ],
    parentCompany: "Mahindra",
    engine: "2.0L Petrol / 2.2L Diesel",
    price: "₹13L - ₹24L",
    mileage: "15 km/l",
    available: true,
    image: "https://i.pinimg.com/736x/45/0f/94/450f9422fd97998c9e870b4b80aa2a98.jpg",
    pros: ["Powerful engine", "Strong road presence", "Great for highways", "Spacious cabin", "Good safety features"],
    cons: ["Large size for city", "Waiting period", "Higher fuel consumption", "Expensive top variants"]
  },
  {
    carName: "Tata Nexon",
    carType: "Compact SUV",
    carColor: [
      { "name": "Ocean Blue", "hex": "#1E90FF" },
      { "name": "Pristine White", "hex": "#FFFFFF" },
      { "name": "Daytona Grey", "hex": "#808080" },
      { "name": "Flame Red", "hex": "#FF0000" }
    ],
    parentCompany: "Tata Motors",
    engine: "1.2L Turbo Petrol / 1.5L Diesel",
    price: "₹8L - ₹15L",
    mileage: "17-21 km/l",
    available: true,
    image: "https://i.pinimg.com/1200x/d0/da/b7/d0dab797d152cb4a19fc9971d0609ad9.jpg",
    pros: ["5 star safety", "Strong build", "Good ground clearance", "Comfortable ride", "Modern infotainment"],
    cons: ["Turbo lag", "Average service network", "Rear visibility issue", "Slightly expensive"]
  },
  {
    carName: "Hyundai Creta",
    carType: "SUV",
    carColor: [
      { "name": "Abyss Black", "hex": "#000000" },
      { "name": "Atlas White", "hex": "#FFFFFF" },
      { "name": "Titan Grey", "hex": "#808080" },
      { "name": "Typhoon Silver", "hex": "#C0C0C0" }
    ],
    parentCompany: "Hyundai",
    engine: "1.5L Petrol / 1.5L Diesel",
    price: "₹11L - ₹20L",
    mileage: "17-19 km/l",
    available: true,
    image: "https://i.pinimg.com/736x/97/d6/1d/97d61d0fd8519f78c8d2ff4b6c724070.jpg",
    pros: ["Premium interior", "Smooth engine", "Many features", "Comfortable seats", "Panoramic sunroof"],
    cons: ["Expensive top models", "Waiting period", "Average safety", "High insurance"]
  },
  {
    carName: "Mahindra Thar",
    carType: "Off-road SUV",
    carColor: [
      { "name": "Napoli Black", "hex": "#000000" },
      { "name": "Red Rage", "hex": "#FF0000" },
      { "name": "Deep Forest", "hex": "#006400" },
      { "name": "Galaxy Grey", "hex": "#C0C0C0" }
    ],
    parentCompany: "Mahindra",
    engine: "2.0L Petrol / 2.2L Diesel",
    price: "₹11L - ₹18L",
    mileage: "13-15 km/l",
    available: true,
    image: "https://i.pinimg.com/1200x/57/e3/a3/57e3a3778b2e6e4bff47b429d1b2f77f.jpg",
    pros: ["Best off-road SUV", "Powerful engine", "Strong build", "Great road presence", "High ground clearance"],
    cons: ["Low mileage", "Less rear comfort", "Small boot", "Not ideal for city"]
  },
  {
    carName: "Honda City",
    carType: "Sedan",
    carColor: [
      { "name": "Lunar Silver Metallic", "hex": "#C0C0C0" },
      { "name": "Platinum White Pearl", "hex": "#FFFFFF" },
      { "name": "Radiant Red Metallic", "hex": "#FF0000" },
      { "name": "Crystal Black Pearl", "hex": "#000000" }
    ],
    parentCompany: "Honda",
    engine: "1.5L i-VTEC Petrol",
    price: "₹12L - ₹16L",
    mileage: "18 km/l",
    available: true,
    image: "https://i.pinimg.com/736x/4a/83/80/4a8380026577d4c2b65a958057c00262.jpg",
    pros: ["Powerful engine", "Spacious cabin", "Smooth drive", "Premium look", "Reliable brand"],
    cons: ["Low ground clearance", "Expensive service", "No diesel option", "Not for rough roads"]
  },
  {
    carName: "Kia Seltos",
    carType: "SUV",
    carColor: [
      { "name": "Imperial Blue", "hex": "#1E90FF" }, // Assuming blue based on typical Seltos palette
      { "name": "Glacier White Pearl", "hex": "#FFFFFF" },
      { "name": "Aurora Black Pearl", "hex": "#000000" },
      { "name": "Gravity Grey", "hex": "#808080" }
    ],
    parentCompany: "Kia",
    engine: "1.5L Petrol / 1.5L Diesel",
    price: "₹11L - ₹20L",
    mileage: "17-20 km/l",
    available: true,
    image: "https://i.pinimg.com/736x/96/c5/f2/96c5f2677d411b78395b9ecb2ff5cb99.jpg",
    pros: ["Stylish design", "Feature loaded", "Smooth ride", "Multiple engine options", "Large touchscreen"],
    cons: ["Expensive variants", "Average safety rating", "Costly spare parts", "Higher insurance"]
  },
  {
    carName: "Toyota Fortuner",
    carType: "Full Size SUV",
    carColor: [
      { "name": "Platinum White Pearl", "hex": "#FFFFFF" },
      { "name": "Attitude Black", "hex": "#000000" },
      { "name": "Silver Metallic", "hex": "#C0C0C0" },
      { "name": "Phantom Brown", "hex": "#8B4513" }
    ],
    parentCompany: "Toyota",
    engine: "2.8L Diesel",
    price: "₹33L - ₹50L",
    mileage: "10-14 km/l",
    available: true,
    image: "https://i.pinimg.com/736x/a0/f2/d3/a0f2d36bb7f04d0122ce9be05639795e.jpg",
    pros: ["Very powerful SUV", "High resale value", "Reliable engine", "Strong build", "Great road presence"],
    cons: ["Very expensive", "Low mileage", "Expensive service", "Large for city parking"]
  },
  {
    carName: "Tata Punch",
    carType: "Micro SUV",
    carColor: [
      { "name": "Atomic Orange", "hex": "#FFA500" },
      { "name": "Orcus White", "hex": "#FFFFFF" },
      { "name": "Meteor Bronze", "hex": "#808080" },
      { "name": "Tropical Mist", "hex": "#1E90FF" }
    ],
    parentCompany: "Tata Motors",
    engine: "1.2L Petrol",
    price: "₹6L - ₹10L",
    mileage: "20 km/l",
    available: true,
    image: "https://i.pinimg.com/736x/82/c5/ec/82c5ec878ee45437c568cdb983b2c6ce.jpg",
    pros: ["5 star safety", "Compact SUV design", "Good mileage", "Affordable price", "High ground clearance"],
    cons: ["Less power", "Small boot", "Average interior", "Slow pickup"]
  },
  {
    carName: "Hyundai i20",
    carType: "Hatchback",
    carColor: [
      { "name": "Fiery Red", "hex": "#FF0000" },
      { "name": "Polar White", "hex": "#FFFFFF" },
      { "name": "Starry Night", "hex": "#000080" }, // Adjusted based on standard i20 color
      { "name": "Amazon Grey", "hex": "#808080" }
    ],
    parentCompany: "Hyundai",
    engine: "1.2L Petrol",
    price: "₹7L - ₹11L",
    mileage: "20 km/l",
    available: true,
    image: "https://i.pinimg.com/1200x/69/15/d4/6915d4842a42aa1120c7352583e89cb5.jpg",
    pros: ["Premium hatchback", "Great interior", "Smooth engine", "Good infotainment", "Comfortable seats"],
    cons: ["Expensive for hatchback", "Average mileage", "Low ground clearance", "Maintenance cost"]
  },
  {
    carName: "Maruti Suzuki Swift",
    carType: "Hatchback",
    carColor: [
      { "name": "Solid Red", "hex": "#FF0000" },
      { "name": "Pearl Arctic White", "hex": "#FFFFFF" },
      { "name": "Midnight Black", "hex": "#000000" },
      { "name": "Luminous Blue", "hex": "#0000FF" }
    ],
    parentCompany: "Maruti Suzuki",
    engine: "1.2L K-Series Petrol",
    price: "₹6L - ₹9L",
    mileage: "22 km/l",
    available: true,
    image: "https://i.pinimg.com/1200x/67/e5/f0/67e5f0868aaf8ea34f26a26d450a1e57.jpg",
    pros: ["Excellent mileage", "Low maintenance", "Reliable engine", "Easy city driving", "Great resale value"],
    cons: ["Average safety", "Small boot space", "Basic interior", "Not powerful for highways"]
  }
];


let main = document.querySelector("#carContainer")


function renderCars(carList){

let sum=""

carList.forEach(function(elem){

sum += `
<div class="car-card">

<div class="div1">
<img src="${elem.image}">
<h5>${elem.available ? "Available" : "Not Available"}</h5>
</div>

<div class="div">

<h2>${elem.carName} <span>(${elem.carType})</span></h2>

<h4>${elem.engine}</h4>
<h4>${elem.price}</h4>
<h4>${elem.mileage}</h4>

<div class="color">
<h6>Colors:</h6>

${elem.carColor.map(color=>`
<div style="background:${color.hex}"></div>
`).join("")}

</div>

</div>

<div class="div3">

<h3 class="pros">Pros</h3>

<div class="pros-p">
${elem.pros.slice(0,3).map(p=>`<p>${p}</p>`).join("")}
</div>

<h3 class="cons">Cons</h3>

<div class="cons-c">
${elem.cons.slice(0,3).map(c=>`<p>${c}</p>`).join("")}
</div>

</div>

</div>
`

})

main.innerHTML=sum

}



renderCars(cars)



/* SEARCH FUNCTION */

let searchInput = document.querySelector("#searchInput")

searchInput.addEventListener("input",function(){

let value = searchInput.value.toLowerCase().trim()

let filteredCars = cars.filter(function(car){

return car.carName.toLowerCase().includes(value)

})

if(filteredCars.length === 0){

main.innerHTML = "<h2 style='color:white;text-align:center'>No Car Found</h2>"

}else{

renderCars(filteredCars)

}

})



/* PAGE LOAD ANIMATION */

gsap.from(".search-box",{
    y:-50,
    opacity:0,
    duration:1
})

gsap.from(".car-card",{
    y:80,
    opacity:0,
    duration:0.8,
    stagger:0.2,
    ease:"power2.out"
})



/* HOVER ANIMATION */

document.addEventListener("mouseover",function(e){

let card = e.target.closest(".car-card")

if(card){

gsap.to(card,{
scale:1.03,
duration:0.3,
boxShadow:"0px 20px 40px rgba(0,0,0,0.2)"
})

}

})


document.addEventListener("mouseout",function(e){

let card = e.target.closest(".car-card")

if(card){

gsap.to(card,{
scale:1,
duration:0.3,
boxShadow:"0px 0px 0px rgba(0,0,0,0)"
})

}

})



/* COLOR CIRCLE CLICK ANIMATION */

document.addEventListener("click",function(e){

if(e.target.classList.contains("color-circle")){

gsap.fromTo(
e.target,
{scale:0.5,rotation:0},
{scale:1.2,rotation:360,duration:0.4,yoyo:true,repeat:1}
)

}

})



/* SEARCH RESULT ANIMATION */

function animateCards(){

gsap.from(".car-card",{
y:50,
opacity:0,
duration:0.6,
stagger:0.15
})

}