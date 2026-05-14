document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Sticky Navigation & Scroll spy
    const navbar = document.querySelector('.navbar');
    const sections = document.querySelectorAll('section, header');
    const navLinks = document.querySelectorAll('.nav-links a');

    window.addEventListener('scroll', () => {
        // Sticky nav
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Active link highlighting
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollY >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(current)) {
                link.classList.add('active');
            }
        });
    });

    // 2. Smooth Scrolling for Anchor Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if(targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if(targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // 3. Counter Animation for Stats
    const counters = document.querySelectorAll('.stat-number');
    const speed = 200; // lower = faster

    const startCounters = () => {
        counters.forEach(counter => {
            const updateCount = () => {
                const target = +counter.getAttribute('data-target');
                const count = +counter.innerText;
                const inc = target / speed;

                if (count < target) {
                    counter.innerText = Math.ceil(count + inc);
                    setTimeout(updateCount, 10);
                } else {
                    counter.innerText = target + (target > 100 ? '+' : '');
                }
            };
            updateCount();
        });
    };

    // Use Intersection Observer to trigger counter animation when in view
    const statsSection = document.querySelector('.stats-grid');
    if(statsSection) {
        const statsObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    startCounters();
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        
        statsObserver.observe(statsSection);
    }

    // 4. Scroll Animations (AOS replacement)
    const animateElements = document.querySelectorAll('[data-aos]');
    
    const elementObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Get delay if exists
                const delay = entry.target.getAttribute('data-aos-delay');
                if(delay) {
                    entry.target.style.transitionDelay = `${delay}ms`;
                }
                
                entry.target.classList.add('aos-animate');
                // Optional: stop observing once animated
                // observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    animateElements.forEach(el => elementObserver.observe(el));

    // 5. FAQ Accordion
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        question.addEventListener('click', () => {
            // Close other open items
            faqItems.forEach(otherItem => {
                if (otherItem !== item && otherItem.classList.contains('active')) {
                    otherItem.classList.remove('active');
                }
            });
            // Toggle current item
            item.classList.toggle('active');
        });
    });

    // 6. AI Form Submit Simulation
    const plannerForm = document.getElementById('ai-planner-form');
    const loadingState = document.getElementById('loading-state');
    const generatedPlanContainer = document.getElementById('generated-plan-container');
    const itineraryContent = document.getElementById('itinerary-content');
    const planMeta = document.getElementById('plan-meta');
    const resetPlannerBtn = document.getElementById('reset-planner-btn');
    
    if(plannerForm) {
        plannerForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            // Prepare data for the API
            const requestData = {
                destination: document.getElementById('destination').value || 'Unknown Destination',
                days: parseInt(document.getElementById('days').value) || 1,
                budget: document.getElementById('budget').value,
                travelType: document.getElementById('travel-type').value || 'Solo',
                activities: document.getElementById('activities').value
            };
            
            // Show loading state
            loadingState.classList.remove('hidden');
            
            // Simulate a brief loading period for UX
            setTimeout(() => {
                const destinationInput = requestData.destination.toLowerCase().trim();
                let destData = window.travelDataset[destinationInput];
                
                // Fuzzy match if exact match fails
                if (!destData) {
                    const keys = Object.keys(window.travelDataset);
                    const match = keys.find(k => k !== 'default' && destinationInput.includes(k));
                    destData = match ? window.travelDataset[match] : window.travelDataset['default'];
                }
                
                // Determine budget category
                let budgetKey = requestData.budget.toLowerCase();
                if (!['budget', 'moderate', 'luxury'].includes(budgetKey)) budgetKey = 'moderate';
                
                // Prepare available activities and restaurants
                const availableSightseeing = [...destData.sightseeing].sort(() => 0.5 - Math.random());
                const availableRestaurants = [...destData.restaurants[budgetKey]].sort(() => 0.5 - Math.random());
                
                const itineraryData = { itinerary: [] };
                
                for (let i = 1; i <= requestData.days; i++) {
                    const morningSpot = availableSightseeing.pop() || { place: "City Exploration", description: "Enjoy a relaxed morning walking around the local neighborhood." };
                    const afternoonSpot = availableSightseeing.pop() || { place: "Cultural Site", description: "Discover the rich history and culture of the area." };
                    const eveningSpot = availableRestaurants.pop() || destData.restaurants[budgetKey][0];
                    
                    itineraryData.itinerary.push({
                        day: i,
                        morning: morningSpot,
                        afternoon: afternoonSpot,
                        evening: { place: `Dinner at ${eveningSpot.place}`, description: eveningSpot.description }
                    });
                }
                
                // Hide loading state and show generated plan
                loadingState.classList.add('hidden');
                plannerForm.classList.add('hidden');
                generatedPlanContainer.classList.remove('hidden');
                
                planMeta.innerHTML = `${requestData.days} Days • ${destData.name}, ${destData.country} • ${requestData.travelType} Trip
                                      <div style="margin-top: 8px; font-size: 0.95rem; color: var(--color-primary); font-weight: 500;">
                                          <i class="fa-solid fa-calendar-check" style="margin-right: 5px;"></i> Best time to visit: ${destData.best_time}
                                      </div>`;
                
                // Generate Itinerary UI from dataset
                let html = '';
                itineraryData.itinerary.forEach(dayInfo => {
                    html += `
                    <div class="itinerary-day glass-card" style="margin-bottom: 20px; padding: 20px; text-align: left;">
                        <h4 style="color: var(--color-primary); margin-bottom: 15px; font-size: 1.2rem; border-bottom: 1px solid var(--glass-border); padding-bottom: 10px;">Day ${dayInfo.day}</h4>
                        <ul style="list-style-type: none; padding-left: 0;">
                            <li style="margin-bottom: 16px; display: flex; align-items: flex-start; gap: 12px;">
                                <i class="fa-solid fa-sun" style="color: #ffd700; font-size: 1.2rem; margin-top: 4px;"></i> 
                                <div>
                                    <strong style="font-size: 1.05rem;">Morning at ${dayInfo.morning.place}</strong>
                                    <p style="color: var(--color-text-muted); font-size: 0.9rem; margin-top: 4px; line-height: 1.5;">${dayInfo.morning.description}</p>
                                </div>
                            </li>
                            <li style="margin-bottom: 16px; display: flex; align-items: flex-start; gap: 12px;">
                                <i class="fa-solid fa-utensils" style="color: #ff7f50; font-size: 1.2rem; margin-top: 4px;"></i> 
                                <div>
                                    <strong style="font-size: 1.05rem;">Afternoon at ${dayInfo.afternoon.place}</strong>
                                    <p style="color: var(--color-text-muted); font-size: 0.9rem; margin-top: 4px; line-height: 1.5;">${dayInfo.afternoon.description}</p>
                                </div>
                            </li>
                            <li style="display: flex; align-items: flex-start; gap: 12px;">
                                <i class="fa-solid fa-moon" style="color: var(--color-secondary); font-size: 1.2rem; margin-top: 4px;"></i> 
                                <div>
                                    <strong style="font-size: 1.05rem;">${dayInfo.evening.place}</strong>
                                    <p style="color: var(--color-text-muted); font-size: 0.9rem; margin-top: 4px; line-height: 1.5;">${dayInfo.evening.description}</p>
                                </div>
                            </li>
                        </ul>
                    </div>
                    `;
                });
                
                itineraryContent.innerHTML = html;
                
            }, 1500);
        });
        
        resetPlannerBtn.addEventListener('click', () => {
            generatedPlanContainer.classList.add('hidden');
            plannerForm.classList.remove('hidden');
            plannerForm.reset();
        });
    }

    // 7. Mobile Menu Toggle
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navLinksContainer = document.querySelector('.nav-links');
    
    if(mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', () => {
            navLinksContainer.classList.toggle('active');
            // This would require additional CSS for mobile menu layout,
            // but left as a hook for expansion.
        });
    }

    // 8. Chatbot Icon Click
    const chatbotBtn = document.querySelector('.floating-chatbot');
    if(chatbotBtn) {
        chatbotBtn.addEventListener('click', () => {
            alert('Hello! I am TravelMind AI. How can I help you plan your trip today?');
        });
    }
});
