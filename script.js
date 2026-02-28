// Navbar scroll effect
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.85)';
        navbar.style.boxShadow = 'none';
    }
});

// Mobile menu toggle
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const navLinks = document.getElementById('navLinks');

if (mobileMenuBtn && navLinks) {
    mobileMenuBtn.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        const icon = mobileMenuBtn.querySelector('i');
        if (navLinks.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-xmark');
        } else {
            icon.classList.remove('fa-xmark');
            icon.classList.add('fa-bars');
        }
    });
}

// Cost Calculator Logic
const calculateBtn = document.getElementById('calculateBtn');
if (calculateBtn) {
    calculateBtn.addEventListener('click', calculateCost);
}

async function calculateCost() {
    // Inputs
    const templeSelect = document.getElementById('templeSelect');
    const travelMode = document.getElementById('travelMode').value;
    const days = parseInt(document.getElementById('tripDays').value) || 1;
    const companions = parseInt(document.getElementById('companions').value) || 1;

    // Safety check
    if (!templeSelect.value) {
        alert("Please select a temple destination first!");
        templeSelect.focus();
        return;
    }

    const templeName = templeSelect.options[templeSelect.selectedIndex].text;

    // UI Loading state
    const originalBtnText = calculateBtn.innerHTML;
    calculateBtn.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin"></i> Fetching Live Fares...';
    calculateBtn.disabled = true;

    // Simulate API fetch delay (Real-time fare API mockup)
    await new Promise(resolve => setTimeout(resolve, 1500));

    // Get Radio values
    let stayValue = 'Budget';
    let foodValue = 'Budget';

    const stays = document.getElementsByName('stayType');
    for (let stay of stays) {
        if (stay.checked) stayValue = stay.value;
    }

    const foods = document.getElementsByName('foodType');
    for (let food of foods) {
        if (food.checked) foodValue = food.value;
    }

    // Base Cost mappings (we will add 'live' variations to flights)
    const travelCosts = {
        'Train_Sleeper': 800,
        'Train_3AC': 1800,
        'Bus_NonAC': 1000,
        'Bus_AC': 2000,
        'Flight': 6000
    };

    const stayCosts = {
        'Budget': 500,
        'Mid': 1500,
        'Premium': 3500
    };

    const foodCosts = {
        'Budget': 300,
        'Mid': 700,
        'Premium': 1500
    };

    // "Live" Fare Variation logic: Flights and AC modes fluctuate
    let travelCost = travelCosts[travelMode];
    if (travelMode === 'Flight') {
        // flights fluctuate wildly, add up to +/- ₹1500
        const variation = Math.floor(Math.random() * 3000) - 1500;
        travelCost += variation;
    } else if (travelMode === 'Bus_AC' || travelMode === 'Train_3AC') {
        // small variation for AC classes to simulate dynamic quota pricing
        const variation = Math.floor(Math.random() * 400) - 100;
        travelCost += variation;
    }

    // Calculation
    const nights = Math.max(days - 1, 1); // rough logic: days - 1 nights, min 1
    const roomsNeeded = Math.ceil(companions / 2);
    const totalStayCost = stayCosts[stayValue] * nights * roomsNeeded;
    const totalFoodCost = foodCosts[foodValue] * days * companions;
    const localTransport = 200 * days * companions; // flat base per day

    travelCost = travelCost * companions;
    const totalEstimatedCost = travelCost + totalStayCost + totalFoodCost + localTransport;

    // Restore Button
    calculateBtn.innerHTML = originalBtnText;
    calculateBtn.disabled = false;

    // Update UI
    document.getElementById('receiptDest').innerText = `Trip to ${templeName}`;
    document.getElementById('costTravel').innerText = `₹${travelCost.toLocaleString()} (Live fare)`;

    document.getElementById('labelStay').innerText = `Stay (${nights} night${nights > 1 ? 's' : ''})`;
    document.getElementById('costStay').innerText = `₹${totalStayCost.toLocaleString()}`;

    document.getElementById('labelFood').innerText = `Food (${days} day${days > 1 ? 's' : ''})`;
    document.getElementById('costFood').innerText = `₹${totalFoodCost.toLocaleString()}`;

    document.getElementById('costLocal').innerText = `₹${localTransport.toLocaleString()}`;

    const totalEl = document.getElementById('totalCost');
    totalEl.innerText = `₹${totalEstimatedCost.toLocaleString()}`;

    // Simple animation for total view
    totalEl.style.transform = 'scale(1.1)';
    totalEl.style.color = '#FF7043';
    setTimeout(() => {
        totalEl.style.transform = 'scale(1)';
        totalEl.style.color = 'var(--primary)';
    }, 300);
}

