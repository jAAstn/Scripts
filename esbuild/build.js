const esbuild = require('esbuild');
const fs = require('fs');

// 1. Lese den Quellcode deiner main.js aus
const sourceCode = fs.readFileSync('./main.js', 'utf8');

// 2. Extrahiere den Meta-Block automatisch per Regex
const metaMatch = sourceCode.match(/\/\/ ==UserScript==[\s\S]*?\/\/ ==\/UserScript==/);
const meta = metaMatch ? metaMatch[0] + '\n' : '';

if (!meta) {
  console.warn('⚠️ Warnung: Kein // ==UserScript== Block in main.js gefunden!');
} else {
  // --- NEU: Script-Namen extrahieren und Backup erstellen ---
  // Sucht nach der Zeile "// @name" gefolgt von Leerzeichen und schnappt sich den Rest
  const nameMatch = meta.match(/\/\/\s*@name\s+(.+)/);
  
  if (nameMatch) {
    // rawName enthält den Namen, z.B. "Audio and Video Enhancement Script: Supports..."
    const rawName = nameMatch[1].trim();
    
    // Unerlaubte Dateinamen-Zeichen (Windows/Linux) entfernen
    const safeFilename = rawName.replace(/[<>:"/\\|?*]/g, '').trim();
    
    // Backup speichern
    fs.writeFileSync(`./Backup/${safeFilename}.js`, sourceCode, 'utf8');
  }
}

async function build() {
  // Nutze die moderne esbuild Context-API
  const ctx = await esbuild.context({
    entryPoints: ['./main.js'],
    bundle: true,
    minify: true,
    outfile: './esbuild.js',
    banner: { js: meta }, // Fügt den extrahierten Block wieder oben ein
    target: ['chrome89', 'firefox89'],
    format: 'iife'
  });

  // Prüfen, ob wir im Watch-Modus sind
  if (process.argv.includes('--watch')) {
    await ctx.watch();
    console.log('👀 Watch-Modus aktiv. Speichere deine main.js, um automatisch neu zu bauen...');
  } else {
    // Normaler, einmaliger Build
    await ctx.rebuild();
    // Die Meldung "✅ Build erfolgreich!" wurde entfernt
    await ctx.dispose();
  }
}

build().catch(() => process.exit(1));