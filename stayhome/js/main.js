/*
 * Virtual GameController
 
 TODO: トグルスイッチ → 仮想パッドON/OFF
 TODO: grid でなんとなく配置している部品をち再配置
 
 */

'use strict';

phina.globalize();

var SCREEN_WIDTH    = 640;
var SCREEN_HEIGHT   = 960;

// ------------------------------------------------------------------------
// 設定

var MAX_ANIME_FPS = 10;
var MAX_SPEED = 820;  // dot/s
var CHARA_WIDTH = 64;
var CHARA_HEIGHT = 65;

var GameMain;

var STICK_MARGIN = 30;
var STICK_OPTION = {
  radius: 110,
  fill: '#cccccc',
  alpha: 1,

  stick: {
    radius: 60,
    fill: 'white',
    alpha: 1,
    strokeWidth:10,


  },
};




var WHEEL_THRESHOLD = 100;

var BUTTON_POSITION = {x: 860, y: 540};
var BUTTON_SHADOW_OFF = 20;
var BUTTON_SHADOW_ON = 8;
var BUTTON_ALPHA = 0.6;
var BUTTON_OPTION = {
  padding: BUTTON_SHADOW_OFF,
  radius: 48,
  fill: '#f93',
  stroke: '#962',
  strokeWidth: 2,
  shadow: 'rgba(0, 0, 0, 0.8)',
  shadowBlur: BUTTON_SHADOW_OFF,
};


var FLOOR_HEIGHT    = 615;
var FLOOR_Y         = SCREEN_HEIGHT-FLOOR_HEIGHT;
var SPEED           = 15;
var SCORE_BOX_HEIGHT= 250;
var TILE_WIDTH = 32;



// ------------------------------------------------------------------------
// アセット

var ASSETS = {
  image: {

    player: './image/Player.png',
    player2: './image/Player2.png',

    back: './image/back.png',

    utyo: './image/utyo.png',


    kumo: './image/kumo.png',

  },



  sound:{
    'hit': './sound/kick-high1.mp3',
    'coin': './sound/coin.wav',


  },

  font:{
      'def': './font/FAMania.woff',
    },
    
};

// ------------------------------------------------------------------------
// phina 拡張

// keep の不具合対応 & 速度指定版
FrameAnimation.prototype.gotoAndPlay2 = function(name, keep, rate) {
  this.gotoAndPlay(name, keep);
  this.currentAnimationName = name;
  this.rate = rate;

  return this;
};

FrameAnimation.prototype.update = function(app) {
  if (this.paused) return ;
  if (!this.currentAnimation) return ;

  if (this.finished) {
    this.finished = false;
    this.currentFrameIndex = 0;
    return ;
  }

  // ++this.frame;
  // if (this.frame%this.currentAnimation.frequency === 0) {
  //   ++this.currentFrameIndex;
  //   this._updateFrame();
  // }

  var fps = this.currentAnimation.frequency * (this.rate || 1);

  this.frame += app.deltaTime;
  if (this.frame * fps >= 1000) {
    this.frame -= 1000 / fps;
    this.currentFrameIndex ++;
    this._updateFrame();
  }
  
};

// 座標を矩形内に収める
Vector2.prototype.cageIn = function(rect) {
  if (this.x < rect.left) this.x = rect.left;
  else if (this.x > rect.right) this.x = rect.right;

  if (this.y < rect.top) this.y = rect.top;
  else if (this.y > rect.bottom) this.y = rect.bottom;

  return this;
};

// hitTestCircle の不具合対応
Object2D.prototype.hitTestCircle = function(x, y) {
  // 円判定
  var p = this.globalToLocal(phina.geom.Vector2(x, y))
    .add(Vector2.sub(this.origin, {x: 0.5, y: 0.5}).mul(this.radius * 2));

  if (((p.x)*(p.x)+(p.y)*(p.y)) < (this.radius*this.radius)) {
      return true;
  }

  return false;
};





// ------------------------------------------------------------------------
// ゲーム

var Layer = function (scene) {
  return DisplayElement()
    .addChildTo(scene)
    .setSize(scene.width, scene.height)
    .setOrigin(0, 0);
};



phina.main(function() {
  var app = GameApp({
    width: SCREEN_WIDTH,
    height: SCREEN_HEIGHT,
    startLabel: 'Loading',
    assets: ASSETS,
  });

  // app.enableStats();
  app.replaceScene(SceneSequence());
  app.run();
});


  // SceneSequenceクラス
  phina.define("SceneSequence", {
    superClass: "phina.game.ManagerScene",
  
    // 初期化
    init: function() {
      this.superInit({
        scenes: [
  
          {
            label: "Loading", // ラベル。参照用
            className: "LoadingScene", // シーンAのクラス名
            nextLabel:'main'
          },
          {
            label: "Title", // ラベル。参照用
            className: "TitleScene", // シーンAのクラス名
          },
          {
            label: "main",
            className: "MainScene",
          },

        ]
      });
    }
  });
  
  phina.define("LoadingScene", {
    superClass: "phina.game.LoadingScene",
  
    init: function(params) {
      this.superInit({
        assets: ASSETS,
        exitType: "auto",
  
      });
  
  
    }
  
  });
