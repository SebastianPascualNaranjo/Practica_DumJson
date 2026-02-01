//Detalle del producto
const urlParams = new URLSearchParams(window.location.search);
const productId = urlParams.get('id');  

//creamos la url de la api para un producto específico
const apiUrl = `https://dummyjson.com/products/${productId}`;
// Función asíncrona para pedir los datos
    fetch(apiUrl)
        .then(response => response.json()) // Convertimos la respuesta cruda a formato JSON
        .then(product => {  
            console.log("Datos del producto recibido:", product); // Debugging en consola
            // Llamamos a la función que se encarga de dibujar en pantalla
            displayProductDetails(product);
        }
        )
        .catch(error => {
            // Buena práctica: Manejar errores por si falla la red o la API
            console.error("Error al cargar el producto:", error);
            alert("Hubo un error al cargar los datos del producto. Revisa la consola.");
        })
// Función encargada de manipular el DOM
const displayProductDetails = (product) => {
    // 1. Seleccionamos el contenedor del HTML
    const productContainer = document.getElementById("product-detail-container");
    // 2. Limpiamos el contenedor por si ya tenía contenido previo
    productContainer.innerHTML = "";
    // 3. Creamos un elemento DIV nuevo en memoria
    const detailCard = document.createElement("div");
    // Le añadimos la clase CSS que definimos
    detailCard.classList.add("product-detail-card");
    // Usamos Template Strings (``) para inyectar el HTML interno con los datos
    detailCard.innerHTML = `
        <img src="${product.thumbnail}" alt="${product.title}" width="100%" style="object-fit: contain; height: 300px;">
        <h2 class="product-title">${product.title}</h2>
        <p><strong>Description:</strong> ${product.description}</p>
        <p><strong>Price:</strong> $${product.price}</p>
        <p><strong>Brand:</strong> ${product.brand}</p>
        <p><strong>Category:</strong> ${product.category}</p>
        <p><strong>Rating:</strong> ${product.rating} / 5</p>
        <p><strong>Stock:</strong> ${product.stock} units available</p>
        <h3>Opiniones:</h3>
        <ul>
            ${product.reviews && product.reviews.length > 0 ? product.reviews.map(review => `<li><strong>${review.user}:</strong> ${review.comment} (Rating: ${review.rating}/5)</li>`).join('') : '<li>No hay opiniones disponibles.</li>'}
        </ul>

    `;
    // Finalmente, agregamos la tarjeta completa al contenedor principal
    productContainer.appendChild(detailCard);
}
