//義に触れるとポイントアップ。義以外、義ならざるものに当たると爆発して死ぬ

phina.define('MainScene', {
  superClass: 'DisplayScene',

  init: function(options) {
    this.superInit(options);

    GameMain = this;
    // 各レイヤー追加
    var layerBG = this.layerBackGround = Layer (this);
    var layerChar = this.layerCharacter = Layer (this);




    var titile = Label({
      text:"STAY HOME",
      fontSize:30,
      fontWeight:"bold",
      fontFamily:"'def'",
      fill:"white",
      scaleY:0,
    }).addChildTo(this).setPosition(this.gridX.center(),this.gridY.center(-5));



    titile.tweener
    .clear()
    .to({scaleY:1}, 1000,"easeOutCubic")
    .wait(3000)
    .to({scaleY:0}, 400,"easeOutCubic")





    this.enemySpeed = 14;
    this.nextEnemy = 15;


    this.bulletGroup = DisplayElement().addChildTo(this);


    var layerHUD = this.layerHUD = Layer (this);


    var back = Sprite('back').addChildTo(layerBG);
    back.setSize(SCREEN_WIDTH,SCREEN_HEIGHT);
    back.setPosition(this.gridX.center(),this.gridY.center());

    var scene = this;



    //マウスホイールの動き 武器選択につかえるかも
    //controller.prev.on('on', function() {selector.prev();});
    //controller.next.on('on', function() {selector.next();});


      this.timer = 0;
      this.score = 0;

      
    this.player = Sprite('player').addChildTo(this);
    this.player.setSize(110,110);
    this.player.setPosition(this.gridX.center(-0.1),this.gridY.center(3.1));


    this.isTouch = false;


    var serf = this;
    

    this.kumotimer = 0;

    this.onpointstart = function() {
      if (!this.isTouch) {

        SoundManager.play("hit");
        this.player.setImage('player2');
        this.player.setSize(110,110);

        this.isTouch = true;

        this.player.tweener
        .clear()
        //    .to({scaleX:20,scaleY:20}, 800,"easeOutCubic")
        .by({x:230,y:-100,scaleY:0.5,scaleX:0.5}, 200)    
        .call(function(){
          serf.gameOver();
        })

  
      }
    }



    this.kumoLimit = 50;
  
  

  },


  update: function(app) {
    this.score++;
    if(!this.isTouch){
      this.timer += app.deltaTime;

    }

    if(this.kumotimer % this.kumoLimit == 0){
      var enemy = Enemy().addChildTo(this);
      this.kumotimer = 0;

      var random =  Math.floor((Math.random() * 300));
      random += 50;

      this.kumoLimit = random;

    }
    this.kumotimer++;


  },

  gameOver:function(){


    var rect = RectangleShape({
      width:SCREEN_WIDTH,
      height:SCREEN_HEIGHT
     }).addChildTo(this);

     rect.fill = 'white';
     rect.setPosition(this.gridX.center(),this.gridY.center());
     rect.alpha = 0;


     var self = this;


    var gameoverLabel = Label({
      text:"GAME OVER",
      fontSize:50,
      fontWeight:"bold",
      fontFamily:"'def'",
      fill:"Black",
      scaleY:0,
    }).addChildTo(this).setPosition(this.gridX.center(),this.gridY.center(-6));



    gameoverLabel.tweener
    .clear()
    .wait(3000)
    .to({scaleY:1}, 1000,"easeOutCubic");



     rect.tweener
     .clear()
      .wait(1000)
      .to({alpha:0.8}, 2000,"easeOutCubic")
      .wait(2000)
     .call(function(){
        var dialog = GameOverDialog({
          score: Math.floor(self.timer / 1000),
        });
        self.app.pushScene(dialog);
    
        dialog.onexit = function() {
          self.exit('main');
        };

    })





  },




  

});



phina.define('Enemy', {
  superClass: 'DisplayElement',

  init: function() {
    this.superInit();


    this.tag = "enemy";

    this.width =40;
    this.height =40;


    this.sprite = Sprite('kumo').addChildTo(this);
    this.sprite.setSize(100,100);

    this.x = SCREEN_WIDTH + 100;
    this.y = Math.floor( Math.random() * FLOOR_Y );


    var random = Math.random() * 20;
    random += 3;

    random /= 10;

    this.vx = -random;

    




  },

  update: function(app) {

    this.x += this.vx;

    if(this.x < -100){
      this.remove();
    }

  },

});


