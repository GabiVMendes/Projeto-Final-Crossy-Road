function Dogui(context, teclado, imagem, imgMapa/*, imgExplosao*/){
    this.context= context;
    this.teclado = teclado;
    this.imagem = imagem;
    this.imgMapa = imgMapa;
    this.x = 0;
    this.y = 0;
    this.velocidade = 0;
    this.dormindo = false;
    this.andando = false;   // true só quando o Dogui realmente saiu do lugar neste quadro
    // Para onde o Dogui está virado: 0 = esquerda | 1 = direita | 2 = frente (para baixo) | 3 = costas (para cima)
    this.direcao = 3;
    // Tamanho de 1 frame da folha Dogui2.png (9 linhas x 8 colunas)
    this.largura = imagem.width / 8;
    this.altura = imagem.height / 9;

    // Linhas da folha:
    // 0 a 3 = PARADO (esquerda, direita, frente, costas)
    // 4 a 7 = ANDANDO (esquerda, direita, frente, costas)
    // 8     = DORMINDO
    this.spritesheet = new Spritesheet(context, imagem, 9, 8);
    this.spritesheet.linha = 3;
    this.spritesheet.intervalo = 100;
    //this.imgDesmaio = imgExplosao;
}
Dogui.prototype = {
    atualizar: function(){
        if (this.dormindo) return;

        //incremento
        var incremento =
        this.velocidade * this.animacao.decorrido/1000; //Atualiza animação

        // Quais teclas estão pressionadas agora
        var esquerda = this.teclado.pressionada(SETA_ESQUERDA)||this.teclado.pressionada(TCL_A_M)||this.teclado.pressionada(TCL_A_m);
        var direita = this.teclado.pressionada(SETA_DIREITA)||this.teclado.pressionada(TCL_D_M)||this.teclado.pressionada(TCL_D_m);
        var cima = this.teclado.pressionada(SETA_ACIMA)||this.teclado.pressionada(TCL_W_M)||this.teclado.pressionada(TCL_W_m);
        var baixo = this.teclado.pressionada(SETA_ABAIXO)||this.teclado.pressionada(TCL_S_M)||this.teclado.pressionada(TCL_S_m);

        // Quanto o Dogui se move neste quadro (começa em 0 = parado)
        var dx = 0;
        var dy = 0;

        if (esquerda && this.x > 0) dx -= incremento;// Não deixa o Dogui ultrapassar o limite esquerdo da tela
        if (direita && this.x < this.imgMapa.width - this.largura) dx += incremento;// Não deixa o Dogui ultrapassar o limite direito
        if (cima && this.y > 0) dy -= incremento;// Não deixa o Dogui ultrapassar o limite de cima
        if (baixo && this.y < this.imgMapa.height - this.altura) dy += incremento;// Não deixa o Dogui ultrapassar o limite de baixo

        this.x += dx;
        this.y += dy;

        // Só está "andando" se a posição realmente mudou
        // (segurar a tecla contra a borda do mapa, ou esquerda + direita juntas, deixa o Dogui parado)
        this.andando = (dx !== 0 || dy !== 0);

        // Para onde ele fica virado: a tecla pressionada define a direção
        if (esquerda) this.direcao = 0;
        else if (direita) this.direcao = 1;
        else if (cima) this.direcao = 2;
        else if (baixo) this.direcao = 3;
   },
   desenhar: function() {
        if (this.dormindo){
            this.spritesheet.linha = 8;                   // dormindo
            this.spritesheet.proximoQuadro();             // a soneca é animada
        } else if (this.andando){
            this.spritesheet.linha = 4 + this.direcao;    // linhas 4 a 7: animação de caminhar
            this.spritesheet.proximoQuadro();             // só troca de frame enquanto anda
        } else {
            this.spritesheet.linha = this.direcao;        // linhas 0 a 3: pose parado
            this.spritesheet.coluna = 0;                  // sempre o mesmo frame (nada de animação)
        }

        this.spritesheet.desenhar(this.x, this.y);
        desenharRetangulos(this.context, this.retangulosColisao());
   },
   retangulosColisao: function() {
      // Frame do Dogui: 64 x 64 px. Um retângulo no corpo, menor que o desenho
      return [
         {x: this.x+12, y: this.y+14, largura: 40, altura: 44}
      ];
   },
   colidiuCom: function(outro) {// criar uma animação para desmaio
      // Se colidiu com um Carro, volta para o ponto de partida
        if (outro instanceof Carro) {
            this.posicionar();
            this.direcao = 3;
        } else if (outro instanceof Caminha) {
            if (this.dormindo) return;
            this.dormindo = true;
            this.andando = false;

            setTimeout(() => {
                this.posicionar();
                this.direcao = 3;
                this.dormindo = false;
            }, 4000);
        } else if (outro instanceof Frutas){
            var velocidadeInicial = this.velocidade;

            this.velocidade = this.velocidade + 100;
            
            setTimeout(() => {
                this.velocidade = velocidadeInicial;
                return this.velocidade;
            }, 5000);            
        }
       
    },

    posicionar: function() {
      var canvas = this.imgMapa;
      this.x = canvas.width / 2 - this.largura / 2;
      this.y = canvas.height - this.altura;
   }
}