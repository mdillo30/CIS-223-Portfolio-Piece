createCanvas(500, 500);

let player = new Sprite();
player.x = halfWidth - 200;
player.y = halfHeight;
player.diameter = 50;
player.color = 'blue';

let goalTop = new Sprite();
goalTop.x = width - 20;
goalTop.y = 200;
goalTop.width = 60;
goalTop.height = 10;
goalTop.color = 'white';
goalTop.physics = STATIC;

let goalBottom = new Sprite();
goalBottom.x = width - 20;
goalBottom.y = height - 210;
goalBottom.width = 60;
goalBottom.height = 10;
goalBottom.color = 'white';
goalBottom.physics = STATIC;

let ball = new Sprite();
ball.x = random(100, width - 300);
ball.y = random(50, height - 50);
ball.diameter = 30;
ball.color = 'red';
ball.physics = DYNAMIC;

let goalie = new Sprite();
goalie.x = width - 70;
goalie.y = random(200, height - 200);
goalie.diameter = 10;
goalie.color = 'green';
goalie.physics = KINEMATIC;
goalie.vel.y = 1;

let enemies = [];
let lastSpawnTime = 0;
let spawnInterval = 1000;
function update() {
	background('grey');
	textAlign(CENTER);
	textSize(20);
	if (kb.pressing('w')) player.vel.y = -4;
	if (kb.pressing('s')) player.vel.y = 4;
	if (kb.pressing('a')) player.vel.x = -4;
	if (kb.pressing('d')) player.vel.x = 4;
	if (kb.pressed('space')) player.vel.x = 0, player.vel.y = 0;
	if (kb.pressed('r')) 

	if (player.x < 0) player.x = 0;
	if (player.x > width) player.x = width;
	if (player.y <0) player.y = 0;
	if (player.y > height) player.y = height;
	
	if (ball.x <0) ball.x = random(100, width - 300), ball.vel.y = 0, ball.vel.x = 0;
	if (ball.x > width) ball.x = random(100, width - 300), ball.vel.y = 0, ball.vel.x = 0;
	if (ball.y <0) ball.y = random(50, height - 50), ball.vel.y = 0, ball.vel.x = 0;
	if (ball.y > height) ball.y = random(50, height - 50), ball.vel.y = 0, ball.vel.x = 0;

	if (goalie.y < 180) goalie.vel.y = 2;
	if (goalie.y > height - 190) goalie.vel.y = -2;




	if (ball.x > width - 50 && ball.y > 200 && ball.y < height - 200) {
		textSize(40);
		textAlign(CENTER);
		text("YOU WIN!", 250, 250);
		noLoop();
		return;
	}
}
