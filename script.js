// ==========================
// Script do Site da HQ
// ==========================

document.addEventListener('DOMContentLoaded', function() {

    // --- Smooth Scroll para links de âncora ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // --- Modal de Compra ---
    const btnComprarAgora = document.querySelector('.btn-comprar-agora');
    const btnComprarHeader = document.querySelector('.btn-comprar-header');
    const btnCTAHero = document.querySelector('.cta-hero');

    // Criar modal dinamicamente
    const modalHTML = `
        <div id="modal-compra" style="
            display: none;
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background-color: rgba(0,0,0,0.85);
            z-index: 1000;
            justify-content: center;
            align-items: center;
            font-family: 'Roboto', sans-serif;
        ">
            <div style="
                background-color: #FFF3E0;
                border: 8px solid #1A1A1A;
                box-shadow: 15px 15px 0px #D32F2F;
                padding: 40px;
                max-width: 500px;
                width: 90%;
                text-align: center;
                position: relative;
                animation: modalEntrada 0.4s ease-out;
            ">
                <button id="fechar-modal" style="
                    position: absolute;
                    top: -15px;
                    right: -15px;
                    background: #1A1A1A;
                    color: #FFD60A;
                    border: 4px solid #1A1A1A;
                    border-radius: 50%;
                    width: 50px;
                    height: 50px;
                    font-size: 1.5rem;
                    font-weight: bold;
                    cursor: pointer;
                    box-shadow: 3px 3px 0px #D32F2F;
                ">✕</button>

                <div style="font-family: 'Bangers', cursive; font-size: 3rem; color: #1A1A1A; margin-bottom: 20px; text-transform: uppercase; text-shadow: 3px 3px 0px #D32F2F;">
                    Obrigado!
                </div>
                <div style="font-size: 1.5rem; color: #1A1A1A; margin-bottom: 30px;">
                    Sua compra está sendo processada.
                </div>

                <div style="background-color: #D32F2F; color: #FFFFFF; padding: 15px; border: 4px solid #1A1A1A; margin-bottom: 30px; font-weight: bold;">
                    📧 Confira seu e-mail para os detalhes da entrega
                </div>

                <a href="https://wa.me" target="_blank" style="
                    background-color: #1A1A1A;
                    color: #FFD60A;
                    padding: 15px 40px;
                    text-decoration: none;
                    border: 4px solid #1A1A1A;
                    font-weight: bold;
                    text-transform: uppercase;
                    display: inline-block;
                    box-shadow: 3px 3px 0px #D32F2F;
                    transition: all 0.3s;
                ">Falar pelo WhatsApp</a>
            </div>
        </div>
        <style>
            @keyframes modalEntrada {
                from { opacity: 0; transform: translateY(-30px); }
                to { opacity: 1; transform: translateY(0); }
            }
        </style>
    `;

    // Inserir modal no body
    document.body.insertAdjacentHTML('beforeend', modalHTML);

    const modal = document.getElementById('modal-compra');
    const fecharModal = document.getElementById('fechar-modal');

    function abrirModal() {
        modal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    }

    function fecharModalFunc() {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }

    // Event listeners para abrir modal
    if (btnComprarAgora) btnComprarAgora.addEventListener('click', function(e) {
        e.preventDefault();
        abrirModal();
    });

    if (btnComprarHeader) btnComprarHeader.addEventListener('click', function(e) {
        e.preventDefault();
        abrirModal();
    });

    if (btnCTAHero) btnCTAHero.addEventListener('click', function(e) {
        e.preventDefault();
        abrirModal();
    });

    // Fechar modal
    if (fecharModal) fecharModal.addEventListener('click', fecharModalFunc);

    modal.addEventListener('click', function(e) {
        if (e.target === modal) fecharModalFunc();
    });

    // Fechar com ESC
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modal.style.display === 'flex') {
            fecharModalFunc();
        }
    });

    // --- Animação de entrada para cards ---
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Aplicar animação aos cards
    document.querySelectorAll('.card-personagem, .card-cenario, .pagina-preview, .formato').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });

    // --- Efeito hover no botão comprar header ---
    const btnsComprar = document.querySelectorAll('.btn-comprar-header, .btn-comprar-agora, .cta-hero');
    btnsComprar.forEach(btn => {
        btn.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.05)';
        });
        btn.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });

    console.log('📚 Site da HQ carregado com sucesso!');
});