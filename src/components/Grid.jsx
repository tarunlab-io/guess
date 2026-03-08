import React from 'react';
import Tile from './Tile';

const Grid = ({ board, onTileClick, gameState }) => {
    return (
        <div className="w-full grid grid-cols-5 gap-3 max-w-md mx-auto p-4 bg-slate-900/50 rounded-xl border border-slate-800 shadow-2xl">
            {board.map((tile) => (
                <Tile
                    key={tile.id}
                    tile={tile}
                    onClick={onTileClick}
                    gameState={gameState}
                />
            ))}
        </div>
    );
};

export default Grid;
