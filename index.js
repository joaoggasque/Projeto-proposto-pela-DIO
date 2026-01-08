//Definindo as variáveis 
let nomeHeroi = "João"
let experienciaHeroi = "100"
let nivelHeroi = ""

//estrutura para armazenar a string do nível dependendo da quantidade de XP
if (experienciaHeroi <= 1000){
nivelHeroi = "Ferro"
}else if ((experienciaHeroi <= 1001) && (experienciaHeroi >= 2000)){
nivelHeroi = "Bronze"
}else if ((experienciaHeroi <= 2001) && (experienciaHeroi >= 5000)){
nivelHeroi = "Prata"
}else if ((experienciaHeroi <= 5001) && (experienciaHeroi >= 7000)){
nivelHeroi = "Ouro"
}else if ((experienciaHeroi <= 7001) && (experienciaHeroi >= 8000)){
nivelHeroi = "Platina"
}else if ((experienciaHeroi <= 8001) && (experienciaHeroi >= 9000)){
nivelHeroi = "Ascedente"
}else if ((experienciaHeroi <= 9001) && (experienciaHeroi >= 10000)){
nivelHeroi = "Imortal"
}else{
nivelHeroi = "Radiante"
}



//Apresentando um texto contendo as variáveis armazenadas dinamicamente
if(experienciaHeroi <= 1000){
    console.log("O Herói " + nomeHeroi + " está no nível " + nivelHeroi + " com " + experienciaHeroi + " de XP")
}else if((experienciaHeroi <= 1001) && (experienciaHeroi >= 2000)){
    console.log("O Herói " + nomeHeroi + " está no nível " + nivelHeroi + " com " + experienciaHeroi + " de XP")
}else if((experienciaHeroi <= 2001) && (experienciaHeroi >= 5000)){
    console.log("O Herói " + nomeHeroi + " está no nível " + nivelHeroi + " com " + experienciaHeroi + " de XP")
}else if((experienciaHeroi <= 5001) && (experienciaHeroi >= 7000)){
    console.log("O Herói " + nomeHeroi + " está no nível " + nivelHeroi + " com " + experienciaHeroi + " de XP")
}else if((experienciaHeroi <= 7001) && (experienciaHeroi >= 8000)){
    console.log("O Herói " + nomeHeroi + " está no nível " + nivelHeroi + " com " + experienciaHeroi + " de XP")
}else if((experienciaHeroi <= 8001) && (experienciaHeroi >= 9000)){
    console.log("O Herói " + nomeHeroi + " está no nível " + nivelHeroi + " com " + experienciaHeroi + " de XP")
}else if((experienciaHeroi <= 9001) && (experienciaHeroi >= 10000)){
    console.log("O Herói " + nomeHeroi + " está no nível " + nivelHeroi + " com " + experienciaHeroi + " de XP")
}else{
    console.log("O Herói " + nomeHeroi + " está no nível " + nivelHeroi + " com " + experienciaHeroi + " de XP")
}