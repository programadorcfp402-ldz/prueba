async function liquidacion() {

    //Declaración de variables
    let nombre, apellido, dni, antiguedad, sueldoBasico, hsExtras, ausenciasInjust, totalHsExtras, totalDescAusencia, sueldoBrutoProvisonal

    //Declaración de constantes
    const VALOR_HORA_EXTRA = 1500
    const DESCUENTO_DIA = 3200
    const JUBILACION = 0.11
    const OBRA_SOCIAL = 0.03



    //Alerta de bienvenida 
    await Swal.fire({
        theme: "dark",
        title: "LIQUIDACIÓN DE SUELDOS",
        text: "Bienvenido, usuario. Este programa le permitirá liquidar los sueldos de sus empleados",
        icon: "info"
    })




    //Ingreso de datos por parte del usuario
    resultadonombre = await Swal.fire({
        theme: "dark",
        title: "Nombre del empleado",
        text: "ingrese el nombre o los nombres del empleado",
        input: "text",
        inputPlaceholder: "Escribir...",
        confirmButtonText: "Ingresar"
    })

    nombre = resultadonombre.value

    resultadoapellido = await Swal.fire({
        theme: "dark",
        title: "Apellido del empleado",
        text: "ingrese el apellido o los apellidos del empleado",
        input: "text",
        inputPlaceholder: "Escribir...",
        confirmButtonText: "Ingresar"
    })

    apellido = resultadoapellido.value


    resultadodni = await Swal.fire({
        theme: "dark",
        title: "DNI del empleado",
        text: "ingrese el dni del empleado",
        input: "text",
        inputPlaceholder: "Escribir...",
        confirmButtonText: "Ingresar"
    })

    dni = resultadodni.value


    resultadoantiguedad = await Swal.fire({
        theme: "dark",
        title: "Antiguedad del empleado",
        text: "ingrese la antiguedad del empleado (expresada en años)",
        input: "number",
        inputPlaceholder: "Escribir...",
        confirmButtonText: "Ingresar"
    })

    antiguedad = Number(resultadoantiguedad.value)

    resultadosueldoBasico = await Swal.fire({
        theme: "dark",
        title: "Sueldo básico del empleado",
        text: "ingrese el sueldo básico del empleado",
        input: "number",
        inputPlaceholder: "Escribir...",
        confirmButtonText: "Ingresar"
    })



    resultadohsExtras = await Swal.fire({
        theme: "dark",
        title: "Horas extras del emleado",
        text: "ingrese las horas extra trabajadas por el empleado",
        input: "number",
        inputPlaceholder: "Escribir...",
        confirmButtonText: "Ingresar"
    })


    hsExtras = Number(resultadohsExtras.value)



    resultadoausenciasInjust = await Swal.fire({
        theme: "dark",
        title: "Ausencias injustificadas del empleado",
        text: "ingrese las ausencias injustificadas que el empleado tuvo en el mes",
        input: "number",
        inputPlaceholder: "Escribir...",
        confirmButtonText: "Ingresar"
    })

    ausenciasInjust = Number(resultadoausenciasInjust.value)


    //TERMINA EL INGRESO DE DATOS

    //Cálculos necesarios 
    totalHsExtras = hsExtras * VALOR_HORA_EXTRA

    totalDescAusencia = ausenciasInjust * DESCUENTO_DIA

    sueldoBrutoProvisonal = (sueldoBasico + totalHsExtras) - totalDescAusencia

}