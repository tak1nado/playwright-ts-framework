import {InstanceAlreadyPickedException} from '../exceptions/instanceAlreadyPickedException';
import {User} from "../models/user/user";
import {Cockpit} from "../models/cockpit/cockpit";
import {UserRole} from "../models/user/userRole";
import {StorefrontCockpit} from "../models/cockpit/storefrontCockpit";
import {StorefrontUserRole} from "../models/user/storefrontUserRole";
import {BackofficeUserRole} from "../models/user/backofficeUserRole";
import {BackofficeCockpit} from "../models/cockpit/backofficeCockpit";

export class UsersManager {
    private readonly users: User[] = [];
    private readonly pickedUsers: Set<User> = new Set();

    private readonly scopedUsers: User[] = [];

    createInstance(
        role: UserRole,
        username: string,
        password: string,
        userCockpit: Cockpit
    ): User {
        const user = new User(
            role,
            username,
            password,
            userCockpit
        );

        this.users.push(user);
        return user;
    }

    getUsers(): User[] {
        return this.users;
    }

    getAllUsers(): User[] {
        return this.users;
    }

    getTestUsers(): User[] {
        return this.users.filter(u => u.isTest);
    }

    getUserByRole(role: UserRole): User {
        const user = this.users.find(u => u.role === role);
        if (!user) {
            throw new Error(`No user with role: ${role.getRoleName()}`);
        }
        return user;
    }

    getTestUserByRole(role: UserRole): User {
        const user = this.getTestUsers().find(u => u.role === role);
        if (!user) {
            throw new Error(`No TEST user with role: ${role.getRoleName()}`);
        }
        return user;
    }

    getDefaultUserByRole(role: UserRole): User {
        const user = this.users
            .filter(u => !u.isTest)
            .find(u => u.role === role);

        if (!user) {
            throw new Error(`No DEFAULT user with role: ${role.getRoleName()}`);
        }
        return user;
    }

    /* =========================
       Pick / Unpick logic
       ========================= */

    getNotPickedUsers(): User[] {
        return this.getTestUsers().filter(u => !this.pickedUsers.has(u));
    }

    pick(user: User): User {
        if (this.pickedUsers.has(user)) {
            throw new InstanceAlreadyPickedException(
                `User ${user.username} already picked`
            );
        }

        this.pickedUsers.add(user);
        this.scopedUsers.push(user);
        return user;
    }

    isPicked(user: User): boolean {
        return this.pickedUsers.has(user);
    }

    unpickScopedUser(user: User): void {
        this.pickedUsers.delete(user);
        const index = this.scopedUsers.indexOf(user);
        if (index >= 0) {
            this.scopedUsers.splice(index, 1);
        }
    }

    unpickScopedUsers(): void {
        this.scopedUsers.forEach(u => this.pickedUsers.delete(u));
        this.scopedUsers.length = 0;
    }

    /* =========================
       Role parsing
       ========================= */

    protected parseUserRole(
        cockpit: Cockpit,
        roleName: string
    ): UserRole {
        if (cockpit instanceof StorefrontCockpit) {
            const role = StorefrontUserRole.values()
                .find(r => r.getRoleName().toLowerCase() === roleName.toLowerCase());

            if (!role) {
                throw new Error(
                    `User role ${roleName} not found for StorefrontCockpit`
                );
            }

            return role;
        } else if (cockpit instanceof BackofficeCockpit) {
            const role = BackofficeUserRole.values()
                .find(r => r.getRoleName().toLowerCase() === roleName.toLowerCase());

            if (!role) {
                throw new Error(
                    `User role ${roleName} not found for StorefrontCockpit`
                );
            }

            return role;
        }

        throw new Error(
            `Cockpit ${cockpit.constructor.name} is not supported`
        );
    }
}