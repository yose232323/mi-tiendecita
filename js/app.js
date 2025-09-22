const d = document;
const tbody = d.querySelector("tbody");
const btnVaciar = d.querySelector("button.bg-red-400");
const btnsAgregar = d.querySelectorAll(".add-cart");
const total = d.querySelector("#cart-total");

let articulosCarrito = [];

// Eventos
btnsAgregar.forEach((btn) => {
  btn.addEventListener("click", agregarArticulo);
});

btnVaciar.addEventListener("click", () => {
  articulosCarrito = [];
  actualizarCarrito();
});

// Funciones
function agregarArticulo(e) {
  e.preventDefault();

  const btn = e.target;
  const infoArticulo = {
    imagen: btn.getAttribute("data-img"),
    titulo: btn.getAttribute("data-nombre"),
    precio: parseFloat(btn.getAttribute("data-precio")),
    id: btn.getAttribute("data-nombre"), // puedes usar otro ID si lo tienes
    cantidad: 1,
  };
  console.table(infoArticulo);
  articulosCarrito = [...articulosCarrito, infoArticulo];
  console.log(articulosCarrito);

  // Buscar si ya existe en el carrito
  const existe = articulosCarrito.find((art) => art.id === infoArticulo.id);

  if (existe) {
    existe.cantidad++;
  } else {
    articulosCarrito.push(infoArticulo);
  }

  actualizarCarrito();
}

function actualizarCarrito() {
  limpiarHtml();

  let totalCompra = 0;

  articulosCarrito.forEach((articulo) => {
    const row = d.createElement("tr");
    row.innerHTML = `
      <td><img src="${
        articulo.imagen
      }" class="w-12 h-12 object-cover rounded"/></td>
      <td class="text-center">${articulo.titulo}</td>
      <td class="text-center">$${articulo.precio.toLocaleString()}</td>
      <td class="text-center">${articulo.cantidad}</td>
      <td>
        <button class="borrar-articulo bg-red-500 text-white px-2 rounded hover:bg-red-700" data-id="${
          articulo.id
        }">X</button>
      </td>
    `;

    tbody.appendChild(row);

    totalCompra += articulo.precio * articulo.cantidad;
  });

  total.textContent = `$${totalCompra.toLocaleString()}`;

  // Agregar eventos de borrar
  d.querySelectorAll(".borrar-articulo").forEach((btn) => {
    btn.addEventListener("click", eliminarArticulo);
  });
}

function eliminarArticulo(e) {
  const id = e.target.getAttribute("data-id");
  articulosCarrito = articulosCarrito.filter((art) => art.id !== id);
  actualizarCarrito();
}

function limpiarHtml() {
  tbody.innerHTML = "";
}
