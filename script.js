// const link = fetch("https://portal.oouagoiwoye.edu.ng/status/profile.php?id=SOS/24/25/0025")
const links = fetch("https://putme.oouagoiwoye.edu.ng/api/application/fill-application/?jamb_reg=202660769339IJ")
links.then(response => response.json()).then(data => console.log(data))