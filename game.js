const config = { //tells phaser how game shd be configured
    type: Phaser.AUTO, //tells how to render, here phaser chooses method to render; either WebGL or Canvas
    width: 800, //dim of game area
    height: 500,
    parent: "game-container", //tells whr to put game inside webpage
    backgroundColor: "#202033",
    scene: {
        preload: preload,
        create: create,
        update: update
    }
};

const game = new Phaser.Game(config); //actually starts d phaser game w given config

function preload() {

}


function create() {

    this.add.text(250, 100, "Dodge & Catch!", { //nos r d pos, then d actual text, then styling
        fontSize: "40px",
        color: "#ffffff"
    });

    this.player = this.add.rectangle(400, 400, 80, 30, 0x65c98b); //a rect that represents d player, store in var if we wanna access it later
    this.cursors = this.input.keyboard.createCursorKeys();
    this.keys = this.input.keyboard.addKeys("A,D");

}


function update(time, delta) {
    const speed = 300;
    if(this.cursors.left.isDown || this.keys.A.isDown){
        this.player.x -= speed * delta / 1000; //divide by 1000 to get in seconds
    }
    if(this.cursors.right.isDown || this.keys.D.isDown){
        this.player.x += speed * delta / 1000; //called frame rate independent movement
    }
    this.player.x = Phaser.Math.Clamp(this.player.x,40,740)
}