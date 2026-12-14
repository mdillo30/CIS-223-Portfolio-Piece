//hi

// This is code that we built in class that is a player class and object
// I added a enemy class that will try to get to the player and destroy them

class Player {
    constructor(xPos, yPos) {
        // Player position via X-axis and Y-axis
        this.position = {
            x: xPos,
            y: yPos
        };
        // Direction player is facing in degrees
        this.angleDegrees = 0;
        // Circle size in diameter
        this.size = 30;

        this.moveSpeed = 3;

        // Velocity of player on X-axis and Y-axis
        this.velocity = {
            x: 0,
            y: 0
        };

        this.keyMap = {
            up: "w",
            down: "s",
            left: "a",
            right: "d"
        };

        // Create a set for held keys
        // in temporary constant
        const keysHeld = new Set();

        // Add pressed key to set
        document.addEventListener("keydown", function (evt) {
            keysHeld.add(evt.key);
        });

        // Remove pressed key to set
        document.addEventListener("keyup", function (evt) {
            keysHeld.delete(evt.key);
        });

        // Store set in this object
        this.keysHeld = keysHeld;

        // Create the weapon
        this.weapon = new MyCustomWeapon(this);
    }

    
    update(){
        this.velocity.x = 0;
        this.velocity.y = 0;

        // Change velocity based on WASD keys down
        if (this.keysHeld.has(this.keyMap.up)){
            this.velocity.y += -this.moveSpeed;
        } 
        if (this.keysHeld.has(this.keyMap.down)){
            this.velocity.y += this.moveSpeed;
        }
        if (this.keysHeld.has(this.keyMap.right)){
            this.velocity.x += this.moveSpeed;
        }
        if (this.keysHeld.has(this.keyMap.left)){
            this.velocity.x += -this.moveSpeed;
        }
        

        // Coerce booleans to numbers
        // to set velocity based on key presses
        // this.velocity.x = (this.keysHeld.has("d") - this.keysHeld.has("a")) * this.moveSpeed;

        // Change angle to point toward mouse from player
        this.angleDegrees = atan2(mouseY - this.position.y, mouseX - this.position.x);

        // Move position based on velocity
        this.position.x += this.velocity.x;
        this.position.y += this.velocity.y;

        // Update weapon
        this.weapon.update();
    }
    
    render() {
        // Save current transformation
        push();
        // Move origin to position
        translate(this.position.x, this.position.y);
        // Rotate coordinates
        rotate(this.angleDegrees);
        // Draw weapon
        this.weapon.render();
        // Draw player
        circle(0, 0, this.size);
        // Restore transformation (so that other things are not rotated)
        pop();

    } 
}

//Here is the weapon class that I built for this game.
class Enemy {
    constructor(xPos, yPos) {
        this.position = {
            x: xPos,
            y: yPos
        };

        this.size = 20;
        this.angleDegrees = 180;
        this.moveSpeed = 3;
        this.isDestroyed = false;

        this.velocity = {
            x: 0,
            y: 0
        };
    }

    checkBulletCollision(projectiles) {
        for (let i = projectiles.length - 1; i >= 0; i--) {
            let projectile = projectiles[i];

            let distanceBetween = dist(
                this.position.x,
                this.position.y,
                projectile.position.x,
                projectile.position.y
            );

            if (distanceBetween < (this.size + projectile.diameter) / 2) {
                projectiles.splice(i, 1);
                this.isDestroyed = true;
                score += 1; 
                return;
            }
        }
    }

    update(player) {
        if (this.isDestroyed) return;

        // Check projectile collision
        this.checkBulletCollision(player.weapon.projectiles);

        if (this.isDestroyed) return;

        // Set the angle to face the player
        this.angleDegrees = atan2(
            player.position.y - this.position.y,
            player.position.x - this.position.x
        );

        // Sets the velocity based on the angle and move speed
        this.velocity.x = cos(this.angleDegrees) * this.moveSpeed;
        this.velocity.y = sin(this.angleDegrees) * this.moveSpeed;

        // Moves the enemy
        this.position.x += this.velocity.x;
        this.position.y += this.velocity.y;
    }

    render() {
        if (this.isDestroyed) return;

        push();

        translate(this.position.x, this.position.y);
        fill("red");
        circle(0, 0, this.size);

        pop();
    }
}

//This sets the height of the enemies to a random number between two specified numbers. 
let randomHeight = random(1,450);

//Re used code from class to initialize the player
const playerObj = new Player(50, 250);

//This creates an array to hold the enemy objects and sets their spaw time
let enemies = [];
let lastSpawnTime = 0;
let spawnInterval = 1000;
//Variables to control the win/lose conditions
let gameOver = false;
let gameWin = false;
let score = 0;
let block;

function setup() {
    createCanvas(500, 500);
    angleMode(DEGREES);
    textSize(20);

}

//This code renders the game and UI for the player.
function draw() {
    background(220);
    textSize(20);
   fill(0);
    text("Score: " + score, 10, 30);
    if (gameOver) {
        textSize(40);
        textAlign(CENTER);
        text("GAME OVER", 250, 250);
        noLoop();
        return;
    }

    if (gameWin) {
        textSize(40);
        textAlign(CENTER);
        text("YOU WIN!", 250, 250);
        noLoop();
        return;
    }

    if (kb.pressing('up')) {
        playerObj.position.y = -playerObj.moveSpeed;
    }

    //this is re used code from class to create the player object
    // Update and draw player
    playerObj.update();
    playerObj.render();

    // 
    if (millis() - lastSpawnTime >= spawnInterval) {
        enemies.push(new Enemy(450, randomHeight(50, 450)));
        lastSpawnTime = millis();
    }

    // update and draw all enemies
    for (let i = 0; i < enemies.length; i++) {
        enemies[i].update(playerObj);
        enemies[i].render();
    }
    // check for collision with player
for (let i = 0; i < enemies.length; i++) {
    let distance = dist(
        enemies[i].position.x,
        enemies[i].position.y,
        playerObj.position.x,
        playerObj.position.y
    );
    //checks if the enemy has hit the player and ends the game if it has.
    if (distance < (enemies[i].size / 2 + playerObj.size / 2)) {
        gameOver = true;
    }
    //checks if the player has reached a score of 10 and ends the game if it has.
    if (score >= 10) {
        gameWin = true;
}
}
}
