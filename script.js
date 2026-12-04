const link = fetch("https://portal.oouagoiwoye.edu.ng/status/profile.php?id=SOS/24/25/0025")

link.then(response => response.json()).then(data => console.log(data))