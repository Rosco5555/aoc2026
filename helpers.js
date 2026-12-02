import fs from 'node:fs';

export class Helpers {
    static readLines(filename) {
        try {
            const data = fs.readFileSync(filename, 'utf8');
            const lines = data.split(/\r?\n/);
            return lines;
        } catch (err) {
            console.log(err);
            return [];
        }
    }
}