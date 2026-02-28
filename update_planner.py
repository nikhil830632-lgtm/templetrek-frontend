with open('script.js', 'r', encoding='utf-8') as f:
    js = f.read()

# Replace variables in the calculation logic
# Find: const days = parseInt(document.getElementById('tripDays').value) || 1;
# Add companions

js = js.replace("const days = parseInt(document.getElementById('tripDays').value) || 1;", 
                "const days = parseInt(document.getElementById('tripDays').value) || 1;\n    const companions = parseInt(document.getElementById('companions').value) || 1;")

js = js.replace("const totalStayCost = stayCosts[stayValue] * nights;",
                "const roomsNeeded = Math.ceil(companions / 2);\n    const totalStayCost = stayCosts[stayValue] * nights * roomsNeeded;")

js = js.replace("const totalFoodCost = foodCosts[foodValue] * days;",
                "const totalFoodCost = foodCosts[foodValue] * days * companions;")

js = js.replace("const localTransport = 200 * days;",
                "const localTransport = 200 * days * companions;")

js = js.replace("const totalEstimatedCost = travelCost + totalStayCost + totalFoodCost + localTransport;",
                "travelCost = travelCost * companions;\n    const totalEstimatedCost = travelCost + totalStayCost + totalFoodCost + localTransport;")

with open('script.js', 'w', encoding='utf-8') as f:
    f.write(js)
