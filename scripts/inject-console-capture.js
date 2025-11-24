const fs = require('fs');
const path = require('path');

const scriptContent = `
<script src="/dashboard-console-capture.js"></script>
`;

function injectScript(htmlPath) {
  let html = fs.readFileSync(htmlPath, 'utf-8');
  
  if (html.includes('dashboard-console-capture.js')) {
    console.log(`✓ Script already present in ${htmlPath}`);
    return;
  }
  
  if (html.includes('</head>')) {
    html = html.replace('</head>', `${scriptContent}</head>`);
  } else if (html.includes('<body>')) {
    html = html.replace('<body>', `<body>${scriptContent}`);
  } else {
    console.log(`⚠ Could not inject script in ${htmlPath}`);
    return;
  }
  
  fs.writeFileSync(htmlPath, html);
  console.log(`✓ Injected console capture script into ${htmlPath}`);
}

function findHtmlFiles(dir) {
  const files = fs.readdirSync(dir);
  
  files.forEach(file => {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);
    
    if (stat.isDirectory()) {
      findHtmlFiles(filePath);
    } else if (file.endsWith('.html')) {
      injectScript(filePath);
    }
  });
}

const outDir = path.join(process.cwd(), '.next');
if (fs.existsSync(outDir)) {
  findHtmlFiles(outDir);
  console.log('Console capture script injection complete!');
} else {
  console.log('Build directory not found. Run build first.');
}