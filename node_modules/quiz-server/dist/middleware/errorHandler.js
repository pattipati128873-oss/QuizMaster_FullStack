"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.notFound = notFound;
exports.errorHandler = errorHandler;
function notFound(_req, res) { res.status(404).json({ success: false, message: "API route not found." }); }
function errorHandler(err, _req, res, _next) {
    const status = err.statusCode && err.statusCode >= 400 && err.statusCode < 600 ? err.statusCode : 500;
    if (status === 500)
        console.error(err);
    res.status(status).json({ success: false, message: status === 500 ? "Internal server error." : err.message });
}
