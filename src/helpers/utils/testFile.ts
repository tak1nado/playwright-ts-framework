import path from 'path';

export class TestFile {
    readonly absolutePath: string;
    readonly fileName: string;

    constructor(filePath: string) {
        this.absolutePath = path.resolve(filePath);
        this.fileName = path.basename(this.absolutePath);
    }
}