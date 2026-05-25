import { MEDIA } from "../utils/constants.js";
import processCommand from "./index.js";
import { getCategory } from "../utils/prompt.js";
import { readJSONFile } from "../services/file.service.js";

export default async function processListCommand(normalizedCommand: string) {

  const commandSplit = normalizedCommand.split(" ");

  const chosenMedia = commandSplit[1];

  if (!chosenMedia || !Object.values(MEDIA).includes(chosenMedia)) {
    console.error("❌ Command does not exits. You must specify a valid media.");
    processCommand(await getCategory());
    return;
  }

  const currentData = await readJSONFile(chosenMedia);

  if (!currentData || currentData.length === 0) {
    console.error("ℹ️  No data found. Add a new one.");
    processCommand(await getCategory());
    return;
  }

  let reduced = currentData.map((cD) => ({
    Id: cD.id, 
    Title: cD.title,
    Genre: cD.genre,
    Release_Date: cD.release,
    Status: cD.status,
  }));

  if (commandSplit[2]) {

    if (commandSplit[2] !== "--status") {
      console.error("❌ Command does not exits. Please try again.");
      processCommand(await getCategory());
      return;
    }

    switch (commandSplit[3]) {
      case "completed":
        reduced = reduced.filter((d) => d.Status === "completed");
        break;
      case "watching":
        reduced = reduced.filter((d) => d.Status === "watching");
        break;
      case "planned":
        reduced = reduced.filter((d) => d.Status === "planned");
        break;
      default:
        console.error("❌ Command does not exits. You must specify a valid status.");
        processCommand(await getCategory());
        return;
    }
  }

  const finalSorted = reduced.toSorted((a, b) => a.Title.localeCompare(b.Title));

  console.table(finalSorted); // output

  processCommand(await getCategory()); // loop
}