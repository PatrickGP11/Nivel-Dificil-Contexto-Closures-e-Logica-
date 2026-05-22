// 26. Formatação de Dados (Split + Destructuring)

const datasStrings = ["15/05/2024", "20/12/2025", "01/01/2026"];

const datasObjetos = datasStrings.map(data => {

    const [dia, mes, ano] = data.split("/"); // Desestruturando o array gerado pelo split

    return { dia, mes, ano };

});

console.table(datasObjetos); // console.table exibe de forma linda no navegador!