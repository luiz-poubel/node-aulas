//importação de módulo via npm
const minimist = require("minimist")

//uso de minimist pra pegar informaçõe vindas do prompt
const argumentos = minimist(process.argv.slice(2))
console.log(argumentos);

//guarda informações em variáveis
var timeDele = argumentos["time"]
var nomeDele = argumentos["jogador"]

// utiliza as variáveis para mostrar uma mensagem personalizada
console.log(`O nome dele é: ${nomeDele} e seu time é: ${timeDele}`);
