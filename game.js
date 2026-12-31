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
    this.gameOver = false;

    this.player = this.add.rectangle(400, 400, 80, 30, 0x65c98b); //a rect that represents d player, store in var if we wanna access it later

    this.score = 0;
    this.lives = 3;
    this.scoreText = this.add.text(20,20,"Score: 0", { //textbox that shows current phaser scene score
        fontSize: "24px",
        color: "#ffffff"
    });
    this.livesText = this.add.text(650,20,"Lives: 3", { //textbox that shows lives
        fontSize: "24px",
        color: "#ffffff"
    });

    this.cursors = this.input.keyboard.createCursorKeys();
    this.keys = this.input.keyboard.addKeys("A,D");

    this.items = []; //array that stores d falling objs
    this.time.addEvent({
        delay: 1000, //wait 1000ms b/w each exec
        callback: spawnItem, //tells what func to exec when times up
        callbackScope: this, //must make sure its in d current phaser scene 
        loop: true //repeat timer cont.
    });
}

function spawnItem(){
    if(this.gameOver){
        return;
    }
    const x = Phaser.Math.Between(30,770); //random no in that range, stored in x, represents x coord of d obj, random so that it generates all over d screen
    let type;
    let color;
    if(Math.random() < 0.7){ //generates a decimal b/w 0,1 (here prob of getting good is more than bad)
        type = "good";
        color = 0xff5555; //red
    }else{
        type = "bad";
        color = 0xaaaaaa; //grey
    }
    const shape = this.add.rectangle(x,0,25,25,color); //creates a rect for d obj n gives color acc to type
    this.items.push({ //add obj to d array of falling objs
        shape: shape,
        type: type
    });
}

function update(time, delta) {
    if(this.gameOver){ //if game is over, return imm
        return;
    }

    const speed = 300;
    if(this.cursors.left.isDown || this.keys.A.isDown){
        this.player.x -= speed * delta / 1000; //divide by 1000 to get in seconds
    }
    if(this.cursors.right.isDown || this.keys.D.isDown){
        this.player.x += speed * delta / 1000; //called frame rate independent movement
    }
    this.player.x = Phaser.Math.Clamp(this.player.x,40,740) //keep player inside d screen (restrict)

    for(let i = this.items.length -1; i >= 0; i--){ //backward loop to avoid skipping items
        let item = this.items[i]; //current item
        item.shape.y += 300 * delta / 1000; // y axis FLIPPED, DOWN +; UP - , obj goes down
        if(item.shape.y > 530){
            item.shape.destroy(); //remove obj rect from screen
            this.items.splice(i, 1); //remove from array
            continue;
        }

        const collided = Phaser.Geom.Intersects.RectangleToRectangle( //checks if d rects collided n returns boolean val
            this.player.getBounds(), //player pos, rect dims
            item.shape.getBounds() //falling obj pos, rect dims
        );
        if(collided){
            if(item.type == "good"){ //if d falling obj is good
                this.score += 10; //increase score n disp it
                this.scoreText.setText("Score: " + this.score); //setText is phasers thing for displaying changed text
            }else{
                this.lives--;
                this.livesText.setText("Lives: " + this.lives);
            }
            item.shape.destroy(); //remove d collided obj from screen to prevent repeated collisions
            this.items.splice(i, 1); //remove from array
        
            if(this.lives <= 0){
                this.gameOver = true; //game is over

                for(let i = 0; i < this.items.length; i++){ //remove remaining falling objects when no more lives left
                    this.items[i].shape.destroy(); //remove obj from screen
                }
                this.items = []; //empty d array

                this.add.text(270, 230, "GAME OVER!",{ //textbox
                    fontSize: "45px",
                    color: "#ff5555"
                });
                return;
            }
        }
    }
}