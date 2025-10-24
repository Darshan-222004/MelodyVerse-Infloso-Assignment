import crypto from "crypto";
import User from "../models/User.js";
import { generateToken } from "../utils/generateToken.js";
import { sendEmail } from "../utils/sendEmail.js";

// ---------------- SIGNUP ----------------
export const signup = async (req, res, next) => {
  try {
    const { name, username, email, password } = req.body;

    // Validation
    if (!email || !username || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    // Check if user already exists
    const existingUser = await User.findOne({
      $or: [{ email }, { username }],
    });

    if (existingUser) {
      return res.status(400).json({
        message:
          existingUser.email === email
            ? "Email already registered"
            : "Username already taken",
      });
    }

    // 🔹 Generate a 6-digit OTP and expiry
    const otpCode = Math.floor(100000 + Math.random() * 900000).toString();
    const otpExpiresAt = new Date(Date.now() + 5 * 60 * 1000); // 5 minutes

    // Create user
    const user = await User.create({
      name: name || username,
      username,
      email,
      password,
      otpCode,
      otpExpiresAt,
    });

    // Send OTP Email
    const htmlContent = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #7c3aed;">Welcome to MelodyVerse! 🎵</h2>
        <p>Use the following verification code to activate your account:</p>
        <h1 style="color:#7c3aed; letter-spacing: 3px;">${otpCode}</h1>
        <p>This code will expire in <strong>5 minutes</strong>.</p>
        <p style="margin-top: 10px; color:#555;">If you didn't request this, please ignore this email.</p>
      </div>
    `;

    try {
      await sendEmail(email, "Your MelodyVerse Verification Code", htmlContent);
    } catch (emailError) {
      console.log("📧 Email sending failed, but user was created:", emailError.message);
    }

    res.status(201).json({
      message: "Account created successfully! Please check your email for the OTP verification code.",
    });
  } catch (err) {
    console.error("Signup error:", err);

    // MongoDB duplicate key error
    if (err.code === 11000) {
      const field = Object.keys(err.keyPattern)[0];
      return res
        .status(400)
        .json({ message: `${field.charAt(0).toUpperCase() + field.slice(1)} already exists` });
    }

    // Validation errors
    if (err.name === "ValidationError") {
      const messages = Object.values(err.errors).map((error) => error.message);
      return res.status(400).json({ message: messages.join(", ") });
    }

    next(err);
  }
};

// ---------------- VERIFY EMAIL (OTP BASED) ----------------
export const verifyEmail = async (req, res, next) => {
  try {
    const { email, otp } = req.body;

    if (!email || !otp) {
      return res.status(400).json({ message: "Email and OTP are required" });
    }

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    if (user.verified) {
      return res.status(400).json({ message: "User already verified" });
    }

    // Check OTP validity
    if (
      user.otpCode !== otp ||
      !user.otpExpiresAt ||
      user.otpExpiresAt < new Date()
    ) {
      return res.status(400).json({ message: "Invalid or expired OTP" });
    }

    // Mark as verified
    user.verified = true;
    user.otpCode = undefined;
    user.otpExpiresAt = undefined;
    await user.save();

    res.json({
      message: "Email verified successfully! You can now log in to your account.",
      user: {
        id: user._id,
        email: user.email,
        username: user.username,
      },
    });
  } catch (err) {
    console.error("Email verification error:", err);
    next(err);
  }
};

// ---------------- LOGIN ----------------
export const login = async (req, res, next) => {
  try {
    console.log('🔍 LOGIN REQUEST BODY:', JSON.stringify(req.body, null, 2));
    console.log('🔍 REQUEST HEADERS:', req.headers);
    
    const emailOrUsername = req.body.email || req.body.emailOrUsername || req.body.username;
    const { password } = req.body;

    console.log('🔍 Processed emailOrUsername:', emailOrUsername);
    console.log('🔍 Password received:', password ? 'Yes' : 'No');

    // Validation
    if (!emailOrUsername || !password) {
      console.log('❌ Missing fields:', { emailOrUsername: !!emailOrUsername, password: !!password });
      return res.status(400).json({ message: "Email/username and password are required" });
    }

    console.log('🔍 Searching for user with:', emailOrUsername);
    
    // Find user and include password field
    const user = await User.findOne({
      $or: [{ email: emailOrUsername }, { username: emailOrUsername }],
    }).select("+password");

    console.log('🔍 User found:', user ? 'Yes' : 'No');
    
    if (user) {
      console.log('🔍 User details:', {
        id: user._id,
        email: user.email,
        username: user.username,
        verified: user.verified
      });
    } else {
      console.log('❌ No user found with:', emailOrUsername);
      return res.status(401).json({ message: "Invalid email/username or password" });
    }

    // Check if user exists and password matches
    if (!user) {
      console.log('❌ User not found in database');
      return res.status(401).json({ message: "Invalid email/username or password" });
    }

    console.log('🔍 Checking password...');
    const isPasswordValid = await user.matchPassword(password);
    console.log('🔍 Password valid:', isPasswordValid);

    if (!isPasswordValid) {
      console.log('❌ Password does not match');
      return res.status(401).json({ message: "Invalid email/username or password" });
    }

    if (!user.verified) {
      console.log('❌ User not verified');
      return res.status(401).json({
        message: "Please verify your email before logging in",
        needsVerification: true,
      });
    }

    // Generate JWT token
    const token = generateToken(user._id);
    console.log('✅ Login successful for user:', user.email);

    res.json({
      message: "Login successful!",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        username: user.username,
        verified: user.verified,
      },
    });
  } catch (err) {
    console.error("🔥 Login error:", err);
    console.error("🔥 Stack trace:", err.stack);
    next(err);
  }
};

// ---------------- GET ME ----------------
export const getMe = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json({
      id: user._id,
      name: user.name,
      email: user.email,
      username: user.username,
      verified: user.verified,
      createdAt: user.createdAt,
    });
  } catch (err) {
    console.error("Get me error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// ---------------- FORGOT PASSWORD ----------------
export const forgotPassword = async (req, res, next) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({ message: "Email is required" });
    }

    const user = await User.findOne({ email });

    if (!user) {
      return res.json({
        message:
          "If that email address exists in our system, we've sent a password reset link to it.",
      });
    }

    const resetToken = crypto.randomBytes(20).toString("hex");
    user.resetPasswordToken = resetToken;
    await user.save();

    const resetLink = `${process.env.CLIENT_URL}/reset-password/${resetToken}`;

    if (process.env.NODE_ENV === "development") {
      console.log("🎯 DEVELOPMENT MODE - Password Reset:");
      console.log(`📧 To: ${email}`);
      console.log(`🔗 Reset Link: ${resetLink}`);
      console.log("---");
    }

    try {
      await sendEmail(
        user.email,
        "Reset Your MelodyVerse Password",
        `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #7c3aed;">Password Reset Request</h2>
          <p>You requested to reset your password. Click the button below:</p>
          <a href="${resetLink}" 
             style="background: #7c3aed; color: white; padding: 12px 24px; 
                    text-decoration: none; border-radius: 6px; display: inline-block;">
            Reset Password
          </a>
          <p style="margin-top: 20px; color: #666; font-size: 14px;">
            This link will expire in 1 hour.<br/>
            If you didn't request this, please ignore this email.
          </p>
        </div>
        `
      );
    } catch (emailError) {
      console.log("Password reset email failed:", emailError.message);
      return res.status(500).json({ message: "Failed to send reset email" });
    }

    res.json({
      message: "Password reset link sent to your email",
      developmentInfo:
        process.env.NODE_ENV === "development"
          ? `Check console for reset link: ${resetLink}`
          : undefined,
    });
  } catch (err) {
    console.error("Forgot password error:", err);
    next(err);
  }
};

// ---------------- RESET PASSWORD ----------------
export const resetPassword = async (req, res, next) => {
  try {
    const { token } = req.params;
    const { password } = req.body;

    if (!token || !password) {
      return res.status(400).json({ message: "Token and new password are required" });
    }

    if (password.length < 6) {
      return res.status(400).json({ message: "Password must be at least 6 characters long" });
    }

    const user = await User.findOne({ resetPasswordToken: token });

    if (!user) {
      return res.status(400).json({ message: "Invalid or expired reset token" });
    }

    user.password = password;
    user.resetPasswordToken = undefined;
    await user.save();

    res.json({
      message: "Password updated successfully! You can now log in with your new password.",
    });
  } catch (err) {
    console.error("Reset password error:", err);
    next(err);
  }
};

// ---------------- RESEND VERIFICATION ----------------
export const resendVerification = async (req, res, next) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({ message: "Email is required" });
    }

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    if (user.verified) {
      return res.status(400).json({ message: "Email is already verified" });
    }

    const otpCode = Math.floor(100000 + Math.random() * 900000).toString();
    const otpExpiresAt = new Date(Date.now() + 5 * 60 * 1000);

    user.otpCode = otpCode;
    user.otpExpiresAt = otpExpiresAt;
    await user.save();

    const htmlContent = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #7c3aed;">Verify your MelodyVerse account 🎵</h2>
        <p>Here's your new verification code:</p>
        <h1 style="color:#7c3aed; letter-spacing: 3px;">${otpCode}</h1>
        <p>This code expires in <strong>5 minutes</strong>.</p>
      </div>
    `;

    await sendEmail(email, "Your MelodyVerse Verification Code", htmlContent);

    res.json({ message: "Verification code resent successfully!" });
  } catch (err) {
    console.error("Resend verification error:", err);
    next(err);
  }
};