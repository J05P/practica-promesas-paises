import { salario } from "../../public/data/info.js";

export function getSalario(id){
     console.log('------------------------------')
        console.log('LLamada a la funcion GET ID FROM BUTTON')
        console.log('------------------------------')
    
        const promesa=new Promise((resolve, reject)=>{
            setTimeout(()=>{
                const empleado=salario.find(e=> e.id=== id)?.salario
    
                if(empleado){
                    resolve(empleado)
                }else{
                    reject(`Empleado con id ${id} no existe`)
                }
            },800)
        })
        return promesa
}