export interface HttpResponse<T>{
    statusCode : number;
    body?: T;
}
export interface HttpRequest<H, B>{
    url : string;
    method : "post" | "get" | "put" | "delete";
    headers? : H;
    body? : B;
}
function loggingIdentity<Type>(arg: Type[]): Type[] {
  console.log(arg.length);
  return arg;
}
console.log(loggingIdentity)