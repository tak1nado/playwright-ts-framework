export class InstanceAlreadyPickedException extends Error {
    constructor(message: string) {
        super(message);
        this.name = 'InstanceAlreadyPickedException';

        Object.setPrototypeOf(this, InstanceAlreadyPickedException.prototype);
    }
}