

const url = "https://portal.oouagoiwoye.edu.ng/manage/track-bpms2.php"
async function fetchPage(url) {
  const res = await fetch(url, {
    headers: {
      'User-Agent': 'Mozilla/5.0',
    },
  });

  if (!res.ok) {
    throw new Error(`HTTP ${res.status}`);
  }

  const html = await res.text(); // use res.json() if the URL returns JSON
  console.log( html);
}

fetchPage(url).catch(console.error);