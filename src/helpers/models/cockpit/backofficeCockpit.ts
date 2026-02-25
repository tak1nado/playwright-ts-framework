import {Cockpit} from "./cockpit";

export class BackofficeCockpit extends Cockpit {
    readonly type = 'BACKOFFICE';

    constructor(baseUrl: string) {
        super(baseUrl);
    }
}