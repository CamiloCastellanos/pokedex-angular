import { Component, EventEmitter, Input, Output, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Pokemon } from '../../../models/pokemon';
import { PokemonResult } from '../../../models/pokemonResponse';
import { PokeApi } from '../../services/poke-api';

interface DisplayStat {
  label: string;
  value: number;
  color: string;
  large?: boolean;
}

interface TypeWeakness {
  type: string;
  multiplier: number;
}

const TYPE_EFFECTIVENESS: Record<string, Partial<Record<string, number>>> = {
  normal: { rock: 0.5, ghost: 0, steel: 0.5 },
  fire: { fire: 0.5, water: 0.5, grass: 2, ice: 2, bug: 2, rock: 0.5, dragon: 0.5, steel: 2 },
  water: { fire: 2, water: 0.5, grass: 0.5, ground: 2, rock: 2, dragon: 0.5 },
  electric: { water: 2, electric: 0.5, grass: 0.5, ground: 0, flying: 2, dragon: 0.5 },
  grass: { fire: 0.5, water: 2, grass: 0.5, poison: 0.5, ground: 2, flying: 0.5, bug: 0.5, rock: 2, dragon: 0.5, steel: 0.5 },
  ice: { fire: 0.5, water: 0.5, grass: 2, ice: 0.5, ground: 2, flying: 2, dragon: 2, steel: 0.5 },
  fighting: { normal: 2, ice: 2, poison: 0.5, flying: 0.5, psychic: 0.5, bug: 0.5, rock: 2, ghost: 0, dark: 2, steel: 2, fairy: 0.5 },
  poison: { grass: 2, poison: 0.5, ground: 0.5, rock: 0.5, ghost: 0.5, steel: 0, fairy: 2 },
  ground: { fire: 2, electric: 2, grass: 0.5, poison: 2, flying: 0, bug: 0.5, rock: 2, steel: 2 },
  flying: { electric: 0.5, grass: 2, fighting: 2, bug: 2, rock: 0.5, steel: 0.5 },
  psychic: { fighting: 2, poison: 2, psychic: 0.5, dark: 0, steel: 0.5 },
  bug: { fire: 0.5, grass: 2, fighting: 0.5, poison: 0.5, flying: 0.5, psychic: 2, ghost: 0.5, dark: 2, steel: 0.5, fairy: 0.5 },
  rock: { fire: 2, ice: 2, fighting: 0.5, ground: 0.5, flying: 2, bug: 2, steel: 0.5 },
  ghost: { normal: 0, psychic: 2, ghost: 2, dark: 0.5 },
  dragon: { dragon: 2, steel: 0.5, fairy: 0 },
  dark: { fighting: 0.5, psychic: 2, ghost: 2, dark: 0.5, fairy: 0.5 },
  steel: { fire: 0.5, water: 0.5, electric: 0.5, ice: 2, rock: 2, steel: 0.5, fairy: 2 },
  fairy: { fire: 0.5, fighting: 2, poison: 0.5, dragon: 2, dark: 2, steel: 0.5 },
};

const STAT_CONFIG: { key: string; label: string; color: string }[] = [
  { key: 'hp', label: 'HP', color: 'bg-red-500' },
  { key: 'attack', label: 'ATK', color: 'bg-orange-400' },
  { key: 'defense', label: 'DEF', color: 'bg-yellow-400 text-yellow-900' },
  { key: 'special-attack', label: 'SpA', color: 'bg-sky-400' },
  { key: 'special-defense', label: 'SpD', color: 'bg-lime-500' },
  { key: 'speed', label: 'SPD', color: 'bg-pink-400' },
];

@Component({
  selector: 'app-pokemon-detail',
  imports: [CommonModule],
  templateUrl: './pokemon-detail.html',
  styleUrl: './pokemon-detail.css',
})
export class PokemonDetail {
  private readonly pokemonService = inject(PokeApi);

  @Input() pokemon: Pokemon | null = null;
  @Input() isMobileDetailVisible = false;
  @Input() isMobile = false;
  @Output() close = new EventEmitter<void>();

  onCloseDetail(): void {
    this.close.emit();
  }

