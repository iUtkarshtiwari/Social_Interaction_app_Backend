
import { isCelebrateError } from "celebrate";
import logger from "../utils/logger.js";

export default function errorMiddleware(err, req, res, next) {
  if (isCelebrateError(err)) {
    const message = err.details.values().next().value.message;
    return res.status(400).json({ success: false, message });
  }

  logger.error(err);

  res.status(err.status || 500).json({
    success: false,
    message: err.message || "Internal Server Error",
  });
}
