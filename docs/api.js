// Documentation de l'API
const apiDocumentation = {
    version: "1.0.0",
    endpoints: {
        auth: {
            login: "POST /auth/login",
            logout: "POST /auth/logout"
        },
        users: {
            profile: "GET /users/profile",
            update: "PUT /users/profile"
        }
    },
    authentication: "Bearer token required for protected routes"
};

module.exports = apiDocumentation;
