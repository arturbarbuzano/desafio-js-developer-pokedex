
const pokemonDetails = document.getElementById('pokemonDetails');

function getPokemonIdFromUrl() {

    const params = new URLSearchParams(window.location.search);

    return params.get('id');

}


function convertPokemonToDetails(pokemon) {

    return `

        <div class="pokemon-details ${pokemon.type}">

            <div class="pokemon-header">

                <h1>${pokemon.name}</h1>

                <span>#${pokemon.number}</span>

            </div>


            <ol class="types">

                ${pokemon.types.map(function(type) {
                    return `<li class="type ${type}">${type}</li>`;
                }).join('')}

            </ol>


            <img class="pokemon-image"
                 src="${pokemon.photo}"
                 alt="${pokemon.name}">


            <div class="pokemon-information">

                <h2>Informações</h2>

                <p>
                    <strong>Altura:</strong>
                    ${pokemon.height} m
                </p>

                <p>
                    <strong>Peso:</strong>
                    ${pokemon.weight} kg
                </p>


                <h2>Habilidades</h2>

                <ul>
                    ${pokemon.abilities.map(function(ability) {
                        return `<li>${ability}</li>`;
                    }).join('')}
                </ul>


                <h2>Estatísticas</h2>

                <div class="stats">

                    ${pokemon.stats.map(function(stat) {

                        return `

                            <div class="stat">

                                <span>${stat.name}</span>

                                <strong>${stat.value}</strong>

                                <div class="stat-bar">

                                    <div class="stat-value"
                                         style="width: ${Math.min(stat.value, 100)}%">
                                    </div>

                                </div>

                            </div>

                        `;

                    }).join('')}

                </div>

            </div>

        </div>

    `;

}




function loadPokemonDetails() {

    const pokemonId = getPokemonIdFromUrl();

    if (!pokemonId || isNaN(pokemonId) || Number(pokemonId) < 1) {

        pokemonDetails.innerHTML = '<p>Pokemon inválido.</p>';

        return;
    }

    getPokemonById(pokemonId)

        .then(function(pokemon) {

            pokemonDetails.innerHTML = convertPokemonToDetails(pokemon);

        })

        .catch(function(error) {

            console.error(error);

            pokemonDetails.innerHTML = '<p>Não foi possível carregar esse Pokemon.</p>';

        });

}

loadPokemonDetails();