// Travel Tabs Logic (Temple Detail Page)
const travelTabs = document.querySelectorAll('.travel-tab');
if (travelTabs.length > 0) {
    travelTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // Remove active from all tabs & content
            travelTabs.forEach(t => t.classList.remove('active'));
            document.querySelectorAll('.travel-content').forEach(c => c.classList.remove('active'));

            // Add active to clicked tab
            tab.classList.add('active');

            // Show corresponding content
            const targetId = `tab-${tab.getAttribute('data-tab')}`;
            const targetContent = document.getElementById(targetId);
            if (targetContent) {
                targetContent.classList.add('active');
            }
        });
    });
}

// Dynamic Temple Details & Origin City Logic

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

// Fallback for missing temples
const defaultTempleData = {
    name: "Sacred Pilgrimage",
    location: "India",
    tips: [
        "Always check official temple websites for current timings.",
        "Dress modestly (shoulders and knees covered).",
        "Beware of unauthorized guides/pandas."
    ],
    routes: {
        hyderabad: {
            train: { badge: "Nearest Jn", dest: "Station", name: "Connecting Train via HYB", time: "Varies", price: "Check App" },
            bus: { badge: "Bus Stand", dest: "Stand", name: "State / Pvt Bus via HYD", time: "Varies", price: "Check App" },
            flight: { badge: "Nearest Apt", dest: "Airport", name: "Flight from HYD", time: "Varies", price: "Check App" },
            road: { badge: "Varies km", name: "Main Highways", time: "Varies", stops: ["Hyderabad", "En Route", "Destination"] },
            packages: [{ title: "Standard Tour", price: "₹10,000/pp", desc: "Basic transport and stay included." }]
        },
        tandur: {
            train: { badge: "Nearest Jn", dest: "Station", name: "Via SC/HYB", time: "Varies", price: "Check App" },
            bus: { badge: "Bus Stand", dest: "Stand", name: "Via SC/HYB", time: "Varies", price: "Check App" },
            flight: { badge: "Nearest Apt", dest: "Airport", name: "Drive to HYD -> Flight", time: "Varies", price: "Check App" },
            road: { badge: "Varies km", name: "Main Highways", time: "Varies", stops: ["Tandur", "Hyderabad", "Destination"] },
            packages: [{ title: "Custom Tour", price: "₹12,000/pp", desc: "Includes initial transport to transport hubs." }]
        }
    }
};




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

    // Initialize Explore Page Links
document.querySelectorAll('.destination-card').forEach(card => {
    const a = card.querySelector('a');
    const h3 = card.querySelector('h3');
    if (a && h3 && a.getAttribute('href') !== '#') {
        const titleText = h3.innerText.toLowerCase();
        let id = titleText.split(' ')[0];
        if (titleText.includes("kashi")) id = "kashi";
        if (titleText.includes("ramanathaswamy")) id = "ramanathaswamy";
        if (titleText.includes("kanchipuram")) id = "kanchipuram";
        a.href = 'temple-detail.html?id=' + id;
    }
});

// Initialize Trip Planner Select Options
const plannerTempleSelect = document.getElementById('templeSelect');
if (plannerTempleSelect) {
    Object.keys(templeData).forEach(templeId => {
        const option = document.createElement('option');
        option.value = templeId;
        // Map the full name and location to the option text
        option.textContent = `${templeData[templeId].name} (${templeData[templeId].location.split(',')[1].trim()})`;
        plannerTempleSelect.appendChild(option);
    });
}

// Initialize Temple Detail Page
const urlParams = new URLSearchParams(window.location.search);
const currentTempleId = urlParams.get('id') || 'tirupati';
const currentTempleData = templeData[currentTempleId] || defaultTempleData;

