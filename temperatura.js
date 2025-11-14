function convertir() {


    let entrada = document.getElementById("tempInput").value;
    let temperaturaCelsius = Number(entrada);

    if (isNaN(temperaturaCelsius) || entrada.trim() === "") {
        document.getElementById("kelvin").textContent = "Error: Debes ingresar un numero valido.";
        document.getElementById("fahrenheit").textContent = "";
        return;
    }

    let kelvin = temperaturaCelsius + 273.15;
    let fahrenheit = (temperaturaCelsius * 9/5) + 32;

    document.getElementById("kelvin").textContent = "Grados Kelvin: " + kelvin;
    document.getElementById("fahrenheit").textContent = "Grados Fahrenheit: " + fahrenheit;
}
