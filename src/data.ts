import { CityData } from "./types";

export const CITIES: CityData[] = [
  {
    id: "new-york",
    name: "NEW YORK CITY",
    subName: "Manhattan, New York",
    population: "8.33 Million",
    metroPopulation: "19.5 Million",
    gdp: "$2.16 Trillion",
    weather: "72°F / 22°C • Clear Sky • Humidity 58% • Wind NW 8mph",
    governor: "Kathy Hochul",
    mayor: "Eric Adams",
    activities: [
      "NYSE Trading Session (Active)",
      "Yankees vs Red Sox (7:05 PM at Yankee Stadium)",
      "Broadway Opening Night (8:00 PM Theatre District)"
    ],
    headlines: [
      {
        title: "Wall Street opens higher amid tech sector resilience",
        detail: "Main indices edged up in morning trading, led by gains in technology and communications stocks. Market volume remains above the 30-day moving average as institutional investors rebalance portfolios for the new fiscal quarter."
      },
      {
        title: "MTA announces major subway signal and service upgrades",
        detail: "The Metropolitan Transportation Authority revealed a $1.2B allocation to modernize communications-based train control (CBTC) systems on several key transit lines, aiming to decrease wait times and improve system-wide reliability."
      },
      {
        title: "Midtown office occupancy reaches post-pandemic high",
        detail: "Commercial real estate metrics show physical office occupancy in Manhattan's core districts reached 58.4% last week. Increased hybrid work compliance and major financial firms mandating five-day schedules are primary drivers."
      }
    ],
    whyExists: "New York became the world's financial and media capital through maritime trade, immigration, finance, and global network effects.",
    cameras: [
      {
        id: "times-square",
        name: "Times Square Hub",
        category: "Tourism",
        description: "Active tourist thoroughfare and commercial billboard nexus.",
        coord: "40.7580° N, 73.9855° W",
        overlayData: ["DENSITY: HIGH", "LUX LEVEL: 940", "PED_COUNT: 2,420/min"],
        youtubeId: "AdVkMC_1TNs",
        videoUrl: "https://player.vimeo.com/external/371433846.sd.mp4?s=236da2f3c0227e1ed9137a96d3e10015f33f2cf1&profile_id=165&oauth2_token_id=57447761"
      },
      {
        id: "wall-street",
        name: "Wall Street Plaza",
        category: "Finance",
        description: "Financial hub centering the New York Stock Exchange floor.",
        coord: "40.7069° N, 73.0113° W",
        overlayData: ["VOL_INDEX: 1.24", "SYS_STATUS: NOMINAL", "DATA_RATE: 4.8 GB/s"],
        youtubeId: "mRe-514tGLg",
        videoUrl: "https://player.vimeo.com/external/435674703.sd.mp4?s=6f48dfc4391307b9a5cca8e57813a48e7ba45fa8&profile_id=165&oauth2_token_id=57447761"
      },
      {
        id: "grand-central",
        name: "Grand Central Terminal",
        category: "Transport",
        description: "Main commuter railway terminal and underground transit nexus.",
        coord: "40.7527° N, 73.9772° W",
        overlayData: ["TRAIN_FLOW: 32/hr", "COMMUTERS: 12,850", "POWER_GRID: ACTIVE"],
        youtubeId: "1-iS7LArMPA",
        videoUrl: "https://player.vimeo.com/external/470355415.sd.mp4?s=a7bfca8a245593cbbe2f82fc464c8c7efbe567a5&profile_id=165&oauth2_token_id=57447761"
      },
      {
        id: "jfk-airport",
        name: "JFK International Runway",
        category: "Transport",
        description: "Major global logistics aviation node.",
        coord: "40.6413° N, 73.7781° W",
        overlayData: ["WIND: NNW 12kts", "FLIGHTS_ARR: 44/hr", "DEP_QUEUE: 12"],
        youtubeId: "v3e5EEXR8-U",
        videoUrl: "https://player.vimeo.com/external/391515293.sd.mp4?s=d00ca4666f7fbc32517865c69784379965d83637&profile_id=165&oauth2_token_id=57447761"
      },
      {
        id: "brooklyn-bridge",
        name: "Brooklyn Bridge View",
        category: "Skyline",
        description: "Panoramic historic suspension bridge structural traverse.",
        coord: "40.7061° N, 73.9969° W",
        overlayData: ["STRUCT_LOAD: 34%", "CAR_FLOW: 120/min", "DECK_TEMP: 68°F"],
        youtubeId: "6lE_i5g0X7M",
        videoUrl: "https://player.vimeo.com/external/421111623.sd.mp4?s=f978028f0907e5b5c9dc5be1969a234032efb6f5&profile_id=165&oauth2_token_id=57447761"
      },
      {
        id: "hudson-river",
        name: "Hudson River Piers",
        category: "Waterfront",
        description: "Industrial shipping lanes and deep-water terminal zone.",
        coord: "40.7245° N, 74.0143° W",
        overlayData: ["TIDE: HIGH (+2.1ft)", "VESSELS: 8 ACTIVE", "WATER_TEMP: 64.2°F"],
        youtubeId: "p3oK3yK_Iic",
        videoUrl: "https://player.vimeo.com/external/474136691.sd.mp4?s=6156e9ec03a4cf13f06871be8fe5ff071ff18d6e&profile_id=165&oauth2_token_id=57447761"
      }
    ]
  },
  {
    id: "chicago",
    name: "CHICAGO",
    subName: "The Loop, Illinois",
    population: "2.71 Million",
    metroPopulation: "9.4 Million",
    gdp: "$764 Billion",
    weather: "68°F / 20°C • Partly Cloudy • Humidity 62% • Wind NE 14mph",
    governor: "J.B. Pritzker",
    mayor: "Brandon Johnson",
    activities: [
      "CBOT Trading Session (Active)",
      "Cubs vs Cardinals (1:20 PM at Wrigley Field)",
      "Millennium Park Concert (6:30 PM Outdoor Pavilion)"
    ],
    headlines: [
      {
        title: "CBOT agricultural futures see active high-volume trading",
        detail: "Wheat and soy options spiked on updated global harvest forecasts. The Chicago Board of Trade reported execution times and liquidity profiles remain exceptionally robust for high-frequency algorithmic routing."
      },
      {
        title: "Metra expands electric line service to southern suburbs",
        detail: "Metra Rail transit board authorized a service expansion with double-decker high-liner cars. The schedule updates seek to integrate emerging outer commuter bases into the central business district."
      },
      {
        title: "Michigan Avenue retail vacancies decline after redevelopment",
        detail: "The Magnificent Mile district reported a 4.2% drop in retail vacancy rates. Adaptive reuse projects transforming classic commercial skyscrapers into boutique hospitality and tech-testing labs have revitalized walking traffic."
      }
    ],
    whyExists: "Chicago developed as the central transshipment rail-hub of North America, bridging industrial eastern networks with western agricultural markets.",
    cameras: [
      {
        id: "chicago-board",
        name: "Chicago Board of Trade",
        category: "Finance",
        description: "Derivatives trade desk and financial trading exchange.",
        coord: "41.8775° N, 87.6322° W",
        overlayData: ["FUTURES: ACTIVE", "VOLUME: +4.8%", "LATENCY: 1.2ms"],
        youtubeId: "W_T9oUoO9uA",
        videoUrl: "https://player.vimeo.com/external/482329388.sd.mp4?s=e7c6b541bb8283f5c9dc5be1969a234032efb6f5&profile_id=165&oauth2_token_id=57447761"
      },
      {
        id: "loop-transit",
        name: "The Loop Elevated Rail",
        category: "Transport",
        description: "High-density downtown intersection transit interchange.",
        coord: "41.8821° N, 87.6278° W",
        overlayData: ["TRAIN_FREQ: 2.5 min", "GRID_LOAD: NOMINAL", "PASSENGERS: 6,400"],
        youtubeId: "pW8h8WzZk9s",
        videoUrl: "https://player.vimeo.com/external/391515293.sd.mp4?s=d00ca4666f7fbc32517865c69784379965d83637&profile_id=165&oauth2_token_id=57447761"
      },
      {
        id: "ohare-runway",
        name: "O'Hare Aviation Deck",
        category: "Transport",
        description: "Critical domestic aviation hub and international freight gate.",
        coord: "41.9742° N, 87.9073° W",
        overlayData: ["VISIBILITY: 10mi", "ARRIVALS: 58/hr", "TERMINAL_CAP: 82%"],
        youtubeId: "v3e5EEXR8-U",
        videoUrl: "https://player.vimeo.com/external/338276136.sd.mp4?s=01362e8bf5283f5c9dc5be1969a234032efb6f5&profile_id=165&oauth2_token_id=57447761"
      },
      {
        id: "michigan-ave",
        name: "Michigan Avenue Plaza",
        category: "Tourism",
        description: "High-volume retail core and historic cultural boulevard.",
        coord: "41.8920° N, 87.6241° W",
        overlayData: ["PED_WALKWAY: ACTIVE", "COUNT: 1,840/min", "WEATHER_ALERT: NONE"],
        youtubeId: "pW8h8WzZk9s",
        videoUrl: "https://player.vimeo.com/external/517602324.sd.mp4?s=231db6fb99583b5c9dc5be1969a234032efb6f5&profile_id=165&oauth2_token_id=57447761"
      },
      {
        id: "lake-michigan",
        name: "Lake Michigan Harbor",
        category: "Waterfront",
        description: "Deepwater commercial port routes and protective breakwater.",
        coord: "41.8917° N, 87.6049° W",
        overlayData: ["WAVE_HT: 1.2ft", "WINDS: NE 14kts", "WATER_QUAL: CLEAR"],
        youtubeId: "pW8h8WzZk9s",
        videoUrl: "https://player.vimeo.com/external/474136691.sd.mp4?s=6156e9ec03a4cf13f06871be8fe5ff071ff18d6e&profile_id=165&oauth2_token_id=57447761"
      },
      {
        id: "chicago-skyline",
        name: "Willis Tower Observation Platform",
        category: "Skyline",
        description: "Strategic high-altitude central skyscraper outlook.",
        coord: "41.8789° N, 87.6359° W",
        overlayData: ["ALTITUDE: 1,353ft", "SWAY_DEV: 0.02%", "BAROMETRIC: 1014mb"],
        youtubeId: "pW8h8WzZk9s",
        videoUrl: "https://player.vimeo.com/external/468823902.sd.mp4?s=34a87a2a6df7ca57530be90800d11da6a908a8a2&profile_id=165&oauth2_token_id=57447761"
      }
    ]
  },
  {
    id: "los-angeles",
    name: "LOS ANGELES",
    subName: "Downtown LA, California",
    population: "3.82 Million",
    metroPopulation: "12.8 Million",
    gdp: "$1.12 Trillion",
    weather: "74°F / 23°C • Clear & Sunny • Humidity 42% • Wind WSW 9mph",
    governor: "Gavin Newsom",
    mayor: "Karen Bass",
    activities: [
      "Entertainment Tech Summit (9:00 AM at LA Convention Center)",
      "Dodgers vs Giants (7:10 PM at Dodger Stadium)",
      "Hollywood Bowl Concert (7:30 PM Open Air Amphitheatre)"
    ],
    headlines: [
      {
        title: "Hollywood studio negotiations transition to AI guardrails",
        detail: "Entertainment guilds and key distribution executives commenced formal discussions around legal framework updates for computational performance rights and virtual licensing in streaming formats."
      },
      {
        title: "Port of LA processes historic volume of clean freight",
        detail: "The nation's busiest container port recorded a 9.4% cargo increase alongside the full commissioning of its zero-emission electric yard-tractor fleet on the active outer shipping terminals."
      },
      {
        title: "Metro D Line expansion reaches key structural milestone",
        detail: "Tunneling crews completed the subway path connecting Beverly Hills to Century City, ahead of target schedules. The extension aims to relieve critical surface vehicular congestion."
      }
    ],
    whyExists: "Los Angeles leveraged oceanic deepwater terminals, global cultural production, aviation defense infrastructure, and sprawling multi-nodal real estate developments.",
    cameras: [
      {
        id: "dtla-finance",
        name: "Bunker Hill District",
        category: "Finance",
        description: "West Coast commercial banking headquarters and administrative core.",
        coord: "34.0537° N, 118.2518° W",
        overlayData: ["FLOW_RATE: SECURE", "INDEX_NET: STABLE", "COMM_SPACE: 84%"],
        youtubeId: "-K_b9v8eEoo",
        videoUrl: "https://player.vimeo.com/external/371434313.sd.mp4?s=34a87a2a6df7ca57530be90800d11da6a908a8a2&profile_id=165&oauth2_token_id=57447761"
      },
      {
        id: "lax-runway",
        name: "LAX International Core",
        category: "Transport",
        description: "Major trans-pacific passenger and freight aviation terminal.",
        coord: "34.0522° N, 118.2437° W",
        overlayData: ["TRANS_PAC: ACTIVE", "GATE_DELAY: 4min", "AIR_TEMP: 72°F"],
        youtubeId: "_V-Qp8qA29s",
        videoUrl: "https://player.vimeo.com/external/338276136.sd.mp4?s=01362e8bf5283f5c9dc5be1969a234032efb6f5&profile_id=165&oauth2_token_id=57447761"
      },
      {
        id: "port-la",
        name: "Port of LA Terminal",
        category: "Waterfront",
        description: "America's premier high-throughput container logistics complex.",
        coord: "33.7431° N, 118.2673° W",
        overlayData: ["TEU_TALLY: 34,200", "CRANES: 18 ACTIVE", "BERTHS: FULL"],
        youtubeId: "-K_b9v8eEoo",
        videoUrl: "https://player.vimeo.com/external/474136691.sd.mp4?s=6156e9ec03a4cf13f06871be8fe5ff071ff18d6e&profile_id=165&oauth2_token_id=57447761"
      },
      {
        id: "hollywood-blvd",
        name: "Hollywood Walkway",
        category: "Tourism",
        description: "Commercial pedestrian walk of historic cultural attractions.",
        coord: "34.1016° N, 118.3268° W",
        overlayData: ["FOOT_TRAFFIC: HIGH", "LUX_VAL: 1200", "SECURITY: OK"],
        youtubeId: "OW-cshvP8-E",
        videoUrl: "https://player.vimeo.com/external/352210815.sd.mp4?s=82bfca8a245593cbbe2f82fc464c8c7efbe567a5&profile_id=165&oauth2_token_id=57447761"
      },
      {
        id: "santa-monica",
        name: "Santa Monica Pier",
        category: "Waterfront",
        description: "Pacific coastal terminus and municipal recreation platform.",
        coord: "34.0101° N, 118.4962° W",
        overlayData: ["WAVES: SSE 3.5ft", "SWELL_INT: 12s", "COAST_TEMP: 66°F"],
        youtubeId: "_V-Qp8qA29s",
        videoUrl: "https://player.vimeo.com/external/403848143.sd.mp4?s=2d8479e0066b1faec8dc494d402b800ee7945fae&profile_id=165&oauth2_token_id=57447761"
      },
      {
        id: "griffith-skyline",
        name: "Griffith Park Crest",
        category: "Skyline",
        description: "High-altitude basin vista overlooking the metropolitan grid.",
        coord: "34.1184° N, 118.3004° W",
        overlayData: ["AQI: 54 (GOOD)", "GRID_VIEW: CLEAR", "VIS_RANGE: 24mi"],
        youtubeId: "-K_b9v8eEoo",
        videoUrl: "https://player.vimeo.com/external/371434313.sd.mp4?s=34a87a2a6df7ca57530be90800d11da6a908a8a2&profile_id=165&oauth2_token_id=57447761"
      }
    ]
  },
  {
    id: "houston",
    name: "HOUSTON",
    subName: "Downtown Houston, Texas",
    population: "2.30 Million",
    metroPopulation: "7.1 Million",
    gdp: "$537 Billion",
    weather: "84°F / 29°C • Humid & Sunny • Humidity 74% • Wind SSE 11mph",
    governor: "Greg Abbott",
    mayor: "John Whitmire",
    activities: [
      "Energy Transition Summit (8:30 AM at George R. Brown Center)",
      "Astros vs Athletics (7:10 PM at Minute Maid Park)",
      "NASA Space Center Briefing (2:00 PM Houston Science Command)"
    ],
    headlines: [
      {
        title: "Houston energy firms secure record clean-hydrogen funding",
        detail: "A consortium of Gulf Coast energy leaders received $1.6B in corporate and federal backing. The capital will fund large-scale carbon capture pipelines and deep-well storage reservoirs."
      },
      {
        title: "Port of Houston processes unprecedented export freight tonnage",
        detail: "Rising agricultural exports and chemical product processing pushed the municipal port authority cargo processing capacity to maximum weekly limits, prompting logistics scheduling revisions."
      },
      {
        title: "TMC announces massive bio-tech research expansion plans",
        detail: "Texas Medical Center directors unveiled blueprints for TMC Helix Park, adding 1.2M sq ft of collaborative laboratory and clinical trial facilities to the world's largest medical district."
      }
    ],
    whyExists: "Houston evolved into the primary continental energy capital and high-throughput petrochemical logistics terminal, integrated with advanced aerospace and global medicine.",
    cameras: [
      {
        id: "energy-corridor",
        name: "Energy Corridor Hub",
        category: "Finance",
        description: "Headquarters nexus of global resource extraction and transition.",
        coord: "29.7744° N, 95.6322° W",
        overlayData: ["RESOURCE: POWER", "GRID_DMD: 74.2GW", "SYS: STABLE"],
        youtubeId: "s_u_y9_yA2M",
        videoUrl: "https://player.vimeo.com/external/459389137.sd.mp4?s=0e4cfcf38d7fbfa98a6989467610141d6363a033&profile_id=165&oauth2_token_id=57447761"
      },
      {
        id: "bush-runway",
        name: "George Bush Intercontinental",
        category: "Transport",
        description: "Primary international gateway and continental logistic rail-air node.",
        coord: "29.9902° N, 95.3368° W",
        overlayData: ["AER_GRID: ACTIVE", "RUN_READY: YES", "DEP_FLOW: 38/hr"],
        youtubeId: "v3e5EEXR8-U",
        videoUrl: "https://player.vimeo.com/external/338276136.sd.mp4?s=01362e8bf5283f5c9dc5be1969a234032efb6f5&profile_id=165&oauth2_token_id=57447761"
      },
      {
        id: "houston-ship-channel",
        name: "Houston Ship Channel",
        category: "Waterfront",
        description: "Deepwater industrial navigation channel and refinery cluster.",
        coord: "29.7431° N, 95.2673° W",
        overlayData: ["VESSEL_COUNT: 42", "BARGES: 12", "DRAFT_LIMIT: 45ft"],
        youtubeId: "s_u_y9_yA2M",
        videoUrl: "https://player.vimeo.com/external/474136691.sd.mp4?s=6156e9ec03a4cf13f06871be8fe5ff071ff18d6e&profile_id=165&oauth2_token_id=57447761"
      },
      {
        id: "galleria-plaza",
        name: "The Galleria Area",
        category: "Tourism",
        description: "Major high-density luxury commercial and retail boulevard.",
        coord: "29.7397° N, 95.4632° W",
        overlayData: ["PED_WALKWAY: HIGH", "PARK_CAP: 92%", "TEMP_OUT: 84°F"],
        youtubeId: "s_u_y9_yA2M",
        videoUrl: "https://player.vimeo.com/external/517602324.sd.mp4?s=231db6fb99583b5c9dc5be1969a234032efb6f5&profile_id=165&oauth2_token_id=57447761"
      },
      {
        id: "buffalo-bayou",
        name: "Buffalo Bayou Linear Traverse",
        category: "Waterfront",
        description: "Central geographic floodplain canal and municipal parkway.",
        coord: "29.7611° N, 95.3722° W",
        overlayData: ["STREAM_FLOW: NOMINAL", "WATER_LEVEL: -0.4ft", "MOWING: DONE"],
        youtubeId: "s_u_y9_yA2M",
        videoUrl: "https://player.vimeo.com/external/421111623.sd.mp4?s=f978028f0907e5b5c9dc5be1969a234032efb6f5&profile_id=165&oauth2_token_id=57447761"
      },
      {
        id: "houston-skyline",
        name: "Skyline District Vista",
        category: "Skyline",
        description: "Urban profile highlighting modern energy towers.",
        coord: "29.7589° N, 95.3659° W",
        overlayData: ["SOLAR_GEN: ACTIVE", "GRID_STATUS: GREEN", "RESERVE: 12%"],
        youtubeId: "s_u_y9_yA2M",
        videoUrl: "https://player.vimeo.com/external/459389137.sd.mp4?s=0e4cfcf38d7fbfa98a6989467610141d6363a033&profile_id=165&oauth2_token_id=57447761"
      }
    ]
  },
  {
    id: "miami",
    name: "MIAMI",
    subName: "Brickell Area, Florida",
    population: "442,241",
    metroPopulation: "6.1 Million",
    gdp: "$412 Billion",
    weather: "82°F / 28°C • Warm & Humid • Humidity 80% • Wind SE 12mph",
    governor: "Ron DeSantis",
    mayor: "Francis Suarez",
    activities: [
      "Miami Crypto & FinTech Summit (9:00 AM at Brickell Center)",
      "Inter Miami Match (7:30 PM at Chase Stadium)",
      "Art Basel Miami Planning Brief (3:00 PM Wynwood District)"
    ],
    headlines: [
      {
        title: "Brickell venture capital firms report record funding rounds",
        detail: "Latin American-facing technology and infrastructure funds headquartered in Miami's financial core registered 14.2% capital expansion this quarter, driven by emerging mobile banking services."
      },
      {
        title: "Port of Miami expands clean cruise and cargo shore power",
        detail: "The municipal port commission approved a final $84M contract extension to hook container vessels directly into local hydro-electric grids, drastically reducing idle dockside sulfur exhaust emissions."
      },
      {
        title: "Miami Transit proceeds with rapid-rail expansion feasibility",
        detail: "Metrorail engineers finished initial environmental and structural studies for the proposed northern corridor line, targeting direct connectivity to neighboring Broward and Palm Beach counties."
      }
    ],
    whyExists: "Miami serves as the ultimate economic gateway to Latin America and the Caribbean, combining trade, global private wealth, tourism, and real estate networks.",
    cameras: [
      {
        id: "brickell-finance",
        name: "Brickell Financial Avenue",
        category: "Finance",
        description: "High-density international banking highrise district.",
        coord: "25.7601° N, 80.1922° W",
        overlayData: ["CAPITAL_FLOW: ACTIVE", "RECON: 99.8%", "CONN: SECURE"],
        youtubeId: "0N8Mv8pT01Y",
        videoUrl: "https://player.vimeo.com/external/403848143.sd.mp4?s=2d8479e0066b1faec8dc494d402b800ee7945fae&profile_id=165&oauth2_token_id=57447761"
      },
      {
        id: "miami-intl",
        name: "MIA Airport Terminal",
        category: "Transport",
        description: "Top continental gateway for trans-shipment logistics to Latin America.",
        coord: "25.7959° N, 80.2872° W",
        overlayData: ["CARGO_FLOW: EXCELLENT", "FLIGHTS: 48/hr", "WIND: SE 12kts"],
        youtubeId: "v3e5EEXR8-U",
        videoUrl: "https://player.vimeo.com/external/338276136.sd.mp4?s=01362e8bf5283f5c9dc5be1969a234032efb6f5&profile_id=165&oauth2_token_id=57447761"
      },
      {
        id: "port-miami",
        name: "Port of Miami Channels",
        category: "Waterfront",
        description: "The cruise capital of the world and deepwater logistics gateway.",
        coord: "25.7781° N, 80.1772° W",
        overlayData: ["SHIPS_DOCKED: 6", "CRUISE_PAX: 24,000", "VESSEL: NOMINAL"],
        youtubeId: "0N8Mv8pT01Y",
        videoUrl: "https://player.vimeo.com/external/474136691.sd.mp4?s=6156e9ec03a4cf13f06871be8fe5ff071ff18d6e&profile_id=165&oauth2_token_id=57447761"
      },
      {
        id: "south-beach",
        name: "South Beach Shoreline",
        category: "Tourism",
        description: "Ocean Drive Art Deco tourist and cultural coastline.",
        coord: "25.7827° N, 80.1311° W",
        overlayData: ["PED_FLOW: ACTIVE", "WATER_TEMP: 81°F", "SWELLS: E 2ft"],
        youtubeId: "hMExCee0P-I",
        videoUrl: "https://player.vimeo.com/external/403848143.sd.mp4?s=2d8479e0066b1faec8dc494d402b800ee7945fae&profile_id=165&oauth2_token_id=57447761"
      },
      {
        id: "biscayne-bay",
        name: "Biscayne Bay Bridge",
        category: "Waterfront",
        description: "Scenic causeway linking central downtown with outer barrier islands.",
        coord: "25.7869° N, 80.1659° W",
        overlayData: ["BRIDGE_LOAD: 18%", "VESSEL_PASS: 14/hr", "WIND_GUST: 16mph"],
        youtubeId: "0N8Mv8pT01Y",
        videoUrl: "https://player.vimeo.com/external/474136691.sd.mp4?s=6156e9ec03a4cf13f06871be8fe5ff071ff18d6e&profile_id=165&oauth2_token_id=57447761"
      },
      {
        id: "miami-skyline",
        name: "Downtown Skyline Panorama",
        category: "Skyline",
        description: "Subtropical waterfront skyline illumination platform.",
        coord: "25.7744° N, 80.1855° W",
        overlayData: ["LIGHT_INDEX: 48", "AIR_TEMP: 82°F", "STABILITY: HIGH"],
        youtubeId: "0N8Mv8pT01Y",
        videoUrl: "https://player.vimeo.com/external/403848143.sd.mp4?s=2d8479e0066b1faec8dc494d402b800ee7945fae&profile_id=165&oauth2_token_id=57447761"
      }
    ]
  }
];
