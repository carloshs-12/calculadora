function soma() {
    const n1 = parseFloat(document.getElementById("num1").value);
    const n2 = parseFloat(document.getElementById("num2").value);
    const resultado = n1+n2;
    document.getElementById("resultado").innerText = resultado;
}
function subt() {
    const n1 = parseFloat(document.getElementById("num1").value);
    const n2 = parseFloat(document.getElementById("num2").value);
    const resultado = n1-n2;
    document.getElementById("resultado").innerText = resultado;
}
function div() {
    const n1 = parseFloat(document.getElementById("num1").value);
    const n2 = parseFloat(document.getElementById("num2").value);
    const resultado = n1/n2;
    document.getElementById("resultado").innerText = resultado;
}
function multi() {
    const n1 = parseFloat(document.getElementById("num1").value);
    const n2 = parseFloat(document.getElementById("num2").value);
    const resultado = n1*n2;
    document.getElementById("resultado").innerText = resultado;
}