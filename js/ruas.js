function Ruas(imgMapa, imgRua, context){
    this.imgMapa = imgMapa;
    this.imgRua = imgRua;
    this.context = context;
    this.y = 0;
    this.x = 0;

    // Lista com as ruas sorteadas
    this.faixas = [];
}

Ruas.prototype = {
    // Sorteia quais faixas serão rua. Roda uma vez, no começo do jogo.
    posicionar: function(){
        //Limite do espaço em que as ruas devem aparecer.
        var limiteBaixo = this.imgMapa.height - 1700;
        // termina 200 px antes do fim do mapa: sobra grama para o Dogui começar
        var limiteAlto = this.imgMapa.height - 200;

        this.faixas = [];


        for (var i = limiteBaixo; i < limiteAlto; i += 100){
            // Math.random() sorteia de 0 a 1; menos de 0.5 = vira rua
            // com "Math.random() - 0.3" tem mais chances de ser uma rua.
            if (Math.random() - 0.3 < 0.5){
                this.faixas.push(i);
            }
        }
    },

    // A animação chama este método a cada quadro 
    atualizar: function(){},

    // Desenha todas as ruas sorteadas, a cada quadro
    desenhar: function(){
        for (var i = 0; i < this.faixas.length; i++){
            // Rua.png tem 700 x 100 px
            this.context.drawImage(this.imgRua, 0, 0, 700, 100, 0, this.faixas[i], 700, 100);
        }
    }
}