const fs = require('fs');

// Leer y parsear el archivo JSON
const personas = JSON.parse(fs.readFileSync('personas.json', 'utf8'));

// Paso 2: Calcular el promedio entero de las edades
const totalEdades = personas.reduce((acum, persona) => acum + persona.edad, 0);
const promedio = Math.round(totalEdades / personas.length);


console.log("1. Promedio entero de edades:", promedio);

const personaMasJoven = personas.reduce((menor, actual) => {
  return actual.edad < menor.edad ? actual : menor;
});

console.log("2. Persona más joven:", personaMasJoven.nombre, personaMasJoven.apellido);

const nombresGomez = personas
  .filter(p => p.apellido === "GOMEZ")  // Filtra las personas con apellido GOMEZ
  .map(p => p.nombre)                    // Extrae solo los nombres
  .sort();                               // Ordena alfabéticamente

console.log("3. Nombres con apellido GOMEZ:", nombresGomez.join(", "));


const sumaEdades = personas
  .filter(p => p.nombre.length % 2 === 0 && p.apellido.length % 2 !== 0)
  .reduce((acum, p) => acum + p.edad, 0);

console.log("4. Suma de edades (nombre par y apellido impar):", sumaEdades);

const resumen = {
  mayores: personas.filter(p => p.edad > 18).length,
  menores: personas.filter(p => p.edad <= 18).length,
  primeraMitad: personas.filter(p => {
    const letra = p.apellido[0].toUpperCase();
    return letra >= 'A' && letra <= 'L';
  }).length,
  segundaMitad: personas.filter(p => {
    const letra = p.apellido[0].toUpperCase();
    return letra >= 'M' && letra <= 'Z';
  }).length
};

console.log("5. Resumen:", JSON.stringify(resumen, null, 2));

function contarPorApellido(personas) {
  const apellidos = ["CASTILLO", "DIAZ", "FERRER", "PINO", "ROMERO"];
  const resultado = {};

  apellidos.forEach(apellido => {
    resultado[apellido] = personas.filter(persona => persona.apellido === apellido).length;
  });

  return resultado;
}

const conteo = contarPorApellido(personas);
console.log(JSON.stringify(conteo, null, 2));