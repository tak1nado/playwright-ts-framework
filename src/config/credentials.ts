function required(name: string): string {
    const value = process.env[name];
    if (!value) {
        throw new Error(`Environment variable ${name} is not set`);
    }
    return value;
}

export const credentials = {
    BACKOFFICE_ADMIN: {
        username: required("BACKOFFICE_ADMIN_LOGIN"),
        password: required("BACKOFFICE_ADMIN_PASSWORD"),
    },
};

export const urls = {
    BACKOFFICE: required('BACKOFFICE_BASE_URL'),
    STOREFRONT: required('STOREFRONT_BASE_URL'),
};