// Relógio

function atualizarRelogio() {
    const agora = new Date();

    document.getElementById("relogio").innerHTML =
        agora.toLocaleString("pt-BR");
}

setInterval(atualizarRelogio, 1000);

// Tema escuro

const temaBtn = document.getElementById("temaBtn");

temaBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    if(document.body.classList.contains("dark")){
        temaBtn.innerHTML = "☀ Tema Claro";
    } else {
        temaBtn.innerHTML = "🌙 Tema Escuro";
    }
});

// Simulação

function calcular(){

    let irrigacao =
        document.getElementById("irrigacao").value;

    let energia =
        document.getElementById("energiaTipo").value;

    let manejo =
        document.getElementById("manejo").value;

    let sustentabilidade = 50;

    if(irrigacao === "media")
        sustentabilidade += 15;

    if(irrigacao === "baixa")
        sustentabilidade += 10;

    if(energia === "solar")
        sustentabilidade += 20;

    if(manejo === "sustentavel")
        sustentabilidade += 20;

    document.getElementById("sustentabilidade")
        .innerHTML = sustentabilidade;

    document.getElementById("agua")
        .innerHTML = Math.floor(Math.random()*40+50)+"%";

    document.getElementById("producao")
        .innerHTML = Math.floor(Math.random()*2000+3500)+" t";

    let umidade =
        Math.floor(Math.random()*100);

    document.getElementById("umidadeTexto")
        .innerHTML = umidade + "%";

    document.getElementById("umidadeBar")
        .style.width = umidade + "%";
}

// Eventos aleatórios

function gerarCenario(){

    const eventos = [

        "🌧 Chuva forte aumentou a reserva hídrica.",

        "☀ Seca prolongada exige economia de água.",

        "🌳 Recuperação de mata ciliar melhorou o ambiente.",

        "🔋 Instalação de novos painéis solares.",

        "🐞 Surgimento de pragas na lavoura.",

        "🚜 Tecnologia de precisão aumentou a produção."
    ];

    let sorteio =
        eventos[Math.floor(Math.random()*eventos.length)];

    document.getElementById("evento").innerHTML =
        sorteio;
}

atualizarRelogio();