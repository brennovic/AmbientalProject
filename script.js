// Environmental Awareness Website JavaScript

// Modal data for each environmental issue
const modalData = {
    'desmatamento': {
        title: '1. Desmatamento',
        subtitle: 'Destruição das florestas e sua biodiversidade',
        icon: `<svg width="32" height="32" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2L13.09 8.26L22 9L13 13L15 22L12 18L9 22L11 13L2 9L10.91 8.26L12 2Z"/>
               </svg>`,
        law: 'Código Florestal - Lei nº 12.651/2012',
        content: {
            description: 'O desmatamento é uma das principais causas da perda de biodiversidade e das mudanças climáticas. Segundo dados do INPE, o Brasil perdeu milhões de hectares de floresta nos últimos anos.',
            impacts: [
                { number: '11.088', label: 'km² desmatados em 2024' },
                { number: '3.000', label: 'espécies ameaçadas' },
                { number: '20%', label: 'da Amazônia já destruída' }
            ],
            causes: [
                'Expansão da agropecuária',
                'Exploração madeireira ilegal',
                'Crescimento urbano desordenado',
                'Mineração predatória'
            ],
            solutions: [
                'Reflorestamento com espécies nativas',
                'Fiscalização rigorosa das áreas protegidas',
                'Incentivos à agricultura sustentável',
                'Educação ambiental nas comunidades'
            ],
            lawDetails: 'O Código Florestal estabelece regras para a proteção da vegetação nativa, define Áreas de Preservação Permanente (APPs) e Reservas Legais, além de regular o uso econômico da floresta.'
        }
    },
    'poluicao': {
        title: '2. Poluição',
        subtitle: 'Contaminação do ar, água e solo',
        icon: `<svg width="32" height="32" fill="currentColor" viewBox="0 0 24 24">
                <path d="M3 11h8V9l4 3.5-4 3.5v-2H3v-3z"/>
                <path d="M17 7h3v2h-3V7z"/>
                <path d="M17 11h3v2h-3v-2z"/>
                <path d="M17 15h3v2h-3v-2z"/>
               </svg>`,
        law: 'Lei dos Crimes Ambientais - Lei nº 9.605/1998',
        content: {
            description: 'A poluição afeta diretamente a saúde humana e a qualidade de vida, sendo responsável por milhões de mortes prematuras anualmente no mundo.',
            impacts: [
                { number: '7M', label: 'mortes anuais por poluição' },
                { number: '300M', label: 'toneladas de resíduos/ano' },
                { number: '80%', label: 'rios urbanos poluídos' }
            ],
            causes: [
                'Emissões industriais descontroladas',
                'Descarte inadequado de resíduos',
                'Uso excessivo de agrotóxicos',
                'Queima de combustíveis fósseis'
            ],
            solutions: [
                'Tratamento adequado de efluentes',
                'Tecnologias limpas na indústria',
                'Coleta seletiva e reciclagem',
                'Transporte público sustentável'
            ],
            lawDetails: 'A Lei de Crimes Ambientais estabelece sanções penais e administrativas para condutas lesivas ao meio ambiente, incluindo multas e prisão para poluidores.'
        }
    },
    'aquecimento': {
        title: '3. Aquecimento Global',
        subtitle: 'Mudanças climáticas e eventos extremos',
        icon: `<svg width="32" height="32" fill="currentColor" viewBox="0 0 24 24">
                <path d="M9 4C9 2.9 9.9 2 11 2h2c1.1 0 2 .9 2 2v7.5c1.7 1 3 2.9 3 5 0 3.3-2.7 6-6 6s-6-2.7-6-6c0-2.1 1.3-4 3-5V4z"/>
               </svg>`,
        law: 'Política Nacional do Meio Ambiente - Lei nº 6.938/1981',
        content: {
            description: 'O aquecimento global causado pelas atividades humanas está alterando o clima do planeta, provocando eventos climáticos extremos cada vez mais frequentes.',
            impacts: [
                { number: '1.1°C', label: 'aumento da temperatura' },
                { number: '21cm', label: 'elevação do nível do mar' },
                { number: '40%', label: 'aumento de eventos extremos' }
            ],
            causes: [
                'Queima de combustíveis fósseis',
                'Desmatamento e queimadas',
                'Processos industriais poluentes',
                'Agricultura intensiva'
            ],
            solutions: [
                'Transição para energias renováveis',
                'Eficiência energética em edifícios',
                'Reflorestamento em larga escala',
                'Acordos internacionais de cooperação'
            ],
            lawDetails: 'A Política Nacional estabelece diretrizes para o desenvolvimento sustentável, o controle da poluição e a preservação dos recursos naturais para as futuras gerações.'
        }
    },
    'agua': {
        title: '4. Preservação da Água',
        subtitle: 'Proteção dos recursos hídricos',
        icon: `<svg width="32" height="32" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2c-5.52 0-10 4.48-10 10s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.94-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/>
               </svg>`,
        law: 'Código Florestal - Lei nº 12.651/2012',
        content: {
            description: 'A água é um recurso finito e essencial para a vida. Sua preservação envolve a proteção de nascentes, rios, lagos e aquíferos contra a poluição e o uso irresponsável.',
            impacts: [
                { number: '2B', label: 'pessoas sem água potável' },
                { number: '80%', label: 'águas residuais não tratadas' },
                { number: '70%', label: 'da água vai para agricultura' }
            ],
            causes: [
                'Poluição industrial e doméstica',
                'Uso excessivo na agricultura',
                'Desmatamento de matas ciliares',
                'Mudanças climáticas'
            ],
            solutions: [
                'Tratamento de esgoto universal',
                'Técnicas de irrigação eficientes',
                'Preservação de matas ciliares',
                'Reuso da água em processos industriais'
            ],
            lawDetails: 'O Código Florestal protege as Áreas de Preservação Permanente ao redor de corpos d\'água, garantindo a qualidade e disponibilidade dos recursos hídricos.'
        }
    }
};

