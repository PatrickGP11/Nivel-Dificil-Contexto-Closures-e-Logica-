// 27. Contador de Ocorrências (O poder do Reduce)

const itens = ['maçã', 'banana', 'maçã', 'laranja', 'banana', 'maçã'];

const estoqueContado = itens.reduce((contador, fruta) => {

    contador[fruta] = (contador[fruta] || 0) + 1;

    return contador;

}, {});

console.log("27. Frequência de itens:", estoqueContado);