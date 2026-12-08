import { products } from "./data.js"

const carouselSection = document.getElementById("carouselSection")
const carouselSlides = document.getElementById("carouselSlides")
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next")
const categoryContainer = document.getElementById("categoryContainer")
const categoryFilter = document.getElementById("categoryFilter")
const brandFilter = document.getElementById("brandFilter")

// const categories = products.map((prod)=>prod.category)
// console.log(categories)

// const getUniqueCategories = [...new Set(categories)]
// console.log(getUniqueCategories)

// const findCategory = getUniqueCategories.map((category)=>{
//     return products.find((prod)=>prod.category === category)
// })

let intiialIndex = 0;

// optimised version
const getCategories = [...new Set(products.map((prod) => prod.category))]
    .map((category) => products.find((prod) => prod.category === category))

const getBrands = [...new Set(products.map((prod)=>prod.brand))]

const getBrandProducts =  getBrands.map((brand)=>{
    return products.find((prod)=>prod.brand === brand)
})
console.log(getBrandProducts)


function displayCarousel() {
    const slides = getCategories.map((prod, index) => {
        return `
    <div class="relative flex items-center justify-between
        min-h-[350px] p-10 rounded-2xl overflow-hidden
        bg-gradient-to-r from-slate-900 to-blue-900 text-white ${index === 0 ? 'block' : 'hidden'}">

        <div class="w-1/2 space-y-5">
            <span class="text-sm uppercase tracking-widest text-blue-300">
                ${prod.category} Collection
            </span>

            <h2 class="text-4xl font-bold">
                Discover ${prod.category}
            </h2>

            <p class="text-gray-300">
                Explore our latest ${prod.category} collection
                at exciting prices.
            </p>

            <button class="bg-blue-600 hover:bg-blue-700
                px-6 py-3 rounded-lg font-semibold">
                Explore Now
            </button>
        </div>

        <div class="w-1/2 flex justify-end items-center">
            <img src="${prod.image}"
                alt="${prod.name}"
                class="w-full max-w-md h-64 object-contain">
        </div>
    </div>
            `;
    });

    carouselSlides.innerHTML = slides.join("");

}
displayCarousel()


function showSlide() {

    if (intiialIndex >= carouselSlides.children.length - 1) {
        intiialIndex = 0
    }
    if (intiialIndex < 0) {
        intiialIndex = carouselSlides.children.length - 1
    }
    Array.from(carouselSlides.children).forEach((eachSlide, index) => {

        index === intiialIndex
            ? eachSlide.style.display = "flex"
            : eachSlide.style.display = "none"

    });


}

prevBtn.addEventListener("click", () => {
    intiialIndex--
    showSlide()
})

nextBtn.addEventListener("click", () => {
    intiialIndex++
    showSlide()
})

const categoryCards = getCategories.map((cat)=>{
    return `<button class="border rounded-lg px-4 py-4 cursor-pointer" type="button">${cat.category}</button>`
})
categoryContainer.innerHTML = categoryCards.join("")

categoryContainer.addEventListener("click",(e)=>{
    console.log(e.target.textContent)
})
console.log(getCategories)

const categoryOptions = getCategories.map((cat)=>{
    return `
    <option value = ${cat.category}>${cat.category}</option>
    `
})

categoryFilter.innerHTML += categoryOptions.join("")

const brandOptions = getBrandProducts.map((b)=>{
    return `
    <option value = ${b.brand}>${b.brand}</option>
    `
})
brandFilter.innerHTML += brandOptions.join("")