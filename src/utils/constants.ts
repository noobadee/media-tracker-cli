import type { Media, Questions } from "../types/index.js";

export const COMMANDS = Object.freeze({
  EXIT: "exit",
  ADD: "add",
  LIST: "list",
  DELETE: "delete",
});

export const MEDIA: Media = {
  documentary: "documentary",
  movie: "movie",
  series: "series",
};

export const QUESTIONS: Questions = {
  title: "? Title: ",
  genre: "? Genre: ",
  release: "? Release: ",
  status: "? Status: ",
};

export const STATUSES = ["planned", "watching", "completed"];