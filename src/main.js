
const btn = document.getElementById("userNumber")
const salida=document.getElementById("usuarios")

function getIdFromButton(){
    console.log('------------------------------')
    console.log('LLamada a la funcion GET ID FROM BUTTON')
    console.log('------------------------------')

    const input=prompt("Introduce un numero de usuario")
    const id= Number(input)
    if(Number.isNaN(id)){
        alert("no has introducido un numero")
        return
    }
    return id
}

//Ejercicio 2
function mostrarPaisThen(id){

    getPais(id)
        .then((pais)=>{
            console.log("PROMISE RESOLVE, PASO POR EL THEN")
            console.log(pais,'pais')
            salida.textContent=`El pais busdo es : ${pais}`
        })
        .catch((error)=>{
            console.log("PROMISE REJECT, PASO POR EL CATCH")
            console.log(error,"error")
            salida.textContent=error
        })
}

btn.addEventListener("click",()=>{

    try{
        const id=getIdFromButton()
        mostrarPaisAsync(id)
    }catch(error){
        salida.textContent=error.message
    }
})