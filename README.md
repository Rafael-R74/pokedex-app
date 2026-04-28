# Pokédex App

<div align="center">

![Screenshot 1 - Página Principal](assets/pokedex_main.png)
![Screenshot 2 - Busca de Pokémon](assets/pokedex_search.png)
![Screenshot 3 - Tipos Dinâmicos](assets/pokedex_types.png)

*Choose your language / Escolha seu idioma:*
[🇺🇸 English](#english) | [🇧🇷 Português](#portugues)

</div>

---

## English

A modern and responsive Pokédex web app. This application provides real-time Pokémon data using the **PokéAPI**. The interface features a dynamic design that adapts the background colors to the primary elemental type of each Pokémon and includes features such as real-time search, dynamic loading (pagination), and type identification.

### Features
- **Real-time Pokémon Data**: Fetches and displays Pokémon information, including official artwork and elemental types.
- **Dynamic Search**: Instantly filters the complete Pokémon database by name or ID (using debounce technique).
- **Dynamic Themes**: The background color of each Pokémon card automatically adjusts based on its primary elemental type.
- **Pagination**: Loads 21 Pokémon at a time using a "Load More" button to optimize performance and network usage.
- **Responsive Design**: The layout adapts perfectly to mobile devices, tablets, and desktops using CSS Grid.
- **Security**: Hardened with Content Security Policy (CSP), Subresource Integrity (SRI), and XSS prevention (using strict DOM manipulation).

### Technologies Used
- **HTML5** & **CSS3** (Custom styling, modern layout, no frameworks)
- **JavaScript (Vanilla)** (ES6+, Async/Await)
- **[PokéAPI](https://pokeapi.co/)**: Comprehensive Pokémon data.

### Local Setup
1. Clone the repository: `git clone <repository-url>`
2. Open the folder and launch `index.html` in your favorite web browser (or use VSCode Live Server).
3. No API keys are required!

---

## Portugues

Uma Pokédex web moderna e responsiva. Esta aplicação fornece dados de Pokémon em tempo real utilizando a **PokéAPI**. A interface apresenta um design dinâmico que adapta as cores de fundo ao tipo elemental primário de cada Pokémon e inclui funcionalidades como busca em tempo real, carregamento dinâmico (paginação) e identificação de tipos.

### Funcionalidades
- **Dados em Tempo Real**: Busca e exibe informações dos Pokémons, incluindo artes oficiais e tipos elementares.
- **Busca Dinâmica**: Filtra instantaneamente a base completa de dados de Pokémons por nome ou ID (utilizando técnica de *debounce*).
- **Temas Dinâmicos**: A cor de fundo de cada card de Pokémon se ajusta automaticamente com base em seu tipo elemental principal.
- **Paginação**: Carrega 21 Pokémons por vez através de um botão "Carregar Mais" para otimizar a performance e o uso de rede.
- **Design Responsivo**: O layout se adapta perfeitamente a dispositivos móveis, tablets e desktops usando CSS Grid.
- **Segurança**: Protegido com Política de Segurança de Conteúdo (CSP), Integridade de Sub-recursos (SRI) e prevenção contra XSS (manipulação estrita do DOM).

### Tecnologias Utilizadas
- **HTML5** & **CSS3** (Estilização pura, layout moderno, sem frameworks)
- **JavaScript (Vanilla)** (ES6+, Async/Await)
- **[PokéAPI](https://pokeapi.co/)**: Fonte de dados completa de Pokémons.

### Como Rodar Localmente
1. Clone este repositório: `git clone <repository-url>`
2. Abra a pasta e inicie o arquivo `index.html` diretamente no seu navegador (ou use o Live Server do VSCode).
3. Não é necessário configurar chaves de API (API Keys)!
