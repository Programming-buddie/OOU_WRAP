const button = document.querySelector("button");
const input = document.querySelector("input");

button.addEventListener("click", () => {
  const matricNo = input.value;
  const mainMatricNo = encodeURIComponent(matricNo);
  console.log(`Matric No: ${mainMatricNo}`);
  const url = `https://portal.oouagoiwoye.edu.ng/manage/track-bpms2.php?search=${mainMatricNo}&portal=&mode=&limit=10&page=1`;

  async function fetchPage(url) {
    const res = await fetch(url, {
      headers: {
        "User-Agent": "Mozilla/5.0",
      },
    });

    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`);
    }

    const html = await res.text(); // use res.json() if the URL returns JSON
    // console.log(html);
    if (html.includes("014100")) {
      console.log("Found the target string!", html.search("014100"), html.slice(html.search("014100"), html.search("014100") + 13));
    }
    if (!html.includes("014100")) {
      console.log("Target string not found.");
    }

  }

  fetchPage(url).catch(console.error);
});

// var url = "https://portal.oouagoiwoye.edu.ng/manage/track-bpms2.php"
