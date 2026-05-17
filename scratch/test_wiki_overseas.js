const players = ['AB de Villiers', 'Chris Gayle', 'David Warner', 'Glenn Maxwell', 'Sunil Narine', 'Rashid Khan', 'Jos Buttler', 'Lasith Malinga', 'Kieron Pollard', 'Faf du Plessis', 'Brett Lee', 'Matthew Hayden', 'Mitchell Starc', 'Pat Cummins']; 
async function test() { 
  for (const p of players) { 
    // Test 1: p + ' cricket'
    const u1 = 'https://en.wikipedia.org/w/api.php?action=query&generator=search&gsrsearch=' + encodeURIComponent(p + ' cricket') + '&gsrlimit=1&prop=pageimages&piprop=original&format=json&origin=*'; 
    const res1 = await fetch(u1); 
    const data1 = await res1.json(); 
    const pages1 = data1?.query?.pages; 
    const img1 = pages1 ? pages1[Object.keys(pages1)[0]]?.original?.source : null; 
    
    // Test 2: p alone
    const u2 = 'https://en.wikipedia.org/w/api.php?action=query&generator=search&gsrsearch=' + encodeURIComponent(p) + '&gsrlimit=1&prop=pageimages&piprop=original&format=json&origin=*'; 
    const res2 = await fetch(u2); 
    const data2 = await res2.json(); 
    const pages2 = data2?.query?.pages; 
    const img2 = pages2 ? pages2[Object.keys(pages2)[0]]?.original?.source : null; 
    
    console.log(p + ' | With "cricket": ' + (img1 ? 'FOUND' : 'MISSING') + ' | Exact name: ' + (img2 ? 'FOUND' : 'MISSING'));
    if (!img1 && img2) console.log('   -> Exact name image: ' + img2);
    if (img1) console.log('   -> Cricket name image: ' + img1);
  } 
} 
test();
