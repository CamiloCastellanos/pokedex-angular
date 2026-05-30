import { Component, HostListener, signal } from '@angular/core';
import { PokeApi } from './shared/services/poke-api';
import { CommonModule } from '@angular/common';
import { PokemonDetail } from './shared/components/pokemon-detail/pokemon-detail';
import { PokemonList } from './shared/components/pokemon-list/pokemon-list';

@Component({
  selector: 'app-root',
  imports: [CommonModule, PokemonDetail, PokemonList],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('pokedex');
  isMobileDetailVisible = true;
  isMobile = window.innerWidth < 1024;
  limit = 200;
  offset = 0;
  callService = true;

  constructor(protected readonly pokemonService: PokeApi) {
    this.getPokemons();
  }

  onPokemonSelected(): void {
    if (window.innerWidth < 1024) {
      this.isMobileDetailVisible = true;
    }
  }

  onCloseDetail(): void {
    this.isMobileDetailVisible = false;
  }

  getPokemons(): void {
    this.pokemonService.loadPokemons(this.limit, this.offset).subscribe(data => {
      this.offset += this.limit;
      this.callService = true;

      if (!this.pokemonService.selectedPokemon() && data.results.length > 0) {
        this.pokemonService.loadSelectedPokemon(data.results[0].name).subscribe();
      }
    });
  }

  @HostListener('window:resize')
  onResize(): void {
    this.isMobile = window.innerWidth < 1024;
    if (window.innerWidth >= 1024) {
      this.isMobileDetailVisible = false;
    }
  }

  @HostListener('window:scroll')
  onScroll(): void {
    const scrollPosition = window.innerHeight + window.scrollY;
    const threshold = document.body.offsetHeight - 300;
    const list = this.pokemonService.pokemonList();

    if (scrollPosition >= threshold && this.callService && list.results.length < list.count) {
      this.callService = false;
      this.getPokemons();
    }
  }
}
