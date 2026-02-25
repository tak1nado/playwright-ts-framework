import {Session} from './session';
import {User} from "../models/user/user";
import {UserRole} from "../models/user/userRole";

export class UserSession extends Session {
    constructor(public readonly user: User) {
        super();
    }

    getUserRole(): UserRole {
        return this.user.role;
    }

    get username() {
        return this.user.username;
    }

    get password() {
        return this.user.password;
    }

    toString(): string {
        return this.user.toString();
    }
}