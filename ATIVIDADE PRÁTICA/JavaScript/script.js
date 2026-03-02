function gerarTicker() {
    const nomeInput = document.getElementById('nomeUsuario').value.trim();
    const urgencia = document.getElementById('nivelUrgencia').value;
    const resultadoDiv = document.getElementById('resultado');

    // 1. Validação (mínimo 3 letras)
    if (nomeInput.length < 3) {
        alert("Digite um nome com pelo menos 3 caracteres!");
        return;
    }

    // 2. Formatação do Nome (Primeiro e Último)
    const partes = nomeInput.split(" ");
    const primeiro = partes[0];
    const ultimo = partes[partes.length - 1];
    const nomeFinal = partes.length > 1 ? `${primeiro} ${ultimo}` : primeiro;

    // 3. Cálculo da Data (IFs de Urgência)
    let dias = 0;
    if (urgencia === "Alta") {
        dias = 2;
    } else if (urgencia === "Média") {
        dias = 7;
    } else if (urgencia === "Baixa") {
        dias = 10;
    }

    const dataEntrega = new Date();
    dataEntrega.setDate(dataEntrega.getDate() + dias);

    // 4. GERAR O CONTEÚDO E MOSTRAR O FUNDO VERDE
    resultadoDiv.style.display = "block"; // Isso faz o quadro aparecer
    resultadoDiv.innerHTML = `
        <strong style="font-size: 0.8rem; opacity: 0.9;">TICKER GERADO</strong>
        <h3 style="margin: 10px 0; text-transform: uppercase;">${nomeFinal}</h3>
        <p style="margin: 0;">PRAZO FINAL: <strong>${dataEntrega.toLocaleDateString('pt-BR')}</strong></p>
    `;
}