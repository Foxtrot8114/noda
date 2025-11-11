        const productos = [
            {
                id: 1,
                nombre: "Café Moca",
                precio: 70.00,
                descripcion: "Exquisito café con chocolate y crema",
                imagen: "cafe.jpg"
            },
            {
                id: 2,
                nombre: "Té Verde",
                precio: 50.00,
                descripcion: "Hoja de té verde",
                imagen: "te.webp"
            },
            {
                id: 3,
                nombre: "Smoothie de Frutas",
                precio: 40.00,
                descripcion: "Mezcla de frutas",
                imagen: "bat.png"
            }
        ];

        function mostrarProductos() {
            const contenedor = document.querySelector("#contenedor-productos");
            productos.forEach(producto => {
                const card = document.createElement("div");
                card.classList.add('productos-card');
                card.innerHTML = `
                    <h2>${producto.nombre}</h2>
                    <img src="${producto.imagen}" alt="${producto.nombre}">
                    <p>${producto.descripcion}</p>
                    <p><strong>Precio:</strong> Bs ${producto.precio.toFixed(2)}</p>
                    <button data-id="${producto.id}">Agregar al carrito</button>
                `;
                contenedor.appendChild(card);
            });
        }
        window.onload = mostrarProductos;

