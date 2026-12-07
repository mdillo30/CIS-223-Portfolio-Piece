class Weapon {
    constructor(attachedPlayer) {
        this.player = attachedPlayer;

        this.barrelLength = 40;
        this.barrelWidth = 8;

        this.projectiles = [];

        this.projectileSpeed = 5;

        document.addEventListener("click", this.shoot.bind(this));
    }

    update() {
        for(const projectile of this.projectiles) {
            projectile.update();
            projectile.render();
        }
    }

    render() {
        rect(0, -this.barrelWidth / 2, this.barrelLength, this.barrelWidth);
    }

    shoot() {
        const angle = this.player.angleDegrees;

        const xPos = this.player.position.x + cos(angle) * this.barrelLength;
        const yPos = this.player.position.y + sin(angle) * this.barrelLength;

        const position = {x: xPos, y: yPos};

        const xVel = cos(angle) * this.projectileSpeed;
        const yVel = sin(angle) * this.projectileSpeed;

        const velocity = {x: xVel, y: yVel};
        const projectile = new Projectile(velocity, position);
        this.projectiles.push(projectile);
    }
}

class Projectile {
    constructor(startVelocity, startPosition) {
        this.velocity = startVelocity;

        this.position = startPosition;

        this.diameter = 6;
    }

    update() {
        this.position.x += this.velocity.x;
        this.position.y += this.velocity.y;
    }

    render() {
        circle(this.position.x, this.position.y, this.diameter);
    }
}

class MyCustomWeapon extends Weapon {
    constructor(attachedPlayer) {
        super(attachedPlayer);

        this.projectileSpeed = 3;
    }

    render() {
        push();

        fill("pink");

        super.render();

        pop();
    }
}