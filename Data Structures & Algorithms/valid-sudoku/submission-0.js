class Solution {
    /**
     * @param {character[][]} board
     * @return {boolean}
     */
    isValidSudoku(board) {
        for (let i = 0; i < board.length; i++) {
            if (!this.validateRow(board[i])) {
                return false;
            }
        }

        for (let i = 0; i < board.length; i++) {
            if (!this.validateColumn(board, i)) {
                return false;
            }
        }

        for (let i = 0; i < 3; i++) {
            for (let j = 0; j < 3; j++) {
                if (!this.validateSquare(board, j * 3, i * 3, j * 3 + 3, i * 3 + 3)) {
                    return false;
                }
            }
        }

        return true;
    }

    validateRow(row) {
        let values = new Set();
        for (let i = 0; i < row.length; i++) {
            let curr = row[i];
            if (curr == ".") {
                continue;
            }

            if (values.has(curr) || curr.length > 1 || curr === "0" || !Number.parseInt(curr)) {
                return false;
            }
                        values.add(curr)

        }

        return true;
    }

    validateColumn(board, index) {
        let values = new Set();

        for (let i = 0; i < board.length; i++) {
            let curr = board[i][index];
    
            if (curr == ".") {
                continue;
            }

            if (values.has(curr) || curr.length > 1 || curr === "0" || !Number.parseInt(curr)) {
                return false;
            }
            values.add(curr)
        }

        return true;
    }

    validateSquare(square, startX, startY, endX, endY) {
        let values = new Set();
        console.log("START OF SQUARE", {startX, startY, endX, endY})

        for (let i = startX; i < endX; i++) {
            for (let j = startY; j < endY; j++) {
                let curr = square[i][j];
                console.log("CURR", curr)
                if (curr == ".") {
                    continue;
                }

                if (values.has(curr) || curr.length > 1 || curr === "0" || !Number.parseInt(curr)) {
                    return false;
                }
                            values.add(curr)

            }
        }
        return true;
    }
}
