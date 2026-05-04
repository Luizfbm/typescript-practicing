interface Box<T>{
    contents : T
}

function box<T>(box : Box <T>, newContent : T){
    box.contents = newContent
    console.log("conteudo dentro da funcao", box.contents)
}
const myBox : Box <number> = {contents : 0} 

box(myBox, 100)
console.log("conteudo dentro da funcao: ", myBox.contents) 