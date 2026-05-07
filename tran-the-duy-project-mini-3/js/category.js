import {fetchAPI} from "./fetchAPI.js";
import { API_PRODUCT } from "./contants.js";

const divCategory = document.querySelector("#category");

fetchAPI(API_PRODUCT)
    .then(data => {
        let htmls = data.map(item => {
            return `
            <div class="category__item">
            ${item.category}
            </div>
            `;
        })
        divCategory.innerHTML = htmls.join("");
    })

