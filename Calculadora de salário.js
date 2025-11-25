alert('Bem vindo(a) a calculadora de Salário!');

let salB;
let salH;
let salLiq; 
let filhos;
let horas;
let salMin = 788;
let salMax = 1100;
let SalFam1 = 30.50;
let SalFam2 = 18.50;
let SalFam3 = 11.90;
SalFam1Form = SalFam1.toLocaleString("pt-BR", { minimumFractionDigits: 2 })
SalFam2Form = SalFam2.toLocaleString("pt-BR", { minimumFractionDigits: 2 })
SalFam3Form = SalFam3.toLocaleString("pt-BR", { minimumFractionDigits: 2 })

salH = parseFloat(prompt('Qual é o seu salário hora?').replace(',','.'))
horas = parseFloat(prompt('Quantas horas você trabalhou nesse periodo?'))
filhos = parseInt(prompt('Quantos filhos menores de 14 anos você tem?'))
let palavraFilho = filhos > 1? 'filhos' : 'filho'
let palavraHora = horas > 1? 'horas' : 'hora'
salB = salH*horas


if (salB <= salMin) {
        salLiq = salB + (SalFam1*filhos)
        salHFormatado = salH.toLocaleString("pt-BR", { minimumFractionDigits: 2 })
        salBFormatado = salB.toLocaleString("pt-BR", { minimumFractionDigits: 2 })
        salLiqFormatado = salLiq.toLocaleString("pt-BR", { minimumFractionDigits: 2 })
        alert(`Voce tem um salário hora de R$ ${salHFormatado} reais, trabalhou por ${horas} ${palavraHora}, seu salário bruto é de ${salBFormatado} e tem ${filhos} ${palavraFilho} irá receber ${SalFam1Form} por filho e seu salário liquido é de R$ ${salLiqFormatado} reais`)
    } else if (salB > salMin && salB <= salMax) {
        salLiq = salB + (SalFam2*filhos)
        salHFormatado = salH.toLocaleString("pt-BR", { minimumFractionDigits: 2 })
        salBFormatado = salB.toLocaleString("pt-BR", { minimumFractionDigits: 2 })
        salLiqFormatado = salLiq.toLocaleString("pt-BR", { minimumFractionDigits: 2 })
            alert(`Voce tem um salário hora de R$ ${salHFormatado} reais, trabalhou por ${horas} ${palavraHora}, seu salário bruto é de ${salBFormatado} e tem ${filhos} ${palavraFilho} irá receber ${SalFam2Form} por filho e seu salário liquido é de R$ ${salLiqFormatado} reais`)
    } else {
        salLiq = salB + (SalFam3*filhos)
        salHFormatado = salH.toLocaleString("pt-BR", { minimumFractionDigits: 2 })
        salBFormatado = salB.toLocaleString("pt-BR", { minimumFractionDigits: 2 })
        salLiqFormatado = salLiq.toLocaleString("pt-BR", { minimumFractionDigits: 2 })
        alert(`Voce tem um salário hora de R$ ${salHFormatado} reais, trabalhou por ${horas} ${palavraHora}, seu salário bruto é de ${salBFormatado} e tem ${filhos} ${palavraFilho}  irá receber ${SalFam3Form} por filho e seu salário liquido é de R$ ${salLiqFormatado} reais`)
    }

