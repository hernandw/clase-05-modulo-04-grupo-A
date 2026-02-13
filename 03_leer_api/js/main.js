const resultado = document.getElementById("datos");

document.getElementById("boton").addEventListener("click", () => {
  fetch("https://jsonplaceholder.typicode.com/users")
    .then((res) => res.json())
    .then((datos) => {
      datos.forEach((dat) => {
        resultado.innerHTML += `
        <tr>
              <th scope="row">${dat.id}</th>
              <td>${dat.name}</td>
              <td>${dat.username}</td>
              <td>${dat.email}</td>
            </tr>
        `
      });
    })
    .catch((error) => console.log("Error de tipo: " + error));
});
