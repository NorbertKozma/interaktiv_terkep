# 🗺️ Interaktív KSH Statisztikai Térkép

![Alkalmazás pillanatkép](kép.png)
<img width="1568" height="793" alt="interaktiv_terkep" src="https://github.com/user-attachments/assets/0b6e73d0-b005-4586-81e8-3a4d06b9f237" />



Egy interaktív, webalapú adatvizualizációs eszköz, amely Magyarország vármegyéinek statisztikai adatait jeleníti meg koroplet (színárnyalatos) térképen.
A projekt a Központi Statisztikai Hivatal (KSH) nyilvánosan elérhető CSV adatsoraira épül.

---

## 🚀 Főbb funkciók

- **Interaktív Magyarország térkép:** Vármegyei szintű adatmegjelenítés egyedi színskálával és hover/kattintás alapú részletes adatkiírással a bal oldali panelen.
- **Választható adatsorok (Lenyíló menü):**
  - **Országos közutak hossza [kilométer]:** Idősoros adatok 2000 és 2025 között.
  - **Kábeltelevízió-hálózatba bekapcsolt lakások száma:** Archív tábla (nem frissül tovább), 2003 és 2019 közötti időszak adatai.
- **Dinamikus évválasztó:** Az adott statisztikához tartozó évek közötti gyors váltás.
- **Egyedi CSV betöltés:** Lehetőség van saját, KSH struktúrájú CSV fájlok importálására is a felületen található `CSV betöltése` gombbal.

---

📊 Adatforrás

Az adatok a Központi Statisztikai Hivatal (KSH) nyilvános adatbázisaiból származnak:

    24.1.2.1. Az országos közutak hossza vármegye és régió szerint [kilométer]
    Kábeltelevízió-hálózatba bekapcsolt lakások száma (Archív tábla)

🛠️ Alkalmazott technológiák

    Frontend: HTML5, CSS3, JavaScript (kliensoldali CSV feldolgozás és SVG/térkép renderelés)
