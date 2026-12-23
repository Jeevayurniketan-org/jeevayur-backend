export class ApplicationError extends Error {
    code;
    kind;
    errors;
    constructor(code, message, kind = 'INTERNAL', errors = null) {
        super(message);
        this.code = code;
        this.kind = kind;
        this.errors = errors;
        this.name = 'ApplicationError';
        Object.setPrototypeOf(this, new.target.prototype);
    }
}
