
// ------------------------------------------------------------------------
// キャラクター
//  TODO: width, height 等を options としてもらうほうがいい
phina.define('Character', {
  superClass: 'DisplayElement',

  init: function(image) {
    this.superInit();


    this.sprite = Sprite('player').addChildTo(this);
    this.sprite.setSize(90,90);


    this.sprite.tweener

    this.width = 30;
    this.height = 30;


    this.shotInterval = 5;
    this.shotTimer = 0;

    //this.tweener.




    this.timer = 0;



    this.Colision = RectangleShape().addChildTo(this);
    this.Colision.width = this.width;
    this.Colision.height = this.height;
    this.Colision.alpha = 0;

  },



});
