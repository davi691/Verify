const loginForm = document.getElementById("loginForm");

const loginTela = document.getElementById("loginTela");
const painelTela = document.getElementById("painelTela");
const finalTela = document.getElementById("finalTela");

const erro = document.getElementById("erro");

const progresso = document.getElementById("progresso");
const porcentagem = document.getElementById("porcentagem");
const terminal = document.getElementById("terminal");
const botaoFinal = document.getElementById("botaoFinal");


/* LOGIN */

loginForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const usuario = document.getElementById("usuario").value;
    const senha = document.getElementById("senha").value;

    if (usuario && senha) {

        erro.textContent = "";

        loginTela.classList.add("escondido");

        painelTela.classList.remove("escondido");

        iniciarAnalise();

    } else {

        erro.textContent = "Preencha os dois campos.";

    }

});


/* SEGUNDA TELA */

function iniciarAnalise() {

    let valor = 0;

    const mensagens = [
        "Verificando usuário...",
        "Verificando credenciais...",
        "Abrindo sistema...",
        "Carregando arquivos...",
        "Analisando computador...",
        "Quase pronto...",
        "Finalizando acesso..."
    ];

    function carregar() {

        valor++;

        progresso.style.width = valor + "%";
        porcentagem.textContent = valor + "%";

        if (valor % 12 === 0) {

            const mensagem =
                mensagens[Math.floor(Math.random() * mensagens.length)];

            terminal.innerHTML +=
                `<br>> ${mensagem}`;

        }

        if (valor < 100) {

            setTimeout(carregar, 70 + Math.random() * 100);

        } else {

            terminal.innerHTML +=
                "<br>> ACESSO CONCLUÍDO.";

            botaoFinal.style.display = "block";

        }

    }

    carregar();
}


/* TELA FINAL */

function mostrarResultado() {

    painelTela.classList.add("escondido");

    finalTela.classList.remove("escondido");

}