//importação de módulo via npm
const minimist = require("minimist")

// importando um core module
// fs = file system, para mexer em arquivos e pastas
const fs = require('fs')

//IMPORTAÇÃO DE MÓDULO INTERNO, CRIADO POR MIM
const meuModulo = require("./modulo_interno.js")

//uso de minimist pra pegar informaçõe vindas do prompt
const argumentos = minimist(process.argv.slice(2))


// Variáveis para guardar as informações que o usuário colocou
const valor1 = argumentos["a"]
const valor2 = argumentos["b"]

//Usando a funcao soma, do módulo interno; 
const resultado = meuModulo.soma(valor1, valor2)

//cria arquivo, e coloca o texto com o resulado da soma lá
fs.writeFile("resultado.txt", resultado, "utf8", (erro, dados) =>{
    if(erro){
        console.log(erro);
    }
    else{
        console.log(dados);
        console.log("Conta realizada");      
    }
})
