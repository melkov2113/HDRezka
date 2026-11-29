import { Component, Input } from "@angular/core";
import { RouterLink } from "@angular/router";
import { Movie } from "../model/movie.model";

@Component({
  selector: "app-movie-card",
  standalone: true,
  imports: [RouterLink],
  templateUrl: "movie-card.components.html",
  styleUrl: "movie-card.components.css",
})
export class MovieCardComponent {
  @Input({ required: true }) movie!: Movie;
  onImageError(event: Event): void {
    (event.target as HTMLImageElement).src =
      "https://placehold.co/400x600/242832/ffffff?text=No+Poster";
  }
}
