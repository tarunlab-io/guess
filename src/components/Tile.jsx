import React from 'react';
import { Gem, Bomb } from 'lucide-react';
import { motion } from 'framer-motion';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs) {
    return twMerge(clsx(inputs));
}

const Tile = ({ tile, onClick, gameState }) => {
    const isRevealed = tile.revealed;
    const isBomb = tile.type === 'bomb';
    const isGameOver = gameState === 'game-over' || gameState === 'won';

    return (
        <div
            className={cn(
                "relative w-full aspect-square perspective cursor-pointer transition-all duration-300",
                isRevealed ? "cursor-default" : "hover:scale-105 active:scale-95"
            )}
            onClick={() => !isRevealed && !isGameOver && onClick(tile.id)}
        >
            <div className={cn(
                "tile-inner h-full w-full",
                isRevealed && "tile-flipped"
            )}>
                {/* Front of tile (Hidden) */}
                <div className="tile-front bg-slate-800 border-2 border-slate-700 flex items-center justify-center shadow-lg">
                    <div className="w-1/2 h-1/2 bg-slate-700/50 rounded-md opacity-20"></div>
                </div>

                {/* Back of tile (Revealed) */}
                <div className={cn(
                    "tile-back flex items-center justify-center border-2 shadow-xl",
                    isBomb
                        ? "bg-red-950/40 border-red-500/50 text-red-500"
                        : "bg-emerald-950/40 border-emerald-500/50 text-emerald-400"
                )}>
                    {isBomb ? (
                        <motion.div
                            initial={{ scale: 0, rotate: -45 }}
                            animate={{ scale: 1, rotate: 0 }}
                            transition={{ type: "spring", stiffness: 260, damping: 20 }}
                        >
                            <Bomb size={32} fill="currentColor" className="drop-shadow-[0_0_8px_rgba(239,68,68,0.8)]" />
                        </motion.div>
                    ) : (
                        <motion.div
                            initial={{ scale: 0, rotate: 45 }}
                            animate={{ scale: 1, rotate: 0 }}
                            className="diamond-glow"
                        >
                            <Gem size={32} fill="currentColor" className="drop-shadow-[0_0_8px_rgba(16,185,129,0.8)]" />
                        </motion.div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Tile;
