/* Declaracion De variables Iniciales*/
let nombreAlumno = undefined
let apellidoAlumno = undefined
const materia = "INGLES"

/* Mensaje Inicial*/
alert("Carga de 3 notas de " + materia)

/* Solicitud De Nombre*/
nombreAlumno= prompt("Ingresar nombre del Alumno")
apellidoAlumno= prompt("Ingresar apellido del Alumno")
const nombreCompleto = nombreAlumno + " " + apellidoAlumno;

console.log (nombreCompleto)

/* Solicitud De Notas*/
let nota1 = Number( prompt("Ingrese la Primera Nota")) 
let nota2 = Number( prompt("Ingrese la Segunda Nota")) 
let nota3 = Number( prompt("Ingrese la Tercera Nota")) 


/* Calculo Del Promedio*/
let promedio = (nota1+nota2+nota3)/3
console.log(promedio)

/* Informar Resultado*/
alert("El promedio del Alumno " + nombreCompleto + "\nEs de: "+ promedio + " para "+ materia)