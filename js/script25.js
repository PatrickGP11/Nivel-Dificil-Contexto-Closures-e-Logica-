// 25. Gerador de Multiplicador (Closure)

// Uma função que retorna outra função. Útil para "configurar" comportamentos.

const criarMultiplicador = x => y => x * y;

const triplicar = criarMultiplicador(3);

const quadruplicar = criarMultiplicador(4);

console.log("25. Triplicando 10:", triplicar(10)); // 30

console.log("25. Quadruplicando 10:", quadruplicar(10)); // 40