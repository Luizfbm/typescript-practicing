interface Person{
    name : string
    age : number 
}
interface ReadyOnlyPerson{
    readonly name : string;
    readonly : number
}
let personReaded : Person = {
    name : "Lz",
    age : 20
}
let readyPerson : ReadyOnlyPerson = personReaded

console.log(readyPerson)
readyPerson.age++
console.log(readyPerson)