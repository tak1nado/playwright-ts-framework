import { Cockpit } from '../cockpit/cockpit';
import {UserRole} from "./userRole";

export class User {
    constructor(
        public readonly role: UserRole,
        public readonly username: string,
        public readonly password: string,
        public readonly cockpit: Cockpit,
        public readonly isTest: boolean = false,
    ) {}

    toString(): string {
        return `User: ${this.username}, Cockpit: ${this.cockpit.baseUrl}, Role: ${this.role}`;
    }
}