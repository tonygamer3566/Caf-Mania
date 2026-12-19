
console.log("Café Mania");
console.log("Bem-vindo à Café Mania! Café de qualidade para restaurar as energias.");
console.log("Horário de funcionamento: Segunda à Sábado, das 6h às 20h");

const precoEspresso = 6.0;
const quantidadeEspresso = 2;

const precoCappuccino = 12.0;
const quantidadeCappuccino = 3;

const subtotalEspresso = precoEspresso * quantidadeEspresso;       // 12
const subtotalCappuccino = precoCappuccino * quantidadeCappuccino; // 36
const totalPedido = subtotalEspresso + subtotalCappuccino;         // 48

const formatarReal = (valor) =>
  valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

console.log(`--- Resumo do pedido ---
Espresso: ${quantidadeEspresso} x ${formatarReal(precoEspresso)} = ${formatarReal(subtotalEspresso)}
Cappuccino: ${quantidadeCappuccino} x ${formatarReal(precoCappuccino)} = ${formatarReal(subtotalCappuccino)}
Total do pedido: ${formatarReal(totalPedido)}`);

const botaoBoasVindas = document.querySelector("#btn-boas-vindas");
const mensagemBoasVindas = document.querySelector("#mensagem-boas-vindas");

botaoBoasVindas.addEventListener("click", () => {
  mensagemBoasVindas.textContent = "☕ Seja bem-vindo à Café Mania! Sirva-se de um bom café.";
});

const textoPromocao = document.querySelector("#texto-promocao");
const botaoRevelar = document.querySelector("#btn-revelar");
const botaoRestaurar = document.querySelector("#btn-restaurar");

const mensagemOriginal = textoPromocao.textContent;
const promocaoDoDia = "🎉 Brigadeiro + Café Expresso por apenas R$ 8,00!";

botaoRevelar.addEventListener("click", () => {
  textoPromocao.textContent = promocaoDoDia;
});

botaoRestaurar.addEventListener("click", () => {
  textoPromocao.textContent = mensagemOriginal;
});

const botoesDetalhes = document.querySelectorAll(".btn-detalhes");

botoesDetalhes.forEach((botao) => {
  const detalhes = botao.closest("article").querySelector(".detalhes");

  botao.addEventListener("click", () => {
    const estaOculto = detalhes.classList.toggle("oculto");
    botao.textContent = estaOculto ? "Ver detalhes" : "Ocultar detalhes";
  });
});
