const Player = require('./Player');

const story1 = require('./stories/story1');
const story2 = require('./stories/story2');
const story3 = require('./stories/story3');
const story4 = require('./stories/story4');
const story5 = require('./stories/story5');
const story6 = require('./stories/story6');
const story7 = require('./stories/story7');
const story8 = require('./stories/story8');
const story9 = require('./stories/story9');
const story10 = require('./stories/story10');

class Game {
    constructor(story) {
        this.player = new Player('');
        this.planets = [
            { name: 'Vulcania', distance: 20, description: 'A hot, desert world with advanced civilization. (20 light-years from Earth)' },
            { name: 'Anda', distance: 35, description: 'An icy planet, home to the Andans. (35 light-years from Earth)' },
            { name: 'Tella', distance: 50, description: 'A resource-rich planet with a proud people. (50 light-years from Earth)' },
            { name: 'Zarnax Dominion', distance: 70, description: 'The mysterious and militaristic homeworld of the Zarnax, shrouded in nebulae and guarded by a massive fleet. (70 light-years from Earth)' },
            { name: 'Candyara', distance: 60, description: 'A planet of rainbow storms, crystal forests, and rivers of glowing water. Tastes suspiciously sweet. (60 light-years from Earth)' },
            { name: 'Nebulon Prime', distance: 80, description: 'A swirling gas giant with floating cities and legendary karaoke bars. (80 light-years from Earth)' },
            { name: 'Funkulus', distance: 90, description: 'Home of the galaxy’s wildest trading hub, neon lights, and the annual Intergalactic Funk Festival. (90 light-years from Earth)' },
            { name: 'Mittens IV', distance: 55, description: 'A frozen world famous for its snowball duels and mitten exports. (55 light-years from Earth)' },
            { name: 'Soupulon', distance: 40, description: 'A peaceful planet where Vulcania soup is the universal language. (40 light-years from Earth)' }
        ];
        this.storyStep = 0;
        this.story = story;
        this.story1 = story1;
        this.story2 = story2;
        this.story3 = story3;
        this.story4 = story4;
        this.story5 = story5;
        this.story6 = story6;
        this.story7 = story7;
        this.story8 = story8;
        this.story9 = story9;
        this.story10 = story10;
    }

    getCurrentStory() {
        return this.story[this.storyStep];
    }

    makeChoice(choiceIndex) {
        const current = this.getCurrentStory();
        if (current && current.choices && current.choices[choiceIndex]) {
            this.storyStep = current.choices[choiceIndex].next;
            return this.getCurrentStory();
        }
        return null;
    }

    autoAdvance() {
        const current = this.getCurrentStory();
        if (current && typeof current.next === 'number') {
            this.storyStep = current.next;
            return this.getCurrentStory();
        }
        return null;
    }
}

module.exports = Game;
