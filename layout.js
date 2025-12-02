/**
 * Layout Manager
 * Handles dynamic rendering of Header (Navbar) and Footer.
 */

const Layout = {
    init: () => {
        Layout.renderHeader();
        Layout.renderFooter();
        Layout.initMobileMenu();
    },

    renderHeader: () => {
        const headerEl = document.getElementById('app-header');
        if (!headerEl) return;

        let menuHtml = '';

        SITE_CONFIG.menu.forEach(item => {
            if (item.type === 'dropdown') {
                menuHtml += `
                    <div class="relative group">
                        <button class="flex items-center gap-1 text-gray-600 hover:text-blue-600 font-medium py-2 px-3 transition-colors">
                            ${item.name}
                            <svg class="w-4 h-4 transition-transform group-hover:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg>
                        </button>
                        <div class="absolute left-0 mt-0 w-48 bg-white rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform origin-top-left z-50 border border-gray-100">
                            <div class="py-2">
                                ${item.items.map(subItem => `
                                    <a href="${subItem.link}" class="block px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600">
                                        ${subItem.name}
                                    </a>
                                `).join('')}
                            </div>
                        </div>
                    </div>
                `;
            } else {
                const activeClass = window.location.pathname.includes(item.link) ? 'text-blue-600 font-semibold' : 'text-gray-600 hover:text-blue-600';
                const highlightClass = item.highlight ? 'bg-blue-600 text-white hover:bg-blue-700 px-4 py-2 rounded-full shadow-md hover:shadow-lg transition-all transform hover:-translate-y-0.5' : activeClass + ' py-2 px-3';

                menuHtml += `
                    <a href="${item.link}" class="${highlightClass} font-medium transition-colors inline-block">
                        ${item.name}
                    </a>
                `;
            }
        });

        headerEl.innerHTML = `
            <nav class="bg-white/90 backdrop-blur-md fixed w-full z-50 top-0 border-b border-gray-100 shadow-sm transition-all duration-300" id="navbar">
                <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div class="flex justify-between h-20">
                        <!-- Logo -->
                        <div class="flex-shrink-0 flex items-center">
                            <a href="index.html" class="flex items-center gap-2 group">
                                <div class="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center text-white font-bold text-xl shadow-lg group-hover:shadow-blue-500/30 transition-all">
                                    K
                                </div>
                                <span class="font-bold text-2xl bg-clip-text text-transparent bg-gradient-to-r from-gray-800 to-gray-600">
                                    ${SITE_CONFIG.brandName}
                                </span>
                            </a>
                        </div>

                        <!-- Desktop Menu -->
                        <div class="hidden md:flex items-center space-x-4">
                            ${menuHtml}
                        </div>

                        <!-- Mobile Menu Button -->
                        <div class="md:hidden flex items-center">
                            <button id="mobile-menu-btn" class="text-gray-600 hover:text-blue-600 focus:outline-none p-2 rounded-md">
                                <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path>
                                </svg>
                            </button>
                        </div>
                    </div>
                </div>

                <!-- Mobile Menu Panel -->
                <div id="mobile-menu" class="hidden md:hidden bg-white border-t border-gray-100 absolute w-full shadow-lg">
                    <div class="px-4 pt-2 pb-6 space-y-1">
                        ${SITE_CONFIG.menu.map(item => {
            if (item.type === 'dropdown') {
                return `
                                    <div class="space-y-1">
                                        <div class="px-3 py-2 text-base font-medium text-gray-900 border-b border-gray-100 mb-2">${item.name}</div>
                                        ${item.items.map(subItem => `
                                            <a href="${subItem.link}" class="block px-3 py-2 rounded-md text-base font-medium text-gray-600 hover:text-blue-600 hover:bg-blue-50 pl-6">
                                                ${subItem.name}
                                            </a>
                                        `).join('')}
                                    </div>
                                `;
            } else {
                return `
                                    <a href="${item.link}" class="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-blue-600 hover:bg-blue-50 ${item.highlight ? 'text-blue-600 font-bold' : ''}">
                                        ${item.name}
                                    </a>
                                `;
            }
        }).join('')}
                    </div>
                </div>
            </nav>
            <!-- Spacer for fixed header -->
            <div class="h-20"></div>
        `;
    },

    renderFooter: () => {
        const footerEl = document.getElementById('app-footer');
        if (!footerEl) return;

        const currentYear = new Date().getFullYear();

        footerEl.innerHTML = `
            <footer class="bg-gray-900 text-white pt-16 pb-8">
                <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div class="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
                        <!-- Brand -->
                        <div class="col-span-1 md:col-span-1">
                            <div class="flex items-center gap-2 mb-6">
                                <div class="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold shadow-lg">K</div>
                                <span class="text-xl font-bold">${SITE_CONFIG.brandName}</span>
                            </div>
                            <p class="text-gray-400 text-sm leading-relaxed">
                                Soluciones tecnológicas avanzadas para la gestión empresarial moderna. Eficiencia, seguridad y escalabilidad.
                            </p>
                        </div>

                        <!-- Links -->
                        <div>
                            <h3 class="text-lg font-semibold mb-6 text-blue-400">Productos</h3>
                            <ul class="space-y-3 text-sm text-gray-400">
                                <li><a href="diot2025.html" class="hover:text-white transition-colors">Diot 2025</a></li>
                                <li><a href="adcofi.html" class="hover:text-white transition-colors">ADCOFI</a></li>
                                <li><a href="rex.html" class="hover:text-white transition-colors">REX</a></li>
                            </ul>
                        </div>

                        <div>
                            <h3 class="text-lg font-semibold mb-6 text-blue-400">Sistemas</h3>
                            <ul class="space-y-3 text-sm text-gray-400">
                                <li><a href="factura.html" class="hover:text-white transition-colors">Factura Electrónica</a></li>
                                <li><a href="conta.html" class="hover:text-white transition-colors">Contabilidad</a></li>
                            </ul>
                        </div>

                        <!-- Contact -->
                        <div>
                            <h3 class="text-lg font-semibold mb-6 text-blue-400">Contacto</h3>
                            <ul class="space-y-3 text-sm text-gray-400">
                                <li class="flex items-center gap-2">
                                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
                                    contacto@kraitt.net
                                </li>
                                <li class="flex items-center gap-2">
                                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg>
                                    +52 (55) 1234-5678
                                </li>
                            </ul>
                        </div>
                    </div>

                    <div class="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                        <p class="text-gray-500 text-sm">© ${currentYear} ${SITE_CONFIG.brandName}. Todos los derechos reservados.</p>
                        <div class="flex space-x-4">
                            <a href="#" class="text-gray-500 hover:text-white transition-colors"><span class="sr-only">Facebook</span><svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg></a>
                            <a href="#" class="text-gray-500 hover:text-white transition-colors"><span class="sr-only">Twitter</span><svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/></svg></a>
                        </div>
                    </div>
                </div>
            </footer>
        `;
    },

    initMobileMenu: () => {
        const btn = document.getElementById('mobile-menu-btn');
        const menu = document.getElementById('mobile-menu');

        if (btn && menu) {
            btn.addEventListener('click', () => {
                menu.classList.toggle('hidden');
            });
        }
    }
};

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', Layout.init);
