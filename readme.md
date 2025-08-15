# Shopee Cart - Projeto de Carrinho de Compras

Este projeto é um exemplo de carrinho de compras modularizado com node.js em JavaScript, e com funcionalidades para adicionar, remover e deletar itens, além de calcular subtotal e total do carrinho.

## Funcionalidades

- Adicionar itens ao carrinho
- Remover uma unidade de um item
- Deletar um item completamente
- Calcular subtotal de cada item
- Calcular total do carrinho
- Exibir itens do carrinho no console

## Estrutura

- `services/item.js` → Cria objetos de item com preço, quantidade e subtotal.
- `services/cart.js` → Funções para manipular o carrinho: `addItem`, `removeItem`, `deleteItem`, `calculateTotal`, `displayCart`.
- `main.js` → Exemplo de uso do carrinho, adicionando e removendo itens.

## Como usar

1. Clonar o repositório.
2. Rodar o arquivo `main.js` em um ambiente Node.js (versão 14+).

```bash
node main.js
```
