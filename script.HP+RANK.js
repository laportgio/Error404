
// ========================================
// 1. REGRAS DO KIT DE SOBREVIVÊNCIA
// ========================================

var regras = {
    esf: [
        "Higiene de Fontes",
        "Limpa o que consomes. Antes de partilhar, vê quem publicou, quando e com que objetivo. Se a fonte é anónima, antiga ou sem histórico, trata o conteúdo como sujo até prova em contrário."
    ],

    cro: [
        "A regra dos 10 segundos",
        "Antes de reagir ou partilhar, pára 10 segundos. Respira e pergunta: isto quer que eu sinta algo antes de pensar? A pressa é o melhor aliado da desinformação."
    ],

    jor: [
        "Ceticismo Saudável",
        "Duvidar não é desconfiar de tudo. É pedir provas, comparar versões e aceitar mudar de ideias quando os factos o justificam — sem cair no “é tudo mentira”."
    ],

    bal: [
        "A Regra da Triangulação",
        "Nunca confies numa única fonte. Confirma a informação em pelo menos três fontes independentes e de naturezas diferentes antes de a considerares verdadeira."
    ]
};


// ========================================
// 2. JANELA DAS REGRAS
// ========================================

// Selecionar os elementos HTML

var ov = document.getElementById('ov');

var ot = document.getElementById('ot');

var od = document.getElementById('od');

var oc = document.getElementById('oc');


// Abrir a regra correspondente ao objeto clicado

document.querySelectorAll('.item').forEach(function(b) {

    b.addEventListener('click', function() {

        var r = regras[b.dataset.r];

        if (!r) return;

        ot.textContent = r[0];

        od.textContent = r[1];

        ov.classList.add('on');

        oc.focus();

    });

});


// Fechar a janela modal

function fecha() {

    ov.classList.remove('on');

}


// Fechar através do botão

oc.addEventListener('click', fecha);


// Fechar ao clicar fora da janela

ov.addEventListener('click', function(e) {

    if (e.target === ov) {

        fecha();

    }

});


// Fechar ao pressionar Escape

document.addEventListener('keydown', function(e) {

    if (e.key === 'Escape') {

        fecha();

    }

});


// ========================================
// 3. BOTÃO "NÃO" QUE FOGE
// ========================================

// Selecionar os elementos da secção de jogo

var play = document.getElementById('play');

var nao = document.getElementById('nao');

var sim = document.getElementById('sim');

var msg = document.getElementById('msg');


// Verificar se dois elementos se sobrepõem

function overlap(a, b) {

    return !(
        a.x + a.w < b.x ||
        b.x + b.w < a.x ||
        a.y + a.h < b.y ||
        b.y + b.h < a.y
    );

}


// Mover o botão "Não" para uma posição aleatória

function foge() {

    var W = play.clientWidth;

    var H = play.clientHeight;

    var w = nao.offsetWidth;

    var h = nao.offsetHeight;

    var m = 12;


    // Área ocupada pelo botão "Sim"

    var s = {

        x: sim.offsetLeft - 8,

        y: sim.offsetTop - 8,

        w: sim.offsetWidth + 16,

        h: sim.offsetHeight + 16

    };


    // Posição atual do botão "Não"

    var cx = nao.offsetLeft;

    var cy = nao.offsetTop;


    var x, y, t = 0;


    // Procurar uma posição que não se sobreponha ao botão "Sim"

    do {

        x = m + Math.random() * (W - w - 2 * m);

        y = m + Math.random() * (H - h - 2 * m);

        t++;

    }

    while (
        t < 40 &&
        (
            overlap({ x: x, y: y, w: w, h: h }, s) ||
            (
                Math.abs(x - cx) < 80 &&
                Math.abs(y - cy) < 50
            )
        )
        );


    // Aplicar a nova posição

    nao.style.left = x + 'px';

    nao.style.top = y + 'px';

}


// Eventos que fazem o botão fugir

['mouseenter', 'click', 'touchstart', 'focus'].forEach(function(ev) {

    nao.addEventListener(ev, function(e) {

        if (e.cancelable) {

            e.preventDefault();

        }

        foge();

    });

});


// Ajustar a posição do botão quando a janela muda de tamanho

window.addEventListener('resize', function() {

    var W = play.clientWidth - nao.offsetWidth - 12;

    var H = play.clientHeight - nao.offsetHeight - 12;


    if (nao.offsetLeft > W) {

        nao.style.left = Math.max(12, W) + 'px';

    }


    if (nao.offsetTop > H) {

        nao.style.top = Math.max(12, H) + 'px';

    }

});


// ========================================
// 4. BOTÃO "SIM"
// ========================================

// Mostrar uma mensagem quando o utilizador clicar em "Sim"

sim.addEventListener('click', function() {

    msg.textContent = 'PRESS START… Nível 1 a carregar!';

});



// ========================================
// 5. LOGOS DECORATIVAS NO FUNDO VERDE
// ========================================

// Imagem da logo

(function() {

    var L = 'imagens/logo (3).png';

    // Quantidade de logos

    var c = 5;
    var r = 2;

    // Criar as logos espalhadas pelo fundo verde

    for (var i = 0; i < c * r; i++) {

        var im = document.createElement('img');

        // Definir a imagem

        im.src = L;
        im.alt = '';
        im.className = 'logo-bg';
        im.setAttribute('aria-hidden', 'true');

        // Tamanho aleatório

        var s = 32 + Math.random() * 24;

        im.style.width = s + 'px';

        // Posição horizontal

        im.style.left =
            ((i % c) + 0.1 + Math.random() * 0.7) / c * 100 + '%';

        // Posição vertical

        im.style.top =
            (Math.floor(i / c) + 0.1 + Math.random() * 0.7) / r * 100 + '%';

        // Rotação aleatória

        im.style.transform =
            'rotate(' + (Math.random() * 60 - 30) + 'deg)';

        // Adicionar ao fundo verde

        play.insertBefore(im, play.firstChild);

    }

})();

// ========================================
// 6. RANKING
// ========================================

// Selecionar o corpo da tabela

var tb = document.getElementById('tb');


// Lista de tempos dos participantes

var t = [
    '0:01,88',
    '0:02,40',
    '0:02,40',
    '0:02,40',
    '0:02,40'
];


// Criar uma linha para cada participante

t.forEach(function(v, i) {

    var tr = document.createElement('tr');


    // Preencher as células da tabela

    tr.innerHTML =
        '<td>' + (i + 1) + '<sup>o</sup></td>' +
        '<td>Pessoa 1</td>' +
        '<td>' + v + '</td>';


    // Adicionar a linha à tabela

    tb.appendChild(tr);

});


// ========================================
// 7. NAVEGAÇÃO ENTRE PÁGINAS
// ========================================

// Controlar a página apresentada através do URL

function rota() {

    var r = location.hash === '#ranking';


    // Mostrar a página inicial ou o ranking

    document.getElementById('home')
        .classList.toggle('on', !r);

    document.getElementById('ranking')
        .classList.toggle('on', r);


    // Atualizar o estado do menu de navegação

    document.getElementById('n-home')
        .classList.toggle('on', !r);

    document.getElementById('n-rank')
        .classList.toggle('on', r);


    // Voltar ao início da página

    window.scrollTo(0, 0);

}


// Atualizar a página quando o endereço muda

window.addEventListener('hashchange', rota);


// Executar a navegação ao carregar o site

rota();
