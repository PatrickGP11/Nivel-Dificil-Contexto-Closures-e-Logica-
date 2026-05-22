// 24. Encadeamento (Chaining)

const nums = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

const resultado = nums

    .filter(n => n % 2 === 0) // Pega só os pares [2, 4, 6, 8, 10]

    .map(n => n * 2)           // Dobra eles [4, 8, 12, 16, 20]

    .reduce((acc, n) => acc + n, 0); // Soma tudo

console.log("24. Resultado do Encadeamento:", resultado); // 60