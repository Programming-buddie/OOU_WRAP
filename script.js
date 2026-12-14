// const link = fetch("https://portal.oouagoiwoye.edu.ng/status/profile.php?id=SOS/24/25/0025")
// const links = fetch("https://putme.oouagoiwoye.edu.ng/api/application/fill-application/?jamb_reg=202660769339IJ")
const links = fetch("https://portal.oouagoiwoye.edu.ng/status/view-courses.php?level=200&session=2025%2F2026&semester=RAIN&id=SCI%2F25%2F26%2F1907")
links.then(response => response.json()).then(data => console.log(data))