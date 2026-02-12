const resultado = document.getElementById("resultado");

/* document.getElementById("boton").addEventListener("click", () => {
  fetch("./data/mensaje.txt")
    .then((res) => {
      return res.text();
    })
    .then((data) => {
      resultado.textContent = data;
    })
    .catch((err) => {
      console.log("Error de tipo: " + err);
    });
}); */

document.getElementById("boton").addEventListener("click", () => {
  fetch("./data/mensaje.txt")
    .then((resultado) => resultado.txt())
    .then((data) => (resultado.textContent = data))
    .catch((err) => console.log("Error de tipo: " + err));
});
