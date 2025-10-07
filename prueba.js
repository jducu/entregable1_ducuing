// --- Constantes y variables ---
const PRECIO_BASE = 2500;

const peliculas = ["Matrix", "Inception", "Interstellar", "The Dark Knight", "Pulp Fiction", "Demon Slayer", "One Piece: Red", "Dragon Ball Super: Super Hero", "The Conjuring"];
const tiposDeSala = [
  { nombre: "2D", extra: 0 },
  { nombre: "3D", extra: 800 },
  { nombre: "4D", extra: 1500 },
  { nombre: "IMAX", extra: 2000 }
];

let carrito = [];

// --- Función 1: mostrar cartelera ---
function mostrarCartelera() {
  console.log("🎬 Cartelera disponible:");
  for (let i = 0; i < peliculas.length; i++) {
    console.log((i + 1) + ". " + peliculas[i]);
  }
}

// --- Función 2: mostrar tipos de sala ---
function mostrarSalas() {
  console.log("🏛️ Tipos de sala disponibles:");
  for (let i = 0; i < tiposDeSala.length; i++) {
    console.log(`${i + 1}. ${tiposDeSala[i].nombre} (+$${tiposDeSala[i].extra})`);
  }
}

// --- Función 3: elegir película ---
function elegirPelicula() {
  mostrarCartelera();
  let opcion = parseInt(prompt("Elige el número de la película:\n1. Matrix\n2. Inception\n3. Interstellar\n4. The Dark Knight\n5. Pulp Fiction\n6. Demon Slayer\n7. One Piece: Red\n8. Dragon Ball Super: Super Hero\n9. The Conjuring"));

  if (opcion >= 1 && opcion <= peliculas.length) {
    return peliculas[opcion - 1];
  } else {
    alert("Opción inválida. Intentá de nuevo.");
    return null;
  }
}

// --- Función 4: elegir tipo de sala ---
function elegirSala() {
  mostrarSalas();
  let opcion = parseInt(prompt("Elige el tipo de sala:\n1. 2D\n2. 3D\n3. 4D\n4. IMAX"));

  if (opcion >= 1 && opcion <= tiposDeSala.length) {
    return tiposDeSala[opcion - 1];
  } else {
    alert("Opción inválida. Intentá de nuevo.");
    return null;
  }
}

// --- Función 5: calcular total con descuento ---
function calcularTotal(cantidad, sala) {
  let totalSinDescuento = cantidad * (PRECIO_BASE + sala.extra);
  let descuento = 0;

  if (cantidad >= 5) {
    descuento = 0.20; // 20%
  } else if (cantidad >= 3) {
    descuento = 0.10; // 10%
  }

  let totalConDescuento = totalSinDescuento - (totalSinDescuento * descuento);

  if (descuento > 0) {
    alert(`Se aplicó un descuento del ${descuento * 100}% 🎉`);
  }

  return totalConDescuento;
}

// --- Función principal ---
function simuladorDeCompra() {
  alert("🎟️ Bienvenido al simulador de compra de entradas de cine");

  let seguir = true;

  while (seguir) {
    let peliculaElegida = elegirPelicula();
    if (!peliculaElegida) continue;

    let salaElegida = elegirSala();
    if (!salaElegida) continue;

    let cantidad = parseInt(prompt(`¿Cuántas entradas querés para "${peliculaElegida}" en sala ${salaElegida.nombre}?`));

    if (!isNaN(cantidad) && cantidad > 0) {
      let total = calcularTotal(cantidad, salaElegida);
      carrito.push({ pelicula: peliculaElegida, sala: salaElegida.nombre, cantidad, total });

      alert(`Agregaste ${cantidad} entradas para "${peliculaElegida}" (${salaElegida.nombre}).\nTotal parcial con descuento: $${total}`);
      console.log(`🎟️ ${cantidad} x ${peliculaElegida} (${salaElegida.nombre}) - Total con descuento: $${total}`);
    } else {
      alert("Cantidad inválida. Intentá de nuevo.");
    }

    seguir = confirm("¿Querés comprar otra entrada?");
  }

  mostrarResumen();
}

// --- Función 6: mostrar resumen final ---
function mostrarResumen() {
  if (carrito.length === 0) {
    alert("No realizaste ninguna compra.");
    return;
  }

  console.log("🧾 Resumen de compra:");
  let totalFinal = 0;

  for (let item of carrito) {
    console.log(`${item.cantidad} x ${item.pelicula} (${item.sala}) - $${item.total}`);
    totalFinal += item.total;
  }

  alert(`Gracias por tu compra 🎬\nTotal a pagar: $${totalFinal}`);
  console.log(`💰 Total final: $${totalFinal}`);
}

let button = document.createElement("button");
button.innerText = "Iniciar simulador de compra de entradas";
button.onclick = simuladorDeCompra;
document.body.appendChild(button);

// --- Ejecutar simulador ---
simuladorDeCompra();
