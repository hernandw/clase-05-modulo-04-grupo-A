document.getElementById("boton").addEventListener("click", traerData);



function traerData() {
    fetch("./data/tabla.json")
      .then((res) => res.json())
      .then((data) => tabla(data))
      .catch((err) => console.log("Error de tipo: " + err));
  }

  function tabla(item){
    const tabla = document.querySelector('tbody')

    item.forEach(obj=>{
        tabla.innerHTML += `
        <tr>
              <th scope="row">${obj.id}</th>
              <td>${obj.nombre}</td>
              <td>${obj.email}</td>
              <td>${obj.estado ? "Activo" : "inactivo" }</td>
            </tr>
        
        `
    })
  }