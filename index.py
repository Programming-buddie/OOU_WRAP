import requests
from bs4 import BeautifulSoup

link = "https://portal.oouagoiwoye.edu.ng/status/profile.php?id=SOS/24/25/0025"
response = requests.get(link, timeout=15)
response.raise_for_status()

soup = BeautifulSoup(response.text, "html.parser")
for row in soup.select("tr"):
    cells = row.find_all(["th", "td"])
    if len(cells) >= 2 and "name" in cells[0].get_text(" ", strip=True).lower():
        print(cells[1].get_text(" ", strip=True))
        break
else:
    raise ValueError("Name field not found in the page's table rows.")