phina.define('GameOverDialog', {
  superClass: 'DisplayScene',

  init: function(options) {
    this.superInit({
      width: SCREEN_WIDTH,
      height: SCREEN_HEIGHT,
    });

    SoundManager.stopMusic();


    var utyo_icon = DisplayElement().addChildTo(this);
    utyo_icon.width = 230;
    utyo_icon.height = 80;
    utyo_icon.setPosition(this.gridX.center(4.8),this.gridY.center(7.2));
    utyo_icon.sprite = Sprite('utyo').addChildTo(utyo_icon);
    utyo_icon.sprite.width = 80;
    utyo_icon.sprite.height = 80;
    utyo_icon.sprite.x = -95;
    utyo_icon.name = Label('@utyo').addChildTo(utyo_icon);
    utyo_icon.name.fill = '#FFFFFF'; // 色を変更
    utyo_icon.name.fontSize = 34; // フォントサイズを変更
    utyo_icon.name.x = 34; // フォントサイズを変更
    utyo_icon.name.fontFamily = 'def'; // フォントサイズを変更



    
    // タッチ判定を有効に
    utyo_icon.setInteractive(true);
    // タッチ終了時に発火
    utyo_icon.onclick = function() {
        window.open("http://twitter.com/utyo");
    };

    utyo_icon.scaleY = 0; // フォントサイズを変更

    utyo_icon.tweener.clear()
    .to({scaleY:1}, 0,"easeOutQuart");

    this.backgroundColor = 'rgba(0, 0, 0, 0.5)';

    this.fromJSON({
      children: {
        frame: {
          className: 'RectangleShape',
          x: this.gridX.center(),
          y: this.gridY.center(-1.5),
          cornerRadius: 6,
          fill: 'hsl(50, 100%, 90%)',
          stroke: 'brown',
          width: 460,
          height: 220,
        },
        scoreText: {
          className: 'Label',
          fontSize: 32,
          x: this.gridX.center(),
          y: this.gridY.center(-2.5),
          fontFamily:'def',
          fill: '#CFA551',
          text: 'TIME',
        },
        scoreLabel: {
          className: 'Label',
          fontSize: 62,
          x: this.gridX.center(),
          y: this.gridY.center(-1),
          fontSize: 48,
          fill: 'white',
          stroke: 'black',
          fontFamily:'def',
          strokeWidth: 8,
          text: '',
        },
        btnOK: {
          className: 'Button',
          x: this.gridX.center(-2.1),
          y: this.gridY.center(1.5),
          width: this.gridX.span(3.5),
          height: this.gridY.span(1.5),
          fill: 'orange',
          stroke: 'brown',
          text: 'RETRY',
          fontFamily:'def',
          fontSize: 26,
        },
        btnShare: {
          className: 'Button',
          x: this.gridX.center(2.1),
          y: this.gridY.center(1.5),
          width: this.gridX.span(3.5),
          height: this.gridY.span(1.5),
          fill: 'orange',
          stroke: 'brown',
          text: 'SHARE',
          fontFamily:'def',
          fontSize: 26,
        },
        btnTop: {
          className: 'Button',
          x: this.gridX.center(),
          y: this.gridY.center(4.3),
          width: this.gridX.span(3.5),
          height: this.gridY.span(1.5),
          fill: 'orange',
          stroke: 'brown',
          text: 'TOP',
          fontFamily:'def',
          fontSize: 26,
        },
      }
    });



    this.btnTop.onclick = function() {
      window.open("https://cachacacha.com");
    };

    this.btnOK.onpush = function() {
      this.exit();
    }.bind(this);
    this.btnShare.onclick = function() {
      var url = Twitter.createURL({
        text: 'SCORE: {score} 秒家にいた'.format(options),
        hashtags: 'stayhome,かちゃコム',
        url: location.href,
      });
      window.open(url, 'share window', 'width=480, height=320');
    }.bind(this);

    this.scoreLabel.text =  options.score + " s";

  },




});

