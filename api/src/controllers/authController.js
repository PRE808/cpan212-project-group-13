import bcrypt from "bcryptjs";
import User from "../models/User.js";

function regenerateSession(req) {
  return new Promise((resolve, reject) => {
    req.session.regenerate((error) => {
      if (error) reject(error);
      else resolve();
    });
  });
}

function saveSession(req) {
  return new Promise((resolve, reject) => {
    req.session.save((error) => {
      if (error) reject(error);
      else resolve();
    });
  });
}

function publicUser(user) {
  return {
    id: user._id.toString(),
    email: user.email,
    role: user.role,
  };
}

export async function register(req, res, next) {
  try {
    const email = String(req.body.email || "").trim().toLowerCase();
    const password = req.body.password;

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({
        error: { message: "Please provide a valid email address." },
      });
    }

    if (typeof password !== "string" || password.length < 8) {
      return res.status(400).json({
        error: { message: "Password must be at least 8 characters long." },
      });
    }

    if (Buffer.byteLength(password, "utf8") > 72) {
      return res.status(400).json({
        error: { message: "Password must not exceed 72 bytes." },
      });
    }

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(409).json({
        error: { message: "An account with this email already exists." },
      });
    }

    const hashedPassword = await bcrypt.hash(password, 12);
    const user = await User.create({ email, password: hashedPassword });

    await regenerateSession(req);
    req.session.userId = user._id.toString();
    await saveSession(req);

    return res.status(201).json({ user: publicUser(user) });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        error: { message: "An account with this email already exists." },
      });
    }
    next(error);
  }
}

export async function login(req, res, next) {
  try {
    const email = String(req.body.email || "").trim().toLowerCase();
    const password = req.body.password;

    if (!email || typeof password !== "string") {
      return res.status(401).json({
        error: { message: "Invalid email or password." },
      });
    }

    const user = await User.findOne({ email }).select("+password");

    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).json({
        error: { message: "Invalid email or password." },
      });
    }

    await regenerateSession(req);
    req.session.userId = user._id.toString();
    await saveSession(req);

    return res.status(200).json({ user: publicUser(user) });
  } catch (error) {
    next(error);
  }
}

export async function logout(req, res, next) {
  req.session.destroy((error) => {
    if (error) return next(error);

    res.clearCookie("booktrack.sid", {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
    });

    return res.status(200).json({ message: "Logged out successfully." });
  });
}

export async function getCurrentUser(req, res, next) {
  try {
    if (!req.session?.userId) {
      return res.status(401).json({
        error: { message: "You must be signed in." },
      });
    }

    const user = await User.findById(req.session.userId);

    if (!user) {
      return res.status(401).json({
        error: { message: "You must be signed in." },
      });
    }

    return res.status(200).json({ user: publicUser(user) });
  } catch (error) {
    next(error);
  }
}

