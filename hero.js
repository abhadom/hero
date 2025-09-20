let nome = "Valkyria";
let expertise = 3.745;

if (expertise < 1.000) {
    console.log("XP de Ferro!");
} else if (expertise < 2.000) {
    console.log("XP de Bronze");
} else if (expertise < 5.000) {
    console.log("XP de Prata");
} else if (expertise < 7.000) {
    console.log("XP de Ouro");
} else if (expertise < 8.000) {
    console.log("XP de Platina!");
} else if (expertise < 9.000) {
    console.log("XP Ascendente");
} else if (expertise < 10.000) {
    console.log("XP Imortal!");
} else {
    console.log("XP Radiante!");
}

console.log(" O herói de nome " + nome + " está no nível de " + expertise)