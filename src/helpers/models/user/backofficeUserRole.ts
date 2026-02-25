import {UserRole} from "./userRole";

export class BackofficeUserRole extends UserRole {

    private constructor(
        name: string,
    ) {
        super(name);
    }

    static readonly ADMIN = new BackofficeUserRole(
        'ADMIN',
    );

    static values(): BackofficeUserRole[] {
        return [
            BackofficeUserRole.ADMIN
        ];
    }
}