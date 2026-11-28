import fs from "fs";
import path from "path";
import https from "https";

const IMAGES = {
  // Services (6)
  "service_residential_furniture.jpg": "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80",
  "service_corporate_fitouts.jpg": "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80",
  "service_interior_architecture.jpg": "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
  "service_hospitality_millwork.jpg": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80",
  "service_architectural_paneling.jpg": "https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?auto=format&fit=crop&w=1200&q=80",
  "service_modular_kitchens.jpg": "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1200&q=80",

  // Catalog (20)
  "catalog_living_sectional.jpg": "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1200&q=80",
  "catalog_living_armchair.jpg": "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?auto=format&fit=crop&w=1200&q=80",
  "catalog_living_live_edge_table.jpg": "https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&w=1200&q=80",
  "catalog_living_fluted_credenza.jpg": "https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=1200&q=80",
  "catalog_office_boardroom_table.jpg": "https://images.unsplash.com/photo-1577495508048-b635879837f1?auto=format&fit=crop&w=1200&q=80",
  "catalog_office_ceo_desk.jpg": "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1200&q=80",
  "catalog_office_agile_workstations.jpg": "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=1200&q=80",
  "catalog_office_reception_counter.jpg": "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1200&q=80",
  "catalog_dining_royal_suite.jpg": "https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=1200&q=80",
  "catalog_dining_restaurant_booth.jpg": "https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&w=1200&q=80",
  "catalog_dining_marble_bistro.jpg": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1200&q=80",
  "catalog_dining_buffet_credenza.jpg": "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1200&q=80",
  "catalog_bed_platform_suite.jpg": "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80",
  "catalog_bed_walkin_closet.jpg": "https://images.unsplash.com/photo-1558997519-83ea9252def8?auto=format&fit=crop&w=1200&q=80",
  "catalog_bed_sculpted_dresser.jpg": "https://images.unsplash.com/photo-1595515106969-1ce29566ff1c?auto=format&fit=crop&w=1200&q=80",
  "catalog_millwork_acoustic_slats.jpg": "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=80",
  "catalog_millwork_pivot_door.jpg": "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80",
  "catalog_millwork_coffered_ceiling.jpg": "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80",
  "catalog_kitchen_island.jpg": "https://images.unsplash.com/photo-1600585152220-90363fe7e115?auto=format&fit=crop&w=1200&q=80",
  "catalog_kitchen_breakfast_bar.jpg": "https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&w=1200&q=80",

  // Projects (6)
  "project_mountain_resort.jpg": "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80",
  "project_commercial_bank_hq.jpg": "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1200&q=80",
  "project_royal_palm_villa.jpg": "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80",
  "project_fintech_campus.jpg": "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80",
  "project_rooftop_lounge.jpg": "https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1200&q=80",
  "project_diplomatic_residence.jpg": "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80",

  // Hero Slides (5)
  "hero_slide_living.jpg": "https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?auto=format&fit=crop&w=1600&q=80",
  "hero_slide_boardroom.jpg": "https://images.unsplash.com/photo-1505409859467-3a796fd5798e?auto=format&fit=crop&w=1600&q=80",
  "hero_slide_kitchen.jpg": "https://images.unsplash.com/photo-1556909212-d5b604d0c90d?auto=format&fit=crop&w=1600&q=80",
  "hero_slide_dining.jpg": "https://images.unsplash.com/photo-1540518614846-7ede433c4b69?auto=format&fit=crop&w=1600&q=80",
  "hero_slide_hospitality.jpg": "https://images.unsplash.com/photo-1590381105924-c72589b9ef3f?auto=format&fit=crop&w=1600&q=80",

  // About & Sustainability (3)
  "about_craftsmanship.jpg": "https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&w=1200&q=80",
  "about_kiln_drying.jpg": "https://images.unsplash.com/photo-1516455590571-18256e5bb9ff?auto=format&fit=crop&w=1200&q=80",
  "sustainability_timber.jpg": "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1200&q=80"
};

const targetDir = path.resolve("public/maxwood");
if (!fs.existsSync(targetDir)) {
  fs.mkdirSync(targetDir, { recursive: true });
}

function downloadImage(url, dest) {
  return new Promise((resolve, reject) => {
    // If file already exists and is > 20KB, skip re-download
    if (fs.existsSync(dest) && fs.statSync(dest).size > 20000) {
      return resolve(dest);
    }
    const file = fs.createWriteStream(dest);
    const get = (targetUrl) => {
      https.get(targetUrl, { headers: { "User-Agent": "Mozilla/5.0" } }, (response) => {
        if (response.statusCode >= 300 && response.statusCode < 400 && response.headers.location) {
          get(response.headers.location);
          return;
        }
        if (response.statusCode !== 200) {
          reject(new Error(`Failed to download ${url}: status code ${response.statusCode}`));
          return;
        }
        response.pipe(file);
        file.on("finish", () => {
          file.close(() => resolve(dest));
        });
      }).on("error", (err) => {
        fs.unlink(dest, () => reject(err));
      });
    };
    get(url);
  });
}

async function main() {
  console.log(`Starting fast concurrent download of ${Object.keys(IMAGES).length} unique images for MAX Wood...`);
  const entries = Object.entries(IMAGES);
  const concurrency = 6;
  for (let i = 0; i < entries.length; i += concurrency) {
    const chunk = entries.slice(i, i + concurrency);
    await Promise.all(
      chunk.map(async ([filename, url]) => {
        const dest = path.join(targetDir, filename);
        try {
          await downloadImage(url, dest);
          const size = (fs.statSync(dest).size / 1024).toFixed(1);
          console.log(`✓ [${size} KB] ${filename}`);
        } catch (err) {
          console.error(`✗ Failed ${filename}:`, err.message);
        }
      })
    );
  }
  console.log("All concurrent downloads finished successfully!");
}

main();
