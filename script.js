function convertTemp() {

    // Get value from input
    let temp = document.getElementById("tempInput").value;

    // Check if input is a number
    if (temp === "" || isNaN(temp)) {
        document.getElementById("result").innerText = "Please enter a valid number";
        return;
    }

    temp = Number(temp);

    // Get selected unit
    let unit = document.getElementById("unit").value;
    let result;

    if (unit === "celsius") {
        // Celsius to Fahrenheit
        result = (temp * 9/5) + 32;
        document.getElementById("result").innerText =
            temp + " °C = " + result.toFixed(2) + " °F";
    } else {
        // Fahrenheit to Celsius
        result = (temp - 32) * 5/9;
        document.getElementById("result").innerText =
            temp + " °F = " + result.toFixed(2) + " °C";
    }
}

