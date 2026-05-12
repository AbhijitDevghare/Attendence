const User = require('../models/User');
const { generateAccessToken, generateRefreshToken } = require('../utils/tokenUtils');
const { sendResponse, sendError } = require('../utils/responseUtils');

class AuthService {
  // User Registration
  static async register(userData) {
    try {
      const { fullName, email, password, role, phone } = userData;

      // Check if user already exists
      const existingUser = await User.findOne({ email });
      if (existingUser) {
        throw new Error('User with this email already exists');
      }

      // Create new user
      const user = new User({
        fullName,
        email,
        password,
        role,
        phone,
      });

      await user.save();

      // Generate tokens
      const accessToken = generateAccessToken(user._id, user.role);
      const refreshToken = generateRefreshToken(user._id);

      // Save refresh token to database
      user.refreshToken = refreshToken;
      await user.save();

      return {
        user: user.toJSON(),
        accessToken,
        refreshToken,
      };
    } catch (error) {
      throw error;
    }
  }

  // User Login
  static async login(email, password) {
    try {
      // Find user with password field
      const user = await User.findOne({ email }).select('+password');
      if (!user) {
        throw new Error('Invalid email or password');
      }

      // Compare passwords
      const isPasswordValid = await user.comparePassword(password);
      if (!isPasswordValid) {
        throw new Error('Invalid email or password');
      }

      // Check if user is active
      if (!user.isActive) {
        throw new Error('Your account has been deactivated');
      }

      // Update last login
      user.lastLogin = new Date();

      // Generate tokens
      const accessToken = generateAccessToken(user._id, user.role);
      const refreshToken = generateRefreshToken(user._id);

      // Save refresh token
      user.refreshToken = refreshToken;
      await user.save();

      return {
        user: user.toJSON(),
        accessToken,
        refreshToken,
      };
    } catch (error) {
      throw error;
    }
  }

  // User Logout
  static async logout(userId) {
    try {
      const user = await User.findByIdAndUpdate(
        userId,
        { refreshToken: null },
        { new: true }
      );
      return user;
    } catch (error) {
      throw error;
    }
  }

  // Get Current User
  static async getCurrentUser(userId) {
    try {
      const user = await User.findById(userId);
      if (!user) {
        throw new Error('User not found');
      }
      return user;
    } catch (error) {
      throw error;
    }
  }
}

module.exports = AuthService;
