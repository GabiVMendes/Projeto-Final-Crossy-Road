// ---- Declarando valores das teclas ----

// - Ir para esquerda
var SETA_ESQUERDA = 37;
var TCL_A_m = 97;
var TCL_A_M = 65;

// - Ir para frente
var SETA_ACIMA = 38;
var TCL_W_m = 119;
var TCL_W_M = 87;

// - Ir para direita 
var SETA_DIREITA = 39;
var TCL_D_m = 100;
var TCL_D_M = 68;

// - Voltar 
var SETA_ABAIXO = 40;
var TCL_S_m = 115;
var TCL_S_M = 83;

function Teclado(element){
    //Var para receber o evento a ser realizado
    this.element = element;

    //Vetor para receber as teclas pressionadas
    this.pressionadas=[];

    var teclado = this;

    element.addEventListener('keydown', function(event){
        var tecla = event.keyCode;
        teclado.pressionadas[tecla] = true;
        // impede que as setas rolem a página
        if (tecla >= 37 && tecla <= 40) event.preventDefault();
    });

    element.addEventListener('keyup', function(event){
        teclado.pressionadas[event.keyCode]=false;
    })

}
Teclado.prototype = {
    pressionada:function(tecla){
        return this.pressionadas[tecla];
    }
}
