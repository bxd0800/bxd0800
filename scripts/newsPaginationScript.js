/**
 * BXD0800 - Sistema de Paginação v1.0
 * Gerencia a exibição de grandes volumes de notícias
 */

import { allNewsPosts } from './newsData.js';

const postsPerPage = 6; // Quantidade de notícias por página
let currentPage = 1;

// 1. Organizar por data (mais recente primeiro)
const sortedNews = [...allNewsPosts].sort((a, b) => new Date(b.date) - new Date(a.date));

function renderPage(page) {
    const container = document.getElementById('all-news-container');
    if (!container) return;

    container.innerHTML = '';
    
    // Cálculo do pedaço (fatia) das notícias para esta página
    const start = (page - 1) * postsPerPage;
    const end = start + postsPerPage;
    const paginatedItems = sortedNews.slice(start, end);

    container.innerHTML = paginatedItems.map(post => `
        <article class="post-item">
            <a href="${post.link}">
                <img src="${post.image}" alt="${post.title}" onerror="this.src='img/news/padrao.jpg'">
                <h3>${post.title}</h3>
                <p class="post-date">${new Date(post.date).toLocaleDateString('pt-BR', {day:'numeric', month:'long', year:'numeric'})}</p>
                <p class="post-description">${post.description}</p>
            </a>
        </article>
    `).join('');

    renderPagination();
    window.scrollTo(0, 0); // Volta pro topo ao mudar de página
}

function renderPagination() {
    const paginationContainer = document.getElementById('pagination-buttons');
    const totalPages = Math.ceil(sortedNews.length / postsPerPage);
    
    paginationContainer.innerHTML = '';

    for (let i = 1; i <= totalPages; i++) {
        const btn = document.createElement('button');
        btn.innerText = i;
        btn.className = (i === currentPage) ? 'page-button active' : 'page-button';
        
        btn.onclick = () => {
            currentPage = i;
            renderPage(i);
        };
        
        paginationContainer.appendChild(btn);
    }
}

document.addEventListener('DOMContentLoaded', () => renderPage(currentPage));