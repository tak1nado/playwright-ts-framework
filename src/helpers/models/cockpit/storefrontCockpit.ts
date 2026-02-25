import { Cockpit } from './cockpit';

export class StorefrontCockpit extends Cockpit {
    readonly type = 'STOREFRONT';

    constructor(baseUrl: string) {
        super(baseUrl);
    }
}