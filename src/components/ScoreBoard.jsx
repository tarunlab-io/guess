import React from 'react';
import { Trophy, TrendingUp, AlertTriangle } from 'lucide-react';

const formatNumber = (num) => {
    if (num >= 1000000) {
        return new Intl.NumberFormat('en-US', {
            notation: 'compact',
            maximumFractionDigits: 1
        }).format(num);
    }
    return num.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
};

const ScoreBoard = ({ score, highScore, multiplier, probability }) => {
    return (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 w-full max-w-4xl mx-auto mb-6 px-4">
            <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl flex flex-col items-center justify-center shadow-lg">
                <div className="flex items-center gap-2 text-slate-500 text-xs font-bold uppercase mb-2">
                    <Trophy size={14} className="text-yellow-500" />
                    Score
                </div>
                <div className="text-xl md:text-2xl font-black text-white truncate w-full text-center">
                    {formatNumber(score)}
                </div>
            </div>

            <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl flex flex-col items-center justify-center shadow-lg">
                <div className="flex items-center gap-2 text-slate-500 text-xs font-bold uppercase mb-2">
                    <TrendingUp size={14} className="text-blue-500" />
                    Multiplier
                </div>
                <div className="text-xl md:text-2xl font-black text-blue-400">
                    x{multiplier.toFixed(2)}
                </div>
            </div>

            <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl flex flex-col items-center justify-center shadow-lg">
                <div className="flex items-center gap-2 text-slate-500 text-xs font-bold uppercase mb-2">
                    <AlertTriangle size={14} className="text-orange-500" />
                    Risk
                </div>
                <div className="text-xl md:text-2xl font-black text-orange-400">
                    {(probability * 100).toFixed(1)}%
                </div>
            </div>

            <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl flex flex-col items-center justify-center shadow-lg">
                <div className="flex items-center gap-2 text-slate-500 text-xs font-bold uppercase mb-2 text-center">
                    Best
                </div>
                <div className="text-xl md:text-2xl font-black text-slate-400 truncate w-full text-center">
                    {formatNumber(highScore)}
                </div>
            </div>
        </div>
    );
};

export default ScoreBoard;
