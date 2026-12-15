
/* ========================================
   1. CONFIGURAÇÕES INICIAIS
======================================== */

// Página seguinte ao hackeamento

var PROXIMA_PAGINA = 'JogoInicial.html';

// Altura do cabeçalho

var HEADER = 72;

// Elementos HTML

var ecra = document.getElementById('ecra');

var terminal = document.getElementById('terminal');

var zTopo = 10;


/* ========================================
   2. CONTEÚDO DOS POP-UPS
======================================== */

var C = {

  gelo: {
    t: 'laranja',
    txt: 'Substitui o jantar por cubos de gelo e vive até aos 150 anos'
  },

  cebola: {
    t: 'laranja',
    txt: 'Médicos em pânico com este chá de casca de cebola que cura tudo'
  },

  pasta: {
    t: 'rosa',
    txt: 'Apaga esta pasta secreta do teu computador e ele fica 10x mais rápido'
  },

  google: {
    t: 'lima',
    pre: 'PERIGO:',
    txt: ' Detetada tentativa de abrir o Google Académico. Ação bloqueada.'
  },

  agua: {
    t: 'lima',
    pre: 'URGENTE:',
    txt: ' Cientistas confirmam que beber água engorda (se olhares para o copo)'
  },

  fake: {
    t: 'vermelho',
    txt: 'FAKE NEWS DETECTED (IGNORAR)'
  },

  ninguem: {
    t: 'vermelho',
    txt: 'VERIFICADO POR NINGUÉM'
  },

  nasa: {
    t: 'rosa',
    txt: 'NASA confirma: a gravidade vai falhar durante 4 minutos na próxima terça-feira'
  },

  alface: {
    t: 'laranja',
    txt: 'Perde 12kg em 48h só a cheirar alface!'
  },

  verdade: {
    t: 'vermelho',
    txt: '100% VERDADE (CONFIA)'
  },

  fact: {
    t: 'vermelho',
    txt: 'FACT-CHECK: RECUSADO'
  },

  estudo: {
    t: 'vermelho',
    txt: 'ESTUDO DE UNIVERSIDADE INVENTADA'
  },

  vozes: {
    t: 'vermelho',
    txt: 'FONTE: VOZES DA MINHA CABEÇA'
  },

  micro: {
    t: 'rosa',
    txt: 'Carrega o telemóvel a 100% em 3 segundos se o meteres no micro-ondas!'
  },

  fruto: {
    t: 'lima',
    pre: 'PROIBIDO:',
    txt: ' O fruto comum que os médicos não querem que comas à terça-feira.'
  },

  cred: {
    t: 'vermelho',
    txt: 'CREDIBILIDADE: 0.00%'
  },

  falha: {
    t: 'lima',
    pre: 'FALHA CRÍTICA:',
    txt: ' O teu cérebro atingiu o limite de 99% de teorias da conspiração.'
  },

  soso: {
    t: 'vermelho',
    txt: 'FONTE: JURO PELO BEBÊ DA SOSO CARECA'
  },

  recebe: {
    t: 'rosa',
    txt: 'Recebe 500€ por dia apenas a clicar neste botão antes da meia-noite'
  },

  zap: {
    t: 'vermelho',
    txt: 'VERIFICADO PELO ZAP'
  },

  choc: {
    t: 'laranja',
    txt: 'Come chocolate antes de dormir e acorda com abdominais definidos'
  },

  partilha: {
    t: 'vermelho',
    txt: 'PARTILHA ANTES QUE APAGUEM!!!'
  },

  panico: {
    t: 'vermelho',
    txt: 'A CARREGAR PÂNICO... 89%'
  },

  milion: {
    t: 'rosa',
    txt: 'Fica milionário em 7 dias usando apenas uma moeda de 2 cêntimos'
  },

  pizza: {
    t: 'laranja',
    txt: 'Pizza de 0 calorias: a receita secreta que a indústria esconde de ti'
  },

  selo: {
    t: 'vermelho',
    txt: 'SELO DE QUALIDADE DUVIDOSA'
  },

  e502: {
    t: 'lima',
    pre: 'ERRO 502:',
    txt: ' Bom senso não encontrado no servidor.'
  },

  algo: {
    t: 'rosa',
    txt: 'Novo algoritmo lê a tua mente sempre que abres a câmara frontal'
  },

  sal: {
    t: 'laranja',
    txt: 'O truque da água morna com sal que derrete gordura enquanto ves séries'
  },

  meias: {
    t: 'lima',
    pre: 'ALERTA:',
    txt: ' Dormir de meias reduz o QI em 47%, diz "estudo"'
  }

};


/* ========================================
   3. FASES DO HACKEAMENTO
======================================== */

var fases = [

  {
    linhas: [0, 1],
    alvo: [15, 22, 30],
    caixas: ['micro', 'alface']
  },

  {
    linhas: [2, 3],
    alvo: [33, 39, 54],
    caixas: ['soso', 'meias', 'gelo']
  },

  {
    linhas: [4, 5],
    alvo: [36, 42, 67],
    caixas: ['cred', 'recebe', 'milion', 'selo', 'sal', 'cebola']
  },

  {
    linhas: [6, 7],
    alvo: [41, 50, 69],
    caixas: ['fruto', 'choc', 'e502', 'google', 'fake', 'pasta', 'ninguem']
  },

  {
    linhas: [],
    alvo: [76, 84, 98],
    caixas: ['falha', 'panico', 'partilha', 'zap', 'pizza', 'algo', 'agua', 'nasa', 'verdade', 'fact', 'estudo', 'vozes']
  }

];


