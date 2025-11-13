import fs from "fs";
import puppeteer from "puppeteer";
import { parse } from "json2csv";
import { ChartJSNodeCanvas } from "chartjs-node-canvas";

// --- CONFIGURACIÓN ---
const YOUR_USERNAME = "email";
const YOUR_PASSWORD = "contraseñaxd";
const TARGET_USERNAME = "perfil_objetivo";

(async () => {
  console.log("🌐 Iniciando sesión...");
  const browser = await puppeteer.launch({
    headless: false,
    args: ["--no-sandbox", "--disable-setuid-sandbox"],
  });
  const page = await browser.newPage();
  await page.setViewport({ width: 1200, height: 800 });

  // --- LOGIN ---
  await page.goto("https://www.instagram.com/accounts/login/", {
    waitUntil: "networkidle2",
  });
  await page.waitForSelector("input[name='username']");
  await page.type("input[name='username']", YOUR_USERNAME, { delay: 60 });
  await page.type("input[name='password']", YOUR_PASSWORD, { delay: 60 });
  await page.click("button[type='submit']");
  await page.waitForNavigation({ waitUntil: "networkidle2" });
  console.log("✅ Login exitoso.");

  // --- PERFIL OBJETIVO ---
  console.log("📸 Abriendo perfil objetivo...");
  await page.goto(`https://www.instagram.com/${TARGET_USERNAME}/`, {
    waitUntil: "networkidle2",
  });
  await page.waitForSelector('a[href$="/followers/"]');
  await page.click('a[href$="/followers/"]');
  console.log("📥 Abriendo ventana de seguidores...");

  // --- DETECTAR SCROLLBOX ---
  const selectors = [
    "div[role='dialog'] div[style*='overflow']",
    "div[role='dialog'] ul",
    "div[role='dialog'] div._aano",
    "div[role='dialog'] div._aaei",
  ];

  let dialog = null;
  for (const s of selectors) {
    try {
      dialog = await page.waitForSelector(s, { timeout: 10000 });
      if (dialog) break;
    } catch {}
  }

  if (!dialog) {
    console.log("❌ No se encontró el cuadro de scroll de seguidores.");
    await browser.close();
    return;
  }

  console.log("✅ Cuadro de seguidores encontrado. Scrolleando...");

  let lastHeight = 0;
  let sameRounds = 0;

  // --- SCROLL ---
  while (sameRounds < 5) {
    const height = await page.evaluate((el) => el.scrollHeight, dialog);
    await page.evaluate((el) => el.scrollTo(0, el.scrollHeight), dialog);
    await new Promise((r) => setTimeout(r, 1200));
    const newHeight = await page.evaluate((el) => el.scrollHeight, dialog);

    if (newHeight === lastHeight) sameRounds++;
    else sameRounds = 0;

    lastHeight = newHeight;
  }

  // --- EXTRAER USERNAMES ---
  const followers = await page.evaluate(() => {
    const links = Array.from(document.querySelectorAll("div[role='dialog'] a"))
      .map((a) => a.textContent?.trim())
      .filter((x) => x);
    return [...new Set(links)];
  });

  console.log(`✅ Total seguidores capturados: ${followers.length}`);

  // --- CAPTURAR NÚMERO DE SEGUIDORES DE CADA USUARIO ---
  const results = [];

  for (let i = 0; i < followers.length; i++) {
    const user = followers[i];
    try {
      await page.goto(`https://www.instagram.com/${user}/`, {
        waitUntil: "networkidle2",
        timeout: 30000,
      });
      await page.waitForSelector("header", { timeout: 15000 });

      const followerCount = await page.evaluate(() => {
        const link = document.querySelector('a[href$="/followers/"] span');
        return link ? link.textContent : "N/A";
      });

      console.log(`✅ ${i + 1}/${followers.length} → ${user}: ${followerCount}`);
      results.push({ username: user, followers: followerCount });
    } catch {
      console.log(`⚠️ ${i + 1}/${followers.length} → ${user}: error`);
      results.push({ username: user, followers: "N/A" });
    }
  }

  // --- LIMPIAR DATOS N/A Y CONVERTIR A NÚMEROS ---
  const cleanData = results
    .filter((x) => x.followers !== "N/A")
    .map((x) => ({
      username: x.username,
      followers: parseInt(x.followers.replace(/\D/g, ""), 10),
    }))
    .filter((x) => !isNaN(x.followers));

  console.log(`🧹 Datos limpios: ${cleanData.length} usuarios válidos.`);

  // --- GUARDAR CSV LIMPIO ---
  const csv = parse(cleanData);
  fs.writeFileSync("seguidores_limpios.csv", csv);
  console.log("✅ Archivo guardado como seguidores_limpios.csv");

  // --- LEY DE BENFORD ---
  console.log("📊 Calculando Ley de Benford...");
  const counts = Array(9).fill(0);
  const total = cleanData.length;

  for (const { followers } of cleanData) {
    const firstDigit = parseInt(String(followers)[0]);
    if (firstDigit >= 1 && firstDigit <= 9) counts[firstDigit - 1]++;
  }

  const benford = [0.301, 0.176, 0.125, 0.097, 0.079, 0.067, 0.058, 0.051, 0.046];
  const empirical = counts.map((c) => c / total);

  const chart = new ChartJSNodeCanvas({ width: 800, height: 600 });
  const image = await chart.renderToBuffer({
    type: "bar",
    data: {
      labels: ["1", "2", "3", "4", "5", "6", "7", "8", "9"],
      datasets: [
        {
          label: "Ley de Benford (Teórica)",
          data: benford,
          backgroundColor: "rgba(54, 162, 235, 0.6)",
        },
        {
          label: "Datos Reales",
          data: empirical,
          backgroundColor: "rgba(255, 99, 132, 0.6)",
        },
      ],
    },
    options: {
      responsive: false,
      plugins: {
        title: {
          display: true,
          text: "Distribución de Primer Dígito (Ley de Benford)",
        },
      },
    },
  });

  fs.writeFileSync("benford_chart.png", image);
  console.log("✅ Gráfica guardada como benford_chart.png");

  await browser.close();
})();
