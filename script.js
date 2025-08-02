const botonPiedra = document.getElementById("btn-piedra");
const botonPapel = document.getElementById("btn-papel");
const botonTijera = document.getElementById("btn-tijera");
const botonConfirmar = document.getElementById("btn-confirmar");

const tuJugada = document.getElementById("container-tu-jugada");
const pcJugada = document.getElementById("container-pc-jugada");

const puntuacionUsuarioHTML = document.getElementById("puntos-jugador");
const puntuacionMaquinaHTML = document.getElementById("puntos-pc");

let jugadaUsuario;
let puntuacionUsuario = 0;
let puntuacionMaquina = 0;

botonPiedra.addEventListener("click", () => {
  tuJugada.innerHTML = `
  <h2>TU:</h2>
  <img class="w-33 h-33 mt-2" src="img/piedra.png" alt="" />`;
  jugadaUsuario = 1;
});

botonPapel.addEventListener("click", () => {
  tuJugada.innerHTML = `
  <h2>TU:</h2>
  <img class="w-33 h-33 mt-2" src="img/papel.png" alt="" />`;
  jugadaUsuario = 2;
});

botonTijera.addEventListener("click", () => {
  tuJugada.innerHTML = `
  <h2>TU:</h2>
  <img class="w-33 h-33 mt-2" src="img/tijera.png" alt="" />`;
  jugadaUsuario = 3;
});

botonConfirmar.addEventListener("click", () => {
  if (!jugadaUsuario) {
    alert("Selecciona una jugada");
    return;
  }

  const jugadaPC = Math.floor(Math.random() * 3) + 1;
  const imagenes = ["piedra.png", "papel.png", "tijera.png"];

  if (jugadaUsuario === jugadaPC) {
    pcJugada.innerHTML = `
    <h2>PC:</h2>
    <img class="w-33 h-33 mt-2" src="img/${imagenes[jugadaPC - 1]}" alt="" />`;
    const resultado = document.querySelector("#resultado");
    resultado.innerHTML = `<h1 class="text-zinc-950" >Empate</h1>`;
  } else if (
    (jugadaUsuario === 1 && jugadaPC === 3) ||
    (jugadaUsuario === 2 && jugadaPC === 1) ||
    (jugadaUsuario === 3 && jugadaPC === 2)
  ) {
    pcJugada.innerHTML = `
    <h2>PC:</h2>
    <img class="w-33 h-33 mt-2" src="img/${imagenes[jugadaPC - 1]}" alt="" />`;
    const resultado = document.querySelector("#resultado");
    resultado.innerHTML = `<h1>Ganaste!</h1>`;
    puntuacionUsuario++;
    puntuacionUsuarioHTML.innerText = puntuacionUsuario;
  } else {
    pcJugada.innerHTML = `
    <h2>PC:</h2>
    <img class="w-33 h-33 mt-2" src="img/${imagenes[jugadaPC - 1]}" alt="" />`;
    const resultado = document.querySelector("#resultado");
    resultado.innerHTML = `<h1 class="text-red-700" >Perdiste</h1>`;
    puntuacionMaquina++;
    puntuacionMaquinaHTML.innerText = puntuacionMaquina;
  }
});
