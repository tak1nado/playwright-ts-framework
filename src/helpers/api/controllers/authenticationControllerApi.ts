import { APIRequestContext } from '@playwright/test';
import { UserSession } from '../../user-engine/userSession';
import { Token } from '../../user-engine/token';

export class AuthenticationControllerApi {
    constructor(private readonly request: APIRequestContext) {}

    async loginRequestForUserSession(session: UserSession): Promise<void> {
        const response = await this.request.post('/auth', {
            data: {
                username: session.username,
                password: session.password
            }
        });

        if (!response.ok()) {
            throw new Error(`Login failed for ${session.username}`);
        }

        const body = await response.json();
        session.token = new Token(body.token);
        session.isLoggedIn = true;
    }
}