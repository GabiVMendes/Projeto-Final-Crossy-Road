function Carro(context, imagem, imgMapa, rua /*imgExplosao*/){
    this.context = context
    this.imagem = imagem; 
    this.imgMapa = imgMapa;
    this.rua = rua;
    this.faixas = this.rua.faixas;
    this.x = 0;
    this.y = 0;
    this.velocidade = 0;
    this.spritesheet = new Spritesheet(context, imagem, 1, 8);
    this.spritesheet.intervalo = 100;

}

Carro.prototype ={
    atualizar: function(){
        this.x += this.velocidade * this.animacao.decorrido / 1000;
        
        if (this.x > this.imgMapa.width){
            this.animacao.excluirSprite(this);
            this.colisor.excluirSprite(this);
        }
    },
    desenhar: function(){         
      this.spritesheet.desenhar(this.x, this.y);
      this.spritesheet.proximoQuadro();
      desenharRetangulos(this.context, this.retangulosColisao());
    },
    retangulosColisao: function(){
      // Frame do carro: 125 x 90 px. O retângulo cobre a lataria (um pouco menor que o desenho)
      return [
         {x: this.x+6, y: this.y+40, largura: 113, altura: 40}
      ];
   },
   colidiuCom: function(){
    
   }
}
