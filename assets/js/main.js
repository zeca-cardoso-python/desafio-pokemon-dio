const pokemonList = document.getElementById("pokemonList");
const loadMoreButton = document.getElementById("loadMoreBtn");
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");

const maxRecords = 151;
const limit = 10;
let offset = 0;

function loadPokemonItens(offset, limit) {
  pokeApi.getPokemons(offset, limit).then((pokemons = []) => {
    const newHtml = pokemons
      .map(
        (pokemon) => `
      <li class="pokemon ${pokemon.type}">
        <span class="number">#${pokemon.number}</span>
        <span class="name">${pokemon.name}</span>
        <div class="detail">
          <ol class="types">
            ${pokemon.types
              .map((type) => `<li class="type ${type}">${type}</li>`)
              .join("")}
          </ol>
          <img src="${pokemon.photo}" alt="${pokemon.name}">
        </div>
      </li>
    `
      )
      .join("");
    pokemonList.innerHTML += newHtml;
  });
}

loadPokemonItens(offset, limit);

loadMoreButton.addEventListener("click", () => {
  offset += limit;
  const qtdRecordsWithNexPage = offset + limit;

  if (qtdRecordsWithNexPage >= maxRecords) {
    const newLimit = maxRecords - offset;
    loadPokemonItens(offset, newLimit);
    loadMoreButton.parentElement.removeChild(loadMoreButton);
  } else {
    loadPokemonItens(offset, limit);
  }
});

// 🔎 Função de busca
searchBtn.addEventListener("click", () => {
  const query = searchInput.value.toLowerCase();
  pokemonList.innerHTML = "";

  pokeApi.getPokemons(0, maxRecords).then((pokemons = []) => {
    const filtered = pokemons.filter((p) =>
      p.name.toLowerCase().includes(query)
    );
    const newHtml = filtered.map(
      (pokemon) => `
      <li class="pokemon ${pokemon.type}">
        <span class="number">#${pokemon.number}</span>
        <span class="name">${pokemon.name}</span>
        <div class="detail">
          <ol class="types">
            ${pokemon.types
              .map((type) => `<li class="type ${type}">${type}</li>`)
              .join("")}
          </ol>
          <img src="${pokemon.photo}" alt="${pokemon.name}">
        </div>
      </li>
    `
    );

    function openPokemonModal(pokemon) {
      const modal = document.getElementById("pokemonModal");
      const modalBody = document.getElementById("modal-body");

      modalBody.innerHTML = `
        <h2>#${pokemon.number} - ${pokemon.name}</h2>
        <img src="${pokemon.photo}" alt="${pokemon.name}">
        <p><strong>Tipo:</strong> ${pokemon.types.join(", ")}</p>
        <p><strong>Habilidades:</strong> ${
          pokemon.abilities ? pokemon.abilities.join(", ") : "Não disponível"
        }</p>
    `;

      modal.style.display = "flex";
    }

    // Evento de clique nos cards
    document.addEventListener("click", (e) => {
      const card = e.target.closest(".pokemon");
      if (card) {
        const number = card
          .querySelector(".number")
          .textContent.replace("#", "");
        const name = card.querySelector(".name").textContent;
        const type = card.querySelector(".type").textContent;
        const img = card.querySelector("img").src;

        // Objeto Pokémon básico (se tiver habilidades, pode puxar da API também)
        const pokemon = {
          number,
          name,
          types: [type],
          photo: img,
          abilities: ["Overgrow", "Chlorophyll"], // Exemplo estático (podemos puxar da API depois)
        };

        openPokemonModal(pokemon);
      }
    });

    // Fechar modal
    document.querySelector(".close-btn").onclick = () => {
      document.getElementById("pokemonModal").style.display = "none";
    };

    // Fechar clicando fora
    window.onclick = (e) => {
      const modal = document.getElementById("pokemonModal");
      if (e.target === modal) {
        modal.style.display = "none";
      }
    };

    pokemonList.innerHTML = newHtml.join("");
  });
});
