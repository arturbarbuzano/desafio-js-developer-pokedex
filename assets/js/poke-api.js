
const pokeApi = {}

function convertPokeApiDetailToPokemon(pokeDetail) {
    const pokemon = new Pokemon()
    pokemon.number = pokeDetail.id
    pokemon.name = pokeDetail.name

    const types = pokeDetail.types.map((typeSlot) => typeSlot.type.name)
    const [type] = types

    pokemon.types = types
    pokemon.type = type

    pokemon.photo = pokeDetail.sprites.other.dream_world.front_default

    pokemon.height = pokeDetail.height / 10;
    pokemon.weight = pokeDetail.weight / 10;

    let abilities = [];

    for (let i = 0; i < pokeDetail.abilities.length; i++) {
        abilities.push(pokeDetail.abilities[i].ability.name);
    }

    pokemon.abilities = abilities;

    let stats = [];

    for (let i = 0; i < pokeDetail.stats.length; i++) {

        let stat = {
            name: pokeDetail.stats[i].stat.name,
            value: pokeDetail.stats[i].base_stat
        };

        stats.push(stat);
    }

    pokemon.stats = stats;

    return pokemon;
}

pokeApi.getPokemonDetail = (pokemon) => {
    return fetch(pokemon.url)
        .then((response) => response.json())
        .then(convertPokeApiDetailToPokemon)
}

pokeApi.getPokemons = (offset = 0, limit = 5) => {
    const url = `https://pokeapi.co/api/v2/pokemon?offset=${offset}&limit=${limit}`

    return fetch(url)
        .then((response) => response.json())
        .then((jsonBody) => jsonBody.results)
        .then((pokemons) => pokemons.map(pokeApi.getPokemonDetail))
        .then((detailRequests) => Promise.all(detailRequests))
        .then((pokemonsDetails) => pokemonsDetails)
}

function getPokemonById(id) {

    const url = 'https://pokeapi.co/api/v2/pokemon/' + id;

    return fetch(url)

        .then(function(response) {

            if (!response.ok) {
                throw new Error('Pokemon não encontrado');
            }

            return response.json();

        })

        .then(function(pokeDetail) {

            return convertPokeApiDetailToPokemon(pokeDetail);

        });

}