"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Clicks = void 0;
const mongoose_1 = __importDefault(require("mongoose"));
const clicksSchema = new mongoose_1.default.Schema({
    urlId: {
        type: mongoose_1.default.Schema.Types.ObjectId,
        ref: 'Url',
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
    ipAddress: {
        type: String,
    },
});
exports.Clicks = mongoose_1.default.model('Clicks', clicksSchema);
