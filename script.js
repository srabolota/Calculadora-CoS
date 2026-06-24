function copiarValor(idDoElemento) {
    // 1. Encontra o texto exato do valor na tela
    const textoDoValor = document.getElementById(idDoElemento).innerText;
    
    // 2. Manda o sistema copiar apenas esse texto
    navigator.clipboard.writeText(textoDoValor);
    
    // 3. Mostra um aviso rápido confirmando a cópia
    alert("Valor copiado com sucesso!");
}