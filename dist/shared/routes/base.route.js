import { Router } from 'express';
export class BaseRoute {
    path;
    router = Router();
    constructor(path) {
        this.path = path;
    }
}
