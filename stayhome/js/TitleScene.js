//義に触れるとポイントアップ。義以外、義ならざるものに当たると爆発して死ぬ

phina.define('TitleScene', {
  superClass: 'DisplayScene',

  init: function(options) {
    this.superInit(options);

    GameMain = this;
    // 各レイヤー追加
    var layerBG = this.layerBackGround = Layer (this);
    var layerChar = this.layerCharacter = Layer (this);

    this.enemySpeed = 14;
    this.nextEnemy = 15;


    this.bulletGroup = DisplayElement().addChildTo(this);
    this.effectGroup = DisplayElement().addChildTo(this);
    this.enemyGroup = DisplayElement().addChildTo(this);


    var layerHUD = this.layerHUD = Layer (this);

    var back = Sprite('back').addChildTo(layerBG);
    back.setSize(SCREEN_WIDTH,SCREEN_HEIGHT);
    back.setPosition(this.gridX.center(),this.gridY.center());





    this.fromJSON({
      children: {

        btnTop: {
          className: 'Button',
          x: this.gridX.center(),
          y: this.gridY.center(5.5),
          width: this.gridX.span(4),
          height: this.gridY.span(1.5),
          fill: 'green',
          stroke: 'white',
          text: 'START',
          fontFamily:'def',
          fontSize: 23,
        },

        Title: {
          className: 'Label',
          x: this.gridX.center(),
          y: this.gridY.center(-5),
          width: this.gridX.span(4),
          height: this.gridY.span(1.5),
          fill: 'white',
          text: 'STAY HOME',
          fontFamily:'def',
          fontSize: 40,
        },
      }
    });






    
    this.onclick = function() {
      if (!this.isStart) {
        var context = phina.asset.Sound.getAudioContext();
        context.resume();
        SoundManager.play("coin");

        this.exit('main');


      }
    }
  

  },





});

