const productos = [
    {
      nombre: "supreme negros''",
      descripcion:"negros comodos",
      precio: "$120.00",
      imagen: "tenis supreme.jpeg"
    },
    {
      nombre: "supreme blancos''",
      descripcion: "blancos comodos",
      precio: "$120.00",
      imagen: "tenis supreme blancos.jpeg"
    },
    {
      nombre: "sudadera''",
      descripcion: " sudadera comoda",
      precio: "$80.00",
      imagen: "sudadera.webp"
    },
    
  ];
  
  const catalogo = document.getElementById("catalogo");
  
  productos.forEach(producto => {
    const tarjeta = document.createElement("div");
    tarjeta.classList.add("tarjeta");
  
    tarjeta.innerHTML = `
      <img src="${producto.imagen}" alt="${producto.nombre}">
      <h2>${producto.nombre}</h2>
      <p>${producto.descripcion}</p>
      <p class="precio">${producto.precio}</p>
      <button class="boton">Comprar</button>
    `;
  
    catalogo.appendChild(tarjeta);
  });