module.exports = [
    {
        text: 'Stardate 2151. The engines hum, the stars beckon, and you, Captain, are humanity’s first hope for interstellar adventure! Your crew is eager, your ship is shiny, and the coffee machine is already broken. Star Command has set your first three destinations: Vulcania, Anda, and Tella. Ready to begin your journey? 🪐',
        choices: [
            { text: 'Begin your mission to Vulcania', next: 1 }
        ]
    },
    {
        text: 'Vulcania: land of logic, tea, and eyebrow raises. The Vulcanians present you with a logic puzzle. Solve it, and they’ll share their technology. Afterward, you set course for Anda.',
        choices: [
            { text: 'Attempt the puzzle', next: 3 },
            { text: 'Show off your phaser skills instead', next: 4 }
        ]
    },
    {
        text: 'Anda: home of blue-skinned warriors, snowball fights, and suspicious glances. The Andans challenge you to a duel—of snowball accuracy! After your visit, you head to Tella.',
        choices: [
            { text: 'Accept the snowball challenge', next: 5 },
            { text: 'Offer them hot chocolate and trade', next: 6 }
        ]
    },
    {
        text: 'The Vulcanians are impressed! You solve the puzzle, quote quantum physics, and only spill a little tea. They share advanced technology and a recipe for Vulcania soup. You set course for Anda.',
        reward: { reputation: 2, minerals: 10, specialItem: 'Vulcania Soup' },
        next: 2
    },
    {
        text: 'The Vulcanians are not amused by your phaser demonstration. Security escorts you out, but you manage to snag a Vulcania souvenir mug. You set course for Anda.',
        reward: { artifact: 1 },
        next: 2
    },
    {
        text: 'You win the snowball duel! The Andans cheer, and you’re gifted a ceremonial ice crystal and a lifetime supply of mittens. You set course for Tella.',
        reward: { reputation: 1, artifact: 1, specialItem: 'Andan Mitten Artifact' },
        next: 7
    },
    {
        text: 'The Andans love your hot chocolate and agree to trade. You leave with rare minerals and a new snowball recipe. You set course for Tella.',
        reward: { minerals: 15, food: 5 },
        next: 7
    },
    {
        text: 'Tella: a resource-rich planet with a proud people. The Tellans invite you to a trade summit and offer you a rare mineral sample. With your first three missions complete, you are now free to explore the stars!',
        reward: { minerals: 10 },
        next: 8
    },
    {
        text: 'You return to the ship, ready for the next adventure. The stars await!',
    }
];
