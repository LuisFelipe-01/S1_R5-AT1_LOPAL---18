let menu;

// Usado Do WHILE pois ele vai executar pelo menos uma vez, mesmo que a condição do WHILE seja falsa

do {
    menu = Number(prompt(`1- Inserir produto;
2- Listar produtos;
3- Sair.`));
} while (menu != 3) // Usado "!=" pois enquanto o número for diferente de 3 ele vai executar o looping
alert("Sistema encerrado");

