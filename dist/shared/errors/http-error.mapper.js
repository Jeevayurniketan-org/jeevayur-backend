export const HttpErrorMapper = {
    VALIDATION: 400,
    AUTHENTICATION: 401,
    AUTHORIZATION: 403,
    NOT_FOUND: 404,
    CONFLICT: 409,
    INTERNAL: 500,
};
export function mapKindToHttpStatus(kind) {
    return HttpErrorMapper[kind] ?? 500;
}
