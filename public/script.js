document.addEventListener("DOMContentLoaded", function () {
  const carrito = [];
  const lista = document.getElementById("lista-carrito");
  const total = document.getElementById("total");
  const btnWhatsApp = document.getElementById("btnWhatsApp");
  const botonesAgregar = document.querySelectorAll(".btn-agregar");

  if (!lista || !total || !btnWhatsApp || botonesAgregar.length === 0) {
    console.error("No se encontraron los elementos del carrito. Verifica las rutas de los archivos.");
    return;
  }

  botonesAgregar.forEach((boton) => {
    boton.addEventListener("click", () => {
      const nombre = boton.dataset.nombre;
      const precio = parseFloat(boton.dataset.precio);
      carrito.push({ nombre, precio });
      actualizarCarrito();
    });
  });

  function eliminarDelCarrito(index) {
    carrito.splice(index, 1);
    actualizarCarrito();
  }

  function actualizarCarrito() {
    lista.innerHTML = "";
    let suma = 0;

    carrito.forEach((item, index) => {
      suma += item.precio;
      const li = document.createElement("li");
      li.innerHTML = `
        ${item.nombre} - $${item.precio}
        <button class="btn-eliminar">❌</button>
      `;
      li.querySelector(".btn-eliminar").addEventListener("click", () => eliminarDelCarrito(index));
      lista.appendChild(li);
    });

    total.textContent = suma.toFixed(2);
    actualizarWhatsApp();
  }

  function actualizarWhatsApp() {
  if (carrito.length === 0) {
    btnWhatsApp.href = "#";
    return;
  }

  let mensaje = "¡Hola! Me gustaría cotizar los siguientes productos:\n\n";
  carrito.forEach((item) => {
    mensaje += `• ${item.nombre} - $${item.precio}\n`;
  });
  mensaje += `\nTotal estimado: $${total.textContent}\n\nEnviado desde la tienda VINOVA.`;

  const mensajeCodificado = encodeURIComponent(mensaje);

  btnWhatsApp.href = `https://api.whatsapp.com/send?phone=50379223242&text=${mensajeCodificado}`;
}

});

