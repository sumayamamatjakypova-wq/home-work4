const productsContainer = document.getElementById("products");
const addProductBtn = document.getElementById("addProductBtn");
const message = document.getElementById("message");

const titleInput = document.getElementById("title");
const priceInput = document.getElementById("price");
const descriptionInput = document.getElementById("description");
const categoryInput = document.getElementById("category");
const imageInput = document.getElementById("image");

const API_URL = "https://fakestoreapi.com/products";

const getProducts = async () => {
  try {
    const response = await fetch(API_URL);

    if (!response.ok) {
      throw new Error("Ошибка при получении товаров");
    }

    const products = await response.json();
    renderProducts(products);
  } catch (error) {
    productsContainer.innerHTML = `<p style="color:red;">${error.message}</p>`;
  }
};


const renderProducts = (products) => {
  productsContainer.innerHTML = "";

  products.forEach((product) => {
    const card = document.createElement("div");
    card.classList.add("card");

    card.innerHTML = `
      <img src="${product.image}" alt="${product.title}">
      <h3>${product.title}</h3>
      <p><strong>Категория:</strong> ${product.category}</p>
      <p>${product.description}</p>
      <p class="price">$${product.price}</p>
    `;

    productsContainer.append(card);
  });
};


const addProduct = async () => {
  const newProduct = {
    title: titleInput.value.trim(),
    price: Number(priceInput.value),
    description: descriptionInput.value.trim(),
    image: imageInput.value.trim(),
    category: categoryInput.value.trim(),
  };

  if (
    !newProduct.title ||
    !newProduct.price ||
    !newProduct.description ||
    !newProduct.image ||
    !newProduct.category
  ) {
    showMessage("Заполни все поля!", "error");
    return;
  }

  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(newProduct),
    });

    if (!response.ok) {
      throw new Error("Ошибка при добавлении товара");
    }

    const data = await response.json();
    console.log("Добавленный товар:", data);

    showMessage("Товар успешно добавлен!", "success");

    titleInput.value = "";
    priceInput.value = "";
    descriptionInput.value = "";
    categoryInput.value = "";
    imageInput.value = "";

    const card = document.createElement("div");
    card.classList.add("card");

    card.innerHTML = `
      <img src="${data.image}" alt="${data.title}">
      <h3>${data.title}</h3>
      <p><strong>Категория:</strong> ${data.category}</p>
      <p>${data.description}</p>
      <p class="price">$${data.price}</p>
    `;

    productsContainer.prepend(card);
  } catch (error) {
    showMessage(error.message, "error");
  }
};

const showMessage = (text, type) => {
  message.textContent = text;
  message.className = `message ${type}`;
};

addProductBtn.addEventListener("click", addProduct);

getProducts();