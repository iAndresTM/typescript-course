# Repositorio de estudio sobre TypeScript
En este repositorio se estaran subiendo archivos, ejercicios, temas sobre TypeScript.

# Temas los cuales se han abordado hasta el momento
- Tipos de datos
```TypeScript
// En typeScript se permite que una variable le podamos definir su tipo de dato:
let age: string = 20;
// Esto es con el fin de evitar que en algun momento hagamos uso de esa variable sin saber y no podamos cambiar su tipo
function saludar(): void{  //cuando el tipo es void significa que no retornara nada
    console.log("Hola a todos");
}

let response2: unknown;  //es mas de lo mismo que any pero mas controlado ya que este no dejara usar metodos ya que puede desconocer el tipo de variable, no deja con metodos porque desconoce el tipo de dato
response2 = true;

//typeScript permite crear tus propios tipos de datos:
type ResponseTypeService = number | undefined;   //esto con el fin de reutilizar codigo y a la hora de cambiarlo no tengamos que ir a cada linea donde hicimos uso de el

//lo usamos con:
let response6: ResponseTypeService; 
let response7: ResponseTypeService;
```

- ASSERTION

Una aserción de tipo (o type assertion) en TypeScript es una forma de indicarle al compilador qué tipo de dato tiene una variable

Ejemplos de uso:

1. Sintaxis con as (Recomendada)

````typescript
let valor: unknown = "Hola Mundo";

// TypeScript sabe que es 'unknown', pero le decimos que lo trate como 'string'
let longitud: number = (valor as string).length;
````

2. Sintaxis con <> (Alternativa)

```typescript
let valor: unknown = "Hola Mundo";

let longitud: number = (<string>valor).length;
```

