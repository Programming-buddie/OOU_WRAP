const button = document.querySelector("button");
const input = document.querySelector("input");

const userName = document.querySelector(".info");
// const matricNo = document.querySelector(".matricNo>td");
// const phoneNumber = document.querySelector("#tel>td");
// const email = document.querySelector("#email");
const matricno = userName.textContent.slice(51, 57);

// console.log(email)
button.addEventListener("click", () => {
  // console.log(userName)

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
      console.log(
        "Target string found:",
        html.slice(html.search("014100"), html.search("014100") + 13),
      );
      const ogunCode = html.slice(
        html.search("014100"),
        html.search("014100") + 13,
      );
      const ogunUrl = `https://ticrms.edutams.net/checkout/index/${ogunCode}`;
      console.log("New URL:", ogunUrl);

      async function getFinalUrl(startUrl) {
        const res = await fetch(startUrl, {
          method: "GET",
          redirect: "follow",
          headers: { "User-Agent": "Mozilla/5.0" },
        });

        const finalUrl = res.url;
        await res.body?.cancel();
        return finalUrl;
      }

      async function fetchPage(url) {
        const finalUrl = await getFinalUrl(url);
        console.log("Final URL:", finalUrl);
        console.log(
          "Phone Number:",
          finalUrl.slice(
            finalUrl.indexOf("phone") + 6,
            finalUrl.indexOf("phone") + 17,
          ),
        );
        // var matricno = finalUrl.slice(
        //   finalUrl.indexOf("phone") + 6,
        //   finalUrl.indexOf("phone") + 17,
        // );
        console.log(
          "Email:",
          finalUrl.slice(
            finalUrl.indexOf("email") + 6,
            finalUrl.indexOf("phone") - 1,
          ),
        );
        userName.textContent = finalUrl.slice(finalUrl.indexOf("phone") + 6, finalUrl.indexOf("phone") + 17);
      }

      fetchPage(ogunUrl).catch(console.error);
    }
    if (!html.includes("014100")) {
      console.log("Target string not found.");
    }
  }

  fetchPage(url).catch(console.error);
});

// var url = "https://portal.oouagoiwoye.edu.ng/manage/track-bpms2.php"
