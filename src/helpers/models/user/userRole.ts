export abstract class UserRole {
    protected constructor(
        protected readonly name: string,
    ) {}

    getRoleName(): string {
        return this.name;
    }
}