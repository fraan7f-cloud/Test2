import {Config} from "@remotion/cli/config";
Config.setBrowserExecutable("/opt/pw-browsers/chromium-1243/chrome-linux64/chrome");
Config.setConcurrency(1); // evita cuadros corruptos en el render headless
