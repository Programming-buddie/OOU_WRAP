import requests

link = "https://portal.oouagoiwoye.edu.ng/status/profile.php?id=SOS/24/25/0025"
middle = requests.get(link)

# final = requests.request("https://portal.oouagoiwoye.edu.ng/status/profile.php?id=SOS/24/25/0025")

print("This is it"+str(middle), "A code is " + str(middle.status_code))

