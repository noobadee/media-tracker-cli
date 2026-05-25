import { getCategory, getFilmData, updatedData } from "../utils/prompt.js";
import processCommand from "./index.js";
import { MEDIA } from "../utils/constants.js";
import { readJSONFile, writeJSONFile } from "../services/file.service.js";

export default async function processDeleteCommand(normalizedCommand: string): Promise<void> {

  const commandSplit = normalizedCommand.split(" ");
  
  const chosenMedia = commandSplit[1];
    
  if (!chosenMedia || !Object.values(MEDIA).includes(chosenMedia)) {
    console.error("❌ Invalid command. You must specify a valid media.");
    processCommand(await getCategory());
    return;
  }

  const id = normalizedCommand.slice(normalizedCommand.indexOf(commandSplit[2] ?? ""));

  const currentData = await readJSONFile(chosenMedia);
  const updated = await updatedData(currentData, Number(id));

  if (typeof updated === "string") {
    processCommand(await getCategory());
    return;
  }

  if (typeof updated !== "string") {

    await writeJSONFile(chosenMedia, updated);
    console.log(`✅ Successfully deleted the selected ${chosenMedia}.`);
    processCommand(await getCategory());
  }

}