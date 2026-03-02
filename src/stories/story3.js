module.exports = [
    {
        text: 'You arrive at Funkulus, the galaxy’s wildest trading hub: neon lights, alien karaoke, and a three-eyed chef selling “space tacos.” What will you do?',
        choices: [
            { text: 'Barter with a blue merchant for rare goods', next: 1 },
            { text: 'Join the karaoke contest and ignore trading', next: 2 }
        ]
    },
    {
        text: 'You charm the merchant with your haggling skills and a joke about wormholes. You gain 50 minerals, 30 water, and a mysterious glowing artifact that hums when you sing near it. The crowd cheers your legendary deal!',
        reward: { minerals: 50, water: 30, artifact: 1, reputation: 1, specialItem: 'Funkulus Festival Ticket' }
    },
    {
        text: 'You belt out “Rocket Man” at the karaoke contest. The crowd goes wild, and a robot juggler tosses you a cosmic cookie for your performance. You leave with a full belly and a new fan club.',
        reward: { food: 5, reputation: 1, specialItem: 'Funky Robot Sidekick' }
    }
];