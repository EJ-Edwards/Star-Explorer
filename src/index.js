const readline = require('readline');
let chalk = require('chalk');
chalk = chalk.default || chalk;
const Game = require('./Game');
const ftlAnimation = require('./utils/ftlAnimation');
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


function askQuestion(rl, question) {
    return new Promise(resolve => rl.question(question, answer => resolve(answer)));
}


async function main() {
    async function handleTravel(step) {
        if (step.travelTo) {
            let distance = 20;
            let description = '';
            if (step.travelTo === 'Vulcania') {
                distance = 20;
                description = 'A hot, desert world with advanced civilization. (20 light-years from Earth)';
            } else if (step.travelTo === 'Anda') {
                distance = 35;
                description = 'An icy planet, home to the Andans. (35 light-years from Earth)';
            } else if (step.travelTo === 'Tella') {
                distance = 50;
                description = 'A resource-rich planet with a proud people. (50 light-years from Earth)';
            } else if (step.travelTo === 'Zarnax Dominion') {
                distance = 70;
                description = 'The mysterious and militaristic homeworld of the Zarnax, shrouded in nebulae and guarded by a massive fleet. (70 light-years from Earth)';
            } else if (step.travelTo === 'Candyara') {
                distance = 60;
                description = 'A planet of rainbow storms, crystal forests, and rivers of glowing water. Tastes suspiciously sweet. (60 light-years from Earth)';
            } else if (step.travelTo === 'Nebulon Prime') {
                distance = 80;
                description = 'A swirling gas giant with floating cities and legendary karaoke bars. (80 light-years from Earth)';
            } else if (step.travelTo === 'Funkulus') {
                distance = 90;
                description = 'Home of the galaxy’s wildest trading hub, neon lights, and the annual Intergalactic Funk Festival. (90 light-years from Earth)';
            } else if (step.travelTo === 'Mittens IV') {
                distance = 55;
                description = 'A frozen world famous for its snowball duels and mitten exports. (55 light-years from Earth)';
            } else if (step.travelTo === 'Soupulon') {
                distance = 40;
                description = 'A peaceful planet where Vulcania soup is the universal language. (40 light-years from Earth)';
            }
            await game.player.travelToLocation(step.travelTo, distance, description);
        }
    }

    if (process.platform === 'win32') {
        process.stdout.write('\x1Bc');
    } else {
        process.stdout.write('\x1B[2J\x1B[0f');
    }


    console.log(chalk.cyan.bold('★ Welcome to Star Explorer! ★'));

    const rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout
    });

    const name = await askQuestion(rl, 'Enter your name, brave explorer: ');

    const missions = [story1, story2, story3, story4, story5, story6, story7, story8, story9, story10];
    let currentMission = 0;
    let story = missions[currentMission];
    let storyStep = 0;
    const game = new Game([]); 
    game.player.name = name;
    console.log(chalk.greenBright(`\nWelcome, Captain ${game.player.name}!\n`));
    await new Promise(res => setTimeout(res, 700));

    function randomEvent(player) {
        const events = [
            {
                text: 'Asteroid field! The ship takes minor damage and you lose some fuel.',
                effect: () => { player.resources.fuel = Math.max(0, player.resources.fuel - 10); },
                color: 'redBright'
            },
            {
                text: 'Found a drifting supply pod! You gain extra food.',
                effect: () => { player.resources.food = (player.resources.food || 0) + 15; },
                color: 'greenBright'
            },
            {
                text: 'Crew morale boost after a successful karaoke night! No effect, but everyone is happy.',
                effect: () => {},
                color: 'cyanBright'
            },
            {
                text: 'Minor hull breach! Crew patches it, but you lose some food.',
                effect: () => { player.resources.food = Math.max(0, player.resources.food - 10); },
                color: 'yellowBright'
            },
            {
                text: 'You discover a hidden cache of minerals on board!',
                effect: () => { player.resources.minerals = (player.resources.minerals || 0) + 10; },
                color: 'magentaBright'
            }
        ];
        if (Math.random() < 0.4) {
            const event = events[Math.floor(Math.random() * events.length)];
            event.effect();
            console.log(chalk[event.color](`\n[Random Event] ${event.text}`));
        }
    }

    while (true) {
        const step = story[storyStep];
        if (!step) {
            currentMission++;
            if (currentMission < missions.length) {
                console.log(chalk.bgMagentaBright(`\n★ Mission ${currentMission} complete! Preparing next mission... ★`));
                await new Promise(res => setTimeout(res, 1200));
                story = missions[currentMission];
                storyStep = 0;
                continue;
            } else {
                console.log(chalk.bgGreenBright('\n★ All missions complete! You are a legendary explorer of the stars! ★'));
                await new Promise(res => setTimeout(res, 1800));
                break;
            }
        }
        await handleTravel(step);
        console.log('\n' + chalk.yellowBright.bold(step.text));
        await new Promise(res => setTimeout(res, 400));

     
        if (step.reward) {
                        
                        if (step.reward.specialItem) {
                            if (!game.player.inventory.includes(step.reward.specialItem)) {
                                game.player.inventory.push(step.reward.specialItem);
                                console.log(chalk.cyanBright(`[Special Item] You obtained: ${step.reward.specialItem}!`));
                            }
                        }
            let rewardMsg = '\n' + chalk.magentaBright('[Reward] ');
            if (step.reward.minerals) {
                rewardMsg += chalk.green(`+${step.reward.minerals} minerals. `);
                game.player.resources.minerals = (game.player.resources.minerals || 0) + step.reward.minerals;
            }
            if (step.reward.water) {
                rewardMsg += chalk.cyan(`+${step.reward.water} water. `);
                game.player.resources.water = (game.player.resources.water || 0) + step.reward.water;
            }
            if (step.reward.food) {
                rewardMsg += chalk.yellow(`+${step.reward.food} food. `);
                game.player.resources.food = (game.player.resources.food || 0) + step.reward.food;
            }
            if (step.reward.artifact) {
                rewardMsg += chalk.magenta('You found a mysterious artifact! ');
                game.player.resources.artifact = (game.player.resources.artifact || 0) + step.reward.artifact;
            }
            console.log(rewardMsg);
            await new Promise(res => setTimeout(res, 400));
        }

        let stats = [
            chalk.blueBright('Location: ') + chalk.white(game.player.location),
            chalk.yellow('Fuel: ') + (game.player.resources.fuel < 30 ? chalk.redBright(game.player.resources.fuel + ' (Low!)') : chalk.white(game.player.resources.fuel)),
            chalk.green('Food: ') + (game.player.resources.food < 30 ? chalk.redBright(game.player.resources.food + ' (Low!)') : chalk.white(game.player.resources.food)),
            chalk.cyan('Crew: ') + chalk.white(game.player.resources.crew)
        ];
        if (game.player.resources.minerals) stats.push(chalk.gray('Minerals: ') + chalk.green(game.player.resources.minerals));
        if (game.player.resources.water) stats.push(chalk.gray('Water: ') + chalk.cyan(game.player.resources.water));
        if (game.player.resources.artifact) stats.push(chalk.magenta('Artifacts: ') + chalk.magentaBright(game.player.resources.artifact));
        if (game.player.resources.reputation) stats.push(chalk.yellowBright('Reputation: ') + chalk.yellow(game.player.resources.reputation));
        console.log('\n' + chalk.bgBlackBright(' [Ship Status] ') + ' ' + stats.join(' | '));

        
                if (game.player.location === 'Vulcania' && game.player.inventory.includes('Vulcania Soup')) {
                    console.log(chalk.greenBright('The Vulcanians are delighted by your soup! You gain extra reputation.'));
                    game.player.resources.reputation = (game.player.resources.reputation || 0) + 1;
                }
                if (game.player.location === 'Mittens IV' && game.player.inventory.includes('Andan Mitten Artifact')) {
                    console.log(chalk.cyanBright('Your mitten artifact wins you the planet-wide snowball tournament!'));
                    game.player.resources.reputation = (game.player.resources.reputation || 0) + 1;
                }
                if (game.player.location === 'Tella' && game.player.inventory.includes('Funkulus Festival Ticket')) {
                    console.log(chalk.magentaBright('Your Funkulus ticket gets you a great trade deal!'));
                    game.player.resources.minerals = (game.player.resources.minerals || 0) + 5;
                }
                if (game.player.location === 'Candyara' && game.player.inventory.includes('Glowing Fruit')) {
                    console.log(chalk.yellowBright('Your crew glows in the dark! Reputation temporarily boosted.'));
                    game.player.resources.reputation = (game.player.resources.reputation || 0) + 1;
                }
                if (game.player.location === 'Zarnax Dominion' && game.player.inventory.includes('Funky Robot Sidekick')) {
                    console.log(chalk.cyanBright('Your funky robot hacks the Zarnax security system!'));
                    game.player.resources.artifact = (game.player.resources.artifact || 0) + 1;
                }
                if (game.player.location === 'Zarnax Dominion' && game.player.inventory.includes('Pirate Logbook')) {
                    console.log(chalk.redBright('You expose the Zarnax-pirate connection! Tactical advantage gained.'));
                    game.player.resources.reputation = (game.player.resources.reputation || 0) + 1;
                }
                if (
                    game.player.location === 'Zarnax Dominion' &&
                    game.player.inventory.includes('Vulcan Soup') &&
                    game.player.inventory.includes('Andorian Mitten Artifact') &&
                    game.player.inventory.includes('Funky Robot Sidekick') &&
                    game.player.inventory.includes('Pirate Logbook')
                ) {
                    console.log(chalk.bgGreenBright('\n★ Secret Ending Unlocked: Galactic Peace! The galaxy celebrates with a dance party. ★'));
                    break;
                }
        let didAction = false;
        if (step.choices && step.choices.length > 0) {
            step.choices.forEach((choice, i) => {
                console.log(chalk.whiteBright(`${i + 1}. `) + chalk.blueBright(choice.text));
            });
            let answer;
            let choiceIndex;
            while (true) {
                answer = await askQuestion(rl, chalk.yellow('Choose an option (number): '));
                choiceIndex = parseInt(answer) - 1;
                if (!isNaN(choiceIndex) && choiceIndex >= 0 && choiceIndex < step.choices.length) break;
                console.log(chalk.redBright.bold('Invalid choice. Please enter a valid number.'));
            }
            const nextStep = story[step.choices[choiceIndex].next];
            if (nextStep && nextStep.travelTo) {
                await handleTravel(nextStep);
            }
            console.log(chalk.greenBright(`You selected: ${step.choices[choiceIndex].text}`));
            await new Promise(res => setTimeout(res, 300));
            storyStep = step.choices[choiceIndex].next;
            didAction = true;
        } else if (typeof step.next === 'number') {
            storyStep = step.next;
            didAction = true;
        } else {
            currentMission++;
            if (currentMission < missions.length) {
                story = missions[currentMission];
                storyStep = 0;
                continue;
            } else {
                console.log(chalk.cyanBright('\nAll missions complete! You are a legendary explorer.'));
                break;
            }
        }
        if (didAction) randomEvent(game.player);
        console.log(chalk.bgBlueBright('──────────────────────────────────────────────────────────────'));
        await new Promise(res => setTimeout(res, 600));
    }
    rl.close();
}

main();
