interface Person{
    name : string;
    age : number
}
interface readOnlyPerson{
    readonly name : string;
    readonly age : number
}

let whiritablePerson : readOnlyPerson = {name : "lz" , age : 20}

console.log(whiritablePerson.name)
console.log(whiritablePerson.age)

