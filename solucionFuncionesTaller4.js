
let operacion = Number(prompt(
    'Digite el número del ejercicio que deseas realizar:\n' +
    '1. Superficie de un Rectangulo.\n' +
    '2. Ingresa Velocidad en Km y Muestra En Mts y Millas.\n' +
    '3. Circunferencia de un Círculo y su cubo\n' +
    '4. Ingrese Nombre - utilizamos funcion isNan-\n' +
    '5. Operaciones básicas(suma, resta, multi, división)\n' +
    '6. Conversor de Temperatura\n' +
    '7. Calcular IMC. \n' +
    '8. Doble Function--- Pedir nombre a usuario e imprimir Bienvenido usuario \n' +
    '9. Precio de Productos e Iva\n' +
    '10. Semanas y Días Restantes del año Viejo.\n' +
    '11. Listado de Compras Mercado\n'
));

if (operacion < 1 || operacion > 11) {
    document.write("Operación no válida. Por favor, ingrese un número entre 1 y 11.");
} else {
    document.write("Operación seleccionada: " + operacion + "<br><br>");
}

switch (operacion) {
    case 1: /* Crea y llama una función que recibe el ancho y el alto de un rectángulo y calcula su superficie. 
    Fórmula: superficie = ancho * alto.*/

        function superficieRectangulo(ancho, alto) {
            return ancho * alto;
        }
        let ancho = parseFloat(prompt("Ingrese el ancho del rectángulo:"));
        let alto = parseFloat(prompt("Ingrese el alto del rectángulo:"));

        let superficie = superficieRectangulo(ancho, alto);

        document.write("La superficie del rectángulo es: <br> \n ancho: \n " + ancho + " x alto: \n " + alto + " = " + superficie);

        break;

    case 2: /* Crea y llama las funciones necesarias para recibir la velocidad en Kilómetros y mostrarlas en metros y millas.*/

        function kmToMeters(km) {
            return km * 1000;
        }
        function kmToMiles(km) {
            return km * 0.621371;
        }
        let velocidadKm = parseFloat(prompt("Ingrese la velocidad en kilómetros por hora (km/h):"));

        let velocidadMeters = kmToMeters(velocidadKm);
        let velocidadMiles = kmToMiles(velocidadKm);
        document.write("La velocidad en metros por hora (m/h) es: " + velocidadMeters.toFixed(2) + " m/h<br>");
        document.write("La velocidad en millas por hora (mi/h) es: " + velocidadMiles.toFixed(2) + " mi/h<br>");
        break;

    case 3:/*por medio de una función calcula la circunferencia de un círculo utilizando la siguiente fórmula: 
        circunferencia= 2*Math.PI*radio. 
        también crea y llama una función que recibe un número y calcula su cubo. 
        Ejemplo: 
        
        function circunferencia (radio){ Return formula; } */

        function circunferencia(radio) {
            return 2 * Math.PI * radio;
        }
        function cubo(numero) {
            return Math.pow(numero, 3);
        }
        let radio = parseFloat(prompt(" Ingrese el radio del círculo:"));
        let numero = parseFloat(prompt(" Ingrese un número para calcular su cubo: "));

        let resultadoCircunferencia = circunferencia(radio);
        let resultadoCubo = cubo(numero);

        document.write(" La circunferencia del círculo con radio " + radio + " es: " + resultadoCircunferencia.toFixed(2) + "<br>");
        document.write(" El cubo del número " + numero + " es: " + resultadoCubo.toFixed(2) + "<br>");
        break;

    case 4:/*Crea una función donde pases como parámetro un nombre y muéstralo en el navegador; 
        Validar que el dato ingresado no sea un número, de ser así se debe decir en pantalla ingrese un nombre válido. 
        (lo puedes hacer con la función isNaN(), investiga cómo funciona)*/

        function mostrarNombre(nombre) {
            if (isNaN(nombre)) {
                document.write("El nombre ingresado es: " + nombre);
            } else {
                document.write("Por favor, ingrese un nombre válido.");
            }
        }

        let nombreIngresado = prompt("Ingrese su nombre:");
        mostrarNombre(nombreIngresado);
        break;

    case 5:/*Muestra todas las operaciones básicas(suma, resta, multi, división), 
    pidiendo al usuario 2 números por medio de una función.*/

        function operacionesBasicas(num1, num2) {
            let suma = num1 + num2;
            let resta = num1 - num2;
            let multiplicacion = num1 * num2;
            let division = num1 / num2;
            document.write("Suma: " + suma + "<br>");
            document.write("Resta: " + resta + "<br>");
            document.write("Multiplicación: " + multiplicacion + "<br>");
            document.write("División: " + division + "<br>");
        }
        let numero1 = parseFloat(prompt("Ingrese el primer número:"));
        let numero2 = parseFloat(prompt("Ingrese el segundo número:"));
        operacionesBasicas(numero1, numero2);
        break;

    case 6: /*Cree un conversor de temperatura, investigando la fórmula para pasar grados de Celsius a Fahrenheit y viceversa, 
    pida al usuario la temperatura a convertir y muestra en pantalla lo siguiente:

● Si la Temperatura es menos 0°C o 32°F : Nos congelamos
● Si la Temperatura es entre de 5°C a 15°C o 33°F a 50°F : Esta haciendo frio
● Si la Temperatura es entre de 16°C a 25°C o 51°F a 77°F : Está templado el dia
● Si la Temperatura es más de 26°C o 78°F : Tiene fiebre o es el apocalipsis.*/

        function celsiusToFahrenheit(celsius) {
            return (celsius * 9 / 5) + 32;
        }

        function fahrenheitToCelsius(fahrenheit) {
            return (fahrenheit - 32) * 5 / 9;
        }
        let temperatura = parseFloat(prompt("Ingrese la temperatura a convertir:"));
        let unidad = prompt("Ingrese la unidad de la temperatura (C para Celsius, F para Fahrenheit):").toUpperCase();
        if (unidad === "C") {
            let fahrenheit = celsiusToFahrenheit(temperatura);
            document.write(temperatura + "°C es igual a " + fahrenheit.toFixed(2) + "°F<br>");
            if (temperatura < 0) {
                document.write("Nos congelamos");
            } else if (temperatura >= 5 && temperatura <= 15) {
                document.write("Está haciendo frío");
            } else if (temperatura >= 16 && temperatura <= 25) {
                document.write("Está templado el día");
            } else {
                document.write("Tiene fiebre o es el apocalipsis");
            }
        } else if (unidad === "F") {
            let celsius = fahrenheitToCelsius(temperatura);
            document.write(temperatura + "°F es igual a " + celsius.toFixed(2) + "°C<br>");
            if (temperatura < 32) {
                document.write("Nos congelamos");
            } else if (temperatura >= 33 && temperatura <= 50) {
                document.write("Está haciendo frío");
            } else if (temperatura >= 51 && temperatura <= 77) {
                document.write("Está templado el día");
            } else {
                document.write("Tiene fiebre o es el apocalipsis");
            }
        } else {
            document.write("Unidad no válida. Por favor, ingrese C para Celsius o F para Fahrenheit.");
        }
        break;

    case 7:/*Calcule el índice de masa muscular de una persona con la siguiente fórmula (IMC=peso/(altura x altura)).
            pidiendo como datos su altura y peso. imprima en pantalla lo siguiente:
    a.
    Si el IMC es por debajo de 18.5 : Bajo peso debe ir al nutricionista
    b.
    Si el IMC es 18.5—24.9 : Normal
    c.
    Si el IMC es 25.0—29.9 : Sobrepeso
    d.
    Si el IMC es 30.0 o más : Obeso debe ir al nutricionista*/

        function calcularIMC(peso, altura) {
            return peso / (altura * altura);
        }

        let peso = parseFloat(prompt("Ingrese su peso en kilogramos:"));
        let altura = parseFloat(prompt("Ingrese su altura en metros:"));

        let imc = calcularIMC(peso, altura);

        document.write("Su índice de masa muscular (IMC) es: " + imc.toFixed(2) + "<br>");

        if (imc < 18.5) {
            document.write("Bajo peso, debe ir al nutricionista.");
        } else if (imc >= 18.5 && imc <= 24.9) {
            document.write("Normal.");
        } else if (imc >= 25.0 && imc <= 29.9) {
            document.write("Sobrepeso.");
        } else {
            document.write("Obeso, debe ir al nutricionista.");
        }

        break;

    case 8:/*Cree una función que pida el nombre del usuario, 
    y por medio de otra función imprima el nombre y un mensaje que diga Bienvenido + nombre.*/

        function pedirNombre() {
            return prompt("Ingrese su nombre:");
        }
        function darBienvenida(nombre) {
            document.write("Bienvenido " + nombre + "!");
        }
        let nombreUsuario = pedirNombre();
        darBienvenida(nombreUsuario);


        break;

    case 9:
        /*Cree una función que pida el precio de N productos y 
        por medio de otra función aumente el iva del 19% y 
        diga al usuario el precio total a pagar los productos que compró y el precio de cada uno.

producto 1 = 3.000
producto 2 = 4.500
producto 3 = 2.500
—---------------------------------
subtotal = 10.000
iva = 1.900
Total A pagar 11.900*/

        // 🧠 Función que pide precios al usuario usando prompt()
        function obtenerPrecios() {
            let cantidad = parseInt(prompt("¿Cuántos productos vas a comprar?"));
            // Pide al usuario cuántos productos va a ingresar

            let precios = []; // Creamos un array vacío para guardar los precios

            for (let i = 0; i < cantidad; i++) {
                let precio = parseFloat(prompt(`Ingresa el precio del producto ${i + 1}:`));
                // Pide el precio de cada producto
                precios.push(precio); // Lo agrega al array
            }

            return precios; // Devuelve el array con todos los precios
        }

        // 🧮 Función que calcula el IVA del 19%
        function calcularIVA(subtotal) {
            return subtotal * 0.19; // Retorna el 19% del subtotal
        }

        // 📦 Función que muestra el resumen en pantalla
        function mostrarResumen(precios) {
            let subtotal = 0; // Inicializamos el subtotal

            document.write("🛒 Precios de los productos: <br>");
            for (let i = 0; i < precios.length; i++) {
                document.write(`Producto ${i + 1}: $${precios[i]}<br>`);
                // Muestra cada producto y su precio
                subtotal += precios[i]; // Suma el precio al subtotal
            }

            let iva = calcularIVA(subtotal); // Calcula el IVA
            let total = subtotal + iva; // Calcula el total a pagar


            document.write(`Subtotal: $${subtotal}<br>`); // Muestra el subtotal
            document.write(`IVA (19%): $${iva}<br>`); // Muestra el IVA
            document.write(`<strong>Total a pagar: $${total}</strong><br>`); // Muestra el total
        }

        // 🚀 Ejecutamos el programa
        let precios = obtenerPrecios(); // Llamamos a la función para pedir precios
        mostrarResumen(precios); // Mostramos el resumen en pantalla

        break;

    case 10: /*Cree una función que pida la fecha actual y 
        por medio de otra función calcule cuántos días y semanas faltan para terminar el año.*/

        // 🗓️ Función que obtiene la fecha actual
        function obtenerFechaActual() {
            return new Date(); // Crea un objeto con la fecha y hora actual
        }

        // 📆 Función que calcula los días y semanas restantes del año
        function calcularTiempoRestante(fechaActual) {
            let finDeAño = new Date(fechaActual.getFullYear(), 11, 31);
            // Creamos una fecha para el 31 de diciembre del mismo año

            let diferenciaMilisegundos = finDeAño - fechaActual;
            // Restamos las fechas → resultado en milisegundos

            let diasRestantes = Math.ceil(diferenciaMilisegundos / (1000 * 60 * 60 * 24));
            // Convertimos milisegundos a días

            let semanasRestantes = Math.floor(diasRestantes / 7);
            // Calculamos semanas completas

            return {
                dias: diasRestantes,
                semanas: semanasRestantes
            };
        }

        // 🖨️ Función que muestra el resultado en pantalla
        function mostrarResultado() {
            let fechaActual = obtenerFechaActual(); // Obtenemos la fecha actual
            let tiempo = calcularTiempoRestante(fechaActual); // Calculamos días y semanas

            document.write(`📅 Fecha actual: ${fechaActual.toDateString()}<br>`);
            document.write(`Faltan <strong>${tiempo.dias}</strong> días para terminar el año.<br>`);
            document.write(`Eso equivale a <strong>${tiempo.semanas}</strong> semanas completas.<br>`);
        }

        // 🚀 Ejecutamos el programa
        mostrarResultado();

    case 11:
        /*Cree un listado de compras, con función que pida el número de productos, nombre y valor del producto por medio de otra función imprima la información digitadas.
        1 - arroz $ 2.500 x 3 = 7.500
        2 - aceite $ 4.500 x 1 = 4.500
        3 - azúcar $ 2000 x 2 = 4.000
        —-----------------------------------
        Total Mercado 16.000*/


        // Función principal que controla el flujo del programa
        function crearListadoDeCompras() {
            let cantidadProductos = parseInt(prompt("¿Cuántos productos vas a ingresar?"));
            let productos = [];

            // Ciclo para capturar cada producto
            for (let i = 0; i < cantidadProductos; i++) {
                let nombre = prompt(`Nombre del producto ${i + 1}:`);
                let precio = parseInt(prompt(`Precio unitario de ${nombre}:`));
                let cantidad = parseInt(prompt(`Cantidad de ${nombre}:`));

                // Guardamos el producto como objeto
                productos.push({
                    nombre: nombre,
                    precio: precio,
                    cantidad: cantidad,
                    total: precio * cantidad
                });
            }

            // Llamamos a la función que imprime el listado
            imprimirListado(productos);
        }

        // Función que imprime el listado y el total general
        function imprimirListado(productos) {
            let totalGeneral = 0;

            document.write(`Listado de Compras:<br>`);
            productos.forEach((producto, index) => {
                document.write(`${index + 1 } - ${producto.nombre} $ ${producto.precio} x ${producto.cantidad} = ${producto.total}<br>`);
                totalGeneral += producto.total;
            });

            document.write(`----------------------------------- <br>`);
            
            document.write(`Total Mercado: $ ${totalGeneral}`);
        }

        // Ejecutamos la función principal
        crearListadoDeCompras();










}





