function Caminha(context, imgCaminha, imgMapa ){
    this.context = context;
    this.imgCaminha = imgCaminha;
    this.imgMapa = imgMapa;
    this.largura = imgCaminha.width;
    this.altura = imgCaminha.height;
    this.x = imgMapa.width / 2 - this.largura / 2;
    this.y = imgMapa.height - (this.altura + 1850);
    

}

Caminha.prototype ={
    atualizar: function(){
    },

    desenhar: function(){
        this.context.drawImage(this.imgCaminha, 0, 0, 160, 128, this.x, this.y, 160, 128);
        desenharRetangulos(this.context, this.retangulosColisao());
    },
    retangulosColisao: function(){
        return [
             {x: this.x +28, y: this.y +17, largura: 116, altura: 28}
        ]
    },
    colidiuCom: function(){
        
    }
}