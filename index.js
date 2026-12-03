import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";
import { getDatabase, ref, push, onValue } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-database.js";

const firebaseConfig = {
    apiKey: "AIzaSyBPp3P4fqDOhANGQ8GeXzU1PEvO3wLarHg",
    authDomain: "biblioteca-3426c.firebaseapp.com",
    databaseURL: "https://biblioteca-3426c-default-rtdb.firebaseio.com",
    projectId: "biblioteca-3426c",
    storageBucket: "biblioteca-3426c.firebasestorage.app",
    messagingSenderId: "994444954904",
    appId: "1:994444954904:web:965a8f05834c508116a26d",
    measurementId: "G-WXPY81Y7X7"
};

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

let isbnINPUT = document.querySelector("#isbnINPUT");
let tituloINPUT = document.querySelector("#tituloINPUT");
let autorINPUT = document.querySelector("#autorINPUT");
let editorialINPUT = document.querySelector("#editorialINPUT");
let añoINPUT = document.querySelector("#añoINPUT");
let generoINPUT = document.querySelector("#generoINPUT");
let agregarLibro = document.querySelector("#agregarLibro");
let lista = document.querySelector("#lista");
let buscarINPUT = document.querySelector("#buscarINPUT");
let limpiarBusqueda = document.querySelector("#limpiarBusqueda");

agregarLibro.onclick = function () {
  let librosRef = ref(db, "biblioteca/libros");

  push(librosRef, {
    isbn: isbnINPUT.value,
    titulo: tituloINPUT.value,
    autor: autorINPUT.value,
    editorial: editorialINPUT.value,
    anio: añoINPUT.value,
    genero: generoINPUT.value
  })
  .then(() => {
    alert("Libro agregado correctamente");
  })
  .catch((error) => {
    alert("Error al agregar libro: " + error.message);
  });
};

let libros = {};
function mostrarLibros() {
  let texto = buscarINPUT.value.toLowerCase();
  lista.innerHTML = "";

  for (let clave in libros) {
    let libro = libros[clave];

    if (libro.titulo.toLowerCase().includes(texto)) {
      lista.innerHTML += "<tr><td>" + libro.isbn + "</td><td>" + libro.titulo + "</td><td>" + libro.autor + "</td><td>" + libro.editorial + "</td><td>" + libro.anio + "</td><td>" + libro.genero + "</td></tr>";
    }
  }
}

let todosRef = ref(db, "biblioteca/libros");

onValue(todosRef, (datos) => {
  libros = datos.val() || {};
  mostrarLibros();
});

buscarINPUT.oninput = function () {
  mostrarLibros();
};

limpiarBusqueda.onclick = function () {
  buscarINPUT.value = "";
  mostrarLibros();
};