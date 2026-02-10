// Role definitions and permissions

const roles = {
    admin: {
        permissions: ['create', 'read', 'update', 'delete'],
    },
    user: {
        permissions: ['read'],
    },
    guest: {
        permissions: ['read'],
    },
};

module.exports = roles;