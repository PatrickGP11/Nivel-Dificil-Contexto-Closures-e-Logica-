// 21. Retorno Implícito de Objeto

// O segredo aqui são os parênteses () envolta das chaves {},

// caso contrário o JS confunde as chaves do objeto com o corpo da função.

const criarUsuario = (id, username) => ({ id, username, status: "Ativo" });

console.log("21. Objeto Gerado:", criarUsuario(101, "vini_dev"));