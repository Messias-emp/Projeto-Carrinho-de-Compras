import * as cartService from "./services/cart.js";
import createItem from "./services/item.js";

//carrinho de compras
const myCart = [];
//Lista desejos carrinho
const myWhishList = [];

console.log("Welcome to the your Shopee Cart!");

const item1 = await createItem("teclado", 150.0, 1);
const item2 = await createItem("mouse", 50.0, 5);

//Adiciona itens no carrinho
await cartService.addItem(myCart, item1);
await cartService.addItem(myCart, item2);
await cartService.removeItem(myCart, item2);
await cartService.removeItem(myCart, item2);
await cartService.removeItem(myCart, item2);

await cartService.displayCard(myCart);

//Remove itens no carrinho
// await cartService.deletItem(myCart, item2.name);
// await cartService.deletItem(myCart, item1.name);
await cartService.calculateTotal(myCart);
