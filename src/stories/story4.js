module.exports = [
    {
        text: 'Red alert! A distress signal blares: “Space pirates attacking colony! Send help!” Your crew looks to you, popcorn in hand. What will you do?',
        choices: [
            { text: 'Charge in with phasers blazing', next: 1 },
            { text: 'Ignore the call and watch space soap operas', next: 2 }
        ]
    },
    {
        text: 'You arrive at the colony under attack, in a blaze of glory. Pirates are everywhere, juggling loot and cackling. Do you want to engage in battle or try to outwit them with negotiation?',
        choices: [
            { text: 'Engage in a dramatic space battle', next: 3 },
            { text: 'Attempt a daring negotiation', next: 4 }
        ]
    },
    {
        text: 'You ignore the distress call. The next day, the colony is on the news—devastated! Your crew is so disappointed, they hide your captain’s chair.',
        reward: { crew: -2, reputation: -1 }
    },
    {
        text: 'Lasers flash, pirates flee, and your crew cheers! You save the colony, but not without a few singed uniforms and a dramatic slow-motion explosion.',
        reward: { crew: -1, minerals: 20, reputation: 2, specialItem: 'Pirate Logbook' }
    },
    {
        text: 'You open a channel and offer the pirates a deal: spare the colony, and you’ll share your secret stash of space snacks. They accept, the colony is saved, but you lose some food. The pirates leave a thank-you note.',
        reward: { food: -10, reputation: 2 }
    }
];
