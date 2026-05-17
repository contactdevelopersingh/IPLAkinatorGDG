import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export const dynamic = 'force-dynamic';

// In-memory cache to store player image URLs and prevent redundant Wikipedia API calls (avoiding 429)
const imageCache = {
  // Curated high-resolution fallback map for major overseas & Indian players
  "AB de Villiers": "https://upload.wikimedia.org/wikipedia/commons/4/4c/AB_de_villiers_%28cropped%29.jpg",
  "Chris Gayle": "https://upload.wikimedia.org/wikipedia/commons/f/f8/Two_views_of_Chris_Gayle_%2848020785077%29.jpg",
  "David Warner": "https://upload.wikimedia.org/wikipedia/commons/2/2c/DAVID_WARNER_%2811704782453%29.jpg",
  "Glenn Maxwell": "https://upload.wikimedia.org/wikipedia/commons/3/3d/Glen_Maxwell_2026_%28cropped%29.jpg",
  "Sunil Narine": "https://upload.wikimedia.org/wikipedia/commons/e/ee/Sunil_Narine.jpg",
  "Rashid Khan": "https://upload.wikimedia.org/wikipedia/commons/7/71/Rashid_Khan.jpg",
  "Jos Buttler": "https://upload.wikimedia.org/wikipedia/commons/0/01/Jos_Buttler_in_2023.jpg",
  "Lasith Malinga": "https://upload.wikimedia.org/wikipedia/commons/2/26/Lasith_Malinga_tossing_a_cricket_ball_at_practice.jpg",
  "Kieron Pollard": "https://upload.wikimedia.org/wikipedia/commons/7/7d/Kieron_Pollard.jpg",
  "Faf du Plessis": "https://upload.wikimedia.org/wikipedia/commons/8/87/Faf_du_Plessis_2019_Boxing_Day.jpg",
  "Shane Watson": "https://upload.wikimedia.org/wikipedia/commons/f/f3/SHANE_WATSON_%2811705862116%29.jpg",
  "Andre Russell": "https://upload.wikimedia.org/wikipedia/commons/9/9f/Andre_Russell_%281%29.jpg",
  "Trent Boult": "https://upload.wikimedia.org/wikipedia/commons/2/23/2018.02.03.22.23.14-AUSvNZL_T20_AUS_innings%2C_SCG_%2839533156665%29.jpg",
  "Kagiso Rabada": "https://upload.wikimedia.org/wikipedia/commons/b/b5/Kingdom_Kome_co-founders_Kagiso_Rabada_and_Cameron_Scott_at_the_first_private_screening_of_The_Ring_of_Beasts_%28cropped%29.jpg",
  "Quinton de Kock": "https://upload.wikimedia.org/wikipedia/commons/6/67/QUINTON_DE_KOCK_%2815681398316%29.jpg",
  "Kane Williamson": "https://upload.wikimedia.org/wikipedia/commons/2/2a/Kane_Williamson_in_2019.jpg",
  "Jonny Bairstow": "https://upload.wikimedia.org/wikipedia/commons/4/49/2_05_Bairstow_out.jpg",
  "Sam Curran": "https://upload.wikimedia.org/wikipedia/commons/1/1b/The_Prime_Minister_welcomes_the_World_Cup_winning_cricketers_%2852764650104%29_-_Sam_Curran_%28cropped%29.jpg",
  "Cameron Green": "https://upload.wikimedia.org/wikipedia/commons/b/b4/Cameron_Green_fielding_Boxing_Day_2022_%28cropped%29.jpg",
  "Mitchell Starc": "https://upload.wikimedia.org/wikipedia/commons/3/38/Mitchell_Starc_2023.jpg",
  "Pat Cummins": "https://upload.wikimedia.org/wikipedia/commons/6/69/Pat_Cummins_fielding_Ashes_2021_%28cropped%29.jpg",
  "Travis Head": "https://upload.wikimedia.org/wikipedia/commons/0/05/Travis_Head_bowling_at_Perth_Stadium%2C_First_Test_Australia_versus_West_Indies%2C_2_December_2022_03_%28cropped%29.jpg",
  "Marcus Stoinis": "https://upload.wikimedia.org/wikipedia/commons/2/2b/2018.01.21.15.22.25-Stoinis_%2839081521620%29.jpg",
  "Moeen Ali": "https://upload.wikimedia.org/wikipedia/commons/d/d1/2018.01.06.17.47.32-Moeen_Ali_%2838876905344%29_%28cropped%29.jpg",
  "Mitchell Marsh": "https://upload.wikimedia.org/wikipedia/commons/7/73/Mitchell_Marsh.jpg",
  "Lockie Ferguson": "https://upload.wikimedia.org/wikipedia/commons/1/1d/Lockie_Ferguson.jpg",
  "Jason Holder": "https://upload.wikimedia.org/wikipedia/commons/d/de/Jason_Holder.jpg",
  "Shimron Hetmyer": "https://upload.wikimedia.org/wikipedia/commons/8/8a/Shimron_Hetmyer.jpg",
  "Virat Kohli": "https://upload.wikimedia.org/wikipedia/commons/9/9b/Virat_Kohli_in_PMO_New_Delhi.jpg",
  "MS Dhoni": "https://upload.wikimedia.org/wikipedia/commons/c/c3/Mahendra_Singh_Dhoni_2011.jpg",
  "Rohit Sharma": "https://upload.wikimedia.org/wikipedia/commons/1/1e/Prime_Minister_Of_Bharat_Shri_Narendra_Damodardas_Modi_with_Shri_Rohit_Gurunath_Sharma_%28Cropped%29.jpg",
  "Jasprit Bumrah": "https://upload.wikimedia.org/wikipedia/commons/c/c2/Jasprit_Bumrah_in_PMO_New_Delhi.jpg",
  "Hardik Pandya": "https://upload.wikimedia.org/wikipedia/commons/3/30/Hardik_Pandya_in_PMO_New_Delhi.jpg",
  "Ravindra Jadeja": "https://upload.wikimedia.org/wikipedia/commons/7/73/Ravindra_Jadeja_in_PMO_New_Delhi.jpg",
  "Suryakumar Yadav": "https://upload.wikimedia.org/wikipedia/commons/b/b3/Suryakumar_Yadav_in_PMO_New_Delhi.jpg",
  "Shubman Gill": "https://upload.wikimedia.org/wikipedia/commons/e/e0/Shubman_Gill_2023.jpg",
  "Rishabh Pant": "https://upload.wikimedia.org/wikipedia/commons/0/05/Rishabh_Pant_in_PMO_New_Delhi.jpg",
  "KL Rahul": "https://upload.wikimedia.org/wikipedia/commons/8/87/KL_Rahul_in_2023.jpg",
  "Sachin Tendulkar": "https://upload.wikimedia.org/wikipedia/commons/b/b8/Sachin-Tendulkar_%28cropped%29.jpg"
};

