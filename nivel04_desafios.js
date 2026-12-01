//Nível 4: Laços de Repetição, Contadores e Acumuladores (46 a 60)
//46. Escreva um laço while que conte de 1 a 10 e exiba no console.
let contador = 0;
while(contador < 10){
    contador += 1;
    console.log(contador);
}
//47. Escreva um laço while que faça uma contagem regressiva de 10 a 0.
let contadorRegressivo = 10;
while(contadorRegressivo > 0){
    contadorRegressivo -= 1;
    console.log(contadorRegressivo);
}
//48. Crie uma função que calcule a tabuada de um número de 1 a 10 usando while.
let numeroCalculadora = parseInt(prompt('insira um número:'));
function calculadoraWhile(nu){
    let contadorCalculadora = 1;
    while(contadorCalculadora <= 10){
        let resultaddo = nu * contadorCalculadora;
        console.log(`${nu} X ${contadorCalculadora} = ${resultaddo}`);
        contadorCalculadora++
    }
}
calculadoraWhile(numeroCalculadora);
//49. Crie uma função que calcule a tabuada de um número usando for.
let numeroCalcuFor = parseInt(prompt('Digite um número:'));
function calculadoraFor (nume){
    for(multiplicador = 1; multiplicador <=10; multiplicador++){
        let resultado = nume * multiplicador;
        console.log(`${nume} X ${multiplicador} = ${resultado}`);
    }

}
calculadoraFor(numeroCalcuFor);
//50. Calcule a soma de todos os números inteiros de 1 a 100 usando um laço.
let numeroInteiro = 0;
for(let soma =1; soma <= 100; soma++){
    numeroInteiro += soma;
   
}
 console.log(numeroInteiro);
//51. Crie uma função para calcular o fatorial de um número recebido por parâmetro.
let solicitarNumero = parseInt(prompt('Digite um número:'));
let resultadoFatorial = calculaFatorial(solicitarNumero);
function calculaFatorial(numero){
    let resultado = 1;
    for( let multi = 1; multi <= numero; multi++){
       resultado *= multi;
    }
    return resultado;
}
console.log(resultadoFatorial);
//52. Exiba todos os números pares entre 1 e 50.
    for(let numePares = 0; numePares <= 50; numePares++){
        if(numePares % 2 == 0){
            console.log(numePares);
        }
    }


//53. Exiba todos os números ímpares entre 1 e 50.
for(let nu = 1; nu <=50; nu++){
    if(nu %2 !== 0){
        console.log(`Os números impares de 1 a 50 são: ${nu}`);
    }
}
//54. Crie uma função que receba $N$ e retorne a soma de todos os números pares de 1 até $N$.
let numeroSolicitado = parseInt(prompt('Insira um número qualquer:'));
let resultadoDaSoma = somaDeNumerosPares(numeroSolicitado);
function somaDeNumerosPares(n){
let soma = 0;
for(let i = 1; i <= n; i++){
    if( i %2 == 0){     
        soma += i ;  
    }
}
 return soma;
}
console.log(resultadoDaSoma);
//55. Escreva um algoritmo que conte quantos números negativos existem em uma sequência dada.
//56. Crie um laço que continue pedindo uma confirmação até que o usuário digite "sim".
let pedirPalavraDeConfirmacao = prompt('Digite a palavra de confirmação:');
while(pedirPalavraDeConfirmacao !=="sim"){
   pedirPalavraDeConfirmacao = prompt('Digite a palavra de confirmação:');
   if(pedirPalavraDeConfirmacao == "sim"){
    alert('Você digitou a palavra de confirmação correta!');
   }
}
//57. Calcule a média de 5 números digitados pelo usuário acumulando o valor em um laço.
let numero = 0;
for(let numeros = 1; numeros <= 5; numeros++){
    let pedirNumero = parseFloat(prompt(`numero ${numeros}/5 - Digite um número:`));
    numero += pedirNumero;
}

let media = numero / 5;
console.log(`A média entre os números é de ${media}`);
//58. Crie um laço para gerar os primeiros 10 números da sequência de Fibonacci.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  
//59. Crie uma função que verifique se um número é primo.
//Número primo é aquele que só pode ser dividido por 1 ou por ele mesmo
let pedirNumeroPrimo = parseInt(prompt('Digite um número para verificar se é primo ou não:'));
let resultadoDaVerificacao = numeroPrimo(pedirNumeroPrimo);
function numeroPrimo(nuPrimo){
let divisaoResultado = 0;
   for(let divisor = 1; divisor <= nuPrimo; divisor++){
    if(nuPrimo % divisor == 0){
        divisaoResultado ++;
    }
   }
   if(divisaoResultado == 2){
    return 'É primo';
   }else{
     return 'Não é primo';
   }
}
console.log(resultadoDaVerificacao)
//60. Simule um cofre que pede uma senha e permite até 3 tentativas antes de bloquear.
let senha = '0515';
let acertou = false;

for(let tentativas = 1; tentativas <= 3; tentativas++){
    let pedirSenha = prompt(`Tentativa ${tentativas}/3 - Digite sua senha:`);

    if(pedirSenha == senha){
        alert('Acesso Liberado');
        acertou = true;
        break;
    }else{
        alert('Senha incorreta');
    }
}

 if(pedirSenha !== senha){
        alert('Cofre Bloqueado');
}