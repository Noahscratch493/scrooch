import readme from "./README.md?raw";
import v2 from "./setup/v2.md?raw";
import v3 from "./setup/v3.md?raw";
import demos from "./demos.md?raw";
import about from "./about.md?raw";

export const docs: Record<string, string> = {
  "README.md": readme,
  "setup/v2.md": v2,
  "setup/v3.md": v3,
  "demos.md": demos,
  "about.md": about,
};
