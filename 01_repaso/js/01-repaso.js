// Array o arreglos

const array = ["HTML", 15, true]
console.log(array)

console.log(array[0])
console.log(array[2])
console.log(array[1])

//Objetos

const curso ={
    nombre: "HTML",
    duracion: 15,
    aprobado: true
}

//Notacion de Punto
console.log(curso.nombre)
console.log(curso.duracion)
console.log(curso.aprobado)


const nombre = curso.nombre
//Destructuring

/* const {nombre} = curso

console.log(nombre) */

console.log(nombre) 

//ForEach y Map

const arrayDeObjeto = [
    {
        nombre: "HTML",
        duracion: 15,
        aprobado: true
    }, 
    {
        nombre: "CSS",
        duracion: 20,
        aprobado: true
    }, 
    {
        nombre: "Javascript",
        duracion: 30,
        aprobado: false
    }
]

arrayDeObjeto.forEach(item=>{
    console.log(item.aprobado)
})