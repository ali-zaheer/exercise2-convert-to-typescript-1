"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.lowerCase = exports.upperCase = exports.capitalize = exports.concat = void 0;
const concat = (string, string) => {
    return str1 + str2;
};
exports.concat = concat;
const capitalize = (string) => {
    const newStr = str.split(' ')
        .map(word => word[0].toUpperCase() + word.substr(1))
        .join(' ');
    return newStr;
};
exports.capitalize = capitalize;
const upperCase = (string) => {
    return str.toUpperCase();
};
exports.upperCase = upperCase;
const lowerCase = (string) => {
    return str.toLowerCase();
};
exports.lowerCase = lowerCase;
//# sourceMappingURL=strings.js.map