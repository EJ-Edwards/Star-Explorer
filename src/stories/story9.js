module.exports = [
    {
        text: "You return to Star Command with fresh intelligence on the Zarnax Dominion. The war is far from over, but your crew is buzzing with excitement (and nerves). Lieutenant Kirk, now wearing a fake mustache and monocle, insists on being called 'Agent K.' As you debrief, a Zarnax spy is discovered hiding in the ship's laundry room! What will you do?",
        choices: [
            { text: "Interrogate the spy with serious questions", next: 1 },
            { text: "Offer the spy a snack and try to befriend them", next: 2 },
            { text: "Let Agent K handle the interrogation (what could go wrong?)", next: 3 }
        ]
    },
    {
        text: "You grill the spy for information. After a tense standoff, the spy cracks and reveals the Zarnax fleet's next target! Star Command is impressed.",
        reward: { reputation: 2, minerals: 5 },
    },
    {
        text: "You offer the spy a snack and a friendly chat. The spy, touched by your kindness (and the quality of your cookies), decides to defect and joins your crew as a double agent!",
        reward: { crew: 1, reputation: 1 },
    },
    {
        text: "Agent K launches into a dramatic, over-the-top interrogation—complete with fake accents and shadow puppets. The spy is so confused they accidentally reveal the Zarnax secret handshake and a hidden supply cache!",
        reward: { artifact: 1, food: 10 },
    }
];
