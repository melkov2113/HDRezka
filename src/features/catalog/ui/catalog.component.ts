import { Component, inject } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { MovieService } from "../../../entities/movie/api/movie.service";
import { MovieCardComponent } from "../../../entities/movie/ui/movie-card.component";
import { FavoriteButtonComponent } from "../../../features/favorites/ui/favorite-button.component";

@Component({
  selector: "app-catalog",
  standalone: true,
  imports: [FormsModule, MovieCardComponent, FavoriteButtonComponent],
  templateUrl: "catalog.component.html",
  styleUrl: "catalog.component.css",
})
export class CatalogComponent {
  readonly movieService = inject(MovieService);

  query = "";
  selectedGenre = "";
  selectedType = "";

  sort: "popular" | "newest" | "az" = "popular";

  heading = "Популярное сейчас";
  get filteredMovies() {
    let result = this.movieService.search(this.query);
    if (this.selectedGenre)
      result = result.filter((movie) =>
        movie.genre.includes(this.selectedGenre),
      );
    if (this.selectedType)
      result = result.filter((movie) => movie.type === this.selectedType);
    return [...result].sort((a, b) =>
      this.sort === "newest"
        ? b.year - a.year
        : this.sort === "az"
          ? a.title.localeCompare(b.title, "ru")
          : b.rating - a.rating,
    );
  }

  reset(): void {
    this.query = "";
    this.selectedGenre = "";
    this.selectedType = "";
    this.sort = "popular";
  }
}
