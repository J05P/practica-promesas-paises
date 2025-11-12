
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

//Ejercicio 1
async function mostrarPaisAsync(id) {

    try{
        const pais=await getPais(id)
        console.log(pais,'pais')
        salida.textContent=`El pais buscado es : ${pais}`

    }catch(error){
        console.log(error,"ERROR")
        salida.textContent=error
    }
}

btn.addEventListener("click",()=>{

    try{
        const id=getIdFromButton()
        mostrarPaisAsync(id)
    }catch(error){
        salida.textContent=error.message
    }
})