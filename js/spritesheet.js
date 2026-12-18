function Spritesheet(context, imagem, linhas, colunas){
    this.context = context;
    this.imagem = imagem;
    this.numLinhas = linhas;
    this.numColunas = colunas;
    this.intervalo = 0;
    this.linha = 0;
    this.coluna = 0;
    this.fimDoCiclo = null;
}

Spritesheet.prototype ={
    proximoQuadro: function(){
        var agora = new Date().getTime();

        if (!this.ultimoTempo){
            this.ultimoTempo = agora;
        }

        if (agora - this.ultimoTempo < this.intervalo)return;//analisa se já é possivel passar para o outro quadro de acordo com o tamanho do intervalo de tempo.

        if (this.coluna < this.numColunas -1){
            this.coluna++; //Analisa se a coluna(frame) da sprite é a ultima da linha, se não for, é avançado para a próxima coluna(frame)
        }else{
            this.coluna = 0;
            //Se for a última, o código va voltar para a primeira coluna(frame)

            //Anuncia que chegou o fim da linha(animação);
            if(this.fimDoCiclo){
                this.fimDoCiclo();
            }
        }
        
        //Guarda a hora da última mudança
        this.ultimoTempo = agora;
    },
    desenhar: function(x, y){

        //Seleciona a linha e coluna correta para desenhar um frame
        var largura = this.imagem.width / this.numColunas;
        var altura = this.imagem.height / this.numLinhas;


        this.context.drawImage(
            this.imagem, 

            //Posição do recorte de imagem na folha de sprite
            largura * this.coluna, 
            altura * this.linha,
            
            //Tamanho da imagem
            largura, 
            altura, 

            //Coordenada de onde vai ser desenhado no canvas
            x, 
            y,

            //Escala no canvas
            largura, 
            altura 

        );
    }
}