// Valores iniciais das barras

var valores = [0, 0, 0];

var faseAtual = 0;


/* ========================================
   4. FUNÇÕES AUXILIARES
======================================== */

// Gerar número aleatório

function aleatorio(min, max) {

  return min + Math.random() * (max - min);

}


/* ========================================
   5. CRIAR POP-UPS
======================================== */

function criarCaixa(c) {

  var d = document.createElement('div');

  d.className = 'pop ' + c.t;


  // Conteúdo dos pop-ups

  if (c.t === 'vermelho') {

    d.innerHTML =
        '<div class="tit">Erro crítico 404</div>' +
        '<div class="corpo">' + c.txt + '</div>';

  } else if (c.pre) {

    var b = document.createElement('b');

    b.textContent = c.pre;

    d.appendChild(b);

    d.appendChild(document.createTextNode(c.txt));

  } else {

    d.textContent = c.txt;

  }


  // Esconder temporariamente para calcular dimensões

  d.style.visibility = 'hidden';

  ecra.appendChild(d);


  // Dimensões do ecrã e da caixa

  var W = ecra.clientWidth;

  var H = ecra.clientHeight;

  var largura = d.offsetWidth;

  var altura = d.offsetHeight;


  // Posição aleatória dentro do ecrã

  var x = aleatorio(0, Math.max(0, W - largura));

  var y = aleatorio(
      HEADER + 10,
      Math.max(HEADER + 10, H - altura)
  );


  d.style.left = x + 'px';

  d.style.top = y + 'px';

  d.style.zIndex = ++zTopo;

  d.style.visibility = 'visible';

}


/* ========================================
   6. ESCREVER TEXTO AUTOMATICAMENTE
======================================== */

// Selecionar os parágrafos

var elLinhas = Array.prototype.slice.call(
    terminal.querySelectorAll('p')
);


// Guardar os textos originais

var textos = elLinhas.map(function(p) {

  var t = p.textContent;

  p.textContent = '';

  return t;

});


// Escrever cada linha letra por letra

function escreverLinha(n) {

  var p = elLinhas[n];

  var texto = textos[n];

  var i = 0;

  p.className = 'vis';


  var t = setInterval(function() {

    p.textContent = texto.slice(0, ++i);


    if (i >= texto.length) {

      clearInterval(t);

      p.className = 'vis feito';

    }

  }, 22);

}


/* ========================================
   7. ATUALIZAR BARRAS DE PROGRESSO
======================================== */

function pintarBarra(i) {

  document.getElementById('f' + i).style.width =
      valores[i] + '%';

  document.getElementById('p' + i).textContent =
      Math.round(valores[i]) + '%';

}


/* ========================================
   8. EXECUTAR CADA FASE
======================================== */

function correrFase(n) {

  // Verificar se todas as fases terminaram

  if (n >= fases.length) {

    terminar();

    return;

  }


  faseAtual = n;

  var f = fases[n];


  // Revelar as linhas do terminal

  f.linhas.forEach(function(numero, k) {

    setTimeout(function() {

      escreverLinha(numero);

    }, k * 1300);

  });


  // Fazer aparecer os pop-ups

  f.caixas.forEach(function(id) {

    setTimeout(function() {

      criarCaixa(C[id]);

    }, aleatorio(300, 2600));

  });


  // Atualizar as barras de progresso

  var timer = setInterval(function() {

    var acabou = true;


    for (var i = 0; i < 3; i++) {

      if (valores[i] < f.alvo[i]) {

        valores[i] = Math.min(
            f.alvo[i],
            valores[i] + aleatorio(0.2, 0.9)
        );

        acabou = false;

      }

      pintarBarra(i);

    }


    // Passar à fase seguinte

    if (acabou) {

      clearInterval(timer);

      setTimeout(function() {

        correrFase(n + 1);

      }, 900);

    }

  }, 40);

}


/* ========================================
   9. TERMINAR HACKEAMENTO
======================================== */

function terminar() {

  var timer = setInterval(function() {

    var acabou = true;


    // Levar todas as barras até 100%

    for (var i = 0; i < 3; i++) {

      if (valores[i] < 100) {

        valores[i] = Math.min(
            100,
            valores[i] + 1.5
        );

        acabou = false;

      }

      pintarBarra(i);

    }


    // Mostrar mensagem final

    if (acabou) {

      clearInterval(timer);


      var fim = document.createElement('div');

      fim.id = 'final';

      fim.className = 'on';

      fim.textContent =
          'Sistema comprometido... a entrar no jogo';


      document.body.appendChild(fim);


      // Abrir o jogo

      setTimeout(function() {

        window.location.href = "index.JogoInicial.html";

      }, 2000);

    }

  }, 40);

}


/* ========================================
   10. INICIAR HACKEAMENTO
======================================== */

// Começar depois de 600 milissegundos

setTimeout(function() {

  correrFase(0);

}, 600);
