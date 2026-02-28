with open('script.js', 'r', encoding='utf-8') as f:
    js = f.read()

search_logic = """
    // Search Filtering Logic
    const searchInput = document.getElementById('templeSearchInput');
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            const query = this.value.toLowerCase();
            document.querySelectorAll('.destination-card').forEach(card => {
                const text = card.innerText.toLowerCase();
                if (text.includes(query)) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        });

        // Trigger search from URL param
        const params = new URLSearchParams(window.location.search);
        if (params.has('q')) {
            searchInput.value = params.get('q');
            searchInput.dispatchEvent(new Event('input'));
        }
    }
"""

js = js.replace('// Initialize Explore Page Links', search_logic + '\n    // Initialize Explore Page Links')

with open('script.js', 'w', encoding='utf-8') as f:
    f.write(js)