document.addEventListener('DOMContentLoaded', function() {
    // Create modal HTML
    createModal();

    // Animate elements on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up');
            }
        });
    }, observerOptions);

    // Observe all cards for animation
    const cards = document.querySelectorAll('.nature-card');
    cards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.1}s`;
        observer.observe(card);
        
        // Add click event to expandable cards
        if (card.dataset.modal) {
            card.addEventListener('click', () => openModal(card.dataset.modal));
        }
    });

    // Floating animation for hero icon
    const floatingIcon = document.querySelector('.floating-icon');
    if (floatingIcon) {
        setTimeout(() => {
            floatingIcon.classList.add('floating-animation');
        }, 1000);
    }

    // Smooth scrolling for any internal links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Stagger animation for requirements list items
    const requirementItems = document.querySelectorAll('.requirements-list li');
    requirementItems.forEach((item, index) => {
        item.style.animationDelay = `${index * 0.1}s`;
        observer.observe(item);
    });
});

function createModal() {
    const modalHTML = `
        <div id="modal-overlay" class="modal-overlay">
            <div class="modal-content">
                <button class="modal-close" onclick="closeModal()">
                    <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/>
                    </svg>
                </button>
                <div class="modal-header">
                    <h2 class="modal-title" id="modal-title"></h2>
                    <p class="modal-subtitle" id="modal-subtitle"></p>
                </div>
                <div class="modal-body" id="modal-body"></div>
            </div>
        </div>
    `;
    document.body.insertAdjacentHTML('beforeend', modalHTML);

    // Close modal when clicking overlay
    document.getElementById('modal-overlay').addEventListener('click', function(e) {
        if (e.target === this) closeModal();
    });

    // Close modal with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') closeModal();
    });
}

function openModal(type) {
    const data = modalData[type];
    if (!data) return;

    const modal = document.getElementById('modal-overlay');
    const title = document.getElementById('modal-title');
    const subtitle = document.getElementById('modal-subtitle');
    const body = document.getElementById('modal-body');

    // Set title and subtitle
    title.innerHTML = `<div class="modal-icon">${data.icon}</div> ${data.title}`;
    subtitle.textContent = data.subtitle;

    // Create body content
    body.innerHTML = `
        <div class="modal-section">
            <p>${data.content.description}</p>
        </div>

        <div class="modal-section">
            <h3>📊 Dados e Estatísticas</h3>
            <div class="impact-grid">
                ${data.content.impacts.map(impact => `
                    <div class="impact-item">
                        <span class="impact-number">${impact.number}</span>
                        <span class="impact-label">${impact.label}</span>
                    </div>
                `).join('')}
            </div>
        </div>

        <div class="modal-section">
            <h3>🔍 Principais Causas</h3>
            <ul>
                ${data.content.causes.map(cause => `
                    <li>
                        <svg class="check-icon" width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                        </svg>
                        <span>${cause}</span>
                    </li>
                `).join('')}
            </ul>
        </div>

        <div class="modal-section">
            <h3>✅ Soluções e Ações</h3>
            <ul>
                ${data.content.solutions.map(solution => `
                    <li>
                        <svg class="check-icon" width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
                        </svg>
                        <span>${solution}</span>
                    </li>
                `).join('')}
            </ul>
        </div>

        <div class="modal-section">
            <h3>⚖️ Legislação</h3>
            <div class="law-details">
                <h4>${data.law}</h4>
                <p>${data.content.lawDetails}</p>
            </div>
        </div>
    `;

    // Show modal
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    const modal = document.getElementById('modal-overlay');
    modal.classList.remove('active');
    document.body.style.overflow = '';
}