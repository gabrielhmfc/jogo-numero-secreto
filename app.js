let listaDeNumerosSorteados = [];
let numeroLimite = 3;
let numeroSecreto = gerarNumeroAleatorio();
let tentativas = 1;

function mudarMetadados(tag, texto) {
    let titulo = document.querySelector(tag);
    titulo.innerHTML = texto;
    
    if ('speechSynthesis' in window) {
        let utterance = new SpeechSynthesisUtterance(texto);
        utterance.lang = 'pt-BR'; 
        utterance.rate = 1.2; 
        window.speechSynthesis.speak(utterance); 
    } else {
        console.log("Web Speech API não suportada neste navegador.");
    }
}

function msgInicial() {
mudarMetadados('h1', 'Jogo do número secreto');
mudarMetadados('p', 'Escolha um número entre 1 e 10');

}

msgInicial();

function gerarNumeroAleatorio() {
    let numeroEscolhido = parseInt(Math.random() * numeroLimite + 1);
    let quantidadeDeElementosNaLista = listaDeNumerosSorteados.length;
    
    if (quantidadeDeElementosNaLista >= numeroLimite) {
        listaDeNumerosSorteados = [];
    }

    if (listaDeNumerosSorteados.includes(numeroEscolhido)) {
        return gerarNumeroAleatorio();
    } else {
        listaDeNumerosSorteados.push(numeroEscolhido);
        return numeroEscolhido;
    }
}

function limparCampo() {
    chute = document.querySelector('input');
    chute.value = '';
    chute.focus();
}

function verificarChute() {
    let chute = document.querySelector('input').value;
    if (chute == numeroSecreto) {
        msgTentativas = tentativas == 1 ? 'tentativa' : 'tentativas';
        mudarMetadados('h1', 'Você acertou!');
        mudarMetadados('p', `Você acertou em ${tentativas} ${msgTentativas}`);

        let btnReiniciar = document.getElementById('reiniciar');
        btnReiniciar.removeAttribute('disabled');

    } else if (chute < numeroSecreto) {
        mudarMetadados('p', 'Você errou! O número secreto é maior');
        limparCampo();
    } else {
        mudarMetadados('p', 'Você errou! O número secreto é menor');
        limparCampo();
    }
    tentativas++;
    

console.log("Número secreto:", numeroSecreto);
console.log(listaDeNumerosSorteados);

}

function reiniciarJogo() {
    numeroSecreto = gerarNumeroAleatorio();
    tentativas = 1;
    msgInicial();
    limparCampo();
    let btnReiniciar = document.getElementById('reiniciar');
    btnReiniciar.setAttribute('disabled', true);
    
    limparCampo();
}