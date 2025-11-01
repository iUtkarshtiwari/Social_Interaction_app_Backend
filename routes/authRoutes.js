import { Router } from "express";
import { celebrate, Joi, Segments } from "celebrate";
import { register, login } from "../controllers/auth.controller.js";

const router = Router();

router.post("/register",
  celebrate({
    [Segments.BODY]: Joi.object({
      email: Joi.string().email().required(),
      password: Joi.string().min(8).required(),
    })
  }),
  register
);

router.post("/login",
  celebrate({
    [Segments.BODY]: Joi.object({
      email: Joi.string().email().required(),
      password: Joi.string().min(8).required(),
    })
  }),
  login
);

export default router;
