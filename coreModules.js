// importando um core module
// fs = file system, para mexer em arquivos e pastas
const { log } = require('console');
const fs = require('fs')

//lê um arquivo
fs.readFile("teste.txt","utf8", (erro,dados) => {
    if(erro){
        console.log(erro);
    }
    else{
        console.log(dados);
    }
 })
 var mensagem = "Testando pra ver de qual que é"
//escrever/criar um arqivo
fs.writeFile("teste2oretorno.txt", mensagem, "utf8", (erro) => {
    if(erro){
        console.log(erro);
    }
    else{
console.log("Arquivo criado com sucesso");
    }
})
// acrescenta em um arquivo
var  mensagem2 = "\n baby shark (do(x6))"
fs.appendFile("teste2oretorno.txt", mensagem2, "utf8", (erro) => {
    if(erro){
        console.log(erro);
    }
    else{
        console.log("Arquivo EDITADO com sucesso");
        
    }
})
//

// excluir um arquivo
fs.unlink("Teste2oretorno.txt", (erro) => {
    if(erro){
        console.log(erro);     
    }
    else{
        console.log("Arquivo foi de comes e bebes");    
    }
})

// // função escrita padrão
// function soma(a,b){
//     return a + b
// }

//função de seta
// var resultado = (a,b) => {a + b} 


const readline = require('readline');


