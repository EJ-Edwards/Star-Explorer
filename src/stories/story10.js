module.exports = [
    {
        text: 'You and an armada of ships are sent by Star Command to destroy the Zarnax Dominion fleet shipyards, ships, and supply depots. Star Command has developed a new cloaking device for your ship, allowing you to sneak past enemy defenses and launch a surprise attack. Lieutenant Kirk polishes his fake mustache for luck, and the Vulcania mug from your first mission sits on the console. How will you approach the final battle?',
        choices: [
            { text: 'Install the cloaking device and launch a surprise attack', next: 1 },
            { text: 'Keep your ship visible and engage the enemy fleet head-on', next: 2 },
            { text: 'Attempt to negotiate a surrender with the Zarnax leader', next: 3 },
            { text: 'Hold a karaoke contest to distract the enemy', next: 4 }
        ]
    },
    {
        text: 'You activate the cloaking device and slip past enemy lines. Your surprise attack devastates the Zarnax shipyards! The enemy fleet is thrown into chaos, and your armada secures a swift victory. The war is over, and you are hailed as a hero across the galaxy. The Vulcanians send you a lifetime supply of soup, and the Andans knit you a victory scarf.',
        reward: { reputation: 5, artifact: 1, minerals: 20, food: 10 },
    },
    {
        text: 'You lead the charge head-on, inspiring your allies with your bravery. The battle is fierce and costly, but your leadership turns the tide. The Zarnax fleet is defeated, though your ship takes heavy damage. The galaxy is safe, but at great cost. Your crew gifts you a commemorative snowball and a signed space taco wrapper.',
        reward: { reputation: 3, crew: -2, minerals: 10, artifact: 1 },
    },
    {
        text: 'You open a channel to the Zarnax leader and offer terms for surrender. After tense negotiations (and a little help from your new Zarnax double agent and a bribe of blue Zarnax snacks), the Zarnax agree to a ceasefire. Peace is restored, and you are celebrated as a peacemaker. The Zarnax Emperor sends you a karaoke recording as a token of respect.',
        reward: { reputation: 4, artifact: 1, food: 15 },
    },
    {
        text: 'You boldly broadcast a karaoke contest challenge to the Zarnax fleet. The Emperor himself accepts, belting out "Galactic Funk" while your crew performs a synchronized dance. The enemy is so entertained (and confused) that they forget to fight. The war ends in a draw, and you are invited to judge the first annual Intergalactic Karaoke Showdown!',
        reward: { reputation: 6, artifact: 2, food: 20 },
        }
]