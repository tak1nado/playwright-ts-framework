export abstract class Cockpit {
    abstract readonly type: 'BACKOFFICE' | 'STOREFRONT';

    constructor(public readonly baseUrl: string) {
    }
}