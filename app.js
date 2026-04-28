const pokeContainer = document.getElementById('poke-container');
const searchInput = document.getElementById('search-input');
const loadMoreBtn = document.getElementById('load-more');

let pokemonCount = 21; // Múltiplo de 3 para um grid alinhado | Multiple of 3 for a balanced grid
let offset = 0;
let allPokemons = []; 
let allPokemonsList = []; // Cache com nomes e URLs para busca | Cache with names and URLs for search

// Oculta o cabeçalho ao rolar a página para baixo | Hides header on scroll down
let lastScrollTop = 0;
const header = document.querySelector('.pokedex-header');

window.addEventListener('scroll', () => {
    let scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    if (scrollTop > lastScrollTop && scrollTop > header.offsetHeight) {
        header.classList.add('hide-up');
    } else {
        header.classList.remove('hide-up');
    }
    lastScrollTop = scrollTop;
});

// Cores baseadas nos tipos de Pokémon | Pokémon type colors
const colors = {
    fire: '#EE8130',
    grass: '#7AC74C',
    electric: '#F7D02C',
    water: '#6390F0',
    ground: '#E2BF65',
    rock: '#B6A136',
    fairy: '#D685AD',
    poison: '#A33EA1',
    bug: '#A6B91A',
    dragon: '#6F35FC',
    psychic: '#F95587',
    flying: '#A98FF3',
    fighting: '#C22E28',
    normal: '#A8A77A',
    ice: '#96D9D6',
    ghost: '#735797',
    dark: '#705848',
    steel: '#B7B7CE'
};

const mainTypes = Object.keys(colors);

// Busca a lista de Pokémons paginada | Fetches paginated Pokémon list
const fetchPokemons = async (limit, currentOffset) => {
    try {
        const btnOriginalText = loadMoreBtn.innerHTML;
        loadMoreBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Carregando...';
        loadMoreBtn.disabled = true;

        const url = `https://pokeapi.co/api/v2/pokemon?limit=${limit}&offset=${currentOffset}`;
        const res = await fetch(url);
        const data = await res.json();
        
        // Promise.all mantém a ordem das requisições | Promise.all keeps requests ordered
        const promises = data.results.map(pokemon => fetch(pokemon.url).then(res => res.json()));
        const results = await Promise.all(promises);
        
        results.forEach(pokemonData => {
            allPokemons.push(pokemonData);
            createPokemonCard(pokemonData);
        });

        loadMoreBtn.innerHTML = btnOriginalText;
        loadMoreBtn.disabled = false;

    } catch(err) {
        console.error("Erro ao buscar dados paginados de Pokémons.");
    }
};

// Renderiza o card do Pokémon | Renders Pokémon card
const createPokemonCard = (pokemon) => {
    const pokemonEl = document.createElement('div');
    pokemonEl.classList.add('pokemon-card');

    const pokeTypes = pokemon.types.map(type => type.type.name);
    const primaryType = pokeTypes[0];
    const color = colors[primaryType];

    pokemonEl.style.backgroundColor = color;

    // Formata o ID para 3 dígitos (ex: #001) | Pads ID to 3 digits (e.g. #001)
    const id = pokemon.id.toString().padStart(3, '0');
    
    const imageSrc = pokemon.sprites.other['official-artwork'].front_default || pokemon.sprites.front_default;

    const pokemonInnerHTML = `
        <div class="img-container">
            <img src="${imageSrc}" alt="" loading="lazy" class="poke-img">
        </div>
        <div class="info">
            <span class="number">#${id}</span>
            <h3 class="name"></h3>
            <div class="types"></div>
        </div>
    `;

    pokemonEl.innerHTML = pokemonInnerHTML;
    
    // Proteção contra XSS injetando texto de forma segura | XSS protection via safe text injection
    pokemonEl.querySelector('.name').textContent = pokemon.name;
    pokemonEl.querySelector('.poke-img').alt = pokemon.name;
    
    const typesContainer = pokemonEl.querySelector('.types');
    pokeTypes.forEach(t => {
        const typeColor = colors[t];
        const span = document.createElement('span');
        span.className = 'type';
        span.style.backgroundColor = typeColor;
        span.textContent = t;
        typesContainer.appendChild(span);
    });

    pokeContainer.appendChild(pokemonEl);
};

loadMoreBtn.addEventListener('click', () => {
    offset += pokemonCount;
    fetchPokemons(pokemonCount, offset);
});

// Baixa os nomes e URLs de todos os Pokémons para a barra de busca | Fetches all Pokémon names and URLs for the search bar
const fetchAllPokemonsList = async () => {
    try {
        const res = await fetch('https://pokeapi.co/api/v2/pokemon?limit=10000');
        const data = await res.json();
        allPokemonsList = data.results;
    } catch(err) {
        console.error("Erro ao buscar lista completa de Pokémons.");
    }
};

// Sistema de busca com debounce | Search system with debounce
let debounceTimer;
searchInput.addEventListener('input', (e) => {
    const searchString = e.target.value.toLowerCase().trim();
    
    clearTimeout(debounceTimer);
    
    // Restaura a lista original se a busca estiver vazia | Restores original list if search is empty
    if (searchString.length === 0) {
        pokeContainer.innerHTML = '';
        allPokemons.forEach(pokemon => createPokemonCard(pokemon));
        loadMoreBtn.classList.remove('hidden');
        return;
    }

    loadMoreBtn.classList.add('hidden');
    
    debounceTimer = setTimeout(async () => {
        const filtered = allPokemonsList.filter(poke => {
            const urlParts = poke.url.split('/');
            const id = urlParts[urlParts.length - 2];
            return poke.name.includes(searchString) || id === searchString;
        });

        // Limita resultados para evitar travamentos | Limits results to prevent freezing
        const resultsToFetch = filtered.slice(0, 21);

        pokeContainer.innerHTML = '<div style="grid-column: 1 / -1; text-align: center; font-size: 1.2rem; font-weight: bold; margin-top: 50px;"><i class="fa-solid fa-spinner fa-spin"></i> Buscando Pokémon...</div>';

        try {
            const promises = resultsToFetch.map(pokemon => fetch(pokemon.url).then(res => res.json()));
            const results = await Promise.all(promises);
            
            pokeContainer.innerHTML = '';
            
            if (results.length === 0) {
                pokeContainer.innerHTML = '<div style="grid-column: 1 / -1; text-align: center; font-size: 1.2rem; font-weight: bold; margin-top: 50px;">Nenhum Pokémon encontrado.</div>';
            } else {
                results.forEach(pokemonData => createPokemonCard(pokemonData));
            }
        } catch(err) {
            console.error("Erro na busca por Pokémons específicos.");
            pokeContainer.innerHTML = '<div style="grid-column: 1 / -1; text-align: center; font-size: 1.2rem; font-weight: bold; color: #ef5350; margin-top: 50px;">Erro ao buscar dados.</div>';
        }

    }, 500);
});

// Inicialização | App initialization
fetchAllPokemonsList();
fetchPokemons(pokemonCount, offset);
