/**
 * Main Application Logic
 * Handles specific page functionality like the AI Video Grid.
 */

const App = {
    init: () => {
        // Check if we are on the AI Capsules page
        if (document.getElementById('video-grid')) {
            App.renderAiVideos();
        }
    },

    renderAiVideos: () => {
        const grid = document.getElementById('video-grid');
        if (!grid) return;

        grid.innerHTML = SITE_CONFIG.aiVideos.map(video => `
            <div class="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 group border border-gray-100 cursor-pointer" onclick="App.showDetail('video', '${video.id}')">
                <div class="aspect-w-16 aspect-h-9 bg-gray-200 relative pointer-events-none">
                    <iframe 
                        src="${video.url}" 
                        title="${video.title}" 
                        frameborder="0" 
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                        allowfullscreen
                        loading="lazy"
                        class="w-full h-full absolute inset-0"
                    ></iframe>
                </div>
                <div class="p-6">
                    <h3 class="text-lg font-bold text-gray-900 mb-2 group-hover:text-brand-600 transition-colors">${video.title}</h3>
                    <p class="text-gray-600 text-sm leading-relaxed">${video.desc}</p>
                </div>
            </div>
        `).join('');
    },

    renderNews: () => {
        const grid = document.getElementById('video-grid');
        if (!grid) return;

        grid.innerHTML = SITE_CONFIG.aiNews.map(item => `
            <div class="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 group border border-gray-100 cursor-pointer" onclick="App.showDetail('news', '${item.id}')">
                <div class="h-48 bg-gray-200 relative overflow-hidden">
                    <img src="${item.image}" alt="${item.title}" class="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500">
                </div>
                <div class="p-6">
                    <h3 class="text-lg font-bold text-gray-900 mb-2 group-hover:text-brand-600 transition-colors">${item.title}</h3>
                    <p class="text-gray-600 text-sm leading-relaxed">${item.desc}</p>
                </div>
            </div>
        `).join('');
    },

    renderInfographics: () => {
        const grid = document.getElementById('video-grid');
        if (!grid) return;

        grid.innerHTML = SITE_CONFIG.aiInfographics.map(item => `
            <div class="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 group border border-gray-100 cursor-pointer" onclick="App.showDetail('infographic', '${item.id}')">
                <div class="h-64 bg-gray-200 relative overflow-hidden">
                    <img src="${item.image}" alt="${item.title}" class="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500">
                </div>
                <div class="p-6">
                    <h3 class="text-lg font-bold text-gray-900 mb-2 group-hover:text-brand-600 transition-colors">${item.title}</h3>
                    <p class="text-gray-600 text-sm leading-relaxed">${item.desc}</p>
                </div>
            </div>
        `).join('');
    },

    switchTab: (tabName) => {
        // Reset View
        App.returnToCatalog();

        // Update Tab Styles
        const tabs = ['capsules', 'news', 'infographics'];
        tabs.forEach(t => {
            const btn = document.getElementById(`tab-${t}`);
            if (t === tabName) {
                btn.className = "px-6 py-2.5 rounded-md text-sm font-medium transition-all duration-200 bg-white text-brand-600 shadow-sm";
            } else {
                btn.className = "px-6 py-2.5 rounded-md text-sm font-medium text-gray-500 hover:text-gray-900 transition-all duration-200";
            }
        });

        // Update Content
        const contentArea = document.getElementById('content-area');
        contentArea.innerHTML = `<div id="video-grid" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"></div>`;

        if (tabName === 'capsules') {
            App.renderAiVideos();
        } else if (tabName === 'news') {
            App.renderNews();
        } else if (tabName === 'infographics') {
            App.renderInfographics();
        }
    },

    showDetail: (type, id) => {
        let item;
        let categoryLabel;

        if (type === 'video') {
            item = SITE_CONFIG.aiVideos.find(i => i.id === id);
            categoryLabel = "Cápsula IA";
        } else if (type === 'news') {
            item = SITE_CONFIG.aiNews.find(i => i.id === id);
            categoryLabel = "Noticia";
        } else if (type === 'infographic') {
            item = SITE_CONFIG.aiInfographics.find(i => i.id === id);
            categoryLabel = "Infografía";
        }

        if (!item) return;

        // Populate Data
        document.getElementById('detail-category').textContent = categoryLabel;
        document.getElementById('detail-title').textContent = item.title;
        document.getElementById('detail-description').textContent = item.desc;

        const mediaContainer = document.getElementById('detail-media-container');
        if (type === 'video') {
            mediaContainer.innerHTML = `
                <iframe 
                    src="${item.url}" 
                    title="${item.title}" 
                    frameborder="0" 
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                    allowfullscreen
                    class="w-full h-full aspect-video rounded-lg shadow-lg"
                ></iframe>
            `;
        } else {
            mediaContainer.innerHTML = `
                <img src="${item.image}" alt="${item.title}" class="max-w-full max-h-[500px] object-contain rounded-lg shadow-lg">
            `;
        }

        const extraContent = document.getElementById('detail-extra-content');
        if (item.fullContent) {
            extraContent.innerHTML = `<p>${item.fullContent}</p>`;
        } else {
            extraContent.innerHTML = '';
        }

        // Switch Views
        document.getElementById('content-area').classList.add('hidden');
        document.getElementById('detail-view').classList.remove('hidden');

        // Scroll to top of detail view
        document.getElementById('detail-view').scrollIntoView({ behavior: 'smooth' });
    },

    returnToCatalog: () => {
        document.getElementById('detail-view').classList.add('hidden');
        document.getElementById('content-area').classList.remove('hidden');
        document.getElementById('content-area').scrollIntoView({ behavior: 'smooth' });
    }
};

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', App.init);
