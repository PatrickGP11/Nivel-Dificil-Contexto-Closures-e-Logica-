// 29. Média de Notas Complexas

const boletim = [

    { nome: "João", notas: [7, 8, 9] },

    { nome: "Bia", notas: [10, 9, 10] }

];

const mediasFinal = boletim.map(aluno => ({

    nome: aluno.nome,

    media: (aluno.notas.reduce((acc, nota) => acc + nota, 0) / aluno.notas.length).toFixed(1)

}));

console.log("29. Médias Finais:", mediasFinal);