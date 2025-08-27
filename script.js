const caixaPrincipal = document.querySelector(".caixa-principal");
const caixaPerguntas = document.querySelector(".caixa-perguntas");
const caixaAlternativas = document.querySelector(".caixa-alternativas");
const caixaResultado = document.querySelector(".caixa-resultado");
const textoResultado = document.querySelector(".texto-resultado");

const perguntas = [
    {
        enunciado: "Você está fazendo um trabalho no computador e, de repente, ele reinicia sozinho. O que pode acontecer?",
        alternativas: [
            "A) O arquivo não salva e você perde todo o progresso.",
            "B) O salvamento automático funciona e você não perde quase nada."
        ]
    },
    {
        enunciado: "Ao instalar um programa novo no computador, quais situações podem acontecer?",
        alternativas: [
            "A) O programa vem com vírus ou dá erro e deixa o PC lento.",
            "B) O programa funciona bem e ajuda no que você precisa."
        ]
    },
     {
        enunciado: "Depois de alguns anos de uso, o computador começa a ficar lento. O que isso pode significar?",
        alternativas: [
            "A) O computador já não aguenta mais e precisa ser trocado.",
            "B) Com uma limpeza de arquivos e atualização, ele volta a funcionar direitinho."
        ]
    },
    {
        enunciado: "Você esquece a senha do seu e-mail. O que pode acontecer?",
        alternativas: [
            "A) Você fica um tempão sem conseguir acessar a conta.",
            "B) Consegue redefinir a senha rapidinho pelos recursos de recuperação."
        ]
    },
    {
        enunciado: "Um colega coloca um pen drive desconhecido no computador da escola. O que pode acontecer?",
        alternativas: [
            "A) O pen drive tem vírus e estraga os arquivos do computador.",
            "B) O pen drive está limpo e ainda tem materiais úteis."
        ]
    }
];

let atual = 0;
let perguntaAtual;
let historiaFinal;

function mostraPergunta() {
    if (atual >= perguntas.lenght){
        mostraResultado();
        return;
    }
    perguntaAtual = perguntas[atual];
    caixaPerguntas.textContent = perguntaAtual.enunciado;
    caixaAlternativas.textContent ="";
    mostraAlternativas();

}

function mostraAlternativas(){
    for (const alternativa of perguntaAtual.alternativas){
        const botaoAlternativas = document.createElement("button");
        botaoAlternativas.textContent = alternativa;
        botaoAlternativas.addEventListener("click", () => respostaSelecionada(alternativa));
        caixaAlternativas.appendChild(botaoAlternativas);
    }
} 

mostraPergunta();

function respostaSelecionada(opcaoSelecionada){
    const afirmacoes = opcaoSelecionada.afirmacoes;
    historiaFinal = afirmacoes;
    historiaFinal += afirmacoes +"";
    atual++;
    mostraPergunta();

}

function mostraResultado (){
    caixaPerguntas.textContent = "";
    textoResultado.textContent = historiaFinal;
    caixaAlternativas.textContent = "";
}