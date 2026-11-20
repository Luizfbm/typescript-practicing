function pegarPreco<T, K extends keyof T>(obj: T, key: K){
    return (obj[key])
}
const produto = {
  nome: "Notebook",
  preco: 3500,
  estoque: 10
};

const nome = pegarPreco(produto, "preco")
console.log(nome)