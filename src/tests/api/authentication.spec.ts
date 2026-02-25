import {test, expect} from '../../fixtures/fixtures';
import {BackofficeUserRole} from "../../helpers/models/user/backofficeUserRole";

test.describe('Authentication API', () => {

    test(
        'Check that Admin is able to authenticate',
        async ({api, usersManager}) => {
            const admin = usersManager.getUserByRole(BackofficeUserRole.ADMIN);

            const response = await api.post('/auth', {
                data: {
                    username: admin.username,
                    password: admin.password,
                },
            });

            expect(response.ok()).toBeTruthy();
            expect(response.status()).toBe(200);

            const body = await response.json() as {
                token?: string;
            };

            expect(body.token).toBeDefined();
            expect(body.token).not.toBeNull();
        }
    );

    test(
        'Check that Admin is not able to authenticate with wrong password',
        async ({api, usersManager}) => {
            const admin = usersManager.getUserByRole(BackofficeUserRole.ADMIN);

            const response = await api.post('/auth', {
                data: {
                    username: admin.username,
                    password: admin.password + 'wrong',
                },
            });

            expect(response.ok()).toBeTruthy();
            expect(response.status()).toBe(200);

            const body = await response.json() as {
                token?: string | null;
                reason?: string;
            };

            expect(body.token).toBeUndefined();
            expect(body.reason).toBe('Bad credentials');
        }
    );
});