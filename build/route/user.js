"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const auth_1 = require("../controller/auth");
const userController_1 = require("../controller/userController");
const router = express_1.default.Router();
router.get('/signup', (req, res) => {
    res.render('signup');
});
router.post('/signup', auth_1.register);
router.get('/login', (req, res) => {
    res.render('login');
});
router.post('/login', auth_1.login);
router.get('/history/:userId', (req, res) => {
    res.render('link history');
});
// Get link history
router.get('/link-history/:userId', userController_1.getLinkHistory);
// Get by Id
router.get('/user/:userId', userController_1.getUserById);
// Get all users
router.get('/users', userController_1.getAllUsers);
exports.default = router;
