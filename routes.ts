const rotas = {
  home: "/",
  perfil: "/perfil",
  login: "/login"
};

type NomeDaRota = keyof typeof rotas;

function navegar (rota : NomeDaRota){
    console.log(rotas[rota])
}
navegar("perfil")