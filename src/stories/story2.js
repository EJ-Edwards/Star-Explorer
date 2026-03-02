module.exports = [
    {
        text: 'Sensors detect Candyara, a mysterious, rainbow-colored planet swirling with storms and sparkles. The crew bets it’s made of candy. What will you do?',
        choices: [
            { text: 'Land and explore the planet', next: 1 },
            { text: 'Play it safe and return to Earth', next: 2 }
        ]
    },
    {
        text: 'You land on Candyara and discover forests of crystal trees, rivers of glowing water, and a cave full of singing rocks. The crew is dazzled! You can collect rare resources or just take selfies.',
        choices: [
            { text: 'Collect the resources (and a selfie)', next: 3 },
            { text: 'Leave everything untouched and respect the planet', next: 4 }
        ]
    },
    {
        text: 'You return to Earth, but the crew grumbles about missing out on adventure. The science officer sulks for a week.',
        reward: { reputation: -1 },
    },
    {
        text: 'You mine rare minerals, bottle glowing water, and take a group selfie. Earth hails you as a hero, and your crew throws a zero-gravity party!',
        reward: { minerals: 20, water: 10, reputation: 2, specialItem: 'Glowing Fruit' },
    },
    {
        text: 'You leave the planet untouched. The local wildlife waves goodbye (or maybe that’s just the wind). Your crew feels good about respecting alien nature.',
        reward: { reputation: 1 },
    }
];