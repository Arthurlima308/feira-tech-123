// =============================================
// 📋 SISTEMA PRONTO - VOCÊ SÓ MUDA OS DADOS ABAIXO!
// =============================================

// 🎯 AQUI É ONDE VOCÊ COLOCA OS JOGOS QUE QUER MOSTRAR
// Basta mudar os nomes, datas, placares e bandeiras ✅
let jogos = {
    // 🔴 JOGO QUE ESTÁ ACONTECENDO AGORA
    jogoAgora: {
        status: "AO VIVO",        // ou "FINALIZADO"
        data: "23/06/2026",       // data completa
        hora: "19:00",            // horário
        time1: "PANAMÁ",          // time da casa
        bandeira1: "🇵🇦",         // emoji da bandeira
        time2: "CROÁCIA",         // time visitante
        bandeira2: "🇭🇷",         // emoji da bandeira
        placar: "0 - 0",          // placar atual
        local: "Estádio BMO Field - Canadá", // local
        grupo: "L"                // grupo
    },

    // 🟢 AQUI VOCÊ COLOCA OS PRÓXIMOS 5 JOGOS
    proximos: [
        {data:"24/06/2026", hora:"15:00", time1:"INGLATERRA", bandeira1:"🏴", time2:"GANA", bandeira2:"🇬🇭", local:"Gillette - EUA", grupo:"L"},
        {data:"24/06/2026", hora:"18:00", time1:"COLÔMBIA", bandeira1:"🇨🇴", time2:"RD CONGO", bandeira2:"🇨🇩", local:"Guadalajara - México", grupo:"K"},
        {data:"25/06/2026", hora:"16:00", time1:"PORTUGAL", bandeira1:"🇵🇹", time2:"UZBEQUISTÃO", bandeira2:"🇺🇿", local:"Mercedes-Benz - EUA", grupo:"K"},
        {data:"25/06/2026", hora:"19:00", time1:"FRANÇA", bandeira1:"🇫🇷", time2:"IRAQUE", bandeira2:"🇮🇶", local:"SoFi - EUA", grupo:"I"},
        {data:"26/06/2026", hora:"15:00", time1:"ARGENTINA", bandeira1:"🇦🇷", time2:"ÁUSTRIA", bandeira2:"🇦🇹", local:"Hard Rock - EUA", grupo:"J"}
    ]
};

// =============================================
// 🛠️ SISTEMA JÁ FUNCIONANDO - NÃO PRECISA MUDAR NADA AQUI
// =============================================
function atualizarTela() {
    // 👉 Mostra o jogo AO VIVO
    const containerAgora = document.getElementById('jogandoAgora');
    containerAgora.innerHTML = `
        <div class="card-jogo-ao-vivo">
            <div class="ao-vivo-tag">${jogos.jogoAgora.status === "AO VIVO" ? "🔴 AO VIVO" : "✅ FINALIZADO"}</div>
            <div class="jogo-data">📅 ${jogos.jogoAgora.data} | ⏰ ${jogos.jogoAgora.hora}</div>
            <div class="jogo-times">
                <div class="time">${jogos.jogoAgora.bandeira1} <span class="${jogos.jogoAgora.time1.toLowerCase().replace(/ /g, '-')}">${jogos.jogoAgora.time1}</span></div>
                <div class="placar-ao-vivo">${jogos.jogoAgora.placar}</div>
                <div class="time">${jogos.jogoAgora.bandeira2} <span class="${jogos.jogoAgora.time2.toLowerCase().replace(/ /g, '-')}">${jogos.jogoAgora.time2}</span></div>
            </div>
            <div class="jogo-local">📍 ${jogos.jogoAgora.local}</div>
            <div style="font-size:0.8rem; color:#888; margin-top:8px;">Grupo ${jogos.jogoAgora.grupo}</div>
        </div>
    `;

    // 👉 Mostra os próximos 5 jogos
    const containerProximos = document.getElementById('proximosJogos');
    containerProximos.innerHTML = "";
    jogos.proximos.forEach(jogo => {
        const card = document.createElement('div');
        card.className = "card-jogo";
        card.innerHTML = `
            <div class="jogo-data">📅 ${jogo.data} | ⏰ ${jogo.hora}</div>
            <div class="jogo-times">
                <div class="time">${jogo.bandeira1} <span class="${jogo.time1.toLowerCase().replace(/ /g, '-')}">${jogo.time1}</span></div>
                <span>VS</span>
                <div class="time">${jogo.bandeira2} <span class="${jogo.time2.toLowerCase().replace(/ /g, '-')}">${jogo.time2}</span></div>
            </div>
            <div class="jogo-local">📍 ${jogo.local}</div>
            <div style="font-size:0.8rem; color:#888; margin-top:8px;">Grupo ${jogo.grupo}</div>
        `;
        containerProximos.appendChild(card);
    });

    // 👉 Mostra quando foi atualizado
    document.getElementById('atualizando').innerHTML = "✅ Atualizado: " + new Date().toLocaleTimeString('pt-BR');
}

// ⏰ Atualiza automaticamente a cada 10 segundos
setInterval(atualizarTela, 10000);

// 🚀 Carrega tudo quando abrir a página
window.onload = atualizarTela;
