/**
 * BXD0800 - Gabarito de Interface v3.0
 * Organiza Header, Bloco Institucional e Copyright separadamente
 */

const bxdGabarito = {
    render() {
        this.injectHead();
        this.injectHeader();
        this.injectFooter();
    },

    injectHead() {
        const head = document.head;
        const pageTitle = document.title || "Portal";
        const metaTags = `
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <meta name="description" content="Plataforma de utilidade pública para difusão cultural na Baixada Fluminense. Encontre cursos gratuitos e eventos.">
            <meta name="author" content="Mood 3D">
            <link rel="stylesheet" href="styles.css">
        `;
        head.insertAdjacentHTML('afterbegin', metaTags);
        document.title = `${pageTitle} | bxd0800`;
    },

    injectHeader() {
        const header = document.querySelector('header');
        if (!header) return;
        header.className = "header";
        header.innerHTML = `
            <div>
                <h1>BXD 0800</h1>
            </div>
            <nav class="divh6">
                <h6><a href="index.html">INÍCIO</a></h6>
                <h6><a href="Ultimas-Noticias.html">ÚLTIMAS NOTÍCIAS</a></h6>
                <h6><a href="EAD.html">EAD</a></h6>
                <h6><a href="Curtas-Metragens.html">CURTAS-METRAGENS</a></h6>
                <h6><a href="Biblioteca.html">BIBLIOTECA</a></h6>
                <h6><a href="Batalhas-de-Rima.html">BATALHAS DE MC'S</a></h6>
            </nav>
        `;
    },

    injectFooter() {
        const body = document.querySelector('body');
        
        // Criamos o Bloco Azul Institucional (Separado)
        const institutionalSection = document.createElement('section');
        institutionalSection.className = "blue";
        institutionalSection.innerHTML = `
            <div class="institutional-container">
                <a href="#">SOBRE NÓS</a>
                <a href="#">PROJETOS</a>
                <a href="#">PARTICIPE</a>
                <a href="#">CONTATO</a>
                <a href="#">FAÇA UMA DOAÇÃO</a>
            </div>
        `;

        // Criamos o Rodapé de Copyright (Separado)
        const footerElement = document.createElement('footer');
        footerElement.className = "copyright-area";
        footerElement.innerHTML = `
            <span>COPYRIGHT &copy; 
                <a class="spanfooter" target="_blank" href="https://instagram.com/coletivomood3d">
                    <img class="mood3d" src="img/mood3d.png" alt="Logo Coletivo Mood 3D">
                </a>
            </span>
        `;

        // Injetamos no final do body
        body.appendChild(institutionalSection);
        body.appendChild(footerElement);
    }
};

document.addEventListener('DOMContentLoaded', () => bxdGabarito.render());