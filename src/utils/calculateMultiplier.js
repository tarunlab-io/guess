export const calculateMultiplier = (totalTiles, bombCount, revealedDiamonds) => {
    if (revealedDiamonds === 0) return 1.0;

    let multiplier = 1.0;
    const safeTiles = totalTiles - bombCount;

    for (let i = 0; i < revealedDiamonds; i++) {
        // Prob of choosing diamond = (safeTiles - i) / (totalTiles - i)
        // Multiplier increment is the inverse of that probability
        multiplier *= (totalTiles - i) / (safeTiles - i);
    }

    // Apply a small house edge (e.g., 2%-5%) to make it feel like a real game, 
    // though user said "no real money", we can keep it 1.0 for pure luck.
    // Actually, let's keep it fair (1.0 edge) as it's for fun.

    return parseFloat(multiplier.toFixed(2));
};

export const getNextMultiplier = (totalTiles, bombCount, revealedDiamonds) => {
    const safeTiles = totalTiles - bombCount;
    if (revealedDiamonds >= safeTiles) return 0; // Won

    let currentMult = calculateMultiplier(totalTiles, bombCount, revealedDiamonds);
    let nextStep = (totalTiles - revealedDiamonds) / (safeTiles - revealedDiamonds);
    return parseFloat((currentMult * nextStep).toFixed(2));
};
