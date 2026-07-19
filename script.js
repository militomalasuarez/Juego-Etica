/*=====================================================
        JUEGO LICENCIAS CREATIVE COMMONS
        SCRIPT NUEVO SIN PUNTUACIÓN
=====================================================*/


/*=====================================================
                CASOS DEL JUEGO
=====================================================*/

const casos = [

    {
        titulo: "Caso 1",

        descripcion:
        "María utiliza una fotografía en su blog, menciona al autor y permite que otras personas puedan modificarla.",

        opciones:[
            "CC BY",
            "CC BY-SA",
            "CC BY-NC",
            "CC BY-ND"
        ],

        correcta:0
    },


    {
        titulo:"Caso 2",

        descripcion:
        "Carlos comparte un libro digital, pero exige que cualquier modificación mantenga la misma licencia.",

        opciones:[
            "CC BY-SA",
            "CC BY-ND",
            "CC BY",
            "CC BY-NC"
        ],

        correcta:0
    },


    {
        titulo:"Caso 3",

        descripcion:
        "Una empresa quiere utilizar una imagen únicamente para fines no comerciales.",

        opciones:[
            "CC BY-NC",
            "CC BY",
            "CC BY-SA",
            "CC BY-ND"
        ],

        correcta:0
    },


    {
        titulo:"Caso 4",

        descripcion:
        "Pedro comparte un documento permitiendo copiarlo, pero no permite realizar modificaciones.",

        opciones:[
            "CC BY-ND",
            "CC BY-SA",
            "CC BY",
            "CC BY-NC"
        ],

        correcta:0
    }

];



/*=====================================================
                VARIABLES
=====================================================*/

let sobreActual = null;

let respuestaSeleccionada = null;

let sobresCompletados = [];



/*=====================================================
                ELEMENTOS HTML
=====================================================*/

const sobres = document.querySelectorAll(".envelope");

const card = document.getElementById("card");

const caseTitle = document.getElementById("caseTitle");

const caseText = document.getElementById("caseText");

const answers = document.getElementById("answers");

const checkButton = document.getElementById("checkButton");

const correctButton = document.getElementById("correctButton");

const balloon = document.getElementById("balloon");

const balloonTitle = document.getElementById("balloonTitle");

const correctAnswer = document.getElementById("correctAnswer");

const backButton = document.getElementById("backButton");

const progressFill = document.getElementById("progressFill");

const progressNumber = document.getElementById("progressNumber");

const finishScreen = document.getElementById("finishScreen");

const restart = document.getElementById("restart");



/*=====================================================
                EVENTOS DE SOBRES
=====================================================*/

sobres.forEach((sobre,index)=>{


    sobre.addEventListener("click",()=>{


        if(sobresCompletados.includes(index)){

            return;

        }


        abrirCaso(index);


    });


});



/*=====================================================
                ABRIR CASO
=====================================================*/

function abrirCaso(indice){


    sobreActual = indice;

    respuestaSeleccionada = null;


    const caso = casos[indice];


    caseTitle.textContent = caso.titulo;


    caseText.textContent = caso.descripcion;


    answers.innerHTML = "";


    correctButton.classList.add("hidden");



    caso.opciones.forEach((opcion, posicion)=>{


        const boton = document.createElement("button");


        boton.textContent = opcion;


        boton.classList.add("option");



        boton.addEventListener("click",()=>{


            respuestaSeleccionada = posicion;



            document
            .querySelectorAll(".option")
            .forEach(op=>{


                op.classList.remove("selected");


            });



            boton.classList.add("selected");


        });



        answers.appendChild(boton);



    });



    card.classList.remove("hidden");


}
/*=====================================================
        COMPROBAR RESPUESTA
=====================================================*/

