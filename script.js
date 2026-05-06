let num;
let soma = 0;
let media = 0;
let quantidadeDeNumeros = -1;

while (num != 0) {
    num = Number(prompt("Digite um número: (Digite o número quando quiser parar)"));
    if (isNaN(num)) {
        alert("Digite um número!");
    } else {
        soma = soma + num;
        quantidadeDeNumeros = quantidadeDeNumeros + 1;
        media = soma / quantidadeDeNumeros;

    }
} alert(`Quantidade de números digitados: ${quantidadeDeNumeros}
Soma total: ${soma} 
Média: ${media}`);

