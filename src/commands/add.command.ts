import { rl } from "../utils/readline.js";
import { getCategory, getFilmData } from "../utils/prompt.js";
import processCommand from "./index.js";
import { COMMANDS, MEDIA } from "../utils/constants.js";
import { readJSONFile, writeJSONFile } from "../services/file.service.js";

export default async function processAddCommand(normalizedCommand: string): Promise<void> {
  
  const chosenMedia = normalizedCommand.slice(COMMANDS.ADD.length + 1);
    
  if (!chosenMedia || !Object.values(MEDIA).includes(chosenMedia)) {
    console.error("❌ Invalid command. You must specify a valid media.");
    processCommand(await getCategory());
    return;
  }

  const currentData = await readJSONFile(chosenMedia);
  const newData = await getFilmData(currentData);

  if (typeof newData === "string" && newData === "\\c") {
    rl.close();
    return;
  }

  if (typeof newData !== "string") {
    
    await writeJSONFile(chosenMedia, newData);
    console.log(`✅ Successfully added a new ${chosenMedia}.`);
    processCommand(await getCategory());
  }

}