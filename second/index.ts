import {fetchInput} from "../utils";
import {first, map} from "rxjs";

class Second {

    private scheme = ['r', 'o', 'y', 'g', 'b', 'v'];

    constructor() {
        this.getInput().pipe(first()).subscribe((input) => {
            let traveled = 0;
            let currentChar = 'r';
            input.forEach((act) => {
                const distance = this.getDistance(currentChar, act);
                traveled += distance;
                currentChar = act;
            })
            console.log(traveled);
        });
    }

    private getDistance(currentChar: string, travelTo: string) {
        const _scheme = [...this.scheme, ...this.scheme];
        const currentCharIdx = _scheme.indexOf(currentChar);
        let travelToIdx = _scheme.indexOf(travelTo);
        if (currentCharIdx > travelToIdx) {
            return this.scheme.length - (currentCharIdx - travelToIdx);
        } else if (currentCharIdx === travelToIdx) {
            return this.scheme.length;
        }
        return travelToIdx - currentCharIdx;

    }

    private getInput() {
        // return of('vbgyor'.split(''));
        return fetchInput('https://adventofcode.com/2026/day/2/input').pipe(
            map((text) => text.trim().split(''))
        );
    }
}
new Second();
