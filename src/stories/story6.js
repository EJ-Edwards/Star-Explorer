module.exports = [
    {
        text: 'You have sent on a private subspace channel to Star Command what is going on in the galaxy. They have sent you a new mission: “Captain, we need you to investigate a mysterious signal from a distant star system. It could be a distress call or a trap. Proceed with caution.” What will you do?',
        choices: [
            { text: 'Investigate the signal', next: 1 },
            { text: 'Ignore the signal and continue your mission', next: 2 }
        ]
    },
    {
        text: 'You set course for the mysterious signal. As you approach, your sensors detect a derelict ship drifting in deep space. What will you do?',
        choices: [
            { text: 'Board the derelict ship', next: 3 },
            { text: 'Scan the ship from a safe distance', next: 4 }
        ]
    },
    {
        text: 'You decide to ignore the signal. Star Command is disappointed, but your crew is relieved. You continue your mission, but you can’t help but wonder what you missed.',
        reward: { reputation: -1 },
    },
    {
        text: 'You and your crew board the derelict ship. Inside, you find advanced alien technology and a cryptic message. You also spot a familiar pirate logbook—if you don\'t already have one! What will you do?',
        choices: [
            { text: 'Take the technology and leave', next: 5 },
            { text: 'Try to decode the message', next: 6 },
            { text: 'Check for pirate logbook', next: 7 }
        ]
    },
    {
        text: (player) => {
            if (player && player.inventory && player.inventory.includes('Pirate Logbook')) {
                return 'You already have a pirate logbook. You find only some old snack wrappers.';
            } else {
                return 'You find a Zarnax pirate logbook! This could be the evidence Star Command needs.';
            }
        },
        reward: (player) => {
            if (player && player.inventory && player.inventory.includes('Pirate Logbook')) {
                return {};
            } else {
                return { specialItem: 'Pirate Logbook' };
            }
        },
    },
    {
        text: 'You scan the ship from a distance and discover it’s rigged with explosives! You narrowly avoid a trap and report your findings to Star Command.',
        reward: { reputation: 2 },
    },
    {
        text: 'You take the alien technology and return to your ship. Star Command is thrilled with your discovery, and your reputation soars!',
        reward: { artifact: 1, reputation: 2 },
    },
    {
        text: 'You spend hours decoding the message. It’s a warning about a greater threat lurking in the galaxy. Star Command promotes you for your diligence and insight.',
        reward: { reputation: 3 },
    }
];