import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { PokemonCard } from '../pokemon-card/pokemon-card';
import { PokeApi } from '../../services/poke-api';

@Component({
  selector: 'app-pokemon-list',
  imports: [CommonModule, PokemonCard],
  templateUrl: './pokemon-list.html',
  styleUrl: './pokemon-list.css',
})
export class PokemonList {
  constructor(readonly pokeApi: PokeApi) { }
}
