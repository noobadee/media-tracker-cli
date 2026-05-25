import { rl } from "./readline.js";
import { COMMANDS, STATUSES, QUESTIONS } from "./constants.js";
import type { CategoryProps, Film } from "../types/index.js";

const repackIds = (data: Film[]) => data.map((item, index) => ({ ...item, id: index + 1, }));

export async function getCategory(): Promise<CategoryProps> {

  let commandCategory = "";

  while (true) {

    commandCategory = await rl.question("\n$ mediatracker ");

    if (commandCategory.length > 255) {
      return { success: false, response: "❌ Invalid command. The required input length is 255 characters long at max.", }
    }

    
    if (!Object.values(COMMANDS).some((value) => commandCategory.startsWith(value))) {
      return { success: false, response: "❌ Command does not exists. Please try again.", }
    }

    if (commandCategory.trim() === "exit") { 
      return { success: true, response: "exit", }
    }

    break;
  }

  return { success: true, response: commandCategory, };
}

export async function getFilmData(currentData: Film[]): Promise<Film[] | string> {

  type Status = "planned" | "watching" | "completed";

  let data = currentData;

  let answers: { title: string; genre: string; release: string; status: Status } = { 
    title: "",
    genre: "",
    release: "",
    status: "planned",
  };
  
  for (const [key, question] of Object.entries(QUESTIONS)) {
    
    let answer = "";

    while (true) {
      
      answer = await rl.question(question)

      if (answer.trim() === "" || answer.length > 255) {
        console.error("❌ Input cannot be empty or longer than 255 characters.");
        continue;
      }

      if (question === QUESTIONS.status && !STATUSES.includes(answer.trim())) {
        console.error("❌ Status state can only be: 'planned', 'watching', 'completed'");
        continue;
      }

      if (answer.trim() === "\\c") {
        rl.close();
        return "\\c";
      }

      break;
    }

    switch (key) {
      case "title":
        answers["title"] = answer.trim();
        break;
      case "genre":
        answers["genre"] = answer.trim();
        break;
      case "release":
        answers["release"] = answer.trim();
        break;
      case "status":
        answers["status"] = answer.trim() as Status;
        break;
    }
  }

  const { title, genre, release, status } = answers;

  data.push({
    id: data.length === 0 ? 1 : Math.max(...data.map((film: Film) => film.id)) + 1,
    title,
    genre,
    release,
    status,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  });

  return repackIds(data);
}

export async function updatedData(currentData: Film[], id: number): Promise<Film[] | string> {

  const data = currentData;

  if (!id || id === 0) {
    console.error("❌ You must specify a valid id and it cannot be zero (0)");
    return "";
  }

  const isIDExist = data.some((d) => d.id === id);

  if (!isIDExist) {
    console.error("❌ Id does not exists.");
    return "";
  }

  const filmToDelete = data.filter((d) => d.id === id)[0]?.title;

  while (true) {

    const answer = await rl.question(`? Are you sure you want to delete "${filmToDelete}"? (y/N): `);
  
    if (answer.trim().toLowerCase() === "y") { break; }
    if (answer.trim().toLowerCase() === "n") { return ""; }

    console.error("❌ Command does not exists. Please try again.");
  }

  const updated = data.filter((d) => d.id !== id);

  return repackIds(updated);
}