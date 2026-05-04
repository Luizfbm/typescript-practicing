interface StringArray {
  [index: number]: string;
}
 
const myArray: StringArray = "test";
const secondItem = myArray[3];
console.log(secondItem)