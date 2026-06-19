// Page Navigation Dropdown
const pages = [
    { name: "🏠 Home", path: "../index.html" },
    { name: "👤 Portfolio", path: "portfolio.html" },
    { name: "📝 Blog", path: "blog.html" },
    { name: "🛒 Products", path: "products.html" },
    { name: "🧮 Calculator", path: "calculator.html" },
    { name: "📧 Contact", path: "form.html" }
];

document.addEventListener("DOMContentLoaded", () => {
    createPageDropdown();
});

function createPageDropdown() {
    // Get current page
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const currentIndex = pages.findIndex(p => p.path === currentPage);
    
    // Create dropdown HTML
 const dropdownHTML = `
    <div class="pages-dropdown-wrapper">
        <select id="pageSelect" class="pages-dropdown" onchange="navigateToPage(this.value)">
            ${pages.map((page, index) => `
                <option value="${page.path}" ${index === currentIndex ? 'selected' : ''}>
                    ${page.name}
                </option>
            `).join('')}
        </select>
    </div>
`;
    
    // Find navbar and add dropdown
    const navbar = document.querySelector('.navbar-buttons');
    if (navbar && !document.querySelector('.pages-dropdown-wrapper')) {
        navbar.insertAdjacentHTML('afterbegin', dropdownHTML);
    }
}

function navigateToPage(path) {
    if (path) {
        const basePath = window.location.pathname.includes('/pages/') ? '../pages/' : 'pages/';
        window.location.href = basePath + path;
    }
}

// Keyboard navigation
document.addEventListener('keydown', (e) => {
    if (e.altKey && e.key === 'ArrowLeft') {
        navigatePrevious();
    } else if (e.altKey && e.key === 'ArrowRight') {
        navigateNext();
    }
});

function navigatePrevious() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    let currentIndex = pages.findIndex(p => p.path === currentPage);
    if (currentIndex === -1) currentIndex = 0;
    
    let newIndex = currentIndex - 1;
    if (newIndex < 0) newIndex = pages.length - 1;
    
    const newPage = pages[newIndex];
    const basePath = window.location.pathname.includes('/pages/') ? '../pages/' : 'pages/';
    window.location.href = basePath + newPage.path;
}

function navigateNext() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    let currentIndex = pages.findIndex(p => p.path === currentPage);
    if (currentIndex === -1) currentIndex = 0;
    
    let newIndex = currentIndex + 1;
    if (newIndex >= pages.length) newIndex = 0;
    
    const newPage = pages[newIndex];
    const basePath = window.location.pathname.includes('/pages/') ? '../pages/' : 'pages/';
    window.location.href = basePath + newPage.path;
}
