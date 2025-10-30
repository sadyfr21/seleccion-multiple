let respuestas_correctas = {
  1: "2" // La respuesta correcta para la pregunta 1 es la opción con value="2"
};

let cantidad_correctas = 0;

function respuesta(pregunta, elemento) {
  // Guarda la respuesta seleccionada en el input
  let seleccion = elemento.value;

  // Compara con la respuesta correcta
  if (seleccion === respuestas_correctas[pregunta]) {
    cantidad_correctas = 1; // Solo hay una pregunta en este caso
  } else {
    cantidad_correctas = 0;
  }
}

function corregir() {
  // Muestra el resultado en el span con id="respuesta"
  document.getElementById("respuesta").innerHTML = "Cantidad de respuestas correctas: " + cantidad_correctas;
}