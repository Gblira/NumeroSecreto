idade = prompt("Informe sua idade"); 
if (idade < 18) {
    alert("Você não tem acesso ao conteúdo.");
    throw new Error("Acesso negado — idade menor que 18.");
} else {
    alert("Você tem acesso ao conteúdo.");
}

alert('Boas vindas ao jogo do número secreto!');
let numeroMaximo = 100;
let numeroSecreto = parseInt(Math.random() * numeroMaximo + 1 );
console.log(numeroSecreto);
let chute;
let tentativas = 1;


while (chute != numeroSecreto) {
     chute =prompt(`Escolha um número entre 1 e ${numeroMaximo}: `);
   
    if (chute == numeroSecreto) {
       break; 
    } else {    
        if (chute > numeroSecreto) {
            alert(`O numero secreto é menor que ${chute}.`);
        }  else {
            alert(`O numero secreto é maior que ${chute}.`);
        }
      
        tentativas ++;
    }        
}

let palavraTentativas = tentativas > 1 ? 'tentativas' : 'tentativa';
alert(`Parabéns! Você acertou o número secreto ${numeroSecreto} em ${tentativas} ${palavraTentativas}.`);
