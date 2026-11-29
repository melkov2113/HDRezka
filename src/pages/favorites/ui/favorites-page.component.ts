import { Component, computed, inject } from "@angular/core";
import { RouterLink } from "@angular/router";
import { FavoritesService } from "../../../features/favorites/model/favorites.service";
import { MovieService } from "../../../entities/movie/api/movie.service";
import { MovieCardComponent } from "../../../entities/movie/ui/movie-card.component";
import { FavoriteButtonComponent } from "../../../features/favorites/ui/favorite-button.component";

@Component({
  selector: "app-favorites-page",
  standalone: true,
  imports: [RouterLink, MovieCardComponent, FavoriteButtonComponent],
  templateUrl: "favorites-page.components.html",
  styleUrl: "favorites-page.components.css",
})
export class FavoritesPageComponent {
  private favorites = inject(FavoritesService);
  private movieService = inject(MovieService);
  readonly movies = computed(() =>
    this.movieService
      .movies()
      .filter((movie) => this.favorites.favoriteIds().includes(movie.id)),
  );
}
