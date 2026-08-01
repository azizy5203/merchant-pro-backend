"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.toStringValue = toStringValue;
function toStringValue(value) {
    if (value === null || value === undefined)
        return '';
    if (typeof value === 'string' ||
        typeof value === 'number' ||
        typeof value === 'boolean') {
        return String(value);
    }
    return '';
}
//# sourceMappingURL=string.js.map