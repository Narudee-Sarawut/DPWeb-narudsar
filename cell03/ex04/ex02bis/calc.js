$(document).ready(function () {
    setInterval(function () {
        alert("Please, use me...");
    }, 30000);

    function isPositiveInteger(value) {
        return /^\d+$/.test(value.trim());
    }

    $("#calc-form").on("submit", function (event) {
        event.preventDefault();

        const leftVal = $("#left-input").val();
        const rightVal = $("#right-input").val();
        const op = $("#operator").val();

        if (!isPositiveInteger(leftVal) || !isPositiveInteger(rightVal)) {
            alert("Error :(");
            return;
        }

        const num1 = parseInt(leftVal.trim(), 10);
        const num2 = parseInt(rightVal.trim(), 10);

        if ((op === "/" || op === "%") && num2 === 0) {
            console.log("It's over 9000!");
            alert("It's over 9000!");
            return;
        }

        let result;
        switch (op) {
            case "+":
                result = num1 + num2;
                break;
            case "-":
                result = num1 - num2;
                break;
            case "*":
                result = num1 * num2;
                break;
            case "/":
                result = num1 / num2;
                break;
            case "%":
                result = num1 % num2;
                break;
        }

        console.log(result);
        alert(result);
    });
});
