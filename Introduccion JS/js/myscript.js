// alert("HOLA QUE ASE");
/*
var table = "Normal Table";
let chair = "One chair";
console.log(table);
console.log(chair);

//Declaracion de variables primitivas y objetos
let testBoolean = false;
console.log(testBoolean);

let testNumber = 10;
console.log(testNumber);

let testString = 'text';
console.log(testString);

let testBooleanObject = new Boolean (true);
console.log(testBooleanObject);

let testStringObject = new String ('jejeje');
console.log(testStringObject);


Concatenación de variables
let name = 'Jud';
let surname = 'Rod';
let question = 'Como estas '+name+' '+surname+'?';
console.log(question);

//Concateno
let name = 'Jud';
let surname = 'Rod';
let age = 29;
let question = `Cuantos años tiene ${name} ${surname}?`;
let answer = 'Ella tiene '+age+' años';
console.log(question);
console.log(answer);

// Array definition

var first_array = [];
var second_array = new Array(1);
var third_array = new Array(3,5,6,8);
var fourth_array = new Array(3,5,"Sevilla", "La Algaba", true, third_array);

console.log(third_array[1]);
console.log(fourth_array[5][2]);

fourth_array.push(fourth_array[6]);

console.log(fourth_array.length);

for(let i=0;i<fourth_array.length;i++){
    console.log("El valor de i es:" + i);
    console.log(fourth_array[i]);
}

let today = new Date();

console.log(today);
*/
// myFirstFunction() se ejecuta al hacer click en el boton

function myFirstFunction(nombre, apellidos) {
    console.log("Tu nombre es: " +nombre+ " y tu apellido es: " +apellidos)
}

function myFirstFunction_ok() {
    console.log("Thank you for your click")
}

// myFirstFunction_mouse_over() se ejecuta al pasar el raton por encima del boton

function myFirstFunction_mouse_over() {
    console.log("Thank you for your interest")
}

function validarCorreo(correo){
    var regex= /^\S+@\S+\.\S+$/;
    if(correo.match(regex)){
        return true;
    }else{
        return false;
    }
    }

$("#btn").addEventListener("click",function(){

    //Limpiamos span
    $("#error_mail").setAttribute("style", "display:none");

    /*
    var input = document.createElement("input");
    input.setAttribute("type", "email");
    input.setAttribute("placeholder", "Pon tu email");
    input.setAttribute("name", "tuemail");
    $("#tablero").appendChild(input);
    */

    var correo = $("#email").value

    if(correo.length > 0){
        if (validarCorreo(correo)){
            console.log("Thank you for you click (from JS). " + correo);
        }else{
            $("#error_mail").setAttribute("style", "display:inherit");
        }
    }else{
        $("#error_mail").setAttribute("style", "display:inherit");
    }
});


function $(elemento){
    return document.querySelector(elemento);
}
