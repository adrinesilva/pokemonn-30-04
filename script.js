
const campoBusca = document.getElementById('campoBusca')
const btnBuscar = document.getElementById('btnBuscar')
const reultado = document.getElementById('resultado')
const msgErro = document.getElementById('msgErro')

async function buscarPokemon(){
    const none = campoBuscaBusca.value.tolowerCase().trim();}

    if (nome === '') {
        alert('Digite o nome de um Pokémon!');
        return;
    }

    try {
        const resposta = await fetch ('https://pokeapi.co/api/v2/pokemon/${nome}');

        if (!resposta.ok) throw new Error ('Naõ encontrado');

        const dados = await resposta.json ();
    }