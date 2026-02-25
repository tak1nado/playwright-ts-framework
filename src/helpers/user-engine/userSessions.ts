import { UserSession } from './userSession';
import { UserSessionFactory } from './userSessionFactory';
import {User} from "../models/user/user";
import {UserRole} from "../models/user/userRole";
import {UsersManager} from "../managers/usersManager";

export class UserSessions {
    private readonly factory = new UserSessionFactory();
    private activeSession?: UserSession;

    constructor(private readonly usersManager: UsersManager) {}

    getUserSession(user: User): UserSession {
        return this.factory.getUserSession(user);
    }

    getUserSessionByRole(userRole: UserRole): UserSession {
        const user = this.usersManager.getUserByRole(userRole);
        return this.getUserSession(user);
    }

    setActiveUserSession(role: UserRole): UserSession {
        const session = this.getUserSessionByRole(role);
        this.activeSession = session;
        session.isActive = true;
        return session;
    }

    getActiveUserSession(): UserSession | undefined {
        return this.activeSession;
    }
}