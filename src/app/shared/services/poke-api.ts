import { HttpClient } from '@angular/common/http';
import { Injectable, signal } from '@angular/core';
import { PokemonResponse } from '../../models/pokemonResponse';
import { Pokemon } from '../../models/pokemon';
import { Observable, tap } from 'rxjs';

const EMPTY_POKEMON_LIST: PokemonResponse = {
  count: 0,
  next: '',
  previous: '',
  results: [],
};

@Injectable({
  providedIn: 'root',
})
export class PokeApi {
  private readonly apiUrl = 'https://pokeapi.co/api/v2';
  readonly pokemonList = signal<PokemonResponse>(EMPTY_POKEMON_LIST);
  readonly selectedPokemon = signal<Pokemon | null>(null);

  constructor(private readonly http: HttpClient) { }

  /**
   * Obtener lista de pokemones desde la API
   */
  getPokemons(limit: number = 20, offset: number = 0): Observable<PokemonResponse> {
    return this.http.get<PokemonResponse>(
      `${this.apiUrl}/pokemon?limit=${limit}&offset=${offset}`
    );
  }

  /**
   * Obtener pokemon por nombre o id desde la API
   */
  getPokemon(nameOrId: string | number): Observable<Pokemon> {
    return this.http.get<Pokemon>(
      `${this.apiUrl}/pokemon/${nameOrId}`
    );
  }

  /**
   * Carga una página de pokemones y actualiza el signal de la lista
   */
  loadPokemons(limit: number = 20, offset: number = 0): Observable<PokemonResponse> {
    return this.getPokemons(limit, offset).pipe(
      tap(data => this.mergePokemonList(data))
    );
  }

  /**
   * Actualiza el pokemon seleccionado sin consultar la API
   */
  setSelectedPokemon(pokemon: Pokemon): void {
    this.selectedPokemon.set(pokemon);
  }

  /**
   * Carga un pokemon y actualiza el signal del seleccionado
   */
  loadSelectedPokemon(nameOrId: string | number): Observable<Pokemon> {
    return this.getPokemon(nameOrId).pipe(
      tap(pokemon => this.selectedPokemon.set(pokemon))
    );
  }

  private mergePokemonList(data: PokemonResponse): void {
    const current = this.pokemonList();

    if (current.results.length === 0) {
      this.pokemonList.set(data);
      return;
    }

    const existingNames = new Set(current.results.map(pokemon => pokemon.name));
    const newResults = data.results.filter(pokemon => !existingNames.has(pokemon.name));

    this.pokemonList.set({
      ...data,
      results: [...current.results, ...newResults],
    });
  }
}
