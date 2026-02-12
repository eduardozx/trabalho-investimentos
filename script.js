// Dados das criptomoedas
const cryptoData = [
    {
        id: 1,
        name: 'Bitcoin',
        symbol: 'BTC',
        icon: '₿',
        price: '$92.500',
        description: 'A moeda digital original e mais estabelecida. Funciona como ouro digital e reserva de valor.',
        category: 'high',
        tags: ['Original', 'Maior Capitalização', 'Segura'],
        technicalData: 'Blockchain PoW',
        yearFounded: 2009
    },
    {
        id: 2,
        name: 'Ethereum',
        symbol: 'ETH',
        icon: '◆',
        price: '$2.800',
        description: 'Plataforma de contratos inteligentes. Permite criar aplicações descentralizadas (dApps).',
        category: 'high',
        tags: ['Smart Contracts', 'DeFi', 'NFTs'],
        technicalData: 'Blockchain PoS',
        yearFounded: 2015
    },
    {
        id: 3,
        name: 'Binance Coin',
        symbol: 'BNB',
        icon: '🔶',
        price: '$620',
        description: 'Token da exchange Binance. Oferece benefícios dentro do ecossistema Binance.',
        category: 'high',
        tags: ['Exchange', 'Utility', 'Staking'],
        technicalData: 'BEP-20 Token',
        yearFounded: 2017
    },
    {
        id: 4,
        name: 'Cardano',
        symbol: 'ADA',
        icon: '₳',
        price: '$1.20',
        description: 'Blockchain com foco em sustentabilidade e escalabilidade. Pesquisa acadêmica avançada.',
        category: 'high',
        tags: ['PoS', 'Sustentável', 'Academia'],
        technicalData: 'Blockchain PoS Ouroboros',
        yearFounded: 2015
    },
    {
        id: 5,
        name: 'Solana',
        symbol: 'SOL',
        icon: '◎',
        price: '$190',
        description: 'Blockchain de alta velocidade. Excelente para aplicações que precisam de transações rápidas.',
        category: 'emerging',
        tags: ['Alta Velocidade', 'DeFi', 'NFTs'],
        technicalData: 'Blockchain PoH',
        yearFounded: 2020
    },
    {
        id: 6,
        name: 'XRP (Ripple)',
        symbol: 'XRP',
        icon: '✕',
        price: '$2.15',
        description: 'Focado em pagamentos internacionais rápidos. Usado por instituições financeiras.',
        category: 'stable',
        tags: ['Pagamentos', 'Remessas', 'Institucional'],
        technicalData: 'Blockchain Proprietário',
        yearFounded: 2012
    },
    {
        id: 7,
        name: 'Polkadot',
        symbol: 'DOT',
        icon: '●',
        price: '$28',
        description: 'Rede multi-blockchain. Conecta diferentes blockchains em um único ecossistema.',
        category: 'emerging',
        tags: ['Interoperabilidade', 'Inovação', 'Escalabilidade'],
        technicalData: 'Blockchain PoS Multi-Chain',
        yearFounded: 2020
    },
    {
        id: 8,
        name: 'Dogecoin',
        symbol: 'DOGE',
        icon: '🐕',
        price: '$0.38',
        description: 'Moeda meme com comunidade forte. Funciona como Bitcoin mas com transações mais rápidas.',
        category: 'emerging',
        tags: ['Meme', 'Comunidade', 'Rápido'],
        technicalData: 'Blockchain PoW',
        yearFounded: 2013
    },
    {
        id: 9,
        name: 'Litecoin',
        symbol: 'LTC',
        icon: '◇',
        price: '$152',
        description: 'A prata do Bitcoin. Transações mais rápidas e taxas mais baixas que Bitcoin.',
        category: 'stable',
        tags: ['Pagamentos', 'Rápido', 'Antigo'],
        technicalData: 'Blockchain PoW Scrypt',
        yearFounded: 2011
    },
    {
        id: 10,
        name: 'Chainlink',
        symbol: 'LINK',
        icon: '🔗',
        price: '$28.50',
        description: 'Oracle descentralizado. Conecta smart contracts com dados do mundo real.',
        category: 'emerging',
        tags: ['Oracles', 'DeFi', 'Infraestrutura'],
        technicalData: 'Token ERC-20',
        yearFounded: 2017
    },
    {
        id: 11,
        name: 'Monero',
        symbol: 'XMR',
        icon: '₰',
        price: '$185',
        description: 'Criptomoeda focada em privacidade. Transações são privadas por padrão.',
        category: 'emerging',
        tags: ['Privacidade', 'Anonimato', 'Segurança'],
        technicalData: 'Blockchain PoW CryptoNight',
        yearFounded: 2014
    },
    {
        id: 12,
        name: 'Cosmos',
        symbol: 'ATOM',
        icon: '⚛',
        price: '$12.50',
        description: 'Ecossistema de blockchains interconectadas. Cria uma rede de cadeias independentes.',
        category: 'emerging',
        tags: ['Interoperabilidade', 'Ecossistema', 'Escalabilidade'],
        technicalData: 'Blockchain PoS Tendermint',
        yearFounded: 2016
    }
];

