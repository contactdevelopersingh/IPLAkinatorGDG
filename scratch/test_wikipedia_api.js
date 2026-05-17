const query = "V Kohli";
const formattedQuery = encodeURIComponent(`${query} cricket`);
const searchUrl = `https://en.wikipedia.org/w/api.php?action=query&generator=search&gsrsearch=${formattedQuery}&gsrlimit=1&prop=pageimages&piprop=original&format=json&origin=*`;

fetch(searchUrl)
  .then(res => res.json())
  .then(data => {
    console.log("✅ API Response Data loaded!");
    const pages = data?.query?.pages;
    if (pages) {
      const pageId = Object.keys(pages)[0];
      const page = pages[pageId];
      console.log(`Resolved Wikipedia Article Title: "${page.title}"`);
      console.log(`Original Image URL: "${page.original?.source || 'None'}"`);
    } else {
      console.log("❌ No pages found in response");
    }
  })
  .catch(err => {
    console.error("❌ Fetch failed:", err);
  });
