let nota = 82; 

console.log(`La nota del estudiante es: ${nota}`);

if (nota > 100 || nota < 0) {
  console.log("Resultado: Nota no válida. Debe estar entre 0 y 100.");
} else if (nota >= 90) {
  console.log("Resultado: Excelente. (Aprueba)");
} else if (nota >= 75) {
  console.log("Resultado: Bien. (Aprueba)");
} else if (nota >= 60) {
  console.log("Resultado: Suficiente. (Aprueba)");
} else {
  console.log("Resultado: No aprueba.");
}