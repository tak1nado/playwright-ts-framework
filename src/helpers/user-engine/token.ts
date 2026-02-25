export class Token {
    readonly tokenCreatedTime = new Date();

    constructor(
        public readonly idToken: string,
        public readonly accessToken?: string,
        public readonly expiresIn?: number
    ) {}

    isValid(): boolean {
        return true;
    }
}