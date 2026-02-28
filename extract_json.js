const fs = require('fs');

const scriptContent = fs.readFileSync('script.js', 'utf8');

// The `templeData` object starts with `const templeData = {` and ends with `};` right before `// Fallback`.
// Let's use regex to extract it or just do substring.

const startIndex = scriptContent.indexOf('const templeData = {');
const fallbackIndex = scriptContent.indexOf('// Fallback for missing temples');

if (startIndex !== -1 && fallbackIndex !== -1) {
    let rawObject = scriptContent.substring(startIndex + 'const templeData = '.length, fallbackIndex).trim();
    if (rawObject.endsWith(';')) {
        rawObject = rawObject.slice(0, -1);
    }

    // We can evaluate it conceptually to stringify
    const obj = eval(`(${rawObject})`);
    fs.writeFileSync('js/data/temples.json', JSON.stringify(obj, null, 2), 'utf8');

    // Create dummy food and stays if needed (since they are embedded in temple currently)
    const food = {
        street: ["Local Kachori", "Pani Puri"],
        restaurant: ["Saravana Bhavan", "Local Thali"]
    };
    fs.writeFileSync('js/data/food.json', JSON.stringify(food, null, 2), 'utf8');

    const stays = {
        budget: ["Hostel 1", "Guest House"],
        premium: ["Taj", "Hyatt"]
    };
    fs.writeFileSync('js/data/stays.json', JSON.stringify(stays, null, 2), 'utf8');

    console.log("JSON generated!");

    // Now remove templeData from script.js and patch it to load data.
    // Wait, let's keep it simple. We will replace script.js in the next steps using standard text replacement.
} else {
    console.error("Could not find templeData bounds");
}
