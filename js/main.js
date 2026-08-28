// ==========================================
// PRE-ENTREGA 4: Uso e interacción con Arrays
// ==========================================

alert("¡Fase de Planificación! Vamos a organizar las categorías de tus gastos de viaje.");

// 1. Preparación de la Colección
// Creamos un array con nombre semántico y 5 elementos iniciales.
const categoriasGastos = ["Vuelo", "Hotel", "Comida", "Transporte", "Excursiones"];
console.log("Lista original:", categoriasGastos);


// 2. Manipulación Dinámica (Extremos)
// Agregamos al final
categoriasGastos.push("Souvenirs"); 

// Agregamos al principio
categoriasGastos.unshift("Seguro Médico"); 

// Eliminamos el último y lo guardamos en una variable
const elementoEliminado = categoriasGastos.pop();
alert("Se ha eliminado el elemento: " + elementoEliminado);
console.log("Se ha eliminado el elemento: " + elementoEliminado);


// 3. Búsqueda y Validación
// Usamos prompt para que el usuario interactúe
let buscarCategoria = prompt("Escribe una categoría para verificar si está en tu lista planeada (Ej: Hotel, Vuelo, Comida):");

// Usamos condicionales y los métodos includes() e indexOf()
if (categoriasGastos.includes(buscarCategoria)) {
    let indice = categoriasGastos.indexOf(buscarCategoria);
    alert("¡Sí! '" + buscarCategoria + "' está en tu lista. Se encuentra en la posición (índice) " + indice + ".");
} else {
    alert("La categoría '" + buscarCategoria + "' no está en tu lista actual.");
}


// 4. Actualización por Índice usando splice()
// Supongamos que queremos cambiar "Hotel" por algo más general.
// Primero buscamos en qué índice está "Hotel" para no hacerlo "a ciegas".
let indiceHotel = categoriasGastos.indexOf("Hotel");

if (indiceHotel !== -1) {
    // splice: (índice donde iniciar, cuántos elementos borrar, qué insertar)
    categoriasGastos.splice(indiceHotel, 1, "Alojamiento (Hotel/Airbnb)");
    console.log("Se ha actualizado el 'Hotel' por 'Alojamiento' mediante splice.");
}


// 5. Reporte Iterativo
// Función que recibe un array y lo recorre con for...of
function mostrarReporte(lista) {
    console.log("===============================");
    console.log("REPORTE FINAL DE TU ITINERARIO");
    console.log("===============================");
    
    // Bucle for...of para una iteración limpia y moderna
    for (const categoria of lista) {
        console.log("📌 Categoría a cubrir: " + categoria);
    }
    
    alert("¡Planificación terminada! Revisa la consola del navegador para ver tu lista final.");
}

// Invocamos la función pasándole nuestro array modificado
mostrarReporte(categoriasGastos);