// Wrangler dev refuses the plain constant that worker/src/index.ts also exports, so expose the handler alone.
export { default } from "../../worker/src/index";
