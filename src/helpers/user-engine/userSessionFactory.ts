import { UserSession } from './userSession';
import {User} from "../models/user/user";

export class UserSessionFactory {
    private readonly sessions = new Map<string, UserSession>();

    getUserSession(user: User): UserSession {
        const key = user.username;

        if (!this.sessions.has(key)) {
            this.sessions.set(key, new UserSession(user));
        }

        return this.sessions.get(key)!;
    }
}