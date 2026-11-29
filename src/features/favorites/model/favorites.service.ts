import { Injectable, computed, signal } from "@angular/core";

@Injectable({ providedIn: "root" })
export class FavoritesService {
  private readonly ids = signal<number[]>(this.readStorage());
  readonly favoriteIds = this.ids.asReadonly();
  readonly count = computed(() => this.ids().length);

  isFavorite(id: number): boolean {
    return this.ids().includes(id);
  }

  toggle(id: number): void {
    const next = this.isFavorite(id)
      ? this.ids().filter((item) => item !== id)
      : [...this.ids(), id];
    this.ids.set(next);
    try {
      localStorage.setItem("hdrezka-favorites", JSON.stringify(next));
    } catch (error) {
      console.error("Не удалось сохранить в избранное", error);
    }
  }

  private readStorage(): number[] {
    try {
      const raw = localStorage.getItem("hdrezka-favorites");
      const parsed: unknown = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed)
        ? parsed.filter((id): id is number => Number.isInteger(id))
        : [];
    } catch {
      return [];
    }
  }
}
