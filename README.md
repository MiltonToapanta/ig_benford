
Copia este texto y guárdalo como un archivo llamado **`README.md`** dentro de la carpeta del proyecto (`C:\Users\Milton\Downloads\ig_benford`):

---

````markdown
# 📊 IG Benford Analyzer

Un scraper automatizado con **Puppeteer** que:
1. Inicia sesión en Instagram.
2. Extrae todos los seguidores de una cuenta objetivo.
3. Obtiene el número de seguidores de cada seguidor.
4. Filtra valores **válidos (sin N/A)**.
5. Aplica la **Ley de Benford** al primer dígito de los números de seguidores.
6. Genera un gráfico estadístico comparando la distribución real con la teórica.

---

## 🚀 Requisitos

- **Node.js 18+** (se recomienda la versión 20 o superior)
- Una cuenta de Instagram válida
- Un entorno con navegador (Puppeteer abrirá Chrome)

---

## ⚙️ Instalación

1. Clona este repositorio o descárgalo:
   ```bash
   git clone https://github.com/<tu-usuario>/ig_benford.git
   cd ig_benford
````

2. Instala las dependencias:

   ```bash
   npm install
   ```

3. Configura tus credenciales de Instagram editando el archivo `ig_scraper.js`:

   ```js
   const YOUR_USERNAME = "tu_usuario_instagram";
   const YOUR_PASSWORD = "tu_contraseña_instagram";
   const TARGET_USERNAME = "usuario_objetivo";
   ```

---

## ▶️ Uso

Ejecuta el script principal:

```bash
node ig_scraper.js
```

Esto:

* Iniciará sesión en Instagram.
* Abrirá el perfil objetivo.
* Recopilará la lista completa de seguidores.
* Guardará los resultados en `seguidores_completos.csv`.
* Generará el gráfico de la Ley de Benford (`benford_chart.png`).

---

## 📊 Resultados

Ejemplo de salida CSV (`seguidores_completos.csv`):

| username        | followers |
| --------------- | --------- |
| alejandro.lema_ | 531       |
| riderismael     | 331       |
| equil_ec        | 7507      |
| john520820      | 14        |

Ejemplo de gráfico (`benford_chart.png`):

![Benford Graph Example](https://upload.wikimedia.org/wikipedia/commons/thumb/1/10/Benford%27s_law.svg/800px-Benford%27s_law.svg.png)

---

## 📦 Dependencias principales

* [puppeteer](https://www.npmjs.com/package/puppeteer)
* [json2csv](https://www.npmjs.com/package/json2csv)
* [chartjs-node-canvas](https://www.npmjs.com/package/chartjs-node-canvas)

---

## 🧠 ¿Qué es la Ley de Benford?

La **Ley de Benford** predice que en muchos conjuntos de datos naturales, el primer dígito de los números no se distribuye uniformemente:

* 1 aparece ~30% de las veces,
* 2 un 17%,
* y así sucesivamente hasta el 9 (~4.6%).

Se usa comúnmente para detectar irregularidades en datos financieros, científicos o sociales.

---

## 🛠 Autor

**Milton Andrés**
📧 Contacto: [Tu email opcional]
💡 Proyecto educativo / demostrativo — 2025

```

---

## 🧭 GUÍA: Subir tu proyecto a GitHub

### 1️⃣ Crea un nuevo repositorio
1. Ve a [https://github.com/new](https://github.com/new)
2. Nómbralo por ejemplo:  
```

ig_benford

````
3. Marca la opción **"Add a README"** desactivada (ya tienes uno).
4. Clic en **"Create repository"**.

---

### 2️⃣ Conecta tu carpeta local
Abre tu **PowerShell o Terminal** en la carpeta del proyecto:
```bash
cd "C:\Users\Milton\Downloads\ig_benford"
````

Luego ejecuta estos comandos:

```bash
git init
git add .
git commit -m "✨ Versión inicial del IG Benford Analyzer"
git branch -M main
git remote add origin https://github.com/<tu-usuario>/ig_benford.git
git push -u origin main
```

> ⚠️ Sustituye `<tu-usuario>` por tu usuario real de GitHub.
> Si te pide autenticación, inicia sesión o usa un **token de acceso personal (PAT)**.

---

### 3️⃣ Verifica

Abre tu repositorio en GitHub y deberías ver:

* `ig_scraper.js`
* `package.json`
* `README.md`
* `seguidores_completos.csv` (cuando lo ejecutes)
* `benford_chart.png` (cuando se genere)

