
console.log("========================================");
console.log("  CALCULADORA DE PARTIDAS RANKEADAS");
console.log("========================================\n");

function rank(v, d) {
    return v - d;
}
function obterNivel(n) {
    
    if(n <= 10)
        return "Ferro";
    if(n <= 20)
        return "Bronze";
    if(n <= 50)
        return "Prata";
    if(n <= 80)
        return "Ouro";
    if(n <= 90)
        return "Diamante";
    if(n <= 100)
        return "Lendário";
    return "Imortal";
}


let saldo = 0;

for(let vitoria = 3; vitoria < 110; vitoria += 10) {
    saldo = rank(vitoria, 2);
    
    console.log(`O Herói tem de saldo ${saldo} e está no nível ${obterNivel(saldo)}`);
} 