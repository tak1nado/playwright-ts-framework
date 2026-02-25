import {UserRole} from "./userRole";

export class StorefrontUserRole extends UserRole {

    private constructor(
        name: string,
    ) {
        super(name);
    }

    static readonly SHOPPER = new StorefrontUserRole(
        'SHOPPER',
    );

    static readonly GUEST = new StorefrontUserRole(
        'GUEST',
    );

    static values(): StorefrontUserRole[] {
        return [
            StorefrontUserRole.SHOPPER,
            StorefrontUserRole.GUEST
        ];
    }
}