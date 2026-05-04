interface Carro {
  [detalhe: string]: string | number; 
  ano: number;   // ✅ OK! number faz parte de (string | number)
  modelo: string; // ✅ OK! string faz parte de (string | number)
}
let carro : Carro = {
    ano : 2000,
    modelo : "civic",
    cor : "preto"
}
console.log(carro.modelo)
console.log(carro.ano)
console.log(carro.cor)