// Load User Agents from UA.txt
let userAgents = [];
try {
  const uaPath = path.join(process.cwd(), 'UA.txt');
  if (fs.existsSync(uaPath)) {
    const content = fs.readFileSync(uaPath, 'utf-8');
    userAgents = content.split('\n').map(line => line.trim()).filter(line => line.length > 0);
  }
} catch (e) {
  console.error('Failed to load UA.txt:', e);
}

// Fallback user agents if file is missing or empty
if (userAgents.length === 0) {
  userAgents = [
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
    'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
    'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
  ];
}

function getRandomUserAgent() {
  const index = Math.floor(Math.random() * userAgents.length);
  return userAgents[index];
}

async function fetchFromWikipedia(query, userAgent) {
  const searchUrl = `https://en.wikipedia.org/w/api.php?action=query&generator=search&gsrsearch=${encodeURIComponent(query)}&gsrlimit=1&prop=pageimages&piprop=original&format=json&origin=*`;
  const res = await fetch(searchUrl, {
    headers: { 'User-Agent': userAgent },
    // Add cache option for extra safety
    cache: 'no-store'
  });

  if (!res.ok) {
    if (res.status === 429) {
      throw new Error('429_TOO_MANY_REQUESTS');
    }
    throw new Error(`HTTP_${res.status}`);
  }

  const data = await res.json();
  const pages = data?.query?.pages;
  if (pages) {
    const pageId = Object.keys(pages)[0];
    return pages[pageId]?.original?.source || null;
  }
  return null;
}

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const guess = searchParams.get('guess');

  if (!guess) {
    return NextResponse.json({ error: 'Guess parameter is required' }, { status: 400 });
  }

  // 1. Check in-memory cache / fallback map first
  if (imageCache[guess]) {
    return NextResponse.json({ image: imageCache[guess], source: 'cache' });
  }

  // 2. Execute multi-stage Wikipedia search with UA rotation and retry backoff
  const queriesToTry = [`${guess} cricket`, guess];
  let finalImage = null;
  let attempts = 0;
  const maxRetries = 3;

  for (const query of queriesToTry) {
    if (finalImage) break;

    attempts = 0;
    while (attempts < maxRetries) {
      const ua = getRandomUserAgent();
      try {
        const img = await fetchFromWikipedia(query, ua);
        if (img) {
          finalImage = img;
          imageCache[guess] = img; // store in cache for future requests
          break;
        }
        // If query succeeded but returned no image, break retry loop and try next query
        break;
      } catch (error) {
        attempts++;
        console.warn(`Wikipedia API attempt ${attempts} failed for query "${query}" with UA "${ua.substring(0, 30)}...": ${error.message}`);
        
        if (error.message === '429_TOO_MANY_REQUESTS' && attempts < maxRetries) {
          // Wait 500ms * attempt before retrying with a new UA
          await new Promise(r => setTimeout(r, 500 * attempts));
          continue;
        }
        break;
      }
    }
  }

  if (finalImage) {
    return NextResponse.json({ image: finalImage, source: 'wikipedia' });
  }

  // 3. Ultimate generic fallback
  const genericOverseas = "https://lh3.googleusercontent.com/aida-public/AB6AXuB_DU9capfudk7WQo_S_QkivNVqiz44WKT_wTCcDZ33fG-GlYN9kckdgGGlf8RwgL9cZ9tWcJdAFVm-HPyw8D-hICeCSSgZJA7Vl2gzGPN--4pBFDTIYNnJyGBZdewCpAbCCJv2jMCgI1XJnG1Q1DsNPEa0RReA-ewVdFcXI5FAJTMrK9Q5vlMmSNJ0f9etIc5BSTLU-o71pnZ8UANMSpN4RnEnkPiIvPR559h5gEh9rYPDP2w8j3ypoC9Z7FyD49NoulLvWDPtm0ZZ";
  return NextResponse.json({ image: genericOverseas, source: 'fallback' });
}
