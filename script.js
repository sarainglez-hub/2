let statusCorreto = '';
let pontuacao = 0;

// Função que chama a API do Rick and Morty
async function carregarPersonagemAleatorio() {
    // A API tem mais de 800 personagens; sorteamos um ID de 1 a 800
    const idAleatorio = Math.floor(Math.random() * 800) + 1;
    const resposta = await fetch(`https://rickandmortyapi.com/api/character/${idAleatorio}`);
    const personagem = await resposta.json();

    document.getElementById('foto-personagem').src = personagem.image;
    document.getElementById('nome-personagem').innerText = personagem.name;
    statusCorreto = personagem.status;
}

function verificarResposta(escolhaUsuario) {
    const msg = document.getElementById('mensagem');
    if (escolhaUsuario === statusCorreto) {
        pontuacao++;
        msg.innerText = 'Acertou!';
        msg.style.color = '#97ce4c';
    } else {
        msg.innerText = `Errou! O status real é: ${statusCorreto}`;
        msg.style.color = '#ff6b6b';
    }
    document.getElementById('pontos').innerText = pontuacao;
    carregarPersonagemAleatorio();
}

carregarPersonagemAleatorio();