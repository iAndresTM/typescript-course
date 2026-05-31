//Tipos de datos

let age: string = "20";
let agmonths: number = 20;
let isSenior: boolean = false;
let person: object = {};

let fruit: object[] = [{}, { name: "manzana" }];

let response: any = "hola";  //any significa que esta variable puede cambiar de tipo mas adelante
response = 2;
response = true;
response = ["hola", 2];

function saludar(): void{  //cuando el tipo es void significa que no retornara nada
    console.log("Hola a todos");
}

let response2: unknown;  //es mas de lo mismo que any pero mas controlado ya que este no dejara usar metodos ya que puede desconocer el tipo de variable, no deja con metodos porque desconoce el tipo de dato
response2 = true;

// if(response2[2].fill() ){     - esto no lo permitira ya que es desconocido

// }

if(response2 === "adkaskdka"){  //esto si lo permite porque puede que en alguna parte o en un futuro puede que "response2" se vuelva una variable tipo string

}

let response3 = null;
let response4 = undefined;


let response5: number | null = 5;  // esta variable podria ser number para numero o nula 

response5?.toString();

//typeScript permite crear tus propios tipos de datos:
type ResponseTypeService = number | undefined;   //esto con el fin de reutilizar codigo y a la hora de cambiarlo no tengamos que ir a cada linea donde hicimos uso de el 

let response6: ResponseTypeService; 
let response7: ResponseTypeService;
response7?.toString().concat("")

//type ASSERTION

let message: any = "";
(message as string) //este es el casteo

let messageUppercase = (message as string).toUpperCase()

//otra sintaxis para escribirla seria asi:
let messageUppercase2 = <string> message;
messageUppercase2.toUpperCase();

const canvas = document.getElementById("canvas")