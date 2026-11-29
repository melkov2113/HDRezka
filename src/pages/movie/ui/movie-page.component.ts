import { Component, computed, inject } from "@angular/core";
import { ActivatedRoute, RouterLink } from "@angular/router";
import { toSignal } from "@angular/core/rxjs-interop";
import { map } from "rxjs";
import { MovieService } from "../../../entities/movie/api/movie.service";
import { FavoriteButtonComponent } from "../../../features/favorites/ui/favorite-button.component";

@Component({
  selector: "app-movie-page",
  standalone: true,
  imports: [RouterLink, FavoriteButtonComponent],
  templateUrl: "movie-page.components.html",
  styleUrl: "movie-page.components.css",
})
export class MoviePageComponent {
  private route = inject(ActivatedRoute);
  private movies = inject(MovieService);
  private id = toSignal(
    this.route.paramMap.pipe(
      map((params) => {
        const id = Number(params.get("id"));
        return Number.isInteger(id) && id > 0 ? id : null;
      }),
    ),
    { initialValue: null },
  );
  readonly movie = computed(() => {
    const id = this.id();
    if (id === null) {
      return undefined;
    }

    return this.movies.getById(id);
  });
  showPlayer = false;
}
