document.addEventListener('DOMContentLoaded', () => {
    
    // Check which page we are on by looking for unique elements
    const gamesGrid = document.getElementById('gamesGrid');
    const searchInput = document.getElementById('searchInput');
    const gameDetailContainer = document.getElementById('gameDetailContainer');

    // ============================================
    // Logic for index.html (Listing Page)
    // ============================================
    if (gamesGrid && searchInput) {
        const noResults = document.getElementById('noResults');

        function renderCards(gamesArray) {
            gamesGrid.innerHTML = '';
            
            if (gamesArray.length === 0) {
                noResults.classList.remove('hidden');
            } else {
                noResults.classList.add('hidden');
                
                gamesArray.forEach(game => {
                    const card = document.createElement('div');
                    card.className = 'card';
                    card.innerHTML = `
                        <img src="${game.image}" alt="${game.title}" class="card-img" loading="lazy">
                        <div class="card-body">
                            <h3 class="card-title">${game.title}</h3>
                            <div class="card-rating">★ ${game.rating.toFixed(1)} / 5.0</div>
                            <p class="card-desc">${game.description}</p>
                            <a href="game.html?id=${game.id}" class="btn">View Details</a>
                        </div>
                    `;
                    gamesGrid.appendChild(card);
                });
            }
        }

        // Render initially
        renderCards(gamesData);

        // Filter on input
        searchInput.addEventListener('input', (e) => {
            const term = e.target.value.toLowerCase();
            const filtered = gamesData.filter(g => 
                g.title.toLowerCase().includes(term) || 
                g.description.toLowerCase().includes(term)
            );
            renderCards(filtered);
        });
    }

    // ============================================
    // Logic for game.html (Detail Page)
    // ============================================
    if (gameDetailContainer) {
        // Read the "id" from the URL like: game.html?id=3
        const params = new URLSearchParams(window.location.search);
        const gameId = parseInt(params.get('id'), 10);
        
        const game = gamesData.find(g => g.id === gameId);

        if (game) {
            document.title = game.title + " - Details";
            document.getElementById('headerTitle').textContent = game.title;

            gameDetailContainer.innerHTML = `
                <img src="${game.image}" alt="${game.title}" class="game-banner">
                <div class="detail-content">
                    <div class="detail-header">
                        <h2 class="detail-title">${game.title}</h2>
                        <div class="detail-rating">★ ${game.rating.toFixed(1)} Rating</div>
                    </div>
                    
                    <p class="detail-desc">${game.description}</p>
                    
                    <div class="req-section">
                        <h3 class="req-title">PC System Requirements</h3>
                        <div class="req-grid">
                            <div class="req-item">
                                <span class="req-label">OS</span>
                                ${game.systemRequirements.os}
                            </div>
                            <div class="req-item">
                                <span class="req-label">Processor</span>
                                ${game.systemRequirements.processor}
                            </div>
                            <div class="req-item">
                                <span class="req-label">Memory</span>
                                ${game.systemRequirements.memory}
                            </div>
                            <div class="req-item">
                                <span class="req-label">Graphics</span>
                                ${game.systemRequirements.graphics}
                            </div>
                            <div class="req-item">
                                <span class="req-label">Storage</span>
                                ${game.systemRequirements.storage}
                            </div>
                        </div>
                    </div>
                </div>
            `;
        } else {
            gameDetailContainer.innerHTML = `
                <div style="padding: 40px; text-align: center;">
                    <h2>Game Not Found</h2>
                    <p style="margin-top: 10px; color: var(--text-muted);">The requested game does not exist.</p>
                </div>
            `;
        }
    }
});
