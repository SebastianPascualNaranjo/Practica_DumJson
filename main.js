//creamos la url de la api
const apiUrl = 'https://dummyjson.com/products';
// Función asíncrona para pedir los datos
    fetch(apiUrl)
        .then(response => response.json()) // Convertimos la respuesta cruda a formato JSON
        .then(data => {
            // La API devuelve un objeto con una propiedad 'products' que contiene el array
            const products = data.products; 
            console.log("Datos recibidos:", products); // Debugging en consola
            // Llamamos a la función que se encarga de dibujar en pantalla
            displayProducts(products);
        })
        .catch(error => {
            // Buena práctica: Manejar errores por si falla la red o la API
            console.error("Error al cargar los productos:", error);
            alert("Hubo un error al cargar los datos. Revisa la consola.");
        }) 
// Función encargada de manipular el DOM
const displayProducts = (products) => {
    // 1. Seleccionamos el contenedor del HTML 
    const productsContainer = document.getElementById("products-container");
    // 2. Limpiamos el contenedor por si ya tenía contenido previo
    productsContainer.innerHTML = "";   
    // 3. Recorremos cada producto del array
    products.forEach(product => {
        // Creamos un elemento DIV nuevo en memoria
        const card = document.createElement("div"); 
        // Le añadimos la clase CSS que definimos en el paso 3
        card.classList.add("product-card");
        // Usamos Template Strings (``) para inyectar el HTML interno con los datos
        card.innerHTML = `
            <img src="${product.thumbnail}" alt="${product.title}" width="100%" style="object-fit: contain; height: 200px;">
            <h3 class="product-title">${product.title}</h3>       
            <p><strong>Price:</strong> $${product.price}</p>
            <p><strong>Brand:</strong> ${product.brand}</p>
            <p><strong>Category:</strong> ${product.category}</p>
            <a href="detalle_producto.html?id=${product.id}">Ver Detalles</a>

        `;
        // Finalmente, agregamos la tarjeta completa al contenedor principal
        productsContainer.appendChild(card);
    })
}
