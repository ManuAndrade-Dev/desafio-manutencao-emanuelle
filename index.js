function avisar() {
    alert("Botão clicado!");
}

document.addEventListener('DOMContentLoaded', function () {
    const btn = document.getElementById('meuBotao');
    if (btn) {
        btn.addEventListener('click', avisar);
    }
});