// Inject Temple Data if elements exist
const heroName = document.getElementById('templeHeroName');
if (heroName) {
    heroName.innerText = currentTempleData.name;
    document.title = `${currentTempleData.name} - Temple Guide | TempleTrek`;

    // Update location
    const heroLoc = document.getElementById('templeHeroLocation');
    if (heroLoc) heroLoc.innerHTML = `<i class="fa-solid fa-location-dot"></i> ${currentTempleData.location}`;

    // Update Tips
    const tipsList = document.getElementById('templeTipsList');
    if (tipsList) {
        tipsList.innerHTML = currentTempleData.tips.map(tip => `<li><i class="fa-solid fa-check-circle"></i> ${tip}</li>`).join('');
    }

    // Update Food Options
    const foodContainer = document.getElementById('foodOptionsContainer');
    if (foodContainer && currentTempleData.food) {
        foodContainer.innerHTML = `
            <p><strong>🍛 Veg Food / Local Eats:</strong> ${currentTempleData.food.budget.join(', ')}</p>
            <p style="margin-top: 0.5rem;"><strong>🍲 Comfort Cuisine:</strong> ${currentTempleData.food.mid.join(', ')}</p>
            <p style="margin-top: 0.5rem;"><strong>☕ Cafés & Premium Dining:</strong> ${currentTempleData.food.fine.join(', ')}</p>
        `;
    }

    // Update Stay Options
    const stayContainer = document.getElementById('stayOptionsContainer');
    if (stayContainer && currentTempleData.stay) {
        stayContainer.innerHTML = `
            <ul style="display:flex; flex-direction:column; gap:1rem;">
                <li><span class="destination-badge" style="position:relative; background:#10B981; top:0; right:0; padding:0.2rem 0.5rem; margin-right: 0.5rem;">🏨 Budget 👌</span>
                    <strong>Guest House / Lodge:</strong> ${currentTempleData.stay.budget.join(', ')}
                </li>
                <li><span class="destination-badge" style="position:relative; background:#3B82F6; top:0; right:0; padding:0.2rem 0.5rem; margin-right: 0.5rem;">🏩 Comfort ⭐</span>
                    <strong>Comfortable 3★ Rooms & Breakfast:</strong> ${currentTempleData.stay.mid.join(', ')}
                </li>
                <li><span class="destination-badge" style="position:relative; background:#8B5CF6; top:0; right:0; padding:0.2rem 0.5rem; margin-right: 0.5rem;">🏆 Premium ✨</span>
                    <strong>Best Services & Dining:</strong> ${currentTempleData.stay.premium.join(', ')}
                </li>
            </ul>
            <p style="margin-top: 1rem; text-align: center;"><a href="directory.html" class="btn btn-secondary" style="padding: 0.5rem 1rem;">View All Hotels via AasthaBooking <i class="fa-solid fa-external-link-alt"></i></a></p>
        `;
    }

    // Dynamic Route Injector
    const originSelect = document.getElementById('originCitySelect');

    function injectRoutes(city) {
        let routeData = currentTempleData.routes[city];
        const cityLabel = originSelect.options[originSelect.selectedIndex].text.split(',')[0];

        // If specific route data doesn't exist for the selected city, generate generic options dynamically
        if (!routeData) {
            routeData = {
                train: { badge: "Nearest Jn", dest: "Station", name: `Connecting Train from ${cityLabel}`, time: "Varies", price: "Check App" },
                bus: { badge: "Bus Stand", dest: "Stand", name: `State / Pvt Bus from ${cityLabel}`, time: "Varies", price: "Check App" },
                flight: { badge: "Nearest Apt", dest: "Airport", name: `Flight from ${cityLabel} (if available)`, time: "Varies", price: "Check App" },
                road: { badge: "Varies km", name: "Main Highways", time: "Varies", stops: [cityLabel, "En Route", "Destination"] },
                packages: [{ title: `Custom Tour from ${cityLabel}`, price: "Price on request", desc: "Includes initial transport to transport hubs." }]
            };
        }

        // Train
        const trainContainer = document.getElementById('trainRoutesContainer');
        if (trainContainer && routeData.train) {
            trainContainer.innerHTML = `
                <div style="margin-bottom: 1rem;">
                    <span class="station-badge">${routeData.train.badge}</span>
                </div>
                <div class="route-card">
                    <div class="route-points">
                        <div class="route-point">
                            <h4>${cityLabel}</h4>
                        </div>
                        <div class="route-line"><i class="fa-solid fa-train"></i></div>
                        <div class="route-point">
                            <h4>Destination</h4>
                            <span>${routeData.train.dest}</span>
                        </div>
                    </div>
                    <div class="route-details">
                        <h4 style="font-size: 1rem; color: var(--text-dark);">${routeData.train.name}</h4>
                        <p style="font-size: 0.85rem; color: var(--text-muted);"><i class="fa-regular fa-clock"></i> ${routeData.train.time}</p>
                    </div>
                    <div class="route-price">
                        <span class="price">${routeData.train.price}</span>
                        <a href="https://www.irctc.co.in/nget/train-search" target="_blank" class="btn btn-primary" style="padding: 0.4rem 1rem; font-size: 0.85rem; margin-top: 0.5rem; display: block;">Check Seat Availability</a>
                        <a href="https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(cityLabel + ', India')}&destination=${encodeURIComponent(routeData.train.dest + ' Railway Station, ' + currentTempleData.location)}&travelmode=transit" target="_blank" class="btn btn-secondary" style="padding: 0.4rem 1rem; font-size: 0.85rem; margin-top: 0.5rem; display: block; border-color: #34A853; color: #34A853;"><i class="fa-solid fa-map-location-dot"></i> Get Directions</a>
                    </div>
                </div>`;
        }

        // Bus
        const busContainer = document.getElementById('busRoutesContainer');
        if (busContainer && routeData.bus) {
            busContainer.innerHTML = `
                <div class="route-card">
                    <div class="route-points">
                        <div class="route-point">
                            <h4>${cityLabel}</h4>
                        </div>
                        <div class="route-line"><i class="fa-solid fa-bus"></i></div>
                        <div class="route-point">
                            <h4>Destination</h4>
                            <span>${routeData.bus.dest}</span>
                        </div>
                    </div>
                    <div class="route-details">
                        <h4 style="font-size: 1rem; color: var(--text-dark);">${routeData.bus.name}</h4>
                        <p style="font-size: 0.85rem; color: var(--text-muted);"><i class="fa-regular fa-clock"></i> ${routeData.bus.time}</p>
                    </div>
                    <div class="route-price">
                        <span class="price">${routeData.bus.price}</span>
                        <a href="planner.html" class="btn btn-primary" style="padding: 0.4rem 1rem; font-size: 0.85rem; margin-top: 0.5rem; display: block;">Check Bus Tracking</a>
                        <a href="https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(cityLabel + ', India')}&destination=${encodeURIComponent(routeData.bus.dest + ' Bus Stand, ' + currentTempleData.location)}&travelmode=transit" target="_blank" class="btn btn-secondary" style="padding: 0.4rem 1rem; font-size: 0.85rem; margin-top: 0.5rem; display: block; border-color: #34A853; color: #34A853;"><i class="fa-solid fa-map-location-dot"></i> Get Directions</a>
                    </div>
                </div>`;
        }

        // Road maps
        const roadContainer = document.getElementById('roadRoutesContainer');
        if (roadContainer && routeData.road) {
            let roadStopsHtml = routeData.road.stops.map((stop, idx) => `
                <div style="display: flex; align-items: center; gap: 0.5rem; margin-top: 0.5rem;">
                    <i class="fa-solid ${idx === 0 || idx === routeData.road.stops.length - 1 ? 'fa-location-dot' : 'fa-arrow-down'}" style="color: var(--primary);"></i>
                    <strong>${stop}</strong>
                </div>
            `).join('');

            roadContainer.innerHTML = `
                <div style="margin-bottom: 1rem;">
                    <span class="station-badge">${routeData.road.badge}</span>
                </div>
                <div class="route-card" style="align-items: flex-start; flex-direction: column;">
                    <div style="width: 100%;">
                        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem; flex-wrap: wrap; gap: 1rem;">
                            <h4 style="font-size: 1.1rem; color: var(--text-dark); margin: 0;"><i class="fa-solid fa-car"></i> Driving Route (${routeData.road.name})</h4>
                            <a href="https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(cityLabel + ', India')}&destination=${encodeURIComponent(currentTempleData.name + ', ' + currentTempleData.location)}&travelmode=driving" target="_blank" class="btn btn-secondary" style="padding: 0.4rem 1rem; font-size: 0.85rem; border-color: #34A853; color: #34A853;"><i class="fa-solid fa-map-location-dot"></i> Start Navigation</a>
                        </div>
                        <div style="background: #f9fafb; padding: 1.5rem; border-radius: 8px; border-left: 3px solid var(--primary);">
                           ${roadStopsHtml}
                        </div>
                    </div>
                </div>`;
        }

        // Flight
        const flightContainer = document.getElementById('flightRoutesContainer');
        if (flightContainer && routeData.flight) {
            flightContainer.innerHTML = `
                <div style="margin-bottom: 1rem;">
                    <span class="station-badge">${routeData.flight.badge}</span>
                </div>
                <div class="route-card">
                    <div class="route-points">
                        <div class="route-point">
                            <h4>${cityLabel}</h4>
                        </div>
                        <div class="route-line"><i class="fa-solid fa-plane"></i></div>
                        <div class="route-point">
                            <h4>Destination</h4>
                            <span>${routeData.flight.dest}</span>
                        </div>
                    </div>
                    <div class="route-details">
                        <h4 style="font-size: 1rem; color: var(--text-dark);">${routeData.flight.name}</h4>
                        <p style="font-size: 0.85rem; color: var(--text-muted);"><i class="fa-regular fa-clock"></i> ${routeData.flight.time}</p>
                    </div>
                    <div class="route-price">
                        <span class="price">${routeData.flight.price}</span>
                        <a href="https://www.makemytrip.com/flights/" target="_blank" class="btn btn-primary" style="padding: 0.4rem 1rem; font-size: 0.85rem; margin-top: 0.5rem; display: block;"><i class="fa-solid fa-plane-departure"></i> Book Flight Tickets</a>
                        <a href="https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(cityLabel + ', India')}&destination=${encodeURIComponent(routeData.flight.dest + ' Airport, ' + currentTempleData.location)}&travelmode=transit" target="_blank" class="btn btn-secondary" style="padding: 0.4rem 1rem; font-size: 0.85rem; margin-top: 0.5rem; display: block; border-color: #34A853; color: #34A853;"><i class="fa-solid fa-map-location-dot"></i> Get Directions</a>
                    </div>
                </div>`;
        }

        // Packages Box
        const pkgContainer = document.getElementById('tourPackagesContainer');
        if (pkgContainer && routeData.packages) {
            const pkgHtml = routeData.packages.map(pkg => `
                 <div style="background: white; padding: 1.5rem; border-radius: 8px; box-shadow: 0 2px 4px rgba(0,0,0,0.05); margin-bottom: 1rem;">
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.5rem; flex-wrap: wrap;">
                        <h3 style="margin: 0; color: var(--primary-dark); font-size: 1.1rem;"><i class="fa-solid fa-box-open"></i> ${pkg.title}</h3>
                        <span style="background: var(--primary); color: white; padding: 0.3rem 0.8rem; border-radius: 50px; font-weight: bold; font-size: 0.9rem;">${pkg.price}</span>
                    </div>
                    <p style="color: var(--text-muted); font-size: 0.95rem; margin-bottom: 1rem;">${pkg.desc}</p>
                    <a href="planner.html" class="btn btn-secondary" style="font-size: 0.85rem;">Book this Package <i class="fa-solid fa-arrow-right"></i></a>
                </div>
            `).join('');

            pkgContainer.innerHTML = `
                <h2 style="margin-top: 0; margin-bottom: 1.5rem; font-size: 1.5rem; color: var(--primary-dark);"><i class="fa-solid fa-gift"></i> Tour Packages (From ${cityLabel})</h2>
                ${pkgHtml}
            `;
        }

        // Portal Button
        const portalBtn = document.getElementById('portalBtn');
        if (portalBtn && currentTempleData.portal) {
            portalBtn.innerHTML = `Book Darshan (${currentTempleData.portal.name} <i class="fa-solid fa-external-link-alt"></i>)`;
            portalBtn.href = currentTempleData.portal.link;
            portalBtn.target = "_blank"; // Open in new tab
        } else if (portalBtn) {
            portalBtn.innerHTML = `Book Darshan <i class="fa-solid fa-external-link-alt"></i>`;
            portalBtn.href = "#";
            portalBtn.removeAttribute("target");
        }
    }

    // Initial Render
    if (originSelect) {
        injectRoutes(originSelect.value);
        originSelect.addEventListener('change', (e) => {
            injectRoutes(e.target.value);
        });
    }
}
}

document.addEventListener('DOMContentLoaded', initApp);
