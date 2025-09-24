// nodos de elementos: cualquier tipo de etiqueta
//nodos de texto: e el contenido que esta en las etiquetas
//nodos de atributos

/*
    -Seleccion:
    getElementById(),getElementsByClassName()
    queryselector(),QuerySelectorAll()

    -Modificacion:
    textContent, innerHTML
    setAtribute(), style

    -Creación:
    createElement, appendChild
    removeChild


    crear un elemento <p>
    agregarle un texto
    agregar ese elemento p al body

*/

let nuevoElementoP = document.createElement("p");
console.log(nuevoElementoP);

nuevoElementoP.textContent = "Hola soy un elemento <p> desde javascript";
console.log(document.body);
document.body.appendChild(nuevoElementoP);

const h1El = document.querySelector("h1");

h1El.textContent("Hola a todos");
h1El.style.color = "red";
h1El.style.fontSize = "15px";

nuevoElementoP.classList.add("resaltado");
h1El.classList.remove("resaltado");
