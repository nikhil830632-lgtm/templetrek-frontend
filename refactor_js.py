import re

with open('script.js', 'r', encoding='utf-8') as f:
    js = f.read()

# Split out the top logic (Cost calculator, tabs)
top_part = js.split('const templeData = {')[0]

# Split out the fallback and initialization logic
bottom_part_split = js.split('// Fallback for missing temples')
bottom_part = '// Fallback for missing temples' + bottom_part_split[1]

# In the bottom part, there's `defaultTempleData` up to line ~666, and then `// Initialize Explore Page Links`
# Let's wrap the initialization part.
init_split = bottom_part.split('// Initialize Explore Page Links', 1)

fallback_code = init_split[0]
init_code = '// Initialize Explore Page Links' + init_split[1] if len(init_split) > 1 else ""

new_js = top_part + """
let templeData = {};

async function initApp() {
    try {
        const res = await fetch('js/data/temples.json');
        if(res.ok) {
            templeData = await res.json();
        } else {
            console.error('Failed to load JSON');
        }
    } catch(err) {
        console.error('Fetch error:', err);
    }

""" + fallback_code + """

""" + init_code + """
}

document.addEventListener('DOMContentLoaded', initApp);
"""

with open('script.js', 'w', encoding='utf-8') as f:
    f.write(new_js)

print("Updated script.js to load JSON asynchronously")
