module.exports = {
    soma(a,b){
        let somado = a + b
        console.log("Final: " + somado);        
        return somado.toString()   
    },
    sub(a,b){
        let subst = a - b
        console.log("Final: " + subst);        
        return subst.toString()    
    },
    mult(a,b){
        let multi = a * b
        console.log("Final: " + multi);        
        return multi.toString()    
    },
     div(a,b){
        let divis = a / b
        console.log("Final: " + divis);        
        return divis.toString()    
    }
}
