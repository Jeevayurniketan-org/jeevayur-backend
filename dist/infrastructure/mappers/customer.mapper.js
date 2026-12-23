export const CustomerMapper = {
    toDTO(customer) {
        return {
            id: customer.id,
            name: customer.name,
            email: customer.email,
            phone: customer.phone,
            createdAt: customer.createdAt.toISOString(),
        };
    },
};
