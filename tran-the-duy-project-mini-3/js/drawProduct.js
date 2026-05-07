import { fetchAPI } from "./fetchAPI.js";
import { API_PRODUCT, PATH } from "./contants.js";
import { params } from "./variable.js";

const divProduct = document.querySelector("#product");

export const drawProduct = () => {
    let q = '';
    if(params.q != ''){
        q=`?q=${params.q}`;
    }

    const api = `${API_PRODUCT}${q}`;
    console.log(api);
    

    fetchAPI(api)
    .then(data => {
        let htmls = data.map(item => {
            return `
                <div class="product__item">
                    <img src="${item.thumbnail}" alt="${item.title}">
                    <div class="product__percent">
                        Giảm: ${item.discountPercentage}%
                    </div>
                    <div class="product__content">
                        <h3 class="product__title">
                            ${item.title}
                        </h3>
                        <div class="product__meta">
                                <div class="product__price">
                                    Giá: ${item.price}
                                </div>
                                <div class="product__stock">
                                    Còn lại: ${item.stock}
                                </div>
                        </div>
                    </div>
                </div>
            `;
        })
        divProduct.innerHTML = htmls.join("");
    })
}

