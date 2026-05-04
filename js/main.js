document.addEventListener("DOMContentLoaded", () => {
    gsap.registerPlugin(ScrollTrigger);

    // -- 1. Animação de Entrada (Loading Effect) --
    const enterTl = gsap.timeline();
    
    // Fade-in sutil para Header e Footers (HUD)
    enterTl.from(".gsap-hud", {
        y: -10,
        opacity: 0,
        duration: 1.5,
        stagger: 0.3,
        ease: "power2.out",
        delay: 0.2
    })
    // Stagger brutalista e dramático para os Textos Gigantes e Botões
    .from(".gsap-text-up", {
        y: 60,
        opacity: 0,
        duration: 1.2,
        stagger: 0.1,
        ease: "expo.out",
        clearProps: "all" // Garante que não interfira no CSS puro dps
    }, "-=1.2");

    // -- 2. Lógica da Sequência de Imagens no Canvas (Efeito Apple Real) --
    const canvas = document.getElementById("hero-canvas");
    const context = canvas.getContext("2d");

    // Configurando tamanho do canvas de acordo com o scale da extração
    canvas.width = 1920;
    canvas.height = 1080;

    const frameCount = 192;
    const currentFrame = index => (
        `assets/frames/frame_${(index + 1).toString().padStart(4, '0')}.jpg`
    );

    const images = [];
    const canvasRender = { frame: 0 };

    // Pre-carregamento dos 192 frames para a memória (crucial para fluidez extrema)
    for (let i = 0; i < frameCount; i++) {
        const img = new Image();
        img.src = currentFrame(i);
        images.push(img);
    }

    // Garante que desenhamos o 1º frame logo na abertura da tela
    images[0].onload = render;

    function render() {
        context.clearRect(0, 0, canvas.width, canvas.height);
        // Como temos 'object-fit: cover' no CSS, podemos desenhar esticado no canvas
        // que o browser cuida de cropar perfeitamente pro usuário.
        if (images[canvasRender.frame]) {
            context.drawImage(images[canvasRender.frame], 0, 0, canvas.width, canvas.height);
        }
    }

    // O GSAP tweena o número de '0' até '191', arredondando via snap="frame"
    gsap.to(canvasRender, {
        frame: frameCount - 1,
        snap: "frame",
        ease: "none",
        scrollTrigger: {
            trigger: ".scroll-trigger-area",
            start: "top top",
            end: "bottom bottom",
            scrub: 0.5 // Esse scrub smooth garante a fluidez mágica
        },
        onUpdate: render // chama a função de desenho a cada alteração
    });

    // Efeito parallax reverso na tipografia enquanto scrolla 
    gsap.to(".content-overlay", {
        y: "-15vh",
        opacity: 0,
        ease: "none",
        scrollTrigger: {
            trigger: ".scroll-trigger-area",
            start: "center top",
            end: "bottom top",
            scrub: true
        }
    });

    // -- 3. Lógica da Nova Seção (Metodologia) --
    // Parallax leve na imagem da dobra
    gsap.utils.toArray(".gsap-reveal-section").forEach(section => {
        const img = section.querySelector(".gsap-parallax-img");
        if (img) {
            gsap.to(img, {
                yPercent: 15,
                ease: "none",
                scrollTrigger: {
                    trigger: section,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: true
                }
            });
        }
    });

    // Reveals de Elementos (Cards, Textos)
    gsap.utils.toArray(".reveal").forEach(elem => {
        ScrollTrigger.create({
            trigger: elem,
            start: "top 85%",
            onEnter: () => elem.classList.add("active"),
            once: true
        });
    });

    // Reveals de Textos Mascarados (Títulos)
    gsap.utils.toArray(".text-reveal-wrapper").forEach(elem => {
        ScrollTrigger.create({
            trigger: elem,
            start: "top 85%",
            onEnter: () => elem.classList.add("reveal-active"),
            once: true
        });
    });
});
