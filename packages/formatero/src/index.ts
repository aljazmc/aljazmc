import Config from "@aljazmc/config";
import Cli from "./cli.js";
import defaults from "./config.js";

if (Config.init("formatero", defaults)) process.exit();
process.exitCode = await new Cli().run(process.argv.slice(2));
