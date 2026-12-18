function Frutas(context, imgMapa, imgMaca, imgManga){
    this.context = context;
    this.imgMapa = imgMapa;
    this.imgMaca = imgMaca;
    this.imgManga = imgManga;
    this.imagem = imgMaca;   // começa com uma imagem válida (nunca com 0)
    this.x = 0;
    this.y = 0;
    // Tamanho de 1 frame: Maca.png e Manga.png têm 1 linha x 6 colunas (384 x 64 px)
    this.largura = 64;
    this.altura = 64;
    this.spritesheet = new Spritesheet(context, this.imagem, 1, 6);
    this.spritesheet.intervalo = 100;
}

Frutas.prototype = {
    escolhaImagem: function (){
        if (Math.random() < 0.5){
            this.imagem = this.imgMaca;
            return this.imagem;
        }else {
            this.imagem = this.imgManga;
            return this.imagem;
        }
    },
    // Devolve true se uma fruta apareceu e false se não apareceu nenhuma
    posicionar: function(){
        //As frutas vão aparecer de forma aleatória e esporadicamente
        function sortear(min, max) {
            return Math.floor(min + Math.random() * (max - min + 1));
        }

        // Limites (em pixels do MAPA) onde a fruta pode ficar:
        var limiteCima = this.imgMapa.height - 1500;   // abaixo da caminha
        var limiteBaixo = this.imgMapa.height - 200;   // antes da grama onde o Dogui começa

        // 1o if : analisa se vão ter frutas ou não
        if (Math.random() - 0.3 < 0.5){
            this.spritesheet.imagem = this.escolhaImagem();

            // x e y já são posições do mapa, então não precisa subtrair o tamanho do mapa
            this.y = sortear(limiteCima, limiteBaixo);
            this.x = sortear(0, this.imgMapa.width - this.largura);
            return true;
        }

        return false;
    },

    atualizar: function(){}, 

    desenhar: function(){
        this.spritesheet.desenhar(this.x, this.y);
        this.spritesheet.proximoQuadro();
        desenharRetangulos(this.context, this.retangulosColisao());
    },

    retangulosColisao: function(){
        // Retângulo um pouco menor que o frame de 64 x 64
        return [
            {x: this.x+8, y: this.y+8, largura: 48, altura: 48}
        ]
    },

    colidiuCom: function(outro){
        if (outro instanceof Dogui){
            this.animacao.excluirSprite(this);
            this.colisor.excluirSprite(this);
        }
    },
}
