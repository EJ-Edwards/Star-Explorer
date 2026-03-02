module.exports = [
    {
        text: 'You and your first officer, Lieutenant Kirk, are on a mission to investigate the Zarnax Dominion fleet. As you approach their territory, you receive a desperate distress signal from a nearby colony under attack. What will you do?',
        choices: [
            { text: 'Respond to the distress signal and assist the colony', next: 1 },
            { text: 'Ignore the distress signal and continue your mission', next: 2 }
        ]
    },
    {
        text: 'You decide to respond to the distress signal. As you arrive at the colony, you see it under heavy attack by Zarnax ships. The situation is dire. You must make a quick decision on how to proceed.',
        choices: [
            { text: 'Engage the Zarnax ships in battle', next: 3 },
            { text: 'Attempt to negotiate with the Zarnax commander', next: 4 },
            { text: 'Evacuate as many colonists as possible and retreat', next: 5 }
        ]

    },
    {
        text: 'You choose to ignore the distress signal. You continue your mission, but the colony is nearly destroyed and you feel the weight of your choice. Star Command understands, but your crew is shaken by the loss.',
        reward: { reputation: -1 },
        next: 6
    },
    {
        text: 'As you press deeper into Zarnax territory, your sensors pick up a hidden enemy outpost. You have the element of surprise. What will you do?',
        choices: [
            { text: 'Launch a surprise attack on the outpost', next: 7 },
            { text: 'Attempt to gather intelligence and avoid conflict', next: 8 }
        ]
    },
    {
        text: 'You launch a surprise attack! The outpost is caught off guard, and you secure valuable enemy data, but the Zarnax are now on high alert.',
        reward: { minerals: 10, reputation: 1 },
    },
    {
        text: 'You stealthily gather intelligence and avoid detection. You learn about a major Zarnax fleet movement, which could help Star Command prepare for the next battle.',
        reward: { reputation: 2 },
    },
    {
        text: 'You engage the Zarnax ships in a fierce battle. Against the odds, your crew fights bravely. You manage to drive off the attackers, but your ship takes heavy damage and you lose precious resources.',
        reward: { reputation: 2, fuel: -15, food: -10 },
    },
    {
        text: 'You attempt to negotiate with the Zarnax commander. Surprisingly, they agree to a temporary ceasefire in exchange for supplies. The colony is saved, but you must give up some of your resources.',
        reward: { reputation: 1, food: -10, minerals: -5 },
    },
    {
        text: 'You evacuate as many colonists as possible and retreat. Many lives are saved, but the colony is lost. Star Command commends your quick thinking, but the Zarnax gain ground.',
        reward: { reputation: 1, crew: 2 },
    }
]