import { CommonModule } from '@angular/common';
import { Component, effect, EventEmitter, Input, Output } from '@angular/core';
import { PokemonResult } from '../../../models/pokemonResponse';
import { Pokemon } from '../../../models/pokemon';
import { PokeApi } from '../../services/poke-api';

@Component({
  selector: 'app-pokemon-card',
  imports: [CommonModule],
  templateUrl: './pokemon-card.html',
  styleUrl: './pokemon-card.css',
})
export class PokemonCard {
  @Input() pokemon!: PokemonResult;
  @Output() selected = new EventEmitter<void>();
  pokemonInfo!: Pokemon;
  id: string = "0";

  constructor(private readonly pokemonService: PokeApi) {
    effect(() => { this.getPokemonInfo(); });
  }

  onSelect(): void {
    if (!this.pokemonInfo) {
      return;
    }
    this.pokemonService.setSelectedPokemon(this.pokemonInfo);
    this.selected.emit();
  }

  getSpriteUrl(): string {
    let image = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${this.id}.png`
    // if (this.pokemonInfo) {
    //   return this.pokemonInfo.sprites.other.showdown.front_default ?? image;
    // }
    return image;
  }

  onImageError(event: Event): void {
    const element = event.target as HTMLImageElement;
    element.src = '../../../../assets/image/not-found.svg';
  }

  getPokemonInfo(): void {
    if (this.pokemon) {
      this.id = this.pokemon.url.slice(0, -1).split("/").pop() ?? "0"
      this.pokemonService.getPokemon(this.pokemon.name).subscribe(data => {
        this.pokemonInfo = data;
      });
    }
  }

  getTypeClass(type: string): string {
    const classes: Record<string, string> = {
      normal: 'bg-stone-400',
      fire: 'bg-orange-400',
      water: 'bg-blue-400',
      electric: 'bg-yellow-400 text-gray-800',
      grass: 'bg-lime-400 text-lime-900',
      ice: 'bg-cyan-300 text-cyan-900',
      fighting: 'bg-red-400',
      poison: 'bg-purple-400',
      ground: 'bg-amber-500',
      flying: 'bg-indigo-300 text-indigo-900',
      psychic: 'bg-pink-400',
      bug: 'bg-lime-500',
      rock: 'bg-yellow-700',
      ghost: 'bg-violet-500',
      dragon: 'bg-indigo-600',
      dark: 'bg-gray-700',
      steel: 'bg-slate-400 text-slate-900',
      fairy: 'bg-pink-300 text-pink-900',
    };

    return classes[type] || 'bg-gray-400';
  }
}
