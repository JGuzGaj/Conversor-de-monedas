const boton = document.getElementById("btnBuscar")
const resultado = document.getElementById("resultado")

let grafico

boton.addEventListener("click", convertirMoneda)

async function convertirMoneda(){

const pesos = document.getElementById("pesos").value
const moneda = document.getElementById("moneda").value

try{

const res = await fetch(`https://mindicador.cl/api/${moneda}`)
const data = await res.json()

const valor = data.serie[0].valor

const conversion = pesos / valor

resultado.innerHTML = `Resultado: ${conversion.toFixed(2)} ${moneda}`

crearGrafico(data.serie.slice(0,10))

}catch(error){

resultado.innerHTML = "Error al obtener los datos"

}

}

function crearGrafico(datos){

const labels = datos.map(item =>
    new Date(item.fecha).toLocaleDateString("es-CL")
)

const valores = datos.map(item => item.valor)

const ctx = document.getElementById("grafico")

if(grafico){
    grafico.destroy()
}

grafico = new Chart(ctx,{

type:"line",

data:{
    labels:labels,
    datasets:[{
        label:"Historial últimos 10 días",
        data:valores,
        borderWidth:2
    }]
}

})

}