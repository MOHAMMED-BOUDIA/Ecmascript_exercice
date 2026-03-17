import products from './data.js';

function showProducts() {
  const productList = document.getElementById('product-list');

  products.forEach(product => {
    const productItem = document.createElement('div');
    productItem.classList.add('product');

    productItem.innerHTML = `
      <img src="${product.image}" alt="${product.name}" class="product-image">
      <h3>${product.name}</h3>
      <p>Price: ${product.price} DH</p>
    `;

    productList.appendChild(productItem);
  });
}

showProducts();