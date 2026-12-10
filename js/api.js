async function carregarCardsPorTipo(tipo, idContainer) {
    const container = document.getElementById(idContainer);
    container.innerHTML = '<p class="loading">Carregando cartas colecionáveis...</p>';

    try {
        const respostaTipo = await fetch(`https://pokeapi.co/api/v2/type/${tipo}`);
        if (!respostaTipo.ok) {
            throw new Error('Erro ao consultar o tipo.');
        }
        const dadosTipo = await respostaTipo.json();
        const seisPrimeiros = dadosTipo.pokemon.slice(0, 6);

        const promessas = seisPrimeiros.map(async (item) => {
            const resposta = await fetch(item.pokemon.url);
            if (!resposta.ok) {
                throw new Error('Erro ao consultar Pokémon.');
            }
            return await resposta.json();
        });

        const pokemons = await Promise.all(promessas);
        if (pokemons.length < 6) {
            throw new Error('A coleção retornou menos de seis cartas.');
        }
        container.innerHTML = '';

        pokemons.forEach(pokemon => {
            const imagem = pokemon.sprites.other['official-artwork'].front_default || pokemon.sprites.front_default || '../img/logo.png';
            const altura = (pokemon.height / 10).toFixed(1);
            const peso = (pokemon.weight / 10).toFixed(1);
            const hp = pokemon.stats.find(item => item.stat.name === 'hp').base_stat;
            const tipos = pokemon.types.map(item => {
                const nome = item.type.name;
                return `<span class="tipo ${nome}">${nome.toUpperCase()}</span>`;
            }).join('');

            container.innerHTML += `
                <article class="tcg-card">
                    <header class="card-header">
                        <h3>${pokemon.name.toUpperCase()}</h3>
                        <span>#${pokemon.id}</span>
                    </header>
                    <section class="card-img">
                        <img src="${imagem}" alt="${pokemon.name}">
                    </section>
                    <section class="card-types" aria-label="Tipos">${tipos}</section>
                    <p class="card-info"><strong>Altura:</strong> ${altura} m | <strong>Peso:</strong> ${peso} kg</p>
                    <section class="status">
                        <p>HP: ${hp}</p>
                        <progress value="${hp}" max="255" aria-label="HP base: ${hp} de 255">${hp}</progress>
                    </section>
                </article>`;
        });
    } catch (erro) {
        container.innerHTML = '<p class="erro" role="alert">Não foi possível carregar as cartas. Verifique sua conexão e recarregue a página.</p>';
    }
}
