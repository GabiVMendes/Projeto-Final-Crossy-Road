function Camera(context, player, fundoImg ){
    this.context = context;
    this.player = player;
    this.fundoImg = fundoImg;
    this.heightCamera = context.canvas.height;
    this.widthCamera = context.canvas.width;
    this.x = 0;
    this.y = 0;

    //tamanho da camera:
    this.heightCamera = this.context.canvas.height;
    this.widthCamera = this.context.canvas.width;

    //player 
    var velocidade = this.player.velocidade;
}


Camera.prototype = {
    movimentar: function(){       
        //Acompanhar player:
        this.x = 0;

        // topo da câmera = Dogui a 70% da altura da tela
        this.y = this.player.y - this.heightCamera * 0.7;

        // não sai do mapa: entre 0 e (altura do mapa - altura da câmera)
        var maxY = this.fundoImg.height - this.heightCamera;
        if (this.y < 0) this.y = 0;
        if (this.y > maxY) this.y = maxY;
          
    }, 
    desenhar:function(){

    }, 
    posicionarCanvas: function() {
      var posicao = this.player.posicionar();
      return posicao;
   }

}