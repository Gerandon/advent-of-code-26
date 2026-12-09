import {first, map} from "rxjs";
import {fetchInput} from "../utils";
import { sortBy } from 'lodash';

class First {

    private readonly example: number[] = [57, 57, 55, 57, 76, 78, 57, 45, 43, 78, 43, 76, 43, 78, 57, 45, 57, 76, 43, 43, 76];

    constructor() {
        this.getInput().pipe(first()).subscribe((input) => {
            const mostCommons: number[] = this.getMostCommon(input);
            let sum = 1;
            mostCommons.forEach((act, index) => sum = sum * act);
            console.log(sum);
        });
    }

    private getMostCommon(input: number[]) {
        const reduced = input.reduce((acc, curr) => {
            if ((acc as any)[curr]) {
                return {
                    ...acc,
                    [curr]: (acc as any)[curr] + 1
                }
            }
            return {
                ...acc,
                [curr]: 1,
            }
        }, {});
        const list = Object.keys(reduced)
            .map((act) => ({ num: act, val: (reduced as any)[act] }));
        const sorted = sortBy(list, 'val');
        return sorted.slice(-3).map((act) => +act.num);
    }

    private getInput() {
        //return of(this.example);
        return fetchInput('https://adventofcode.com/2026/day/1/input').pipe(
            map((input) => input.split('\n').map((act) => +act)),
        );
    }
}
new First();
