"use strict";
//Tipos de datos
let age = "20";
let agmonths = 20;
let isSenior = false;
let person = {};
let fruit = [{}, { name: "manzana" }];
let response = "hola"; //any significa que esta variable puede cambiar de tipo mas adelante
response = 2;
response = true;
response = ["hola", 2];
function saludar() {
    console.log("Hola a todos");
}
let response2; //es mas de lo mismo que any pero mas controlado ya que este no dejara usar metodos ya que puede desconocer el tipo de variable, no deja con metodos porque desconoce el tipo de dato
response2 = true;
// if(response2[2].fill() ){     - esto no lo permitira ya que es desconocido
// }
if (response2 === "adkaskdka") { //esto si lo permite porque puede que en alguna parte o en un futuro puede que "response2" se vuelva una variable tipo string
}
let response3 = null;
let response4 = undefined;
let response5 = 5; // esta variable podria ser number para numero o nula 
response5?.toString();
let response6;
let response7;
response7?.toString().concat("");
