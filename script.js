let numUm = Number(prompt("Digite um número:"));

if (isNaN(numUm)) {
    alert("Digite um número!");
} else {
    for(let i = 1; i < 11; i = i + 1) {
        let multiplicacao = numUm * i;
        alert(`${numUm} x ${i} = ${multiplicacao}`);
    }
}