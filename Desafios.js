//Troque os valores de duas variáveis (a vira b e b vira a).
let a = 5;
let b = 10;

a += b;
b = a - b;
a -= b;

console.log(`A: ${a} e B: ${b}`);
//Calcule o salário final de um vendedor que ganha comissão de 5% sobre vendas.
let salario = parseFloat(prompt('Insira seu salario:'));
let vendas = parseFloat(prompt('Insira o valor das vendas:'));
let totalComissao = vendas * 0.05;
let totalSalario = salario + totalComissao;

console.log(totalSalario);

//Receba 3 notas, calcule a média e diga se foi Aprovado ($\ge 7$), Recuperação ($5$ a $6.9$) ou Reprovado.
let somaNotas = 0;
for (let notas = 1; notas<= 3; notas++){
    let nota = parseFloat(prompt(`Insira a nota ${notas}:`));
    somaNotas += nota;
}
let media = Math.round(somaNotas / 3);
if (media >=7){
    console.log(`Você foi aprovado com a média ${media}`);
}else if(media >=5 && media <7){
    console.log(`Você está em recuperação com a média ${media}`);
}else{
    console.log(`Você foi reprovado com a média ${media}`);
}

//Receba o valor de uma compra e aplique 15% de desconto apenas se o valor for maior que R$ 100.
let valorCompra = parseFloat(prompt('Insira o valor de sua compra:'));
let desconto = 0.15;
if(valorCompra >= 100){
    let aplicarDesconto = valorCompra * desconto;
    let descontoAplicado = valorCompra - aplicarDesconto;
    console.log(`Você recebeu 15% de desconto sua compra vai sair por R$ ${descontoAplicado}`);
}else{
    console.log(valorCompra);
}

//Crie uma função que receba um número e retorne true se for par e false se for ímpar.
let numero = parseInt(prompt('Insira um número:'));
function parOuImpar(n){ 
    if(n % 2 == 0){
        return true;
    }else{
        return false;
    }
}
console.log(parOuImpar(numero));
//Crie uma função que receba o preço original e a porcentagem de desconto e retorne o valor final.
let precoCompra = parseFloat(prompt('Insira o valor da compra:'));
let descontoSobCompra = parseFloat(prompt('Insira o desconto:'));
let valorPagar = valorFinalComDesconto(precoCompra, descontoSobCompra);
function valorFinalComDesconto(c, d){
    let somaDesconto = c * (d / 100);
    let valorFinalCompra = c - somaDesconto;
    return valorFinalCompra;
}

console.log(`Com o desconto aplicado o(a) cliente vai pagar R$ ${valorPagar.toFixed(2)}`);