interface Person{
    firstName : string;
    lastName : string;
}

function Greeter (person : Person){
    return "Hello " + person.firstName + person.lastName
}

const user = {firstName : "Luiz " , lastName: "Filipe"}

console.log(Greeter(user))