export interface Film {
  id: number;
  title: string;
  genre: string;
  release: string;
  status: "planned" | "watching" | "completed";
  created_at: string;
  updated_at: string;
}

export interface Media {
  documentary: string;
  movie: string;
  series: string;
}

export interface Questions {
  title: string;
  genre: string;
  release: string;
  status: string;
}

export interface CategoryProps {
  success: boolean;
  response: string;
}