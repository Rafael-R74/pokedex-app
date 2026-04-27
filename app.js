const pokeContainer = document.getElementById('poke-container');
const searchInput = document.getElementById('search-input');
const loadMoreBtn = document.getElementById('load-more');

let pokemonCount = 21; // Múltiplo de 3 para ficar legal no grid
let offset = 0;
let allPokemons = []; 

// Cores Oficiais baseadas nos Tipos de Pokémon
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

// Busca Lista de Pokémons da PokeAPI
const fetchPokemons = async (limit, currentOffset) => {
    try {
        // Altera texto do botão enquanto carrega
        const btnOriginalText = loadMoreBtn.innerHTML;
        loadMoreBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Carregando...';
        loadMoreBtn.disabled = true;

        const url = `https://pokeapi.co/api/v2/pokemon?limit=${limit}&offset=${currentOffset}`;
        const res = await fetch(url);
        const data = await res.json();
        
        // Mantém a ordem sequencial das requisições
        const promises = data.results.map(pokemon => fetch(pokemon.url).then(res => res.json()));
        const results = await Promise.all(promises);
        
        // Renderiza cada um na tela
        results.forEach(pokemonData => {
            allPokemons.push(pokemonData);
            createPokemonCard(pokemonData);
        });

        // Restaura botão
        loadMoreBtn.innerHTML = btnOriginalText;
        loadMoreBtn.disabled = false;

    } catch(err) {
        console.error("Erro ao buscar Pokémons: ", err);
    }
};

// Cria o HTML do Card Injetando as Cores
const createPokemonCard = (pokemon) => {
    const pokemonEl = document.createElement('div');
    pokemonEl.classList.add('pokemon-card');

    // Identifica tipos e seleciona a cor principal
    const pokeTypes = pokemon.types.map(type => type.type.name);
    const type = mainTypes.find(type => pokeTypes.indexOf(type) > -1);
    const color = colors[type];

    // Aplica a cor de fundo dinamicamente
    pokemonEl.style.backgroundColor = color;

    // Formata o ID para ficar com 3 dígitos (ex: #001)
    const id = pokemon.id.toString().padStart(3, '0');
    
    // Pega a arte oficial de alta qualidade
    const imageSrc = pokemon.sprites.other['official-artwork'].front_default || pokemon.sprites.front_default;

    // Constrói as tags de tipos (podem ser mais de 1)
    let typesHtml = '';
    pokeTypes.forEach(t => {
        typesHtml += `<span class="type">${t}</span>`;
    });

    const pokemonInnerHTML = `
        <div class="img-container">
            <img src="${imageSrc}" alt="${pokemon.name}" loading="lazy">
        </div>
        <div class="info">
            <span class="number">#${id}</span>
            <h3 class="name">${pokemon.name}</h3>
            <div class="types">
                ${typesHtml}
            </div>
        </div>
    `;

    pokemonEl.innerHTML = pokemonInnerHTML;
    pokeContainer.appendChild(pokemonEl);
};

// Ação do Botão "Carregar Mais"
loadMoreBtn.addEventListener('click', () => {
    offset += pokemonCount;
    fetchPokemons(pokemonCount, offset);
});

// Filtro/Busca Dinâmica
searchInput.addEventListener('input', (e) => {
    const searchString = e.target.value.toLowerCase().trim();
    const cards = document.querySelectorAll('.pokemon-card');
    
    cards.forEach(card => {
        const name = card.querySelector('.name').innerText.toLowerCase();
        const number = card.querySelector('.number').innerText.toLowerCase();
        
        // Valida tanto pelo nome quanto pelo ID numérico
        if (name.includes(searchString) || number.includes(searchString)) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });

    // Oculta o botão "Carregar Mais" se estivermos buscando algo específico
    if(searchString.length > 0) {
        loadMoreBtn.classList.add('hidden');
    } else {
        loadMoreBtn.classList.remove('hidden');
    }
});

// Start Inicial
fetchPokemons(pokemonCount, offset);
