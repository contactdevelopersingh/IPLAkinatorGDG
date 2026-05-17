const players = [
  'AB de Villiers', 'Chris Gayle', 'David Warner', 'Glenn Maxwell', 'Sunil Narine', 
  'Rashid Khan', 'Jos Buttler', 'Lasith Malinga', 'Kieron Pollard', 'Faf du Plessis', 
  'Shane Watson', 'Andre Russell', 'Trent Boult', 'Kagiso Rabada', 'Quinton de Kock', 
  'Kane Williamson', 'Jonny Bairstow', 'Liam Livingstone', 'Sam Curran', 'Cameron Green', 
  'Mitchell Starc', 'Pat Cummins', 'Travis Head', 'Heinrich Klaasen', 'Nicholas Pooran',
  'Marcus Stoinis', 'Tim David', 'Devon Conway', 'Moeen Ali', 'Mitchell Marsh',
  'Anrich Nortje', 'Lockie Ferguson', 'Jason Holder', 'Shimron Hetmyer'
]; 

const map = {};

async function test() { 
  for (const p of players) { 
    try {
      const u1 = 'https://en.wikipedia.org/w/api.php?action=query&generator=search&gsrsearch=' + encodeURIComponent(p + ' cricket') + '&gsrlimit=1&prop=pageimages&piprop=original&format=json&origin=*'; 
      const res1 = await fetch(u1, { headers: { 'User-Agent': 'IPLMindReaderBot/1.0 (contact@iplmindreader.com)' } }); 
      const data1 = await res1.json(); 
      const pages1 = data1?.query?.pages; 
      let img = pages1 ? pages1[Object.keys(pages1)[0]]?.original?.source : null; 
      
      if (!img) {
        const u2 = 'https://en.wikipedia.org/w/api.php?action=query&generator=search&gsrsearch=' + encodeURIComponent(p) + '&gsrlimit=1&prop=pageimages&piprop=original&format=json&origin=*'; 
        const res2 = await fetch(u2, { headers: { 'User-Agent': 'IPLMindReaderBot/1.0 (contact@iplmindreader.com)' } }); 
        const data2 = await res2.json(); 
        const pages2 = data2?.query?.pages; 
        img = pages2 ? pages2[Object.keys(pages2)[0]]?.original?.source : null; 
      }
      
      if (img) {
        map[p] = img;
      }
      // wait 200ms to avoid rate limit
      await new Promise(r => setTimeout(r, 200));
    } catch (e) {
      console.log('Error for ' + p + ': ' + e.message);
    }
  } 
  console.log(JSON.stringify(map, null, 2));
} 
test();
