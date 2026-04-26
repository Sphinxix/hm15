"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.requestLogger = requestLogger;
const logger_1 = require("../logger");
function requestLogger(req, _res, next) {
    const body = req.body && Object.keys(req.body).length > 0
        ? ` body=${JSON.stringify(req.body)}`
        : '';
    logger_1.logger.info(`${req.method} ${req.originalUrl}${body}`);
    next();
}
