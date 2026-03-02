const ftlAnimation = require('./utils/ftlAnimation');

class Player {
    constructor(name) {
        this.name = name;
        this.resources = {
            fuel: 100,
            food: 100,
            crew: 10
        };
        this.location = 'Earth';
        this.exploredPlanets = [];
        this.inventory = [];
    }

    async travelToLocation(name, distance, description) {
        await ftlAnimation();
        this.location = name;
        this.resources.fuel -= distance;
        this.exploredPlanets.push(name);
        console.log(`\n🚀 Arrived at ${name}! ${description ? description : ''} The crew cheers and the ship sensors beep with excitement.`);
        if (this.inventory.length > 0) {
            console.log(`\n[Inventory] You have: ${this.inventory.join(', ')}`);
        }
    }
}

module.exports = Player;
