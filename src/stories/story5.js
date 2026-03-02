module.exports = [
    {
        text: 'Star Command calls you to the bridge: “Captain, only you can stop the pirate menace!” Your investigation leads you to Mittens IV, a trading hub full of shady characters, neon lights, and a suspiciously friendly bartender. What will you do?',
        choices: [
            { text: 'Sneak in disguised as a merchant (with a fake mustache)', next: 1 },
            { text: 'Ignore the hub and continue your mission', next: 2 }
        ]
    },
    {
        text: 'Wearing your best fake mustache, you slip into the hub. In a smoky back room, you overhear the pirate leaders plotting a massive raid. You can either burst in, phaser blazing, or record their plans on your secret spy watch.',
        choices: [
            { text: 'Burst in and confront the pirate leaders', next: 3 },
            { text: 'Record their plans and report back to Star Command', next: 4 }
        ]
    },
    {
        text: 'You ignore the trading hub and continue your mission. Days later, the news is grim: pirates have devastated another colony. Survivors blame Star Command, and your reputation takes a nosedive.',
        reward: { reputation: -2 }
    },
    {
        text: 'You burst in, phaser blazing! The pirates are shocked, and a wild firefight erupts. You capture their leader, but your uniform is singed and your ship needs repairs. Star Command throws you a parade (and a repair bill).',
        reward: { reputation: 2, crew: -1, minerals: -10 }
    },
    {
        text: 'You record the pirates’ plans with your spy watch and slip away undetected. Star Command launches a preemptive strike, saving the colony and capturing the pirates. You’re awarded a medal, a promotion, and a lifetime supply of space coffee!',
        reward: { reputation: 3, minerals: 30, food: 10 }
    },
];