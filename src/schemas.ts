import { Interface } from "readline";
import { z } from "zod";
import { PokeAPI } from "./pokeapi.js";

const LocationSchema = z.object({
    name: z.string(),
    url: z.string(),
})

export const ShallowLocationsSchema = z.object({
    count: z.number(),
    next: z.string().nullable(),
    previous: z.string().nullable(),
    results: z.array(LocationSchema),
})

export const DetailedLocationSchema = z.object({
  encounter_method_rates: z.array(
    z.object({
      encounter_method: z.object({ name: z.string(), url: z.string() }),
      version_details: z.array(
        z.object({
          rate: z.number(),
          version: z.object({ name: z.string(), url: z.string() })
        })
      )
    })
  ),
  game_index: z.number(),
  id: z.number(),
  location: z.object({ name: z.string(), url: z.string() }),
  name: z.string(),
  names: z.array(
    z.object({
      language: z.object({ name: z.string(), url: z.string() }),
      name: z.string()
    })
  ),
  pokemon_encounters: z.array(
    z.union([
      z.object({
        pokemon: z.object({ name: z.string(), url: z.string() }),
        version_details: z.array(
          z.union([
            z.object({
              encounter_details: z.array(
                z.object({
                  chance: z.number(),
                  condition_values: z.array(z.unknown()),
                  max_level: z.number(),
                  method: z.object({ name: z.string(), url: z.string() }),
                  min_level: z.number()
                })
              ),
              max_chance: z.number(),
              version: z.object({ name: z.string(), url: z.string() })
            }),
            z.object({
              encounter_details: z.array(
                z.object({
                  chance: z.number(),
                  condition_values: z.array(
                    z.object({ name: z.string(), url: z.string() })
                  ),
                  max_level: z.number(),
                  method: z.object({ name: z.string(), url: z.string() }),
                  min_level: z.number()
                })
              ),
              max_chance: z.number(),
              version: z.object({ name: z.string(), url: z.string() })
            })
          ])
        )
      }),
      z.object({
        pokemon: z.object({ name: z.string(), url: z.string() }),
        version_details: z.array(
          z.union([
            z.object({
              encounter_details: z.array(
                z.object({
                  chance: z.number(),
                  condition_values: z.array(z.unknown()),
                  max_level: z.number(),
                  method: z.object({ name: z.string(), url: z.string() }),
                  min_level: z.number()
                })
              ),
              max_chance: z.number(),
              version: z.object({ name: z.string(), url: z.string() })
            }),
            z.object({
              encounter_details: z.array(
                z.union([
                  z.object({
                    chance: z.number(),
                    condition_values: z.array(
                      z.object({ name: z.string(), url: z.string() })
                    ),
                    max_level: z.number(),
                    method: z.object({ name: z.string(), url: z.string() }),
                    min_level: z.number()
                  }),
                  z.object({
                    chance: z.number(),
                    condition_values: z.array(z.unknown()),
                    max_level: z.number(),
                    method: z.object({ name: z.string(), url: z.string() }),
                    min_level: z.number()
                  })
                ])
              ),
              max_chance: z.number(),
              version: z.object({ name: z.string(), url: z.string() })
            })
          ])
        )
      }),
      z.object({
        pokemon: z.object({ name: z.string(), url: z.string() }),
        version_details: z.array(
          z.object({
            encounter_details: z.array(
              z.object({
                chance: z.number(),
                condition_values: z.array(z.unknown()),
                max_level: z.number(),
                method: z.object({ name: z.string(), url: z.string() }),
                min_level: z.number()
              })
            ),
            max_chance: z.number(),
            version: z.object({ name: z.string(), url: z.string() })
          })
        )
      }),
      z.object({
        pokemon: z.object({ name: z.string(), url: z.string() }),
        version_details: z.array(
          z.union([
            z.object({
              encounter_details: z.array(
                z.object({
                  chance: z.number(),
                  condition_values: z.array(z.unknown()),
                  max_level: z.number(),
                  method: z.object({ name: z.string(), url: z.string() }),
                  min_level: z.number()
                })
              ),
              max_chance: z.number(),
              version: z.object({ name: z.string(), url: z.string() })
            }),
            z.object({
              encounter_details: z.array(
                z.union([
                  z.object({
                    chance: z.number(),
                    condition_values: z.array(z.unknown()),
                    max_level: z.number(),
                    method: z.object({ name: z.string(), url: z.string() }),
                    min_level: z.number()
                  }),
                  z.object({
                    chance: z.number(),
                    condition_values: z.array(
                      z.object({ name: z.string(), url: z.string() })
                    ),
                    max_level: z.number(),
                    method: z.object({ name: z.string(), url: z.string() }),
                    min_level: z.number()
                  })
                ])
              ),
              max_chance: z.number(),
              version: z.object({ name: z.string(), url: z.string() })
            })
          ])
        )
      })
    ])
  )
})

export const PokemonSchema = z.object({
  id: z.number(),
  name: z.string(),
  base_experience: z.number(),
  height: z.number(),
  is_default: z.boolean(),
  order: z.number(),
  weight: z.number(),
  stats: z.array(
    z.object({
      base_stat: z.number(),
      effort: z.number(),
      stat: z.object({ name: z.string(), url: z.string() })
    })
  ),
  types: z.array(
    z.object({
      slot: z.number(),
      type: z.object({ name: z.string(), url: z.string() })
    })
  ),
})

export type CLICommand = {
  name: string;
  description: string;
  callback: (state: State, ...args: string[]) => Promise<void>;
};

export type State = {
    rl: Interface;
    commands: Record<string, CLICommand>;
    pk: PokeAPI;
    pokedex: Record<string, Pokemon>;
    nextLocationsURL: string | null;
    prevLocationsURL: string | null;
  
}

export type ShallowLocations = z.infer<typeof ShallowLocationsSchema>;
export type DetailedLocation = z.infer<typeof DetailedLocationSchema>;
export type Pokemon = z.infer<typeof PokemonSchema>;