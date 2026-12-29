import { auth } from "../config/firebaseAdmin.js";

export const verifyToken = async (req, res, next) => {

  try {

    const header = req.headers.authorization;

    if (!header || !header.startsWith("Bearer ")) {
      return res.status(401).json({
        message: "Authentication required"
      });
    }

    const token = header.split(" ")[1];

    const decoded = await auth.verifyIdToken(token);

    req.user = decoded;

    next();

  } catch (error) {

    return res.status(401).json({
      message: "Invalid authentication token"
    });

  }

};