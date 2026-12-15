
// =====================================
// CONFIGURAÇÕES
// =====================================

// Primeira fase do jogo (ainda por criar)
var PAGINA_FASE1 = 'fase1.html';

// Chaves para guardar os nomes
var CHAVE_ATUAL = 'e404_jogador';
var CHAVE_LISTA = 'e404_jogadores';

// Página inicial do projeto
var PAGINA_HOME = 'index.HomePage.html';


// =====================================
// ELEMENTOS HTML
// =====================================

var passoNome = document.getElementById('passoNome');
var passoHistoria = document.getElementById('passoHistoria');

var inputNome = document.getElementById('nome');
var aviso = document.getElementById('aviso');

var btnEntrar = document.getElementById('btnEntrar');
var btnFase1 = document.getElementById('btnFase1');
var btnSair = document.getElementById('btnSair');


// =====================================
// GUARDAR O NOME DO JOGADOR
// =====================================

function guardarNome(nome) {

  try {

    // Guarda o nome atual
    localStorage.setItem(CHAVE_ATUAL, nome);

    // Vai buscar a lista de jogadores
    var lista = JSON.parse(
        localStorage.getItem(CHAVE_LISTA) || '[]'
    );

    // Adiciona o nome se ainda não existir
    if (lista.indexOf(nome) === -1) {
      lista.push(nome);
    }

    // Guarda a lista atualizada
    localStorage.setItem(CHAVE_LISTA, JSON.stringify(lista));

    return true;

  } catch (e) {

    return false;

  }

}


// =====================================
// LER O ÚLTIMO NOME GUARDADO
// =====================================

function lerNome() {

  try {

    return localStorage.getItem(CHAVE_ATUAL) || '';

  } catch (e) {

    return '';

  }

}


// Preenche automaticamente o campo
// se já existir um nome guardado

inputNome.value = lerNome();


// =====================================
// PASSO 1: REGISTAR O NOME
// =====================================

function entrar() {

  // Lê o nome escrito pelo jogador
  var nome = inputNome.value.trim();

  // Verifica se o nome tem pelo menos 2 caracteres
  if (nome.length < 2) {

    aviso.textContent = 'Escreve o teu nome (mínimo 2 letras).';

    inputNome.focus();

    return;

  }

  // Tenta guardar o nome
  if (!guardarNome(nome)) {

    aviso.textContent = 'Não foi possível guardar o nome neste browser.';

    return;

  }

  // Limpa a mensagem de aviso
  aviso.textContent = '';

  // Atualiza o nome na história
  document.querySelectorAll('.nomeJ').forEach(function(el) {

    el.textContent = nome;

  });

  // Esconde o primeiro painel
  passoNome.classList.remove('on');

  // Mostra o segundo painel
  passoHistoria.classList.add('on');

}


// Evento do botão Entrar
btnEntrar.addEventListener('click', entrar);


// Permite carregar Enter para registar o nome
inputNome.addEventListener('keydown', function(e) {

  if (e.key === 'Enter') {

    entrar();

  }

});


// =====================================
// PASSO 2: ENTRAR NA FASE 1
// =====================================

btnFase1.addEventListener('click', function() {

  window.location.href = PAGINA_FASE1;

});


// =====================================
// BOTÃO SAIR: VOLTAR À HOMEPAGE
// =====================================

btnSair.addEventListener('click', function(e) {

  e.preventDefault();

  window.location.href = PAGINA_HOME;

});