  getSpriteUrl(pokemon?: Pokemon | null): string {
    const target = pokemon ?? this.pokemon;
    if (!target) {
      return '';
    }

    return (
      target.sprites.other?.['official-artwork']?.front_default ??
      target.sprites.front_default ??
      `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${target.id}.png`
    );
  }

  getTypeClass(type: string): string {
    const classes: Record<string, string> = {
      normal: 'bg-stone-400 text-white',
      fire: 'bg-orange-400 text-white',
      water: 'bg-blue-400 text-white',
      electric: 'bg-yellow-400 text-gray-800',
      grass: 'bg-lime-400 text-lime-900',
      ice: 'bg-cyan-300 text-cyan-900',
      fighting: 'bg-red-400 text-white',
      poison: 'bg-purple-400 text-white',
      ground: 'bg-amber-500 text-white',
      flying: 'bg-indigo-300 text-indigo-900',
      psychic: 'bg-pink-400 text-white',
      bug: 'bg-lime-500 text-white',
      rock: 'bg-yellow-700 text-white',
      ghost: 'bg-violet-500 text-white',
      dragon: 'bg-indigo-600 text-white',
      dark: 'bg-gray-700 text-white',
      steel: 'bg-slate-400 text-slate-900',
      fairy: 'bg-pink-300 text-pink-900',
    };

    return classes[type] || 'bg-gray-400 text-white';
  }

  getTypeLabel(): string {
    if (!this.pokemon) {
      return '';
    }

    return this.pokemon.types
      .map(t => t.type.name.charAt(0).toUpperCase() + t.type.name.slice(1))
      .join(' · ') + ' Pokémon';
  }

  formatName(name: string): string {
    return name.replace(/-/g, ' ');
  }

  getHeight(): string {
    if (!this.pokemon) {
      return '';
    }

    return `${this.pokemon.height / 10}m`;
  }

  getWeight(): string {
    if (!this.pokemon) {
      return '';
    }

    return `${this.pokemon.weight / 10}Kg`;
  }

  hasFemaleSprite(): boolean {
    return !!this.pokemon?.sprites.front_female;
  }

  getDisplayStats(): DisplayStat[] {
    if (!this.pokemon) {
      return [];
    }

    const stats = STAT_CONFIG.map(config => ({
      label: config.label,
      value: this.getStatValue(config.key),
      color: config.color,
    }));

    stats.push({
      label: 'TOT',
      value: this.getTotalStats(),
      color: 'bg-indigo-700',
    });

    return stats;
  }

  getWeaknesses(): TypeWeakness[] {
    if (!this.pokemon) {
      return [];
    }

    const defendingTypes = this.pokemon.types.map(t => t.type.name.toLowerCase());
    const weaknesses: TypeWeakness[] = [];

    for (const attackType of Object.keys(TYPE_EFFECTIVENESS)) {
      let multiplier = 1;

      for (const defType of defendingTypes) {
        multiplier *= TYPE_EFFECTIVENESS[attackType][defType] ?? 1;
      }

      if (multiplier >= 2) {
        weaknesses.push({ type: attackType, multiplier });
      }
    }

    return weaknesses;
  }

  getPreviousPokemon(): PokemonResult | null {
    return this.getAdjacentPokemon(-1);
  }

  getNextPokemon(): PokemonResult | null {
    return this.getAdjacentPokemon(1);
  }

  getPokemonIdFromUrl(url: string): string {
    return url.slice(0, -1).split('/').pop() ?? '0';
  }

  navigateTo(name: string): void {
    this.pokemonService.loadSelectedPokemon(name).subscribe();
  }

  private getStatValue(statName: string): number {
    return this.pokemon?.stats.find(s => s.stat.name === statName)?.base_stat ?? 0;
  }

  private getTotalStats(): number {
    return this.pokemon?.stats.reduce((sum, stat) => sum + stat.base_stat, 0) ?? 0;
  }

  private getAdjacentPokemon(direction: -1 | 1): PokemonResult | null {
    if (!this.pokemon) {
      return null;
    }

    const list = this.pokemonService.pokemonList().results;
    const index = list.findIndex(p => p.name === this.pokemon!.name);

    if (index === -1) {
      return null;
    }

    const adjacentIndex = index + direction;
    return list[adjacentIndex] ?? null;
  }
}
