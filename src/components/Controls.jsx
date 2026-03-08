import React from 'react';
import { Play, RotateCcw, Wallet } from 'lucide-react';

const Controls = ({
    bombCount,
    setBombCount,
    betAmount,
    setBetAmount,
    onStart,
    onCashOut,
    onReset,
    gameState,
    potentialReward
}) => {
    const isPlaying = gameState === 'playing';
    const isGameOver = gameState === 'game-over' || gameState === 'won';

    return (
        <div className="flex flex-col gap-6 w-full max-w-md mx-auto bg-slate-900/80 p-6 rounded-2xl border border-slate-800 shadow-xl backdrop-blur-sm">
            <div className="flex flex-col gap-4">
                <div className="flex flex-col gap-2">
                    <label className="text-slate-400 text-sm font-medium uppercase tracking-wider">Bet Amount</label>
                    <div className="relative">
                        <input
                            type="number"
                            min="1"
                            max="999999999"
                            step="1"
                            value={betAmount === 0 ? '' : betAmount}
                            onChange={(e) => {
                                const val = e.target.value;
                                if (val === '') {
                                    setBetAmount(0);
                                    return;
                                }
                                const num = parseInt(val);
                                if (isNaN(num)) return;
                                // Limit to 9 digits
                                if (num > 999999999) return;
                                setBetAmount(num);
                            }}
                            disabled={isPlaying}
                            placeholder="Min: 1"
                            className="w-full bg-slate-800 border-2 border-slate-700 rounded-xl px-4 py-3 text-white font-bold outline-none focus:border-blue-500 transition-colors disabled:opacity-50"
                        />
                        <div className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 font-bold text-xs uppercase tracking-widest">Tokens</div>
                    </div>
                </div>

                <div className="flex flex-col gap-2">
                    <label className="text-slate-400 text-sm font-medium uppercase tracking-wider">Number of Bombs</label>
                    <div className="flex items-center gap-4">
                        <input
                            type="range"
                            min="1"
                            max="24"
                            value={bombCount}
                            onChange={(e) => setBombCount(parseInt(e.target.value))}
                            disabled={isPlaying}
                            className="flex-1 h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-blue-500"
                        />
                        <span className="bg-slate-800 text-white px-3 py-1 rounded-md font-bold min-w-[40px] text-center border border-slate-700">
                            {bombCount}
                        </span>
                    </div>
                    <div className="flex justify-between text-xs text-slate-500 font-bold px-1">
                        <span>1</span>
                        <span>12</span>
                        <span>24</span>
                    </div>
                </div>
            </div>

            <div className="flex gap-3">
                {!isPlaying ? (
                    <button
                        onClick={onStart}
                        className="flex-1 bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 px-6 rounded-xl flex items-center justify-center gap-2 transition-all transform hover:scale-105 active:scale-95 shadow-lg shadow-blue-900/20"
                    >
                        <Play size={20} fill="currentColor" />
                        START GAME
                    </button>
                ) : (
                    <>
                        <button
                            onClick={onCashOut}
                            className="flex-1 bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3 px-6 rounded-xl flex items-center justify-center gap-2 transition-all transform hover:scale-105 active:scale-95 shadow-lg shadow-emerald-900/20"
                        >
                            <Wallet size={20} />
                            CASH OUT ({potentialReward.toFixed(2)})
                        </button>
                    </>
                )}

                {isGameOver && (
                    <button
                        onClick={onReset}
                        className="bg-slate-700 hover:bg-slate-600 text-white font-bold py-3 px-4 rounded-xl flex items-center justify-center gap-2 transition-all transform hover:scale-105 active:scale-95 border border-slate-600"
                    >
                        <RotateCcw size={20} />
                    </button>
                )}
            </div>

            <div className="flex justify-between gap-2">
                {['Easy', 'Medium', 'Hard'].map((diff, i) => {
                    const vals = [3, 5, 10];
                    return (
                        <button
                            key={diff}
                            onClick={() => setBombCount(vals[i])}
                            disabled={isPlaying}
                            className={`flex-1 text-xs py-2 rounded-lg font-bold transition-all ${bombCount === vals[i]
                                ? 'bg-blue-500/20 text-blue-400 border border-blue-500/50'
                                : 'bg-slate-800 text-slate-500 border border-slate-700 hover:border-slate-600'
                                }`}
                        >
                            {diff}
                        </button>
                    );
                })}
            </div>
        </div>
    );
};

export default Controls;
