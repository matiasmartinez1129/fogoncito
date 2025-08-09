document.getElementById("enviarPedido").addEventListener("click", () => {
  const productosSeleccionados = [];
  const productos = document.querySelectorAll(".card");

  productos.forEach(producto => {
    const checkbox = producto.querySelector('input[type="checkbox"]');
    const cantidad = producto.querySelector('input[type="number"]');

    if (checkbox.checked && cantidad.value && parseInt(cantidad.value) > 0) {
      productosSeleccionados.push(`🍔 ${checkbox.value} x${cantidad.value}`);
    }
  });

  const nombre = document.getElementById("nombre").value.trim();
  const direccion = document.getElementById("direccion").value.trim();
  const telefono = document.getElementById("telefono").value.trim();

  if (productosSeleccionados.length === 0) {
    alert("Seleccioná al menos un producto con su cantidad.");
    return;
  }

  if (!nombre || !direccion) {
    alert("Completá tu nombre y dirección.");
    return;
  }

  // Armamos el mensaje
  let mensaje = `🛒 *Nuevo pedido desde Hamburgueseria*%0A`;
  mensaje += productosSeleccionados.join('%0A');
  mensaje += `%0A%0A📍 *Dirección:* ${direccion}`;
  mensaje += `%0A👤 *Nombre:* ${nombre}`;
  mensaje += `%0A📞 *Teléfono:* ${telefono || "No especificado"}`;

  // Mostramos la URL generada en consola
  const numero = "5492291472192";
  const url = `https://wa.me/${numero}?text=${mensaje}`;
  console.log("🟢 URL generada:", url); // Para depurar en consola

  // Redirigir
  window.open(url, "_blank");
});
