import { AuthenticationControllerApi } from '../controllers/authenticationControllerApi';
import { UserSessions } from '../../user-engine/userSessions';
import { UserSession } from '../../user-engine/userSession';
import {User} from "../../models/user/user";
import {UserRole} from "../../models/user/userRole";
import {UsersManager} from "../../managers/usersManager";

export class AuthActions {
    constructor(
        private readonly usersManager: UsersManager,
        private readonly authApi: AuthenticationControllerApi
    ) {}

    async loginAs(userSession: UserSession): Promise<UserSession> {
        if (!userSession.token || !userSession.token.isValid()) {
            await this.authApi.loginRequestForUserSession(userSession);
        }

        return userSession;
    }

    async getAccessToken(session: UserSession): Promise<string | undefined> {
        if (!session.token || !session.token.isValid()) {
            await this.authApi.loginRequestForUserSession(session);
        }
        return session.token?.idToken;
    }
}