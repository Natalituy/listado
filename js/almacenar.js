
const btnAgregar = document.getElementById('agregar');
const btnLimpiar = document.getElementById('limpiar');
const texto = document.getElementById('item').trim();
const lista = document.getElementById('contenedor');

let list = [];

btnAgregar.addEventListener('click', () => {
    const texto = texto.value.trim();
    if(texto.legth > 0){
        localStorage.setItem('texto', texto);
        texto.value = '';
        list.push(texto);
    }
    JSON.stringify(list);

});
btnLimpiar.addEventListener('click', () => {
    localStorage.removeItem('texto');
    list = [];
    lista.innerHTML = '';
});
let Elementos = cargarElementos();
function cargarElementos() {
    const elementosJSON = localStorage.getItem( )
    if (elementosJSON) {
        return JSON.parse(elementosJSON);
    }

    
}














const input = document.getElementById("item");
const btnAgregar = document.getElementById("agregar");
const btnLimpiar = document.getElementById("limpiar");
const contenedor = document.getElementById("contenedor");

// Función para mostrar los ítems en la lista
function mostrarItems() {
  contenedor.innerHTML = "";
  const items = JSON.parse(localStorage.getItem("items")) || [];
  
  items.forEach((item) => {
    const li = document.createElement("li");
    li.classList.add("list-group-item");
    li.textContent = item;
    contenedor.appendChild(li);
  });
}

// Evento para agregar ítem
btnAgregar.addEventListener("click", () => {
  const valor = input.value.trim();
  if (valor) {
    const items = JSON.parse(localStorage.getItem("items")) || [];
    items.push(valor);
    localStorage.setItem("items", JSON.stringify(items));
    mostrarItems();
    input.value = ""; // limpiar el campo
  }
});

// Evento para limpiar lista
btnLimpiar.addEventListener("click", () => {
  localStorage.removeItem("items");
  mostrarItems();
});

// Mostrar lista al cargar la página
mostrarItems();
