interface Animal {
  name: string;
}
 
interface Dog extends Animal {
  breed: string;
}
 
// Error: indexing with a numeric string might get you a completely separate type of Animal!
interface NotOkay {
  [x: string]: Animal;
//'number' index type 'Animal' is not assignable to 'string' index type 'Dog'.
  [x: number]: Dog;
}
const dogNotOk : NotOkay[1] = {name : "hex", breed : "Pincher"}
const animalNotOk : NotOkay["burro"] = {name : "jureg"}

console.log(typeof(dogNotOk))
console.log(typeof(animalNotOk))