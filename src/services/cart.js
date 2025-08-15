// Adicionar item no carrinho
async function addItem(userCart, item) {
  userCart.push(item);
}

// Deletar item completamente do carrinho
async function deleteItem(userCart, name) {
  const index = userCart.findIndex((item) => item.name === name);
  if (index !== -1) {
    userCart.splice(index, 1);
  }
}

// Remover uma unidade do item
async function removeItem(userCart, item) {
  const indexFound = userCart.findIndex((p) => p.name === item.name);

  if (indexFound === -1) {
    console.log("Item não encontrado");
    return;
  }

  if (userCart[indexFound].quantity > 1) {
    userCart[indexFound].quantity -= 1;
  } else {
    userCart.splice(indexFound, 1);
  }
}

// Calcular total do carrinho
async function calculateTotal(userCart) {
  const result = userCart.reduce((total, item) => total + item.subtotal(), 0);
  console.log(`\nTotal do carrinho: R$${result}`);
  return result;
}

// Mostrar itens do carrinho
async function displayCart(userCart) {
  console.log("\n🛒 Shopee Cart List:");
  userCart.forEach((item, index) => {
    console.log(
      `${index + 1}. ${item.name} - R$${item.price} | ${
        item.quantity
      }x | Subtotal: R$${item.subtotal()}`
    );
  });
}

export { addItem, deleteItem, removeItem, calculateTotal, displayCart };
