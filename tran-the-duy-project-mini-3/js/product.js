import { drawProduct } from "./drawProduct.js";
import { buttonSearch, inputSearch, params } from "./variable.js";
drawProduct();

// Search

const search = () => {
    console.log(inputSearch.value);
    params.q = inputSearch.value;
    drawProduct();
};
buttonSearch.addEventListener('click', () => {
    search();
});

inputSearch.addEventListener('keydown', (e) => {
    if(e.key === "Enter") {
        search();
    }
});

// End Search


