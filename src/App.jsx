import React, { useState, useEffect, useCallback } from 'react';
import Grid from './components/Grid';
import Controls from './components/Controls';
import ScoreBoard from './components/ScoreBoard';
import { generateBoard } from './utils/generateBoard';
import { calculateMultiplier, getNextMultiplier } from './utils/calculateMultiplier';
import { motion, AnimatePresence } from 'framer-motion';
import { Bomb, Gem, CircleAlert, Sparkles } from 'lucide-react';

const App = () => {
    // Game state
    const [gameState, setGameState] = useState('idle'); // 'idle', 'playing', 'game-over', 'won'
    const [board, setBoard] = useState([]);
    const [bombCount, setBombCount] = useState(3);
    const [revealedDiamonds, setRevealedDiamonds] = useState(0);
    const [score, setScore] = useState(0);
    const [multiplier, setMultiplier] = useState(1.0);
    const [highScore, setHighScore] = useState(0);
    const [bet, setBet] = useState(10); // Virtual starting bet for multiplier logic

    // Stats
    const [probability, setProbability] = useState(0);

    // Load high score
    useEffect(() => {
        const saved = localStorage.getItem('diamond-bomb-highscore');
        if (saved) setHighScore(parseFloat(saved));
    }, []);

    // Calculate stats when board/revealed count changes
    useEffect(() => {
        if (gameState === 'playing') {
            const remainingTiles = 25 - (revealedDiamonds + 0); // Not counting current revealed if we just clicked
            const remainingBombs = bombCount;
            const unrevealedTiles = board.filter(t => !t.revealed).length;
            setProbability(unrevealedTiles > 0 ? remainingBombs / unrevealedTiles : 0);

            const currentMult = calculateMultiplier(25, bombCount, revealedDiamonds);
            setMultiplier(currentMult);
        } else if (gameState === 'idle') {
            setProbability(bombCount / 25);
        }
    }, [revealedDiamonds, bombCount, gameState, board]);

    const startGame = () => {
        if (bet <= 0) {
            alert("Please enter a valid amount of tokens to start!");
            return;
        }
        const newBoard = generateBoard(bombCount);
        setBoard(newBoard);
        setRevealedDiamonds(0);
        setScore(0);
        setMultiplier(1.0);
        setGameState('playing');
    };

    const handleTileClick = (id) => {
        if (gameState !== 'playing') return;

        const newBoard = [...board];
        const tile = newBoard[id];

        if (tile.revealed) return;

        tile.revealed = true;

        if (tile.type === 'bomb') {
            // Reveal all bombs
            newBoard.forEach(t => {
                if (t.type === 'bomb') t.revealed = true;
            });
            setBoard(newBoard);
            setGameState('game-over');

            // Vibrate if mobile
            if (window.navigator?.vibrate) window.navigator.vibrate(200);
        } else {
            // Found a diamond
            const newRevealedCount = revealedDiamonds + 1;
            setRevealedDiamonds(newRevealedCount);

            const newMult = calculateMultiplier(25, bombCount, newRevealedCount);
            const potentialReward = bet * newMult;

            setMultiplier(newMult);
            setBoard(newBoard);

            // Check if won
            if (newRevealedCount === 25 - bombCount) {
                setGameState('won');
                const finalScore = bet * newMult;
                setScore(finalScore);
                if (finalScore > highScore) {
                    setHighScore(finalScore);
                    localStorage.setItem('diamond-bomb-highscore', finalScore.toString());
                }
            }
        }
    };

    const cashOut = () => {
        if (gameState !== 'playing' || revealedDiamonds === 0) return;

        const finalScore = bet * multiplier;
        setScore(finalScore);
        if (finalScore > highScore) {
            setHighScore(finalScore);
            localStorage.setItem('diamond-bomb-highscore', finalScore.toString());
        }
        setGameState('won');

        // Reveal everything
        const newBoard = board.map(t => ({ ...t, revealed: true }));
        setBoard(newBoard);
    };

    const resetGame = () => {
        setGameState('idle');
        setBoard([]);
        setScore(0);
        setRevealedDiamonds(0);
        setMultiplier(1.0);
    };

    return (
        <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col items-center justify-center p-4 md:p-8 font-sans">
            {/* Header */}
            <motion.div
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="text-center mb-8 flex flex-col items-center"
            >
                <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 bg-blue-500/20 rounded-lg text-blue-400">
                        <Gem size={32} fill="currentColor" className="diamond-glow" />
                    </div>
                    <h1 className="text-4xl md:text-5xl font-black tracking-tighter bg-gradient-to-r from-white via-blue-400 to-emerald-400 bg-clip-text text-transparent">
                        DIAMOND BOMB
                    </h1>
                    <div className="p-2 bg-red-500/20 rounded-lg text-red-400">
                        <Bomb size={32} fill="currentColor" />
                    </div>
                </div>
                <p className="text-slate-500 font-medium tracking-widest text-xs">A 5X5 LUCK PUZZLE CHALLENGE</p>
            </motion.div>

            <ScoreBoard
                score={score || (gameState === 'playing' ? bet * multiplier : 0)}
                highScore={highScore}
                multiplier={multiplier}
                probability={probability}
            />

            <div className="w-full max-w-4xl flex flex-col items-center gap-8">
                {/* Controls Section (Top or Above Grid) */}
                <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    className="w-full"
                >
                    <Controls
                        bombCount={bombCount}
                        setBombCount={setBombCount}
                        betAmount={bet}
                        setBetAmount={setBet}
                        onStart={startGame}
                        onCashOut={cashOut}
                        onReset={resetGame}
                        gameState={gameState}
                        potentialReward={bet * multiplier}
                    />
                </motion.div>

                {/* Grid Section (Middle) */}
                <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.1 }}
                    className="w-full flex justify-center"
                >
                    <Grid
                        board={gameState === 'idle' ? Array(25).fill(null).map((_, i) => ({ id: i, revealed: false, type: 'diamond' })) : board}
                        onTileClick={handleTileClick}
                        gameState={gameState}
                    />
                </motion.div>

                {/* Status Messages */}
                <AnimatePresence>
                    {gameState === 'game-over' && (
                        <motion.div
                            initial={{ y: 10, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            exit={{ y: 10, opacity: 0 }}
                            className="w-full max-w-md p-4 bg-red-500/10 border border-red-500/50 rounded-xl flex items-center gap-4 text-red-400"
                        >
                            <div className="bg-red-500 p-2 rounded-full text-white">
                                <CircleAlert size={24} />
                            </div>
                            <div>
                                <h3 className="font-bold text-lg">GAME OVER!</h3>
                                <p className="text-xs opacity-80">You hit a bomb. Better luck next time!</p>
                            </div>
                        </motion.div>
                    )}

                    {gameState === 'won' && (
                        <motion.div
                            initial={{ y: 10, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            exit={{ y: 10, opacity: 0 }}
                            className="w-full max-w-md p-4 bg-emerald-500/10 border border-emerald-500/50 rounded-xl flex items-center gap-4 text-emerald-400"
                        >
                            <div className="bg-emerald-500 p-2 rounded-full text-white">
                                <Sparkles size={24} />
                            </div>
                            <div>
                                <h3 className="font-bold text-lg">SUCCESS!</h3>
                                <p className="text-xs opacity-80">You cashed out {(bet * multiplier).toFixed(2)} tokens.</p>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            <footer className="mt-12 text-slate-600 text-[10px] font-bold tracking-widest uppercase flex flex-col items-center gap-2">
                <span>No Real Money • Purely for Entertainment</span>
                <span className="mt-1 opacity-70">© {new Date().getFullYear()} • Developed by Tarunaditya Kumar</span>
                <div className="w-8 h-1 bg-slate-800 rounded-full"></div>
            </footer>
        </div>
    );
};

export default App;
