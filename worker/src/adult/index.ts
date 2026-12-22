import { Hono } from "hono";
import { adultAuthRoutes, type AdultEnv } from "./auth";
import { manageRoutes } from "./manage";
import { studyRoutes } from "./study";

export const adultRoutes = new Hono<AdultEnv>();
adultRoutes.route("/", adultAuthRoutes);
adultRoutes.route("/manage", manageRoutes);
adultRoutes.route("/", studyRoutes);
