"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.errorHandler = errorHandler;
const ValidationError_1 = require("../errors/ValidationError");
const NewspostsServiceError_1 = require("../errors/NewspostsServiceError");
const logger_1 = require("../logger");
function errorHandler(error, _req, res) {
    const isDevelopment = process.env.NODE_ENV === 'development';
    if (error instanceof ValidationError_1.ValidationError) {
        logger_1.logger.warn(`${error.name}: ${error.message}`);
        res.status(400).json({
            message: error.message,
            ...(isDevelopment ? { details: error.details, stack: error.stack } : {}),
        });
        return;
    }
    if (error instanceof NewspostsServiceError_1.NewspostsServiceError) {
        logger_1.logger.error(`${error.name}: ${error.message}\n${error.stack ?? ''}`);
        res.status(500).json({
            message: error.message,
            ...(isDevelopment ? { stack: error.stack } : {}),
        });
        return;
    }
    const unknownError = error instanceof Error
        ? error
        : new Error('Unknown internal server error');
    logger_1.logger.error(`${unknownError.name}: ${unknownError.message}\n${unknownError.stack ?? ''}`);
    res.status(500).json({
        message: unknownError.message,
        ...(isDevelopment ? { stack: unknownError.stack } : {}),
    });
}
