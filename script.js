    /* =================================================================
       1. CURATED SAMPLE DATASETS
       This dataset contains realistic destination details, hotels across
       budget tiers, and restaurants with signature food recommendations.
       ================================================================= */
    const DESTINATIONS_DATA = [
      {
        id: "paris",
        name: "Paris",
        country: "France",
        category: "Heritage",
        budgetCategory: "luxury",
        dailyEstimateUSD: 180,
        rating: 4.8,
        imageUrl: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=700&q=80",
        description: "The City of Light captivates visitors with historic boulevards, iconic monuments, world-class art museums, and timeless cafe culture.",
        bestTime: "April to October",
        attractions: [
          "Eiffel Tower & Champ de Mars",
          "Louvre Museum & Glass Pyramid",
          "Cathédrale Notre-Dame de Paris",
          "Montmartre & Sacré-Cœur Basilica",
          "Seine River Sunset Cruise"
        ],
        tips: {
          transit: "Purchase a Navigo Easy card or carnets to ride the Paris Metro efficiently.",
          packing: "Comfortable walking shoes are vital for cobblestone Parisian streets.",
          safety: "Keep valuables secure around busy metro stations and crowded tourist hubs."
        },
        hotels: [
          {
            name: "St. Christopher's Canal Hostel",
            tier: "budget",
            pricePerNight: 35,
            rating: 4.3,
            amenities: ["Free WiFi", "Lockers", "Waterfront View", "Breakfast Available"],
            mapQuery: "St Christophers Inn Paris Canal"
          },
          {
            name: "Hotel Le Relais Montmartre",
            tier: "standard",
            pricePerNight: 130,
            rating: 4.7,
            amenities: ["Boutique Rooms", "Air Conditioning", "Free WiFi", "Near Metro"],
            mapQuery: "Hotel Le Relais Montmartre Paris"
          },
          {
            name: "Ritz Paris Luxury Palace",
            tier: "premium",
            pricePerNight: 450,
            rating: 4.9,
            amenities: ["Spa & Wellness", "Michelin Dining", "Private Concierge", "Historic Suites"],
            mapQuery: "Ritz Paris Place Vendome"
          }
        ],
        restaurants: [
          {
            name: "L'As du Fallafel",
            cuisine: "Casual Street Food",
            priceRange: "$ (Budget)",
            rating: 4.7,
            specialty: "Famous Falafel Pita with roasted eggplant and tahini",
            mapQuery: "L As du Fallafel Paris"
          },
          {
            name: "Le Comptoir du Relais",
            cuisine: "Traditional French Bistro",
            priceRange: "$$ (Moderate)",
            rating: 4.6,
            specialty: "Classic Duck Confit, escargots, and crème brûlée",
            mapQuery: "Le Comptoir du Relais Paris"
          },
          {
            name: "Café de Flore",
            cuisine: "Historic Literary Café",
            priceRange: "$$ (Moderate)",
            rating: 4.4,
            specialty: "Rich hot chocolate, croissants, and croque monsieur",
            mapQuery: "Cafe de Flore Saint Germain Paris"
          }
        ]
      },
      {
        id: "tokyo",
        name: "Tokyo",
        country: "Japan",
        category: "Modern",
        budgetCategory: "moderate",
        dailyEstimateUSD: 140,
        rating: 4.9,
        imageUrl: "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=700&q=80",
        description: "An ultra-modern metropolis seamlessly blending neon skyscrapers, cutting-edge technology, serene historic shrines, and culinary excellence.",
        bestTime: "March to May & Sept to Nov",
        attractions: [
          "Senso-ji Ancient Temple in Asakusa",
          "Shibuya Crossing & Sky Observation Deck",
          "Meiji Jingu Shrine & Yoyogi Park",
          "Akihabara Electric Town & Tech Alley",
          "Tokyo Skytree Panoramic View"
        ],
        tips: {
          transit: "Get a rechargeable Suica or Pasmo digital IC card for subway trains and convenience stores.",
          packing: "Slip-on shoes are recommended since many traditional restaurants and shrines require shoe removal.",
          safety: "Tokyo is one of the safest cities in the world, with courteous manners and spotless public areas."
        },
        hotels: [
          {
            name: "Nui. Hostel & Bar Lounge",
            tier: "budget",
            pricePerNight: 30,
            rating: 4.5,
            amenities: ["Artisan Cafe", "High-speed WiFi", "Bicycle Rental", "Social Lounge"],
            mapQuery: "Nui Hostel and Bar Lounge Tokyo"
          },
          {
            name: "Hotel Gracery Shinjuku",
            tier: "standard",
            pricePerNight: 115,
            rating: 4.6,
            amenities: ["Iconic Godzilla Head View", "Direct Station Access", "Modern Rooms"],
            mapQuery: "Hotel Gracery Shinjuku Tokyo"
          },
          {
            name: "Aman Tokyo Luxury Pavilion",
            tier: "premium",
            pricePerNight: 500,
            rating: 4.9,
            amenities: ["Panoramic Skyline Spa", "Indoor Lap Pool", "Traditional Onsen Bath"],
            mapQuery: "Aman Tokyo Otemachi"
          }
        ],
        restaurants: [
          {
            name: "Ichiran Ramen Shibuya",
            cuisine: "Ramen Specialist",
            priceRange: "$ (Budget)",
            rating: 4.8,
            specialty: "Customizable Tonkotsu Pork Broth Ramen in private solo booths",
            mapQuery: "Ichiran Ramen Shibuya Tokyo"
          },
          {
            name: "Sushi Dai (Toyosu Market)",
            cuisine: "Fresh Seafood & Nigiri",
            priceRange: "$$ (Moderate)",
            rating: 4.7,
            specialty: "Morning chef's selection Omakase Nigiri sushi platter",
            mapQuery: "Sushi Dai Toyosu Market Tokyo"
          },
          {
            name: "Gonpachi Nishiazabu",
            cuisine: "Izakaya & Charcoal Skewers",
            priceRange: "$$ (Moderate)",
            rating: 4.5,
            specialty: "Charcoal Yakitori skewers, soba noodles, and tempura",
            mapQuery: "Gonpachi Nishiazabu Tokyo"
          }
        ]
      },
      {
        id: "bali",
        name: "Bali",
        country: "Indonesia",
        category: "Beach",
        budgetCategory: "budget",
        dailyEstimateUSD: 65,
        rating: 4.7,
        imageUrl: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=700&q=80",
        description: "An idyllic tropical paradise celebrated for emerald rice terraces, sacred sea temples, surf beaches, and peaceful yoga retreats.",
        bestTime: "April to October",
        attractions: [
          "Tegallalang Rice Terraces in Ubud",
          "Uluwatu Clifftop Temple & Sunset Kecak Dance",
          "Sacred Monkey Forest Sanctuary",
          "Tanah Lot Sea Temple Rock",
          "Mount Batur Sunrise Volcano Trek"
        ],
        tips: {
          transit: "Rent a scooter if experienced, or hire a private day car driver through local agencies.",
          packing: "Breathable linen clothing, coral-safe sunscreen, and a temple sarong are essentials.",
          safety: "Drink bottled or filtered water and be cautious of playful monkeys at sanctuaries."
        },
        hotels: [
          {
            name: "Canggu Eco Surf Hostel",
            tier: "budget",
            pricePerNight: 18,
            rating: 4.4,
            amenities: ["Swimming Pool", "Surfboard Storage", "Free Breakfast", "Tropical Garden"],
            mapQuery: "Eco Surf Hostel Canggu Bali"
          },
          {
            name: "Ubud Green Valley Resort",
            tier: "standard",
            pricePerNight: 75,
            rating: 4.7,
            amenities: ["Infinity Pool over Jungle", "Yoga Pavilion", "Free Shuttle to Market"],
            mapQuery: "Ubud Valley Boutique Resort Bali"
          },
          {
            name: "The Mulia Nusa Dua Luxury Villas",
            tier: "premium",
            pricePerNight: 380,
            rating: 4.9,
            amenities: ["Private Beachfront", "Oceanfront Cabanas", "Butler Service", "Luxury Spa"],
            mapQuery: "The Mulia Nusa Dua Bali"
          }
        ],
        restaurants: [
          {
            name: "Warung Babi Guling Ibu Oka",
            cuisine: "Authentic Balinese",
            priceRange: "$ (Budget)",
            rating: 4.6,
            specialty: "Traditional Balinese spit-roasted pork with spiced lawar",
            mapQuery: "Warung Babi Guling Ibu Oka 3 Ubud"
          },
          {
            name: "Bebek Bengil Dirty Duck",
            cuisine: "Indonesian Classic",
            priceRange: "$$ (Moderate)",
            rating: 4.5,
            specialty: "Crispy marinated duck served with steamed rice and sambal trio",
            mapQuery: "Bebek Bengil Dirty Duck Diner Ubud"
          },
          {
            name: "Clear Café Ubud",
            cuisine: "Healthy Organic & Bowls",
            priceRange: "$ (Budget)",
            rating: 4.8,
            specialty: "Acai smoothie bowls, spirulina tonics, and fresh jackfruit curries",
            mapQuery: "Clear Cafe Ubud Bali"
          }
        ]
      },
      {
        id: "rome",
        name: "Rome",
        country: "Italy",
        category: "Heritage",
        budgetCategory: "moderate",
        dailyEstimateUSD: 150,
        rating: 4.8,
        imageUrl: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=700&q=80",
        description: "An open-air living museum where millennial ancient ruins, grand Roman plazas, artisanal gelato, and vibrant cobblestone alleys meet.",
        bestTime: "April to June & Sept to Oct",
        attractions: [
          "Colosseum & Roman Forum",
          "Vatican Museums & Sistine Chapel",
          "Trevi Fountain Coin Toss",
          "The Historic Pantheon & Piazza della Rotonda",
          "Piazza Navona Baroque Fountains"
        ],
        tips: {
          transit: "Most major historic sights in central Rome are easily walkable; carry comfortable sneakers.",
          packing: "Dress modestly with covered shoulders and knees when visiting churches and the Vatican.",
          safety: "Drink free fresh spring water from the famous 'Nasone' street water fountains throughout Rome."
        },
        hotels: [
          {
            name: "The YellowSquare Rome Hostel",
            tier: "budget",
            pricePerNight: 28,
            rating: 4.4,
            amenities: ["Co-working Hub", "Social Terrace", "Cooking Classes", "Near Termini"],
            mapQuery: "The YellowSquare Hostel Rome"
          },
          {
            name: "Hotel Navona Colors",
            tier: "standard",
            pricePerNight: 120,
            rating: 4.6,
            amenities: ["Historic Center Location", "Free Breakfast", "Espresso Bar", "Boutique Design"],
            mapQuery: "Hotel Navona Colors Rome"
          },
          {
            name: "Hotel de Russie Luxury Garden",
            tier: "premium",
            pricePerNight: 460,
            rating: 4.9,
            amenities: ["Terraced Secret Gardens", "Carita Spa", "Stravinskij Cocktail Bar"],
            mapQuery: "Hotel de Russie Rome"
          }
        ],
        restaurants: [
          {
            name: "Da Enzo al 29",
            cuisine: "Traditional Roman Trattoria",
            priceRange: "$$ (Moderate)",
            rating: 4.8,
            specialty: "Creamy Cacio e Pepe, Rigatoni alla Carbonara, and Tiramisù",
            mapQuery: "Da Enzo al 29 Trastevere Rome"
          },
          {
            name: "Bonci Pizzarium",
            cuisine: "Artisanal Pizza al Taglio",
            priceRange: "$ (Budget)",
            rating: 4.7,
            specialty: "Crispy fermented sourdough pizza slices topped with seasonal burrata",
            mapQuery: "Bonci Pizzarium Rome"
          },
          {
            name: "Giolitti Gelateria",
            cuisine: "Historic Italian Gelato",
            priceRange: "$ (Budget)",
            rating: 4.6,
            specialty: "Artisan Pistachio, Sicilian Cassata, and Dark Chocolate Gelato",
            mapQuery: "Giolitti Gelateria Rome"
          }
        ]
      },
      {
        id: "jaipur",
        name: "Jaipur",
        country: "India",
        category: "Heritage",
        budgetCategory: "budget",
        dailyEstimateUSD: 50,
        rating: 4.7,
        imageUrl: "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=700&q=80",
        description: "The famed Pink City of Rajasthan, renowned for its majestic hilltop hill forts, royal sandstone palaces, vibrant bazaars, and rich culture.",
        bestTime: "October to March",
        attractions: [
          "Amber Fort & Palace Mirror Hall",
          "Hawa Mahal (The Wind Palace)",
          "City Palace & Royal Armory Museum",
          "Jantar Mantar Astronomical Observatory",
          "Nahargarh Fort Sunset Viewpoint"
        ],
        tips: {
          transit: "Use prepaid auto-rickshaws, metro lines, or trusted ride apps like Uber/Ola for fixed pricing.",
          packing: "Cotton clothes, sunglasses, and a sunhat protect well against sunny afternoons.",
          safety: "Purchase the composite entry monument ticket to save both money and queuing time."
        },
        hotels: [
          {
            name: "Zostel Jaipur Heritage Hostel",
            tier: "budget",
            pricePerNight: 15,
            rating: 4.6,
            amenities: ["Rooftop Cafe", "Cultural Tours", "Free WiFi", "Common Games Room"],
            mapQuery: "Zostel Jaipur"
          },
          {
            name: "Umaid Bhawan Heritage House",
            tier: "standard",
            pricePerNight: 65,
            rating: 4.7,
            amenities: ["Rajput Architecture", "Rooftop Restaurant", "Swimming Pool", "Carved Balconies"],
            mapQuery: "Umaid Bhawan Heritage House Hotel Jaipur"
          },
          {
            name: "Rambagh Palace Heritage Resort",
            tier: "premium",
            pricePerNight: 390,
            rating: 4.9,
            amenities: ["Former Royal Residence", "Peacock Gardens", "Jiva Grand Spa", "Fine Dining"],
            mapQuery: "Rambagh Palace Jaipur"
          }
        ],
        restaurants: [
          {
            name: "Rawat Mishtan Bhandar",
            cuisine: "Traditional Rajasthani",
            priceRange: "$ (Budget)",
            rating: 4.7,
            specialty: "World-famous piping hot Pyaaz Kachori and Mirchi Vada",
            mapQuery: "Rawat Mishtan Bhandar Station Road Jaipur"
          },
          {
            name: "1135 AD (Amber Fort)",
            cuisine: "Royal Heritage Fine Dining",
            priceRange: "$$$ (Luxury)",
            rating: 4.8,
            specialty: "Authentic Rajasthani Laal Maas and royal vegetarian Thali",
            mapQuery: "1135 AD Amber Fort Jaipur"
          },
          {
            name: "Laxmi Mishthan Bhandar (LMB)",
            cuisine: "Heritage Pure Veg Sweets & Savory",
            priceRange: "$$ (Moderate)",
            rating: 4.5,
            specialty: "Dal Baati Churma and melt-in-mouth Paneer Ghewar",
            mapQuery: "LMB Laxmi Mishthan Bhandar Johari Bazaar Jaipur"
          }
        ]
      },
      {
        id: "nyc",
        name: "New York City",
        country: "USA",
        category: "Modern",
        budgetCategory: "luxury",
        dailyEstimateUSD: 240,
        rating: 4.8,
        imageUrl: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&w=700&q=80",
        description: "The energetic city that never sleeps, offering world-famous skyline views, Broadway shows, sprawling Central Park, and diverse food neighborhoods.",
        bestTime: "April to June & Sept to Nov",
        attractions: [
          "Central Park & Bow Bridge",
          "Times Square Neon Lights & Broadway",
          "Empire State Building Skyline Deck",
          "Statue of Liberty & Ellis Island",
          "The High Line Elevated Park"
        ],
        tips: {
          transit: "Simply tap your contactless bank card or phone on subway turnstiles using OMNY.",
          packing: "Dress in comfortable layers as walking 10,000 to 20,000 steps daily is common.",
          safety: "Stick to well-lit avenue routes late at night and avoid counterfeit ticket vendors around Battery Park."
        },
        hotels: [
          {
            name: "HI NYC Manhattan Hostel",
            tier: "budget",
            pricePerNight: 45,
            rating: 4.3,
            amenities: ["Private Courtyard", "Free WiFi", "Group Walking Tours", "Near Subway"],
            mapQuery: "HI NYC Hostel Manhattan New York"
          },
          {
            name: "Arlo SoHo Boutique Hotel",
            tier: "standard",
            pricePerNight: 160,
            rating: 4.6,
            amenities: ["Rooftop Bar with Hudson Views", "Modern Compact Rooms", "Coffee Lounge"],
            mapQuery: "Arlo SoHo Hotel New York"
          },
          {
            name: "The Plaza Hotel Fifth Avenue",
            tier: "premium",
            pricePerNight: 520,
            rating: 4.8,
            amenities: ["Central Park South Landmark", "Palm Court Tea", "Guerlain Spa", "Historic Luxury"],
            mapQuery: "The Plaza Hotel Fifth Avenue New York"
          }
        ],
        restaurants: [
          {
            name: "Joe's Pizza Greenwich Village",
            cuisine: "Iconic NY Pizza Slice",
            priceRange: "$ (Budget)",
            rating: 4.8,
            specialty: "Crisp, thin-crust cheese and pepperoni fold slices",
            mapQuery: "Joe's Pizza Carmine St New York"
          },
          {
            name: "Katz's Delicatessen",
            cuisine: "Legendary Jewish Deli",
            priceRange: "$$ (Moderate)",
            rating: 4.7,
            specialty: "Monumental hot pastrami on rye with deli mustard and pickles",
            mapQuery: "Katz's Delicatessen Houston St New York"
          },
          {
            name: "Los Tacos No. 1",
            cuisine: "Authentic Mexican Street Food",
            priceRange: "$ (Budget)",
            rating: 4.8,
            specialty: "Marinated Adobada pork tacos on fresh handmade corn tortillas",
            mapQuery: "Los Tacos No 1 Chelsea Market New York"
          }
        ]
      },
      {
        id: "capetown",
        name: "Cape Town",
        country: "South Africa",
        category: "Nature",
        budgetCategory: "moderate",
        dailyEstimateUSD: 85,
        rating: 4.8,
        imageUrl: "https://images.unsplash.com/photo-1580618672591-eb180b1a973f?auto=format&fit=crop&w=700&q=80",
        description: "A stunning coastal haven where dramatic flat-topped mountains meet two roaring oceans, wild penguin colonies, and rolling vineyards.",
        bestTime: "November to March",
        attractions: [
          "Table Mountain Aerial Cableway",
          "Boulders Beach African Penguin Colony",
          "Cape of Good Hope & Cape Point",
          "Kirstenbosch National Botanical Garden",
          "Victoria & Alfred (V&A) Waterfront"
        ],
        tips: {
          transit: "Use Uber for safe, convenient, and very affordable trips between city neighborhoods.",
          packing: "A light windbreaker jacket is useful as coastal winds can pick up quickly.",
          safety: "Check morning weather updates for Table Mountain cableway before heading up."
        },
        hotels: [
          {
            name: "Atlantic Point Backpackers",
            tier: "budget",
            pricePerNight: 22,
            rating: 4.6,
            amenities: ["Pool & BBQ area", "Free WiFi", "Tour Desk", "Near Waterfront"],
            mapQuery: "Atlantic Point Backpackers Cape Town"
          },
          {
            name: "The Backpack Boutique Hotel",
            tier: "standard",
            pricePerNight: 85,
            rating: 4.7,
            amenities: ["Table Mountain Views", "Eco-friendly", "Cafe & Bar", "Swimming Pool"],
            mapQuery: "The Backpack Boutique Cape Town"
          },
          {
            name: "One&Only Cape Town Resort",
            tier: "premium",
            pricePerNight: 420,
            rating: 4.9,
            amenities: ["Private Island Spa", "Nobu Restaurant", "Waterfront Marina Views"],
            mapQuery: "One and Only Cape Town"
          }
        ],
        restaurants: [
          {
            name: "Eastern Food Bazaar",
            cuisine: "Vibrant Street Food Hall",
            priceRange: "$ (Budget)",
            rating: 4.6,
            specialty: "Authentic Durban Bunny Chow, lamb shawarma, and fresh samosas",
            mapQuery: "Eastern Food Bazaar Cape Town"
          },
          {
            name: "Kloof Street House",
            cuisine: "Eclectic Victorian Dining",
            priceRange: "$$ (Moderate)",
            rating: 4.7,
            specialty: "Grilled ostrich fillet, salted caramel cheesecake, and craft cocktails",
            mapQuery: "Kloof Street House Cape Town"
          },
          {
            name: "Fish on the Rocks Hout Bay",
            cuisine: "Fresh Harbor Seafood",
            priceRange: "$ (Budget)",
            rating: 4.5,
            specialty: "Golden crispy battered hake and chips with ocean breezes",
            mapQuery: "Fish on the Rocks Hout Bay Cape Town"
          }
        ]
      }
    ];

    /* =================================================================
       2. APPLICATION STATE MANAGEMENT
       Holds the current dynamic variables for active destination,
       itinerary items, and budget numbers.
       ================================================================= */
    const AppState = {
      selectedDestinationId: "paris",
      selectedAttractions: [],
      itineraryDays: 3,
      startDate: "",
      preferredStartTime: "09:00",
      pace: "balanced",
      customItinerary: null,
      currency: "$",
      budget: {
        total: 1200,
        transport: 350,
        hotels: 390,
        food: 220,
        attractions: 120,
        shopping: 80
      }
    };

    /* =================================================================
       3. DOM ELEMENT SELECTORS
       Connecting HTML elements to JavaScript variables.
       ================================================================= */
    // Search & Filters
    const searchInput = document.getElementById("destination-search-input");
    const categorySelect = document.getElementById("category-filter-select");
    const budgetSelect = document.getElementById("budget-filter-select");
    const btnSearch = document.getElementById("btn-trigger-search");
    const categoryChips = document.querySelectorAll(".category-chip");

    // Containers
    const destinationsContainer = document.getElementById("destinations-container");
    const hotelsContainer = document.getElementById("hotels-container");
    const restaurantsContainer = document.getElementById("restaurants-container");
    const smartTipsContainer = document.getElementById("smart-tips-container");
    const itineraryDaysContainer = document.getElementById("itinerary-days-container");

    // Dynamic Labels
    const navSelectedDestName = document.getElementById("nav-selected-dest-name");
    const hotelCurrentDestText = document.getElementById("hotel-current-dest-text");
    const restaurantCurrentDestText = document.getElementById("restaurant-current-dest-text");
    const itineraryDisplayTitle = document.getElementById("itinerary-display-title");
    const itineraryDisplayDates = document.getElementById("itinerary-display-dates");

    // Planner Controls
    const plannerDestSelect = document.getElementById("planner-dest-select");
    const tripStartDateInput = document.getElementById("trip-start-date");
    const tripDurationInput = document.getElementById("trip-duration-days");
    const tripStartTimeSelect = document.getElementById("trip-start-time");
    const tripPaceSelect = document.getElementById("trip-pace-select");
    const plannerAttractionsChecklist = document.getElementById("planner-attractions-checklist");
    const btnGenerateItinerary = document.getElementById("btn-generate-itinerary");
    const btnResetItinerary = document.getElementById("btn-reset-itinerary");
    const btnPrintItinerary = document.getElementById("btn-print-itinerary");

    // Budget Calculator Controls
    const budgetCurrencySelect = document.getElementById("budget-currency");
    const totalBudgetInput = document.getElementById("total-budget-input");
    const costTransportInput = document.getElementById("cost-transport");
    const costHotelsInput = document.getElementById("cost-hotels");
    const costFoodInput = document.getElementById("cost-food");
    const costAttractionsInput = document.getElementById("cost-attractions");
    const costShoppingInput = document.getElementById("cost-shopping");
    const btnAutofillBudget = document.getElementById("btn-autofill-budget");
    const btnResetBudget = document.getElementById("btn-reset-budget");

    // Budget Summary Displays
    const budgetStatusBox = document.getElementById("budget-status-box");
    const budgetStatusLabel = document.getElementById("budget-status-label");
    const budgetRemainingAmount = document.getElementById("budget-remaining-amount");
    const budgetProgressBar = document.getElementById("budget-progress-bar");
    const budgetPercentageText = document.getElementById("budget-percentage-text");
    const budgetSmartTip = document.getElementById("budget-smart-tip");

    const summaryTotalBudget = document.getElementById("summary-total-budget");
    const summaryTotalCost = document.getElementById("summary-total-cost");
    const summaryTransport = document.getElementById("summary-transport");
    const summaryHotels = document.getElementById("summary-hotels");
    const summaryFood = document.getElementById("summary-food");
    const summaryAttractions = document.getElementById("summary-attractions");
    const summaryShopping = document.getElementById("summary-shopping");

    const toastContainer = document.getElementById("toast-container");
    const mapFrame = document.getElementById("map-frame");
    const mapSection = document.getElementById("map-view");
    const mapViewTitle = document.getElementById("map-view-title");
    const mapStatus = document.getElementById("map-status");
    const mapStreetButton = document.getElementById("map-street-button");
    const mapSatelliteButton = document.getElementById("map-satellite-button");
    const mapLocationCache = new Map();
    let mapLookupQueue = Promise.resolve();
    let lastMapLookupTime = 0;
    let activeMapRequest = 0;
    let mapInstance = null;
    let streetTileLayer = null;
    let satelliteTileLayer = null;
    let mapMarker = null;
    let selectedMapLayer = "street";

    /* =================================================================
       4. UTILITY FUNCTIONS (Interactive Maps, Toasts, Dates)
       ================================================================= */
    
    /**
     * Looks up a place using the CORS-enabled Photon geocoder.
     */
    function findMapLocation(query) {
      if (mapLocationCache.has(query)) {
        return Promise.resolve(mapLocationCache.get(query));
      }

      const lookup = mapLookupQueue.then(async () => {
        const delay = Math.max(0, 1000 - (Date.now() - lastMapLookupTime));
        if (delay > 0) {
          await new Promise(resolve => setTimeout(resolve, delay));
        }

        lastMapLookupTime = Date.now();
        const url = `https://photon.komoot.io/api/?limit=1&q=${encodeURIComponent(query)}`;
        const response = await fetch(url, {
          headers: { Accept: "application/json" }
        });
        if (!response.ok) {
          throw new Error(`Location search failed (${response.status}).`);
        }

        const results = await response.json();
        if (!Array.isArray(results.features) || results.features.length === 0) {
          throw new Error(`No map location was found for "${query}".`);
        }

        const coordinates = results.features[0].geometry.coordinates;
        if (!Array.isArray(coordinates) || coordinates.length < 2) {
          throw new Error("The location search returned invalid coordinates.");
        }

        const longitude = Number(coordinates[0]);
        const latitude = Number(coordinates[1]);
        if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) {
          throw new Error("The location search returned invalid coordinates.");
        }

        const location = { latitude, longitude };
        mapLocationCache.set(query, location);
        return location;
      });

      mapLookupQueue = lookup.catch(() => {});
      return lookup;
    }

    function setMapLayer(layerName) {
      selectedMapLayer = layerName === "satellite" ? "satellite" : "street";

      if (mapInstance) {
        if (streetTileLayer && mapInstance.hasLayer(streetTileLayer)) {
          mapInstance.removeLayer(streetTileLayer);
        }
        if (satelliteTileLayer && mapInstance.hasLayer(satelliteTileLayer)) {
          mapInstance.removeLayer(satelliteTileLayer);
        }
        (selectedMapLayer === "satellite" ? satelliteTileLayer : streetTileLayer).addTo(mapInstance);
      }

      mapStreetButton.classList.toggle("is-active", selectedMapLayer === "street");
      mapStreetButton.setAttribute("aria-pressed", String(selectedMapLayer === "street"));
      mapSatelliteButton.classList.toggle("is-active", selectedMapLayer === "satellite");
      mapSatelliteButton.setAttribute("aria-pressed", String(selectedMapLayer === "satellite"));
    }

    function initializeMap(latitude, longitude, title) {
      if (typeof L === "undefined") {
        throw new Error("The map library did not load. Check your internet connection and try again.");
      }

      if (!mapInstance) {
        mapInstance = L.map(mapFrame).setView([latitude, longitude], 13);
        streetTileLayer = L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
          maxZoom: 19,
          attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        });
        satelliteTileLayer = L.tileLayer(
          "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
          {
            maxZoom: 19,
            attribution: "Tiles &copy; Esri — Sources: Esri, Maxar, Earthstar Geographics, and the GIS User Community"
          }
        );
        mapMarker = L.marker([latitude, longitude]).addTo(mapInstance);
        setMapLayer(selectedMapLayer);
      } else {
        mapInstance.setView([latitude, longitude], 13);
        mapMarker.setLatLng([latitude, longitude]);
      }

      const markerLabel = document.createElement("span");
      markerLabel.textContent = title;
      mapMarker.bindPopup(markerLabel);
      mapFrame.setAttribute("aria-label", `Interactive map showing ${title}`);
      window.setTimeout(() => mapInstance.invalidateSize(), 0);
    }

    async function displayMap(query, title, scrollToMap = false) {
      const requestId = ++activeMapRequest;
      mapViewTitle.textContent = title;
      mapStatus.textContent = "Loading map location...";
      mapStatus.hidden = false;
      if (scrollToMap) {
        mapSection.scrollIntoView({ behavior: "smooth", block: "start" });
      }

      try {
        const location = await findMapLocation(query);
        if (requestId !== activeMapRequest) return;

        initializeMap(location.latitude, location.longitude, title);
        mapStatus.hidden = true;
      } catch (error) {
        if (requestId !== activeMapRequest) return;

        console.error("Map location error:", error);
        mapStatus.textContent = `Could not load this map. ${error.message} Check your internet connection and try again.`;
        showToast("Could not load map location", "⚠️");
      }
    }

    /**
     * Displays a friendly toast notification in the corner of the screen.
     */
    function showToast(message, icon = "ℹ️") {
      const toast = document.createElement("div");
      toast.className = "toast-msg";
      toast.innerHTML = `<span>${icon}</span> <span>${message}</span>`;
      toastContainer.appendChild(toast);

      setTimeout(() => {
        toast.style.opacity = "0";
        toast.style.transform = "translateY(15px)";
        toast.style.transition = "all 0.3s ease";
        setTimeout(() => toast.remove(), 300);
      }, 3500);
    }

    /**
     * Formats a number to currency with chosen symbol.
     */
    function formatMoney(amount) {
      return `${AppState.currency}${Number(amount).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    }

    /**
     * Helper to retrieve currently selected destination object.
     */
    function getCurrentDestination() {
      return DESTINATIONS_DATA.find(d => d.id === AppState.selectedDestinationId) || DESTINATIONS_DATA[0];
    }

    /* =================================================================
       5. RENDERING FUNCTIONS
       ================================================================= */

    /**
     * Renders destination cards with search filter support.
     */
    function renderDestinations(filterText = "", category = "all", budgetCat = "all") {
      destinationsContainer.innerHTML = "";
      
      const filtered = DESTINATIONS_DATA.filter(dest => {
        const matchesText = filterText === "" || 
          dest.name.toLowerCase().includes(filterText.toLowerCase()) ||
          dest.country.toLowerCase().includes(filterText.toLowerCase()) ||
          dest.description.toLowerCase().includes(filterText.toLowerCase()) ||
          dest.attractions.some(a => a.toLowerCase().includes(filterText.toLowerCase()));

        const matchesCat = category === "all" || dest.category.toLowerCase() === category.toLowerCase();
        
        let matchesBudget = true;
        if (budgetCat === "budget") matchesBudget = dest.dailyEstimateUSD < 100;
        else if (budgetCat === "moderate") matchesBudget = dest.dailyEstimateUSD >= 100 && dest.dailyEstimateUSD <= 200;
        else if (budgetCat === "luxury") matchesBudget = dest.dailyEstimateUSD > 200;

        return matchesText && matchesCat && matchesBudget;
      });

      if (filtered.length === 0) {
        destinationsContainer.innerHTML = `
          <div style="grid-column: 1 / -1; text-align: center; padding: 3rem; background: white; border-radius: 14px; border: 1px dashed var(--border);">
            <div style="font-size: 2.5rem; margin-bottom: 8px;">🔍</div>
            <h3 style="font-size: 1.25rem; font-weight: 700; margin-bottom: 6px;">No destinations matched your criteria</h3>
            <p style="color: var(--text-muted); margin-bottom: 14px;">Try searching for another keyword or reset the category filters.</p>
            <button class="btn btn-primary" onclick="resetFilters()">Reset All Filters</button>
          </div>
        `;
        return;
      }

      filtered.forEach(dest => {
        const isSelected = dest.id === AppState.selectedDestinationId;
        const card = document.createElement("div");
        card.className = `destination-card ${isSelected ? 'active-destination' : ''}`;
        
        const attractionsListHtml = dest.attractions
          .slice(0, 3)
          .map(att => `<span class="attraction-pill">📍 ${att}</span>`)
          .join("");

        card.innerHTML = `
          <div class="destination-image-box">
            <img src="${dest.imageUrl}" alt="${dest.name}" class="destination-img" loading="lazy">
            <span class="dest-badge-category">${dest.category}</span>
            <span class="dest-badge-cost">~$${dest.dailyEstimateUSD} / day</span>
          </div>

          <div class="destination-body">
            <div class="destination-title-row">
              <div>
                <h3 class="destination-name">${dest.name}</h3>
                <span class="destination-country">${dest.country}</span>
              </div>
              <div class="destination-rating">★ ${dest.rating}</div>
            </div>

            <p class="destination-desc">${dest.description}</p>

            <div class="attractions-title">Top Attractions:</div>
            <div class="attractions-tags">
              ${attractionsListHtml}
              <span class="attraction-pill">+${dest.attractions.length - 3} more</span>
            </div>

            <div class="destination-footer-meta">
              <div class="best-time-text">
                Best time: <strong>${dest.bestTime}</strong>
              </div>
              <button 
                class="btn ${isSelected ? 'btn-primary' : 'btn-outline'} btn-sm btn-select-dest" 
                data-id="${dest.id}"
              >
                ${isSelected ? '✓ Selected' : 'Plan Trip →'}
              </button>
            </div>
          </div>
        `;

        destinationsContainer.appendChild(card);
      });

      // Attach click events for destination selection
      document.querySelectorAll(".btn-select-dest").forEach(btn => {
        btn.addEventListener("click", (e) => {
          const destId = e.currentTarget.getAttribute("data-id");
          selectDestination(destId);
        });
      });
    }

    /**
     * Renders Hotel suggestions based on current destination.
     */
    function renderHotels() {
      const dest = getCurrentDestination();
      hotelsContainer.innerHTML = "";
      hotelCurrentDestText.textContent = `${dest.name}, ${dest.country}`;

      dest.hotels.forEach(hotel => {
        const card = document.createElement("div");
        card.className = "service-card";

        const tagClass = hotel.tier === 'budget' ? 'tag-budget' : (hotel.tier === 'standard' ? 'tag-standard' : 'tag-premium');
        const amenitiesHtml = hotel.amenities
          .map(a => `<span class="amenity-chip">✓ ${a}</span>`)
          .join("");

        card.innerHTML = `
          <div class="service-header">
            <div>
              <h3 class="service-name">${hotel.name}</h3>
              <div style="font-size: 0.82rem; color: var(--text-muted); margin-top: 2px;">📍 ${dest.name}</div>
            </div>
            <span class="service-category-tag ${tagClass}">${hotel.tier}</span>
          </div>

          <div class="service-price-row">
            <span class="service-price">${formatMoney(hotel.pricePerNight)}</span>
            <span class="service-price-note">/ night (sample estimate)</span>
          </div>

          <div class="service-amenities">
            ${amenitiesHtml}
          </div>

          <div class="service-actions">
            <button
              type="button"
              data-map-query="${hotel.mapQuery}"
              data-map-title="${hotel.name}"
              class="btn btn-map" 
              style="flex: 1;"
            >
              <span>🗺️ View on Maps</span>
            </button>
            <button 
              class="btn btn-outline btn-sm btn-apply-hotel" 
              data-price="${hotel.pricePerNight}"
              data-name="${hotel.name}"
              title="Apply this hotel cost to your Budget Planner"
            >
              <span>+ Apply to Budget</span>
            </button>
          </div>
        `;

        hotelsContainer.appendChild(card);
      });

      // Bind apply-hotel buttons
      document.querySelectorAll(".btn-apply-hotel").forEach(btn => {
        btn.addEventListener("click", (e) => {
          const price = parseFloat(e.currentTarget.getAttribute("data-price"));
          const name = e.currentTarget.getAttribute("data-name");
          const totalDays = parseInt(tripDurationInput.value, 10) || 3;
          const totalHotelCost = price * totalDays;
          
          costHotelsInput.value = totalHotelCost;
          calculateBudget();
          showToast(`Applied ${name} (${totalDays} nights = ${formatMoney(totalHotelCost)}) to Budget!`, "🏨");
        });
      });
    }

    /**
     * Renders Restaurant suggestions for current destination.
     */
    function renderRestaurants() {
      const dest = getCurrentDestination();
      restaurantsContainer.innerHTML = "";
      restaurantCurrentDestText.textContent = `${dest.name}, ${dest.country}`;

      dest.restaurants.forEach(rest => {
        const card = document.createElement("div");
        card.className = "service-card";

        card.innerHTML = `
          <div class="service-header">
            <div>
              <h3 class="service-name">${rest.name}</h3>
              <div style="font-size: 0.82rem; color: var(--text-muted); margin-top: 2px;">🍽️ ${rest.cuisine}</div>
            </div>
            <div style="font-weight: 700; color: #b45309; font-size: 0.85rem;">★ ${rest.rating}</div>
          </div>

          <div class="service-price-row">
            <span style="font-weight: 700; color: #047857; font-size: 0.95rem;">Price: ${rest.priceRange}</span>
          </div>

          <div style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 10px; margin-bottom: 16px;">
            <div style="font-size: 0.78rem; font-weight: 700; text-transform: uppercase; color: #64748b; margin-bottom: 2px;">Must-Try Dish:</div>
            <div style="font-size: 0.88rem; color: #1e293b; font-weight: 600;">✨ ${rest.specialty}</div>
          </div>

          <div class="service-actions">
            <button
              type="button"
              data-map-query="${rest.mapQuery}"
              data-map-title="${rest.name}"
              class="btn btn-map" 
              style="flex: 1;"
            >
              <span>🗺️ Find on Map</span>
            </button>
          </div>
        `;

        restaurantsContainer.appendChild(card);
      });
    }

    /**
     * Renders Smart Travel Suggestions (Transit, Packing, Safety, Timing).
     */
    function renderSmartTips() {
      const dest = getCurrentDestination();
      smartTipsContainer.innerHTML = "";

      const tipsList = [
        {
          title: "Public Transit & Getting Around",
          icon: "🚇",
          desc: dest.tips.transit
        },
        {
          title: "Recommended Packing List",
          icon: "🎒",
          desc: dest.tips.packing
        },
        {
          title: "Local Etiquette & Safety Advice",
          icon: "🛡️",
          desc: dest.tips.safety
        },
        {
          title: "Best Season to Travel",
          icon: "🌤️",
          desc: `Ideal weather and events are generally between ${dest.bestTime}. Always book top museum admissions at least 2 weeks in advance.`
        }
      ];

      tipsList.forEach(tip => {
        const tipEl = document.createElement("div");
        tipEl.className = "tip-card";
        tipEl.innerHTML = `
          <div class="tip-icon">${tip.icon}</div>
          <h4 class="tip-title">${tip.title}</h4>
          <p class="tip-desc">${tip.desc}</p>
        `;
        smartTipsContainer.appendChild(tipEl);
      });
    }

    /**
     * Populates the Planner Attraction Checkboxes based on selected destination.
     */
    function populatePlannerAttractionsChecklist() {
      const dest = getCurrentDestination();
      plannerAttractionsChecklist.innerHTML = "";

      dest.attractions.forEach((att, idx) => {
        const label = document.createElement("label");
        label.className = "checkbox-item";
        label.innerHTML = `
          <input type="checkbox" value="${att}" checked>
          <span>${att}</span>
        `;
        plannerAttractionsChecklist.appendChild(label);
      });
    }

    /**
     * Populates Destination Dropdown in Planner.
     */
    function populatePlannerDropdown() {
      plannerDestSelect.innerHTML = "";
      DESTINATIONS_DATA.forEach(dest => {
        const option = document.createElement("option");
        option.value = dest.id;
        option.textContent = `${dest.name} (${dest.country})`;
        if (dest.id === AppState.selectedDestinationId) {
          option.selected = true;
        }
        plannerDestSelect.appendChild(option);
      });
    }

    /* =================================================================
       6. ITINERARY GENERATOR ALGORITHM
       Generates realistic, time-based daily itineraries according to:
       - Starting Date & Time
       - Number of days
       - Selected attractions
       - Sightseeing Pace (Relaxed, Balanced, Fast)
       - Local meals and rest breaks
       ================================================================= */
    function generateItinerary() {
      const dest = getCurrentDestination();
      const numDays = Math.min(Math.max(parseInt(tripDurationInput.value, 10) || 3, 1), 7);
      const pace = tripPaceSelect.value;
      const startTimeStr = tripStartTimeSelect.value || "09:00";

      // Collect checked attractions
      const checkedBoxes = plannerAttractionsChecklist.querySelectorAll("input[type='checkbox']:checked");
      let selectedAttractions = Array.from(checkedBoxes).map(cb => cb.value);

      // If user unchecked everything, fall back to default destination attractions
      if (selectedAttractions.length === 0) {
        selectedAttractions = [...dest.attractions];
      }

      // Determine starting date
      let baseDate = new Date();
      if (tripStartDateInput.value) {
        baseDate = new Date(tripStartDateInput.value);
      } else {
        // Default to tomorrow
        baseDate.setDate(baseDate.getDate() + 1);
        tripStartDateInput.value = baseDate.toISOString().split("T")[0];
      }

      // Determine slots per day according to pace
      // Relaxed = 1-2 sights/day, Balanced = 2-3 sights/day, Fast = 3-4 sights/day
      let sightsPerDay = 2;
      if (pace === "balanced") sightsPerDay = 3;
      if (pace === "fast") sightsPerDay = 4;

      const scheduleDays = [];
      let attractionIndex = 0;

      // Available meal names from destination data
      const restaurants = dest.restaurants;

      for (let day = 1; day <= numDays; day++) {
        const currentDate = new Date(baseDate);
        currentDate.setDate(baseDate.getDate() + (day - 1));
        const dateFormatted = currentDate.toLocaleDateString("en-US", { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' });

        const activities = [];
        let [currentHour, currentMin] = startTimeStr.split(":").map(Number);

        // Helper to format time to 12-hour AM/PM
        function formatTime(h, m) {
          const period = h >= 12 ? "PM" : "AM";
          const displayH = h % 12 === 0 ? 12 : h % 12;
          const displayM = m < 10 ? `0${m}` : m;
          return `${displayH}:${displayM} ${period}`;
        }

        // 1. Breakfast
        activities.push({
          id: `act-${day}-breakfast`,
          time: formatTime(currentHour, currentMin),
          title: "Morning Breakfast & Coffee",
          desc: `Enjoy local breakfast and artisan beverages near your accommodation.`,
          type: "food"
        });

        // 2. First Morning Attraction
        currentHour += 1;
        currentMin = 15;
        const sight1 = selectedAttractions[attractionIndex % selectedAttractions.length];
        attractionIndex++;

        activities.push({
          id: `act-${day}-sight-1`,
          time: formatTime(currentHour, currentMin),
          title: `Visit ${sight1}`,
          desc: `Explore key exhibits, snap panoramic photos, and learn local history.`,
          type: "sight"
        });

        // 3. Lunch Break
        currentHour = 12;
        currentMin = 45;
        const lunchSpot = restaurants[(day - 1) % restaurants.length];
        activities.push({
          id: `act-${day}-lunch`,
          time: formatTime(currentHour, currentMin),
          title: `Lunch at ${lunchSpot.name}`,
          desc: `Sample signature dishes: ${lunchSpot.specialty} (${lunchSpot.priceRange}).`,
          type: "food"
        });

        // 4. Afternoon Attraction
        currentHour = 14;
        currentMin = 30;
        const sight2 = selectedAttractions[attractionIndex % selectedAttractions.length];
        attractionIndex++;

        activities.push({
          id: `act-${day}-sight-2`,
          time: formatTime(currentHour, currentMin),
          title: `Explore ${sight2}`,
          desc: `Discover local culture, scenic walks, and nearby heritage architecture.`,
          type: "sight"
        });

        // 5. Additional sight for Balanced / Fast Pace
        if (sightsPerDay >= 3) {
          currentHour = 17;
          currentMin = 0;
          const sight3 = selectedAttractions[attractionIndex % selectedAttractions.length];
          attractionIndex++;

          activities.push({
            id: `act-${day}-sight-3`,
            title: `Evening Stroll at ${sight3}`,
            time: formatTime(currentHour, currentMin),
            desc: `Golden hour views, souvenir shopping, and leisure photography.`,
            type: "sight"
          });
        }

        // 6. Dinner & Evening Leisure
        currentHour = 19;
        currentMin = 30;
        const dinnerSpot = restaurants[day % restaurants.length];
        activities.push({
          id: `act-${day}-dinner`,
          time: formatTime(currentHour, currentMin),
          title: `Dinner & Nightlife at ${dinnerSpot.name}`,
          desc: `Relax with local delicacies and evening city atmosphere.`,
          type: "food"
        });

        scheduleDays.push({
          dayNumber: day,
          dateStr: dateFormatted,
          activities: activities
        });
      }

      AppState.customItinerary = scheduleDays;
      renderItineraryView();
      saveStateToLocalStorage();
      showToast(`Generated ${numDays}-Day Itinerary for ${dest.name}!`, "✨");
    }

    /**
     * Renders the generated Itinerary into the DOM.
     */
    function renderItineraryView() {
      const dest = getCurrentDestination();
      const scheduleDays = AppState.customItinerary;

      if (!scheduleDays || scheduleDays.length === 0) {
        itineraryDaysContainer.innerHTML = `
          <div style="text-align: center; padding: 2rem; color: var(--text-muted);">
            Click <strong>Generate Plan</strong> to build your customized travel itinerary!
          </div>
        `;
        return;
      }

      itineraryDisplayTitle.textContent = `Daily Itinerary: ${dest.name} (${scheduleDays.length} Days)`;
      itineraryDisplayDates.textContent = `Pace: ${AppState.pace.toUpperCase()} | Starting from ${scheduleDays[0].dateStr}`;

      itineraryDaysContainer.innerHTML = "";

      scheduleDays.forEach(dayPlan => {
        const dayCard = document.createElement("div");
        dayCard.className = "day-schedule-card";
        dayCard.id = `day-card-${dayPlan.dayNumber}`;

        const timelineItemsHtml = dayPlan.activities.map(act => {
          const icon = act.type === "food" ? "🍴" : "🏛️";
          return `
            <div class="timeline-item" id="${act.id}">
              <div class="timeline-time-badge">${act.time}</div>
              <div class="timeline-content-card">
                <div>
                  <div class="timeline-activity-title">
                    <span>${icon}</span>
                    <span>${act.title}</span>
                  </div>
                  <div class="timeline-activity-desc">${act.desc}</div>
                </div>
                <button 
                  class="timeline-item-btn-remove" 
                  onclick="removeItineraryItem(${dayPlan.dayNumber}, '${act.id}')"
                  title="Remove this activity"
                >
                  ✕
                </button>
              </div>
            </div>
          `;
        }).join("");

        dayCard.innerHTML = `
          <div class="day-header">
            <h4 class="day-title">
              <span>📅</span> Day ${dayPlan.dayNumber}
            </h4>
            <span class="day-date-tag">${dayPlan.dateStr}</span>
          </div>

          <div class="timeline-list" id="timeline-list-${dayPlan.dayNumber}">
            ${timelineItemsHtml}
          </div>

          <!-- Add custom activity row -->
          <div class="add-activity-row">
            <input 
              type="text" 
              placeholder="Add custom place or note (e.g. 04:00 PM - Sunset boat ride)" 
              class="form-control" 
              id="input-add-act-${dayPlan.dayNumber}"
              style="font-size: 0.85rem; padding: 7px 10px;"
            >
            <button 
              class="btn btn-primary btn-sm" 
              onclick="addCustomItineraryItem(${dayPlan.dayNumber})"
            >
              + Add
            </button>
          </div>
        `;

        itineraryDaysContainer.appendChild(dayCard);
      });
    }

    /**
     * Removes an activity from a day's schedule.
     */
    window.removeItineraryItem = function(dayNumber, activityId) {
      if (!AppState.customItinerary) return;

      const dayObj = AppState.customItinerary.find(d => d.dayNumber === dayNumber);
      if (dayObj) {
        dayObj.activities = dayObj.activities.filter(a => a.id !== activityId);
        renderItineraryView();
        saveStateToLocalStorage();
        showToast("Activity removed from schedule", "🗑️");
      }
    };

    /**
     * Adds a custom user activity to a specific day.
     */
    window.addCustomItineraryItem = function(dayNumber) {
      const inputEl = document.getElementById(`input-add-act-${dayNumber}`);
      if (!inputEl) return;
      const text = inputEl.value.trim();

      if (!text) {
        showToast("Please enter an activity name first!", "⚠️");
        return;
      }

      const dayObj = AppState.customItinerary.find(d => d.dayNumber === dayNumber);
      if (dayObj) {
        // Parse sample time if user provided e.g. "03:00 PM - Visit Garden"
        let time = "Flexible";
        let title = text;
        if (text.includes("-")) {
          const parts = text.split("-");
          time = parts[0].trim();
          title = parts.slice(1).join("-").trim();
        }

        const newId = `act-${dayNumber}-custom-${Date.now()}`;
        dayObj.activities.push({
          id: newId,
          time: time,
          title: title,
          desc: "Custom travel stop added by user.",
          type: "custom"
        });

        inputEl.value = "";
        renderItineraryView();
        saveStateToLocalStorage();
        showToast("Custom activity added to Day " + dayNumber, "✅");
      }
    };

    /* =================================================================
       7. BUDGET CALCULATION ENGINE
       Recalculates total cost, remaining balance, and triggers visual alerts.
       ================================================================= */
    function calculateBudget() {
      // Read current inputs
      const totalBudget = parseFloat(totalBudgetInput.value) || 0;
      const transportCost = parseFloat(costTransportInput.value) || 0;
      const hotelsCost = parseFloat(costHotelsInput.value) || 0;
      const foodCost = parseFloat(costFoodInput.value) || 0;
      const attractionsCost = parseFloat(costAttractionsInput.value) || 0;
      const shoppingCost = parseFloat(costShoppingInput.value) || 0;

      // Sum estimated expenses
      const totalEstimatedCost = transportCost + hotelsCost + foodCost + attractionsCost + shoppingCost;
      const remainingBalance = totalBudget - totalEstimatedCost;

      // Calculate percentage
      let percentage = totalBudget > 0 ? (totalEstimatedCost / totalBudget) * 100 : 0;
      percentage = Math.max(0, percentage);

      // Update Summary Table
      summaryTotalBudget.textContent = formatMoney(totalBudget);
      summaryTotalCost.textContent = formatMoney(totalEstimatedCost);
      summaryTransport.textContent = formatMoney(transportCost);
      summaryHotels.textContent = formatMoney(hotelsCost);
      summaryFood.textContent = formatMoney(foodCost);
      summaryAttractions.textContent = formatMoney(attractionsCost);
      summaryShopping.textContent = formatMoney(shoppingCost);

      budgetPercentageText.textContent = `${percentage.toFixed(1)}%`;
      budgetProgressBar.style.width = `${Math.min(percentage, 100)}%`;

      // Visual state updates
      budgetStatusBox.className = "budget-status-box";

      if (remainingBalance >= 0) {
        if (percentage >= 85) {
          // Warning: close to budget limit
          budgetStatusBox.classList.add("status-warning");
          budgetStatusLabel.textContent = "Close to Budget Limit";
          budgetRemainingAmount.textContent = formatMoney(remainingBalance);
          budgetProgressBar.style.backgroundColor = "var(--warning)";
          budgetSmartTip.innerHTML = `⚠️ <strong>Watch out:</strong> You have used ${percentage.toFixed(1)}% of your budget. Keep a small buffer for unexpected local transit or souvenirs.`;
        } else {
          // Healthy: under budget
          budgetStatusBox.classList.add("status-under");
          budgetStatusLabel.textContent = "Remaining Budget (Surplus)";
          budgetRemainingAmount.textContent = `+${formatMoney(remainingBalance)}`;
          budgetProgressBar.style.backgroundColor = "var(--success)";
          budgetSmartTip.innerHTML = `✅ <strong>Looking Great:</strong> You are well within your budget with ${formatMoney(remainingBalance)} remaining. Great job managing your trip funds!`;
        }
      } else {
        // Danger: over budget!
        budgetStatusBox.classList.add("status-over");
        budgetStatusLabel.textContent = "Budget Deficit (Over Budget!)";
        budgetRemainingAmount.textContent = `-${formatMoney(Math.abs(remainingBalance))}`;
        budgetProgressBar.style.backgroundColor = "var(--danger)";
        budgetSmartTip.innerHTML = `🚨 <strong>Over Budget:</strong> You are exceeding your set limit by ${formatMoney(Math.abs(remainingBalance))}. Consider choosing a budget hostel or reducing dining/shopping allocations.`;
      }

      // Save to AppState
      AppState.budget = {
        total: totalBudget,
        transport: transportCost,
        hotels: hotelsCost,
        food: foodCost,
        attractions: attractionsCost,
        shopping: shoppingCost
      };

      saveStateToLocalStorage();
    }

    /**
     * Auto-fills realistic budget estimates based on the selected destination and number of days.
     */
    function autoCalculateBudgetEstimates() {
      const dest = getCurrentDestination();
      const numDays = parseInt(tripDurationInput.value, 10) || 3;

      // Pick standard hotel sample rate
      const hotelRate = dest.hotels[1]?.pricePerNight || 100;
      const hotelTotal = hotelRate * numDays;

      // Realistic meal cost: ~$40-$60/day
      const foodTotal = 50 * numDays;

      // Attractions tickets estimate
      const attractionsTotal = 25 * numDays;

      // Transit estimate: Flights + metro (~$250)
      const transportTotal = dest.dailyEstimateUSD > 150 ? 400 : 250;

      // Souvenirs & miscellaneous buffer
      const shoppingTotal = 30 * numDays;

      const suggestedTotal = Math.ceil((hotelTotal + foodTotal + attractionsTotal + transportTotal + shoppingTotal) * 1.15);

      totalBudgetInput.value = suggestedTotal;
      costTransportInput.value = transportTotal;
      costHotelsInput.value = hotelTotal;
      costFoodInput.value = foodTotal;
      costAttractionsInput.value = attractionsTotal;
      costShoppingInput.value = shoppingTotal;

      calculateBudget();
      showToast(`Auto-estimated ${numDays}-day budget for ${dest.name}!`, "🪄");
    }

    /* =================================================================
       8. CONTROLLER & EVENT LISTENERS
       Binds UI actions to JavaScript logic.
       ================================================================= */

    /**
     * Changes the active destination and syncs all sections.
     */
    function selectDestination(destId) {
      AppState.selectedDestinationId = destId;
      const dest = getCurrentDestination();
      displayMap(`${dest.name}, ${dest.country}`, `${dest.name}, ${dest.country}`);

      // Update Nav & Headers
      navSelectedDestName.textContent = dest.name;
      plannerDestSelect.value = dest.id;

      // Re-render sections
      renderDestinations(searchInput.value.trim(), categorySelect.value, budgetSelect.value);
      renderHotels();
      renderRestaurants();
      renderSmartTips();
      populatePlannerAttractionsChecklist();

      // Re-generate fresh schedule
      generateItinerary();

      showToast(`Active destination set to ${dest.name}, ${dest.country}!`, "📍");
      saveStateToLocalStorage();
    }

    /**
     * Resets search filters back to default.
     */
    window.resetFilters = function() {
      searchInput.value = "";
      categorySelect.value = "all";
      budgetSelect.value = "all";
      categoryChips.forEach(chip => chip.classList.remove("active"));
      document.querySelector(".category-chip[data-cat='all']").classList.add("active");
      renderDestinations();
      showToast("Search filters reset", "🔄");
    };

    // Search & Filter event bindings
    searchInput.addEventListener("input", () => {
      renderDestinations(searchInput.value.trim(), categorySelect.value, budgetSelect.value);
    });

    categorySelect.addEventListener("change", () => {
      // Sync chip active status
      categoryChips.forEach(chip => {
        chip.classList.toggle("active", chip.getAttribute("data-cat") === categorySelect.value);
      });
      renderDestinations(searchInput.value.trim(), categorySelect.value, budgetSelect.value);
    });

    budgetSelect.addEventListener("change", () => {
      renderDestinations(searchInput.value.trim(), categorySelect.value, budgetSelect.value);
    });

    btnSearch.addEventListener("click", () => {
      renderDestinations(searchInput.value.trim(), categorySelect.value, budgetSelect.value);
      // Smooth scroll to destinations section
      document.getElementById("destinations").scrollIntoView({ behavior: "smooth" });
    });

    // Quick Category Chips Click Handlers
    categoryChips.forEach(chip => {
      chip.addEventListener("click", () => {
        categoryChips.forEach(c => c.classList.remove("active"));
        chip.classList.add("active");

        const selectedCat = chip.getAttribute("data-cat");
        categorySelect.value = selectedCat;
        renderDestinations(searchInput.value.trim(), selectedCat, budgetSelect.value);
      });
    });

    // Planner Dropdown change
    plannerDestSelect.addEventListener("change", (e) => {
      selectDestination(e.target.value);
    });

    // Generate Itinerary Button
    btnGenerateItinerary.addEventListener("click", () => {
      AppState.pace = tripPaceSelect.value;
      generateItinerary();
    });

    // Reset Itinerary Button
    btnResetItinerary.addEventListener("click", () => {
      tripDurationInput.value = 3;
      tripStartTimeSelect.value = "09:00";
      tripPaceSelect.value = "balanced";
      populatePlannerAttractionsChecklist();
      generateItinerary();
      showToast("Itinerary reset to default settings", "↺");
    });

    // Print Itinerary / Export to PDF
    btnPrintItinerary.addEventListener("click", () => {
      window.print();
    });

    // Budget Input dynamic recalculation
    document.querySelectorAll(".budget-calc-input, #total-budget-input").forEach(input => {
      input.addEventListener("input", calculateBudget);
    });

    // Currency Switcher
    budgetCurrencySelect.addEventListener("change", (e) => {
      AppState.currency = e.target.value;
      renderHotels();
      calculateBudget();
      showToast(`Currency changed to ${AppState.currency}`, "💱");
    });

    // Auto-fill budget button
    btnAutofillBudget.addEventListener("click", autoCalculateBudgetEstimates);

    // Reset budget button
    btnResetBudget.addEventListener("click", () => {
      totalBudgetInput.value = 1200;
      costTransportInput.value = 350;
      costHotelsInput.value = 390;
      costFoodInput.value = 220;
      costAttractionsInput.value = 120;
      costShoppingInput.value = 80;
      calculateBudget();
      showToast("Budget reset to default values", "↺");
    });

    /* =================================================================
       9. LOCALSTORAGE PERSISTENCE
       Saves the user's customized trip in the browser so refreshing does
       not erase their hard work!
       ================================================================= */
    const STORAGE_KEY = "smart_travel_planner_state_v1";

    function saveStateToLocalStorage() {
      try {
        const stateToSave = {
          selectedDestinationId: AppState.selectedDestinationId,
          customItinerary: AppState.customItinerary,
          budget: AppState.budget,
          currency: AppState.currency,
          duration: tripDurationInput.value,
          startDate: tripStartDateInput.value,
          startTime: tripStartTimeSelect.value,
          pace: tripPaceSelect.value
        };
        localStorage.setItem(STORAGE_KEY, JSON.stringify(stateToSave));
      } catch (err) {
        console.warn("LocalStorage save error:", err);
      }
    }

    function loadStateFromLocalStorage() {
      try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (!saved) return false;

        const parsed = JSON.parse(saved);
        if (parsed.selectedDestinationId) AppState.selectedDestinationId = parsed.selectedDestinationId;
        if (parsed.currency) {
          AppState.currency = parsed.currency;
          budgetCurrencySelect.value = parsed.currency;
        }
        if (parsed.duration) tripDurationInput.value = parsed.duration;
        if (parsed.startDate) tripStartDateInput.value = parsed.startDate;
        if (parsed.startTime) tripStartTimeSelect.value = parsed.startTime;
        if (parsed.pace) tripPaceSelect.value = parsed.pace;

        if (parsed.budget) {
          totalBudgetInput.value = parsed.budget.total || 1200;
          costTransportInput.value = parsed.budget.transport || 350;
          costHotelsInput.value = parsed.budget.hotels || 390;
          costFoodInput.value = parsed.budget.food || 220;
          costAttractionsInput.value = parsed.budget.attractions || 120;
          costShoppingInput.value = parsed.budget.shopping || 80;
        }

        if (parsed.customItinerary) {
          AppState.customItinerary = parsed.customItinerary;
        }

        return true;
      } catch (err) {
        console.warn("LocalStorage load error:", err);
        return false;
      }
    }

    /* =================================================================
       10. APPLICATION INITIALIZATION
       Runs on initial page load.
       ================================================================= */
    function initApp() {
      const contactForm = document.getElementById("contact-form");
      const contactStatus = document.getElementById("contact-status");
      if (contactForm) {
        contactForm.addEventListener("submit", async event => {
          event.preventDefault();
          const submitButton = contactForm.querySelector("button[type='submit']");
          submitButton.disabled = true;
          contactStatus.textContent = "Sending your message...";
          try {
            const formData = new FormData(contactForm);
            const response = await fetch("/api/contact", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(Object.fromEntries(formData.entries()))
            });
            const result = await response.json();
            if (!response.ok) throw new Error(result.error || `Message could not be sent (${response.status}).`);
            contactStatus.textContent = "Thank you! Your message has been received.";
            contactForm.reset();
          } catch (error) {
            console.error("Contact message error:", error);
            contactStatus.textContent = error.message || "Your message could not be sent. Please try again.";
          } finally {
            submitButton.disabled = false;
          }
        });
      }

      const paymentModal = document.getElementById("payment-modal");
      const paymentOpenButton = document.getElementById("btn-open-payment");
      const paymentCloseButton = document.getElementById("payment-close");
      const paymentBackdrop = document.getElementById("payment-backdrop");
      const paymentForm = document.getElementById("payment-form");
      const paymentStatus = document.getElementById("payment-status");
      const cardFields = document.getElementById("card-payment-fields");
      const upiFields = document.getElementById("upi-payment-fields");
      const cardNumberInput = document.getElementById("payment-card-number");
      const cardExpiryInput = document.getElementById("payment-card-expiry");
      const cardCvvInput = document.getElementById("payment-card-cvv");

      const closePayment = () => {
        paymentModal.hidden = true;
        document.body.style.overflow = "";
      };

      const openPayment = () => {
        calculateBudget();
        const destination = getCurrentDestination();
        const total = (parseFloat(costTransportInput.value) || 0)
          + (parseFloat(costHotelsInput.value) || 0)
          + (parseFloat(costFoodInput.value) || 0)
          + (parseFloat(costAttractionsInput.value) || 0)
          + (parseFloat(costShoppingInput.value) || 0);

        document.getElementById("payment-destination").textContent = `${destination.name}, ${destination.country}`;
        document.getElementById("payment-duration").textContent = `${tripDurationInput.value || 3} days`;
        document.getElementById("payment-total").textContent = formatMoney(total);
        document.getElementById("payment-button-total").textContent = formatMoney(total);
        paymentStatus.textContent = "";
        paymentModal.hidden = false;
        document.body.style.overflow = "hidden";
      };

      paymentOpenButton.addEventListener("click", openPayment);
      paymentCloseButton.addEventListener("click", closePayment);
      paymentBackdrop.addEventListener("click", closePayment);

      document.querySelectorAll('input[name="payment-method"]').forEach(input => {
        input.addEventListener("change", () => {
          const isCard = input.value === "card" && input.checked;
          cardFields.hidden = !isCard;
          upiFields.hidden = isCard;
          cardFields.querySelectorAll("input").forEach(field => field.required = isCard);
          document.getElementById("payment-upi-id").required = !isCard;
          document.querySelectorAll(".payment-method").forEach(method => {
            method.classList.toggle("active", method.querySelector("input").checked);
          });
        });
      });

      cardNumberInput.addEventListener("input", () => {
        cardNumberInput.value = cardNumberInput.value.replace(/\D/g, "").slice(0, 16).replace(/(.{4})/g, "$1 ").trim();
      });
      cardExpiryInput.addEventListener("input", () => {
        let value = cardExpiryInput.value.replace(/\D/g, "").slice(0, 4);
        if (value.length >= 3) value = `${value.slice(0, 2)}/${value.slice(2)}`;
        cardExpiryInput.value = value;
      });
      cardCvvInput.addEventListener("input", () => {
        cardCvvInput.value = cardCvvInput.value.replace(/\D/g, "").slice(0, 4);
      });

      paymentForm.addEventListener("submit", event => {
        event.preventDefault();
        const selectedMethod = paymentForm.querySelector('input[name="payment-method"]:checked').value;
        if (selectedMethod === "card") {
          const cardDigits = cardNumberInput.value.replace(/\D/g, "");
          if (cardDigits.length !== 16) {
            paymentStatus.style.color = "var(--danger)";
            paymentStatus.textContent = "Enter a valid 16-digit card number.";
            return;
          }
        } else if (!document.getElementById("payment-upi-id").value.includes("@")) {
          paymentStatus.style.color = "var(--danger)";
          paymentStatus.textContent = "Enter a valid UPI ID.";
          return;
        }

        const submitButton = document.getElementById("payment-submit");
        submitButton.disabled = true;
        paymentStatus.style.color = "var(--success)";
        paymentStatus.textContent = "Processing demo payment...";

        window.setTimeout(() => {
          submitButton.disabled = false;
          paymentStatus.textContent = "Payment successful! Your trip is confirmed.";
          showToast("Trip payment completed successfully", "✅");
          paymentForm.reset();
          cardFields.hidden = false;
          upiFields.hidden = true;
          cardFields.querySelectorAll("input").forEach(field => field.required = true);
          document.getElementById("payment-upi-id").required = false;
          document.querySelectorAll(".payment-method").forEach((method, index) => {
            method.classList.toggle("active", index === 0);
          });
        }, 900);
      });

      document.addEventListener("keydown", event => {
        if (event.key === "Escape" && !paymentModal.hidden) closePayment();
      });

      mapStreetButton.addEventListener("click", () => setMapLayer("street"));
      mapSatelliteButton.addEventListener("click", () => setMapLayer("satellite"));

      document.addEventListener("click", event => {
        const mapButton = event.target.closest(".btn-map");
        if (!mapButton) return;

        displayMap(
          mapButton.getAttribute("data-map-query"),
          mapButton.getAttribute("data-map-title"),
          true
        );
      });

      const sidebar = document.getElementById("main-navigation");
      const sidebarToggle = document.getElementById("sidebar-toggle");
      const sidebarToggleIcon = sidebarToggle.querySelector("span");
      const sidebarBackdrop = document.getElementById("sidebar-backdrop");
      const closeSidebar = () => {
        sidebar.classList.remove("is-open");
        sidebarToggle.setAttribute("aria-expanded", "false");
        sidebarToggle.setAttribute("aria-label", "Open navigation");
        sidebarToggleIcon.textContent = "☰";
        sidebarBackdrop.hidden = true;
      };

      sidebarToggle.addEventListener("click", () => {
        const isOpen = sidebar.classList.toggle("is-open");
        sidebarToggle.setAttribute("aria-expanded", String(isOpen));
        sidebarToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
        sidebarToggleIcon.textContent = isOpen ? "×" : "☰";
        sidebarBackdrop.hidden = !isOpen;
      });
      sidebarBackdrop.addEventListener("click", closeSidebar);
      sidebar.querySelectorAll(".nav-links a").forEach(link => {
        link.addEventListener("click", closeSidebar);
      });
      document.addEventListener("keydown", event => {
        if (event.key === "Escape") closeSidebar();
      });

      // Set default tomorrow date if empty
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      tripStartDateInput.value = tomorrow.toISOString().split("T")[0];

      // Prefer the account's saved trip, then fall back to this browser.
      loadStateFromLocalStorage();

      // Populate UI controls
      populatePlannerDropdown();
      populatePlannerAttractionsChecklist();

      // Render initial view
      renderDestinations();
      renderHotels();
      renderRestaurants();
      renderSmartTips();

      // If we didn't have a saved itinerary, generate the default one
      if (!AppState.customItinerary) {
        generateItinerary();
      } else {
        renderItineraryView();
      }

      // Calculate initial budget
      calculateBudget();

      const currentDestination = getCurrentDestination();
      displayMap(`${currentDestination.name}, ${currentDestination.country}`, `${currentDestination.name}, ${currentDestination.country}`);

      console.log("✈️ Smart Travel Planner initialized successfully!");
    }

    // Run initialization once DOM is ready
    document.addEventListener("DOMContentLoaded", initApp);
  