checkButton.addEventListener("click",()=>{


    if(respuestaSeleccionada === null){


        alert("Selecciona una respuesta antes de continuar.");

        return;


    }



    const caso = casos[sobreActual];


if(respuestaSeleccionada===caso.correcta){

    checkButton.classList.add("hidden");

    correctButton.classList.remove("hidden");

    correctAnswer.textContent = caso.opciones[caso.correcta];

}else{

    mostrarMensajeIncorrecto();
function mostrarMensajeIncorrecto(){

    const mensaje = document.createElement("div");

    mensaje.className="error-message";

    mensaje.textContent="❌ Respuesta incorrecta. Intenta nuevamente.";

    document.body.appendChild(mensaje);


    setTimeout(()=>{

        mensaje.remove();

    },2000);

}
}


});






/*=====================================================
        BOTÓN RESPUESTA CORRECTA
=====================================================*/

correctButton.addEventListener("click",()=>{


    mostrarGlobo();


});



/*=====================================================
        MOSTRAR GLOBO
=====================================================*/

function mostrarGlobo(){



    balloon.classList.remove("hidden");



    balloonTitle.textContent="🎈 ¡Respuesta Correcta!";



    explosionConfeti();

};

/*=====================================================
        CONFETI
=====================================================*/

function explosionConfeti(){



    const contenedor =
    document.getElementById("confetti");



    for(let i=0;i<80;i++){



        const pieza =
        document.createElement("span");



        pieza.className="confetti";



        pieza.style.left =
        Math.random()*100+"vw";



        pieza.style.animationDuration =
        (Math.random()*2+2)+"s";



        pieza.style.background =
        obtenerColor();



        contenedor.appendChild(pieza);



        setTimeout(()=>{


            pieza.remove();


        },4000);



    }



}



function obtenerColor(){


    const colores=[

        "#ff4d94",
        "#8E2DE2",
        "#FFD166",
        "#06D6A0",
        "#118AB2"

    ];



    return colores[
        Math.floor(Math.random()*colores.length)
    ];

}
/*=====================================================
        BOTÓN REGRESAR
=====================================================*/

backButton.addEventListener("click",()=>{

    balloon.classList.add("hidden");

    document.getElementById("confetti").innerHTML="";

    completarSobre();

});



/*=====================================================
        COMPLETAR SOBRE
=====================================================*/

function completarSobre(){



    if(sobreActual === null){

        return;

    }



    // Guardar sobre completado

    sobresCompletados.push(sobreActual);



    // Ocultar sobre

    sobres[sobreActual].classList.add("completed");



    // Ocultar tarjeta

    card.classList.add("hidden");



    // Reiniciar botones

    checkButton.classList.remove("hidden");

    correctButton.classList.add("hidden");



    actualizarProgreso();



    sobreActual = null;



    respuestaSeleccionada = null;



    // Verificar si terminó el juego

    if(sobresCompletados.length === casos.length){


        setTimeout(()=>{


            mostrarFinal();


        },500);


    }



}



/*=====================================================
        ACTUALIZAR PROGRESO
=====================================================*/

function actualizarProgreso(){



    const cantidad =
    sobresCompletados.length;



    const porcentaje =
    (cantidad / casos.length) * 100;



    progressFill.style.width =
    porcentaje+"%";



    progressNumber.textContent =
    cantidad+" / "+casos.length;



}



/*=====================================================
        MOSTRAR PANTALLA FINAL
=====================================================*/

function mostrarFinal(){


    finishScreen.classList.remove("hidden");


}



/*=====================================================
        REINICIAR JUEGO
=====================================================*/

restart.addEventListener("click",()=>{


    sobresCompletados=[];


    sobreActual=null;


    respuestaSeleccionada=null;



    finishScreen.classList.add("hidden");


    card.classList.add("hidden");


    balloon.classList.add("hidden");



    sobres.forEach(sobre=>{


        sobre.classList.remove("completed");


    });



    actualizarProgreso();



});



/*=====================================================
        ANIMACIÓN DE SOBRES
=====================================================*/

sobres.forEach(sobre=>{


    sobre.addEventListener("mouseenter",()=>{


        if(!sobre.classList.contains("completed")){


            sobre.classList.add("opening");


        }


    });



    sobre.addEventListener("mouseleave",()=>{


        sobre.classList.remove("opening");


    });



});