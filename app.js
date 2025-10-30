// Este código é um jogo simples de adivinhação do "Número Secreto".
// Ele só pode ser executado em um NAVEGADOR (usando uma página HTML),
// pois usa as funções 'alert()' e 'prompt()'.

// ---------------------- INICIALIZAÇÃO ----------------------

alert('Boas vindas ao jogo do número secreto');
// O que faz: Exibe uma pequena caixa de diálogo (pop-up) com a mensagem de boas-vindas.
// Conceito: É uma função nativa do navegador para mostrar informações ao usuário.

//let numeroSecreto = 15;
let numeroSecreto = parseInt(Math.random() * 100 + 1);
// O que faz: Cria uma variável chamada 'numeroSecreto' e armazena o número 5 nela.
// Conceito: 'let' é usado para declarar uma variável cujo valor pode mudar. '5' é um valor do tipo Number (Número).

console.log(numeroSecreto)
// O que faz: Exibe o valor da variável 'numeroSecreto' (que é 5) no console do navegador (F12).
// Conceito: Essencial para DEPURAR o código, mostrando valores sem interromper o jogo.

let chute
// O que faz: Declara uma variável chamada 'chute', mas não atribui um valor inicial.
// Conceito: É uma boa prática declarar variáveis antes de usá-las. Seu valor inicial é 'undefined'.

let tentativas = 1;

// O que faz: Declara e inicializa uma variável 'tentativas' com o valor 1.
// Conceito: Será usada como contador para registrar quantas vezes o usuário tentou adivinhar.

// ---------------------- LOOP PRINCIPAL ----------------------

 while (chute != numeroSecreto) {
// O que faz: Inicia um loop de repetição. O código dentro das chaves {} será executado
//            ENQUANTO a condição for verdadeira ('chute' for diferente de 'numeroSecreto').
// Conceito: 'while' é uma estrutura de repetição. '!=' é o operador de comparação "diferente de" (não estrita).

chute = prompt('Escolha um número entre 1 e 100');
// O que faz: Pede ao usuário que digite um valor através de uma caixa de entrada (pop-up) e
//            ATRIBUI esse valor à variável 'chute'.
// Conceito: 'prompt()' sempre retorna o valor como uma String (texto), mesmo que seja um número.
//            O sinal '=' é o operador de ATRIBUIÇÃO, que define o valor de uma variável.

if (chute == numeroSecreto) {
// O que faz: Verifica se o valor do 'chute' é IGUAL ao 'numeroSecreto'.
// Conceito: 'if' é uma estrutura condicional. '==' é o operador de IGUALDADE (não estrita).
  break;
 } else {
// O que faz: Bloco de código que é executado se o chute for INCORRETO (a condição 'if' for falsa).
// Conceito: Estrutura 'else' complementar ao 'if'.

 if (chute > numeroSecreto) {
// O que faz: Dentro do 'else' (chute errado), verifica se o 'chute' é MAIOR que o 'numeroSecreto'.
// Conceito: '>' é o operador "maior que".

alert(`O número secreto é menor que ${chute}`);
// O que faz: Se o chute for maior, informa que o número secreto é menor.

 } else {
// O que faz: Bloco de código executado se o chute não for igual E não for maior, ou seja, se for MENOR.

 alert(`O número secreto é maior que ${chute}`);
// O que faz: Informa que o número secreto é maior.

 }

// tentativas = tentativas + 1;
// O que faz: Linha comentada (ignorada pelo código). Mostra como o incremento pode ser escrito de forma mais longa.
// Conceito: Comentários são usados para explicar o código e são ignorados pelo JavaScript.
// Conceito: Operador de incremento, usado para contar as tentativas. É executado apenas se o chute estiver errado.

 }
// Fim do bloco 'else' principal.

tentativas++;

// O que faz: Adiciona 1 ao valor atual da variável 'tentativas' (é um atalho para 'tentativas = tentativas + 1').

}

// Fim do loop 'while'. O código para de rodar aqui quando 'chute' se torna igual a 'numeroSecreto'.
// Exibe a mensagem final após o loop
//let palavraTentativa = tentativas > 1 ? 'tentativas' : 'tentativa';

let palavraTentativa = tentativas > 1 ? 'tentativas' : 'tentativa';
alert(`Isso ai! Você descobriu o número secreto ${numeroSecreto} com ${tentativas} ${palavraTentativa}.`);

//if (tentativas > 1) {
//    alert(`Isso ai! Você descobriu o número secreto ${numeroSecreto} com ${tentativas} tentativas`);
//} else {
//    alert(`Isso ai! Você descobriu o número secreto ${numeroSecreto} com ${tentativas} tentativa`);
//}
