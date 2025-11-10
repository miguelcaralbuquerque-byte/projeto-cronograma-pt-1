const verCronograma = document.getElementById("verCronograma");
const cronograma = document.getElementById("cronograma");
const fechar = document.getElementById("fecharCronograma");
const abrirVendas = document.getElementById("abrirVendas");
const vendas = document.getElementById("vendas");
const fecharVendas = document.getElementById("fecharVendas");

verCronograma.addEventListener("click", () => {
    cronograma.style.display = "block";
    document.body.style.overflow = "hidden";
});

fechar.addEventListener("click", () => {
    cronograma.style.display = "none";
    document.body.style.overflow = "auto";
});

abrirVendas.addEventListener("click", () => {
    vendas.style.display = "block";
    cronograma.style.display = "none";
});

fecharVendas.addEventListener("click", () => {
    vendas.style.display = "none";
    cronograma.style.display = "block";
});