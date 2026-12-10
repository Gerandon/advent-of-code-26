import {fetchInput} from "../utils";
import {first, map, Observable, of} from "rxjs";

interface SquareSide {
    positions: number[];
    width: number;
}

interface Square {
    top: SquareSide;
    bottom?: SquareSide;
}

class Third {

    private squares = 0;

    constructor() {
        this.getInput().pipe(first()).subscribe((rows) => {
            const matrix: string[][] = rows.map((act) => act.split(''));
            for(let i = 0; i <= matrix.length - 1; i++) {
                for(let j = 0; j <= matrix[i].length - 1; j++) {
                    if (matrix[i][j] === '#') {
                        this.searchForSquare(i,j, matrix);
                    }
                }
            }
            console.log(this.squares);
        });
    }

    searchForSquare(row: number, column: number, matrix: string[][]) {
        let pairColumns = [];
        for(let u = column + 1; u <= matrix[row].length - 1; u++) {
            if (matrix[row][u] === '#') {
                pairColumns.push(u);
            }
        }
        if (pairColumns.length) {
            const checkIt = (pairColumn: number) => {
                const distance = Math.abs(column - pairColumn);
                const newRow = distance + row;
                if (newRow <= matrix.length - 1 && matrix[newRow][column] === '#' && matrix[newRow][pairColumn] === '#') {
                    console.log({
                        row,
                        column,
                        newRow,
                        pairColumn
                    })
                    this.squares++;
                }
            }
            pairColumns.forEach((act) => checkIt(act));
        }
    }


    private getInput(): Observable<string[]> {
        //return of(['#..#', '.##.', '.##.', '#..#']);
        // return of(['#...#','.....','..#.#','.....','#.#.#']);
        //return of(['#...#..', '.......', '..#...#', '.......', '#...#..', '.......', '..#...#']);
        // return of(['#.#.#', '.....', '#.#.#', '.....', '#.#.#']);
        // return of(['#####', '#####', '#####', '#####', '#####']);
        return fetchInput('https://adventofcode.com/2026/day/3/input').pipe(
            map((text) => text.trim().split('\n'))
        );
    }
}
new Third();
