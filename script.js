
function sort1() {
    const n1 = parseFloat(document.getElementById("num1").value);
    const n2 = parseFloat(document.getElementById("num2").value);
    const n3 = parseFloat(document.getElementById("num3").value);
    const order = document.getElementById("select").value;

    let numbers = [n1, n2, n3];

    if (order === "asc") {
        numbers.sort((a, b) => a - b);
    } else {
        numbers.sort((a, b) => b - a);
    }
    document.getElementById("display").innerHTML = numbers
}