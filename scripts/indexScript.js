/**
 * BXD0800 - Motor de Exibição da Home
 * Pega os dados do newsData e injeta no HTML
 */

import { allNewsPosts } from './newsData.js';

document.addEventListener('DOMContentLoaded', () => {
    const newsContainer = document.getElementById('latest-news-container');
    
    if (!newsContainer) return;

    // 1. Organizamos por data (as mais recentes primeiro)
    const sortedNews = [...allNewsPosts].sort((a, b) => new Date(b.date) - new Date(a.date));

    // 2. Pegamos apenas as 3 primeiras para não lotar a Home
    const latestThree = sortedNews.slice(0, 3);

    // 3. Geramos o HTML para cada notícia
    newsContainer.innerHTML = latestThree.map(post => `
        <article class="post-item">
            <a href="${post.link}">
                <img src="${post.image}" alt="${post.title}" onerror="this.src='img/news/padrao.jpg'">
                <h3>${post.title}</h3>
                <p class="post-date">${formatarData(post.date)}</p>
                <p class="post-description">${post.description}</p>
                <span style="color: #2139a4; font-weight: bold;">Ler mais →</span>
            </a>
        </article>
    `).join('');
});

// Função simples para deixar a data bonita (Ex: 10 de maio de 2026)
function formatarData(dataString) {
    const opcoes = { day: 'numeric', month: 'long', year: 'numeric' };
    return new Date(dataString).toLocaleDateString('pt-BR', opcoes);
}