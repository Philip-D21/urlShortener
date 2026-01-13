"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const urlController_1 = require("../controller/urlController");
const router = express_1.default.Router();
router.route('/').get((req, res) => {
    res.render('landing');
});
// Redirect route for short URLs - must be last to catch all shortId patterns
router.get('/:shortId', urlController_1.redirectToLongUrl);
exports.default = router;