// Renderizar criptomoedas
function renderCryptos(filter = 'all') {
    const cryptoGrid = document.getElementById('cryptoGrid');
    cryptoGrid.innerHTML = '';

    const filtered = filter === 'all' 
        ? cryptoData 
        : cryptoData.filter(crypto => crypto.category === filter);

    filtered.forEach(crypto => {
        const card = document.createElement('div');
        card.className = 'crypto-card';
        card.innerHTML = `
            <div class="crypto-header">
                <div class="crypto-icon">${crypto.icon}</div>
                <div class="crypto-info">
                    <h3>${crypto.name}</h3>
                    <span class="crypto-symbol">${crypto.symbol}</span>
                </div>
            </div>
            <div class="crypto-price">${crypto.price}</div>
            <p class="crypto-description">${crypto.description}</p>
            <div class="crypto-tags">
                ${crypto.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
            </div>
        `;
        cryptoGrid.appendChild(card);
    });
}

// Filtrar criptomoedas
function filterCryptos(category) {
    const buttons = document.querySelectorAll('.filter-btn');
    buttons.forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
    renderCryptos(category);
}

// Lidar com envio do formulário
function handleSubmit(event) {
    event.preventDefault();

    const formMessage = document.getElementById('formMessage');
    const form = event.target;

    // Simular envio
    formMessage.classList.remove('success');
    formMessage.textContent = 'Enviando...';
    formMessage.style.display = 'block';

    setTimeout(() => {
        formMessage.textContent = '✅ Mensagem enviada com sucesso! Entraremos em contato em breve.';
        formMessage.classList.add('success');
        form.reset();

        setTimeout(() => {
            formMessage.style.display = 'none';
        }, 5000);
    }, 1500);
}

// Animar números
function animateValue(element, start, end, duration) {
    let startTimestamp = null;
    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        const value = Math.floor(progress * (end - start) + start);
        element.textContent = value.toLocaleString();
        if (progress < 1) {
            window.requestAnimationFrame(step);
        }
    };
    window.requestAnimationFrame(step);
}

// Inicializar página
document.addEventListener('DOMContentLoaded', () => {
    renderCryptos();

    // Animar estatísticas quando visível
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.animated) {
                entry.target.animated = true;
                const marketCapElement = document.getElementById('marketCap');
                animateValue(marketCapElement, 0, 2500000000000, 2000);
            }
        });
    });

    const statsSection = document.querySelector('.stats-section');
    if (statsSection) {
        observer.observe(statsSection);
    }

    // Scroll suave para âncoras
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
});

// Atualizar preços simulados a cada minuto (para simular dados reais)
setInterval(() => {
    cryptoData.forEach(crypto => {
        const change = (Math.random() - 0.5) * 10; // Variação aleatória
        const currentPrice = parseFloat(crypto.price.replace('$', ''));
        const newPrice = Math.max(currentPrice + change, 0.01);
        crypto.price = '$' + newPrice.toFixed(2);
    });
}, 60000);
