module.exports = [
    {
        text: "A galaxy-wide alert blares across every channel: the Zarnax Dominion has launched a surprise attack on the outer colonies! Star Command flashes red, and Admiral Flufferson (the ship's cat mascot) hides under the console. You are ordered to the front lines. What will you do?",
        choices: [
            { text: "Rally your crew and head to the battlefront", next: 1 },
            { text: "Send a message to Star Command requesting more intel", next: 2 }
        ]
    },
    {
        text: "You arrive at the Zarnax war zone. Lasers streak across the void, ships spin in wild dogfights, and someone on the comms is playing 'Galactic Funk' at full volume. Do you join the main assault or attempt a flanking maneuver?",
        choices: [
            { text: "Join the main assault", next: 3 },
            { text: "Attempt a flanking maneuver", next: 4 }
        ]
    },
    {
        text: "Star Command sends you encrypted battle plans. You learn of a weak point in the enemy fleet. If you have the Pirate Logbook, you can expose the Zarnax-pirate connection for a tactical edge. Do you share this with the fleet or keep it for a surprise attack?",
        choices: [
            { text: "Share with the fleet", next: 5 },
            { text: "Keep it for a surprise attack", next: 6 }
        ]
    },
    {
        text: "You charge into the fray, inspiring your crew with a rousing speech and a round of Vulcania soup. The enemy is strong, but your bravery turns the tide. You take some damage but help save an allied ship. Admiral Flufferson awards you a tiny medal.",
        reward: { reputation: 2, fuel: -10 },
    },
    {
        text: "Your flanking maneuver catches the enemy off guard! You disable a Zarnax warship and recover valuable technology. The crew celebrates with a snowball fight in the cargo bay.",
        reward: { artifact: 1, reputation: 1 },
    },
    {
        text: "The fleet coordinates a massive strike using your intel. The enemy flagship is destroyed, and you are hailed as a hero! The Andans send you a congratulatory mitten.",
        reward: { reputation: 3, minerals: 10 },
    },
    {
        text: "You keep the intel secret and launch a daring solo attack. It's risky, but you cripple the enemy's command ship. Star Command is impressed by your initiative, but some allies are wary of your methods. The Zarnax send you a mysterious encrypted message... and a fruit basket.",
        reward: { reputation: 2, artifact: 1 },
    }
];
