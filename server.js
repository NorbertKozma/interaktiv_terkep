const express = require("express");
const fetch = require("node-fetch");

const app = express();

// CSV proxy: teljes path query-ként
app.get("/csv", async (req, res) => {
  const file = req.query.file; // pl. ?file=sza/hu/sza0039.csv
  if (!file) return res.status(400).send("Hiányzó file paraméter");

  const url = `https://www.ksh.hu/stadat_files/${file}`;
  
  try {
    const response = await fetch(url);
    const buffer = await response.arrayBuffer();
    const text = new TextDecoder("iso-8859-2").decode(buffer);

    res.set("Access-Control-Allow-Origin", "*");
    res.send(text);
  } catch (err) {
    res.status(500).send("Hiba a CSV betöltésekor: " + err.message);
  }
});

app.listen(3000, () => console.log("Proxy running on http://localhost:3000"));