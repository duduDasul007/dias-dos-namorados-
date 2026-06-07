// ==================== CONTADOR DETALHADO ====================
function calculateTimeTogether() {
    const startDate = new Date('2025-05-16T00:00:00');
    const now = new Date();

    let years = now.getFullYear() - startDate.getFullYear();
    let months = now.getMonth() - startDate.getMonth();
    let days = now.getDate() - startDate.getDate();

    if (months < 0 || (months === 0 && days < 0)) {
        years--;
        months += 12;
    }
    if (days < 0) {
        const lastMonth = new Date(now.getFullYear(), now.getMonth(), 0);
        days += lastMonth.getDate();
        months--;
    }

    const diffTime = now - startDate;
    const totalDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    const weeks = Math.floor(totalDays / 7);
    const remainingDays = totalDays % 7;

    const hours = Math.floor((diffTime % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diffTime % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diffTime % (1000 * 60)) / 1000);

    const counterHTML = `
        <div class="time-together">
            <div class="time-unit"><span class="number">${years}</span><span class="label">anos</span></div>
            <div class="time-unit"><span class="number">${months}</span><span class="label">meses</span></div>
            <div class="time-unit"><span class="number">${weeks}</span><span class="label">semanas</span></div>
            <div class="time-unit"><span class="number">${remainingDays}</span><span class="label">dias</span></div>
            <div class="time-unit"><span class="number">${hours}</span><span class="label">horas</span></div>
            <div class="time-unit"><span class="number">${minutes}</span><span class="label">min</span></div>
            <div class="time-unit"><span class="number">${seconds}</span><span class="label">seg</span></div>
        </div>
    `;

    const counterElement = document.getElementById('counter');
    if (counterElement) counterElement.innerHTML = counterHTML;
}

// ==================== MÚSICA ====================
let isPlaying = false;
const audio = document.getElementById('ourSong');
const musicBtn = document.getElementById('musicBtn');

function playMusic() {
    if (audio.paused) {
        audio.play().then(() => {
            isPlaying = true;
            musicBtn.textContent = "⏸️ Pausar Música";
        }).catch(() => {
            alert("Não foi possível tocar a música.");
        });
    } else {
        audio.pause();
        isPlaying = false;
        musicBtn.textContent = "🎵 Ouvir nossa música";
    }
}

// ==================== Corações ====================
function createHeart() {
    const heart = document.createElement('div');
    heart.classList.add('heart');
    heart.textContent = ['❤️','💖','💗','💕'][Math.floor(Math.random()*4)];
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.fontSize = (Math.random() * 30 + 25) + 'px';
    heart.style.opacity = Math.random() * 0.7 + 0.5;
    document.querySelector('.hearts').appendChild(heart);

    setTimeout(() => heart.remove(), 13000);
}

// ==================== Razões ====================
const reasons = [
    "Seu sorriso ilumina todos os meus dias",
    "O jeito carinhoso que você me trata",
    "Nosso primeiro beijo em 16 de maio de 2025",
    "Você ser minha paz no meio do caos",
    "A sintonia absurda que temos",
    "Como você me faz rir tanto",
    "Seu olhar quando está comigo",
    "Você me fazer sentir amado de verdade",
    "Nossas conversas que nunca acabam",
    "O fato de você ser minha pessoa favorita no mundo",
    "Como você me apoia em tudo",
    "Porque com você tudo fica mais bonito"
];

function showRandomReason() {
    const display = document.getElementById('reason-display');
    if (display) {
        const random = reasons[Math.floor(Math.random() * reasons.length)];
        display.innerHTML = `<strong>"${random}"</strong>`;
    }
}

// ==================== TIMELINE ====================
function loadTimeline() {
    const timelineHTML = `
        <div class="timeline-item">
            <div class="date">16 de Maio 2025</div>
            <div class="content">
                <h3>Nosso Primeiro Beijo ❤️</h3>
                <p>Tudo começou neste dia. Nosso primeiro beijo, nosso primeiro contato... e o início de uma história linda.</p>
            </div>
        </div>

        <div class="timeline-item">
            <div class="date">23 de Junho 2025</div>
            <div class="content">
                <h3>Descobri o que era amar de verdade</h3>
                <p>Meu coração mudou completamente. Pela primeira vez na vida, eu realmente entendi o significado de amar.</p>
            </div>
        </div>

        <div class="timeline-item">
            <div class="date">Junho/Julho 2025</div>
            <div class="content">
                <h3>Nossa Primeira Festinha Junina</h3>
                <p>Vivemos momentos incríveis juntos no COC e no Med01. Muitos carinhos, beijinhos e risadas enquanto ainda estudávamos juntos.</p>
            </div>
        </div>

        <div class="timeline-item">
            <div class="date">24 de Agosto 2025</div>
            <div class="content">
                <h3>Pedido de Namoro ❤️</h3>
                <p>Na tarde daquele domingo, no lago, eu te pedi em namoro. E você aceitou! O melhor "sim" da minha vida.</p>
            </div>
        </div>

        <div class="timeline-item">
            <div class="date">4 de Outubro 2025</div>
            <div class="content">
                <h3>Pedido de Namoro Oficial aos Seus Pais</h3>
                <p>Fui à sua casa pedir sua mão aos seus pais. Estava nervoso, mas valeu muito a pena. Hoje tenho o carinho dos meus sogros.</p>
            </div>
        </div>

        <div class="timeline-item">
            <div class="date">14 de Novembro 2025</div>
            <div class="content">
                <h3>Você conheceu minha família</h3>
                <p>Ensaiamos pra dançar juntos e você veio aqui conhecer minha família. Dia muito especial.</p>
            </div>
        </div>

        <div class="timeline-item">
            <div class="date">5 de Dezembro 2025</div>
            <div class="content">
                <h3>Seu Aniversário de 18 anos 🎉</h3>
                <p>Um dia inesquecível. Dancei com você e celebrei ao lado da minha namorada maravilhosa.</p>
            </div>
        </div>

        <div class="timeline-item">
            <div class="date">Fevereiro 2026</div>
            <div class="content">
                <h3>6 Meses de Namoro</h3>
                <p>Completamos 6 meses cheios de felicidade, superações e muito amor.</p>
            </div>
        </div>

        <div class="timeline-item">
            <div class="date">Abril 2026</div>
            <div class="content">
                <h3>8 Meses + Meu Aniversário</h3>
                <p>Você veio comemorar meu aniversário. Foi um mês muito feliz para nós.</p>
            </div>
        </div>

        <div class="timeline-item">
            <div class="date">Hoje - Dia dos Namorados 2026</div>
            <div class="content">
                <h3>9 Meses e uma Declaração</h3>
                <p>Hoje, Dia dos Namorados, estamos aqui juntos. Quero te declarar todo o meu amor. Obrigado por fazer parte do meu mundo.</p>
            </div>
        </div>
    `;

    const timeline = document.getElementById('timeline');
    if (timeline) timeline.innerHTML = timelineHTML;
}

// ==================== Inicialização ====================
document.addEventListener('DOMContentLoaded', () => {
    calculateTimeTogether();
    setInterval(calculateTimeTogether, 1000);

    setInterval(createHeart, 450);
    showRandomReason();
    loadTimeline();
});