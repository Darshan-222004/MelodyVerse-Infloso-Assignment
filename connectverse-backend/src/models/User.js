/**
 * User Model
 * @description Mongoose schema and model for user data
 * @module models/User
 */

import mongoose from "mongoose";
import bcrypt from "bcryptjs";

/**
 * @typedef {Object} UserSchema
 * @property {string} name - User's display name (optional)
 * @property {string} username - Unique username (required)
 * @property {string} email - Unique email address (required)
 * @property {string} password - Hashed password (required, not selected by default)
 * @property {string} profilePicture - URL to profile image (optional)
 * @property {boolean} verified - Email verification status (default: false)
 * @property {string} otpCode - One-time password for email verification
 * @property {Date} otpExpiresAt - OTP expiration timestamp
 * @property {string} resetPasswordToken - Token for password reset
 * @property {Date} createdAt - Auto-generated creation timestamp
 * @property {Date} updatedAt - Auto-generated update timestamp
 */
const userSchema = new mongoose.Schema({
  // 👤 USER IDENTITY FIELDS
  name: { 
    type: String,
    trim: true,
    maxlength: [50, "Name cannot exceed 50 characters"]
  },
  username: { 
    type: String, 
    required: [true, "Username is required"],
    unique: true,
    trim: true,
    minlength: [3, "Username must be at least 3 characters"],
    maxlength: [20, "Username cannot exceed 20 characters"],
    match: [/^[a-zA-Z0-9_]+$/, "Username can only contain letters, numbers, and underscores"]
  },
  email: { 
    type: String, 
    required: [true, "Email is required"],
    unique: true,
    trim: true,
    lowercase: true,
    match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, "Please enter a valid email"]
  },
  
  // 🔐 PASSWORD FIELD: Not selected by default for security
  password: { 
    type: String, 
    required: [true, "Password is required"],
    select: false, // Exclude from queries by default
    minlength: [6, "Password must be at least 6 characters"]
  },
  
  // 🖼 PROFILE DATA
  profilePicture: { 
    type: String,
    default: null
  },
  
  // ✅ VERIFICATION SYSTEM
  verified: { 
    type: Boolean, 
    default: false 
  },
  
  // 🔢 OTP FOR EMAIL VERIFICATION
  otpCode: { 
    type: String,
    select: false // Sensitive - exclude from queries
  },
  otpExpiresAt: { 
    type: Date,
    select: false // Sensitive - exclude from queries
  },
  
  // 🔑 PASSWORD RESET SYSTEM
  resetPasswordToken: { 
    type: String,
    select: false // Sensitive - exclude from queries
  }
  
}, { 
  // ⏰ AUTO-MANAGED TIMESTAMPS
  timestamps: true 
});

/**
 * @middleware Pre-save hook to hash password before saving
 * @description Automatically hashes password when it's modified
 * @param {Function} next - Mongoose next function
 */
userSchema.pre("save", async function (next) {
  // 🚨 ONLY HASH PASSWORD IF IT'S MODIFIED: Improves performance
  if (!this.isModified("password")) {
    return next();
  }
  
  try {
    // 🔐 GENERATE SALT: Adds random data before hashing
    const salt = await bcrypt.genSalt(10);
    
    // 🔐 HASH PASSWORD: Create secure hash using bcrypt
    this.password = await bcrypt.hash(this.password, salt);
    
    next();
  } catch (error) {
    next(error);
  }
});

/**
 * @method matchPassword
 * @description Compare provided password with hashed password in database
 * @param {string} enteredPassword - Plain text password from user input
 * @returns {Promise<boolean>} True if passwords match, false otherwise
 */
userSchema.methods.matchPassword = async function (enteredPassword) {
  try {
    // 🔐 COMPARE PASSWORDS: bcrypt.compare handles hashing and comparison
    return await bcrypt.compare(enteredPassword, this.password);
  } catch (error) {
    console.error("🔐 Password comparison error:", error);
    return false;
  }
};

/**
 * @method toJSON
 * @description Transform user object when converted to JSON
 * @returns {Object} User object without sensitive fields
 */
userSchema.methods.toJSON = function () {
  const user = this.toObject();
  
  // 🚨 REMOVE SENSITIVE FIELDS: Never send these to client
  delete user.password;
  delete user.otpCode;
  delete user.otpExpiresAt;
  delete user.resetPasswordToken;
  
  return user;
};

// 🚀 CREATE AND EXPORT USER MODEL
const User = mongoose.model("User", userSchema);
export default User;