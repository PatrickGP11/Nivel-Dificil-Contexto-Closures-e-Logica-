// 28. High-Order Function (Passando função como argumento)

const calcular = (a, b, operacao) => operacao(a, b);

const soma = (x, y) => x + y;

const potencia = (x, y) => Math.pow(x, y);

 

console.log("28. Usando soma via HOF:", calcular(5, 5, soma));

console.log("28. Usando potência via HOF:", calcular(2, 3, potencia));