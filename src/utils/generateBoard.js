export const generateBoard = (bombCount) => {
    const totalTiles = 25;
    const board = Array(totalTiles).fill(null).map((_, index) => ({
        id: index,
        type: "diamond",
        revealed: false,
    }));

    // Place bombs
    let bombsPlaced = 0;
    while (bombsPlaced < bombCount) {
        const randomIndex = Math.floor(Math.random() * totalTiles);
        if (board[randomIndex].type !== "bomb") {
            board[randomIndex].type = "bomb";
            bombsPlaced++;
        }
    }

    return board;
};
