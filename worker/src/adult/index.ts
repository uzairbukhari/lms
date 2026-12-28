import { Hono } from "hono";
import { adultAuthRoutes, type AdultEnv } from "./auth";
import { coachRoutes } from "./coach";
import { manageRoutes } from "./manage";
import { practiceRoutes } from "./practice";
import { studyRoutes } from "./study";

export const adultRoutes = new Hono<AdultEnv>();
adultRoutes.route("/", adultAuthRoutes);
adultRoutes.route("/manage", manageRoutes);
adultRoutes.route("/", studyRoutes);
adultRoutes.route("/", practiceRoutes);
adultRoutes.route("/", coachRoutes);
