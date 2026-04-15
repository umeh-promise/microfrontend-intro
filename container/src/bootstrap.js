import { mount } from "products/index";
import { mount as cartMount } from "cart/cartShow";

console.log("Container");
mount(document.querySelector("#my-products"));
cartMount(document.querySelector("#my-cart"));
