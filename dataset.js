const travelDataset = {
    "paris": {
        name: "Paris",
        country: "France",
        best_time: "April to June, or October to early November",
        sightseeing: [
            { place: "Eiffel Tower", description: "Iconic iron lattice tower on the Champ de Mars." },
            { place: "Louvre Museum", description: "World's largest art museum, home to the Mona Lisa." },
            { place: "Montmartre & Sacré-Cœur", description: "Historic bohemian district with a stunning white basilica." },
            { place: "Notre-Dame Cathedral", description: "Medieval Catholic cathedral on the Île de la Cité." },
            { place: "Sainte-Chapelle", description: "Gothic chapel with breathtaking stained glass windows." },
            { place: "Seine River Cruise", description: "Relaxing boat ride offering beautiful views of the city's monuments." }
        ],
        restaurants: {
            budget: [
                { place: "L'As du Fallafel", description: "Famous and affordable Middle Eastern street food in Le Marais." },
                { place: "Bouillon Chartier", description: "Historic 19th-century dining hall offering traditional French dishes cheaply." }
            ],
            moderate: [
                { place: "Le Relais de l'Entrecôte", description: "Popular spot known exclusively for its steak frites." },
                { place: "Pink Mamma", description: "Trendy Italian trattoria with an incredible glass-roofed top floor." }
            ],
            luxury: [
                { place: "Le Jules Verne", description: "Michelin-starred dining located actually inside the Eiffel Tower." },
                { place: "L'Ambroisie", description: "Legendary 3-star Michelin restaurant offering classic French haute cuisine." }
            ]
        }
    },
    "tokyo": {
        name: "Tokyo",
        country: "Japan",
        best_time: "March to April (Cherry Blossoms) or September to November",
        sightseeing: [
            { place: "Shibuya Crossing", description: "The world's busiest pedestrian intersection." },
            { place: "Senso-ji Temple", description: "Tokyo's oldest and most significant Buddhist temple in Asakusa." },
            { place: "Meiji Shrine", description: "Peaceful Shinto shrine surrounded by a massive forested park." },
            { place: "Tokyo Skytree", description: "One of the tallest towers in the world offering panoramic city views." },
            { place: "Akihabara", description: "The vibrant center of Japan's otaku (diehard fan) culture and electronics." },
            { place: "Tsukiji Outer Market", description: "Bustling market streets famous for incredibly fresh sushi and street food." }
        ],
        restaurants: {
            budget: [
                { place: "Ichiran Ramen", description: "Famous solo-dining booths serving customized tonkotsu ramen." },
                { place: "Katsumidori Seibu Shibuya", description: "High-quality, affordable conveyor belt sushi." }
            ],
            moderate: [
                { place: "Tonkatsu Maisen", description: "Renowned for its incredibly tender, melt-in-your-mouth breaded pork cutlets." },
                { place: "Uobei Shibuya Dogenzaka", description: "High-tech, fast-paced sushi ordered via tablet and delivered on a rail." }
            ],
            luxury: [
                { place: "Sukiyabashi Jiro", description: "World-famous sushi restaurant featured in the documentary 'Jiro Dreams of Sushi'." },
                { place: "Narisawa", description: "Innovative Yoshihiro Narisawa's restaurant blending Japanese ingredients with French techniques." }
            ]
        }
    },
    "new york": {
        name: "New York City",
        country: "USA",
        best_time: "April to June, and September to November",
        sightseeing: [
            { place: "Central Park", description: "Massive urban park offering walking paths, a zoo, and scenic lakes." },
            { place: "Statue of Liberty & Ellis Island", description: "Iconic national monument and historic immigration station." },
            { place: "Times Square", description: "Neon-lit, bustling commercial intersection and entertainment center." },
            { place: "The High Line", description: "Elevated linear park built on a historic freight rail line above the streets." },
            { place: "Metropolitan Museum of Art", description: "One of the world's largest and finest art museums." },
            { place: "Top of the Rock", description: "Observation deck offering the best views of the Empire State Building." }
        ],
        restaurants: {
            budget: [
                { place: "Joe's Pizza", description: "Classic, highly rated NYC slice joint located in Greenwich Village." },
                { place: "Los Tacos No.1", description: "Authentic and fast-paced Mexican street tacos in Chelsea Market." }
            ],
            moderate: [
                { place: "Katz's Delicatessen", description: "Legendary kosher-style deli famous for massive pastrami sandwiches." },
                { place: "Rubirosa", description: "Cozy Italian spot famous for its vodka sauce pizza." }
            ],
            luxury: [
                { place: "Le Bernardin", description: "Elite French seafood restaurant with three Michelin stars." },
                { place: "Eleven Madison Park", description: "World-renowned fine dining focusing on plant-based tasting menus." }
            ]
        }
    },
    "rome": {
        name: "Rome",
        country: "Italy",
        best_time: "September to November, and April to May",
        sightseeing: [
            { place: "The Colosseum", description: "Ancient gladiatorial arena and Rome's most famous landmark." },
            { place: "Vatican City & Sistine Chapel", description: "Independent city-state home to the Pope and Michelangelo's masterpiece." },
            { place: "Trevi Fountain", description: "Stunning Baroque fountain—toss a coin to ensure your return to Rome." },
            { place: "The Pantheon", description: "Exceptionally well-preserved ancient Roman temple with a massive dome." },
            { place: "Roman Forum", description: "Extensive ruins of ancient government buildings at the center of the city." },
            { place: "Piazza Navona", description: "Elegant square featuring Bernini's Fountain of the Four Rivers." }
        ],
        restaurants: {
            budget: [
                { place: "Dar Poeta", description: "Hidden gem in Trastevere famous for exceptional pizza." },
                { place: "Trapizzino", description: "Popular street food spot serving pizza pockets stuffed with classic Roman fillings." }
            ],
            moderate: [
                { place: "Roscioli Salumeria con Cucina", description: "Half-deli, half-restaurant serving incredible carbonara." },
                { place: "Felice a Testaccio", description: "Classic roman trattoria, legendary for its Cacio e Pepe." }
            ],
            luxury: [
                { place: "La Pergola", description: "Rome's only three-Michelin-starred restaurant, offering sweeping city views." },
                { place: "Il Pagliaccio", description: "Intimate and elegant two-Michelin-starred dining experience." }
            ]
        }
    },
    "default": {
        name: "Your Destination",
        country: "Worldwide",
        best_time: "Spring or Autumn for the most pleasant weather",
        sightseeing: [
            { place: "City Historic Center", description: "Explore the historic heart of the city and its classic architecture." },
            { place: "Main Central Park", description: "A beautiful green space perfect for a relaxing afternoon walk." },
            { place: "Local Museum of Art & History", description: "Discover the local culture and historical artifacts." },
            { place: "The Scenic Viewpoint", description: "Hike or ride up to the highest point for a panoramic view of the city." },
            { place: "Bustling Downtown Market", description: "Shop for local crafts, souvenirs, and try regional street food." },
            { place: "The Grand Waterfront", description: "A peaceful stroll along the local river, lake, or ocean boardwalk." }
        ],
        restaurants: {
            budget: [
                { place: "Local Street Food Market", description: "Authentic, quick, and affordable bites loved by locals." },
                { place: "The Cozy Corner Café", description: "A quaint spot offering cheap but delicious sandwiches and coffee." }
            ],
            moderate: [
                { place: "The Downtown Bistro", description: "A highly-rated restaurant offering regional specialties with great ambiance." },
                { place: "Riverside Grill", description: "Enjoy a great meal with a pleasant view and a relaxed atmosphere." }
            ],
            luxury: [
                { place: "The Grand Skyline Restaurant", description: "Premium fine dining with exquisite tasting menus and city views." },
                { place: "Chef's Signature Table", description: "An exclusive, multi-course culinary experience using top-tier ingredients." }
            ]
        }
    }
};

// Expose it globally so script.js can use it
window.travelDataset = travelDataset;
