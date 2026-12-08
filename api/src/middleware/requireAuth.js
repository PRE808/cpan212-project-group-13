import User from "../models/User.js";

export async function requireAuth(req, res, next) {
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

    req.user = user;
    next();
  } catch (error) {
    next(error);
  }
}
