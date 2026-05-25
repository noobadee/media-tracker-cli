import processCommand from "./commands/index.js";
import { getCategory } from "./utils/prompt.js";

async function main() { 

  processCommand(await getCategory()); 
}

main();