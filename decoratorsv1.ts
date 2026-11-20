// function log(prefix: string){
//     return (target: any) =>{
//         console.log(prefix, target)
//     }
// }

// @log('print')
// class Exemple{}

// export default {}

function setAPIVersion(apiVersion : string){
    return (constructor: any)=>{
        return class extends constructor{
            version = apiVersion 
        }
    }
}
@setAPIVersion("1.0.0")
class API{

}

const api1 = new API
console.log(api1)
export default {}