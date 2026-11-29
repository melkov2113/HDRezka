import { Injectable, signal } from "@angular/core";
import { Movie } from "../model/movie.model";
import { MOVIES } from "../model/movie.data";

@Injectable({ providedIn: "root" })
export class MovieService {
  private readonly catalog = signal<Movie[]>(MOVIES);
  readonly movies = this.catalog.asReadonly();

  getById(id: number): Movie | undefined {
    return this.catalog().find((movie) => movie.id === id);
  }

  search(query: string): Movie[] {
    const normalized = query.trim().toLocaleLowerCase("ru");
    if (!normalized) return this.catalog();
    return this.catalog().filter(
      (movie) =>
        movie.title.toLocaleLowerCase("ru").includes(normalized) ||
        movie.originalTitle.toLocaleLowerCase("en").includes(normalized) ||
        movie.genre.some((genre) =>
          genre.toLocaleLowerCase("ru").includes(normalized),
        ),
    );
  }

  get genres(): string[] {
    return [...new Set(this.catalog().flatMap((movie) => movie.genre))].sort();
  }
}
