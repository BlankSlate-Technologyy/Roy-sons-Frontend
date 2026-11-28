import fs from "fs";
import path from "path";
import https from "https";

const REMAINING = {
  "catalog_bed_walkin_closet.jpg": "https://images.unsplash.com/photo-1558882224-dda166733046?auto=format&fit=crop&w=1200&q=80",
  "project_rooftop_lounge.jpg": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80",
  "hero_slide_boardroom.jpg": "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1600&q=80",
  "hero_slide_dining.jpg": "https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=1600&q=80",
  "hero_slide_hospitality.jpg": "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1600&q=80",
  "about_craftsmanship.jpg": "https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&w=1200&q=80",
  "about_kiln_drying.jpg": "https://images.unsplash.com/photo-1516455590571-18256e5bb9ff?auto=format&fit=crop&w=1200&q=80",
  "sustainability_timber.jpg": "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1200&q=80",
};

const targetDir = path.resolve("public/maxwood");

function download(url, dest) {
  return new Promise((resolve) => {
    const file = fs.createWriteStream(dest);
    const get = (targetUrl) => {
      https.get(targetUrl, { headers: { "User-Agent": "Mozilla/5.0" } }, (res) => {
        if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
          get(res.headers.location);
          return;
        }
        if (res.statusCode !== 200) {
          console.error(`Status ${res.statusCode} for ${url}`);
          return resolve(false);
        }
        res.pipe(file);
        file.on("finish", () => {
          file.close(() => resolve(true));
        });
      }).on("error", (err) => {
        console.error(err.message);
        resolve(false);
      });
    };
    get(url);
  });
}

async function run() {
  for (const [name, url] of Object.entries(REMAINING)) {
    const dest = path.join(targetDir, name);
    // remove zero-byte file if any
    if (fs.existsSync(dest) && fs.statSync(dest).size === 0) {
      fs.unlinkSync(dest);
    }
    await download(url, dest);
    if (fs.existsSync(dest)) {
      console.log(`Downloaded ${name}: ${(fs.statSync(dest).size / 1024).toFixed(1)} KB`);
    }
  }
}

run();
