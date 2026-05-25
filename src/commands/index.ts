import processAddCommand from "./add.command.js";
import processListCommand from "./list.command.js";
import processDeleteCommand from "./delete.command.js";
import { COMMANDS } from "../utils/constants.js";
import { getCategory } from "../utils/prompt.js";
import { rl } from "../utils/readline.js";
import type { CategoryProps } from "../types/index.js";

export default async function processCommand(res: CategoryProps) {

  if (!res.success) {
    console.error(res.response);
    processCommand(await getCategory());
    return;
  }

  const normalizedCommand = res.response.trim().replace(/\s+/g, " "); // remove double spaces between characters

  if (res.success && res.response === "exit") {
    rl.close();
    return;
  }
  
  if (normalizedCommand.startsWith(COMMANDS.ADD)) { 
    return processAddCommand(normalizedCommand); 
  }

  if (normalizedCommand.startsWith(COMMANDS.LIST)) {
    return processListCommand(normalizedCommand);
  }

  if (normalizedCommand.startsWith(COMMANDS.DELETE)) {
    return processDeleteCommand(normalizedCommand);
  }

  console.error("❌ Invalid command. Please try again.");
  processCommand(await getCategory());
}