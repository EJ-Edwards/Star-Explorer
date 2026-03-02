async function ftlAnimation() {
    const frames = [
        'Preparing for FTL jump... ',
        'Charging warp core...  ⚡',
        'Engaging warp drive...  🚀',
        'Stars are stretching...  ✨',
        'FTL JUMP!  *whoooosh*',
        'Arrived at destination!'
    ];
    for (const frame of frames) {
        process.stdout.write(`\r${frame}`);
        await new Promise(res => setTimeout(res, 700));
    }
    process.stdout.write('\n');
    console.log('\nThe ship shudders as spacetime bends. Crew members grip their seats, coffee floats, and the stars blur into rainbow streaks. In a flash, you emerge lightyears away—everyone cheers, and the engineer high-fives the warp core.');
    await new Promise(res => setTimeout(res, 1200));
}

module.exports = ftlAnimation;
