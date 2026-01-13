"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserService = void 0;
const user_1 = require("../models/user");
class UserService {
    /**
     * Find user by email
     */
    async findByEmail(email) {
        return await user_1.User.findOne({ email });
    }
    /**
     * Find user by ID
     */
    async findById(userId) {
        return await user_1.User.findById(userId);
    }
    /**
     * Create a new user
     */
    async createUser(username, email, hashedPassword) {
        return await user_1.User.create({
            username,
            email,
            password: hashedPassword,
        });
    }
    /**
     * Get all users
     */
    async getAllUsers() {
        return await user_1.User.find();
    }
    /**
     * Check if user exists by email
     */
    async userExists(email) {
        const user = await user_1.User.findOne({ email });
        return !!user;
    }
}
exports.UserService = UserService;
