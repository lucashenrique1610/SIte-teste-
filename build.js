const fs = require('fs');
const path = require('path');

const filesToRename = {
  'pagina-home(6) (1).html': 'index.html',
  'pagina-Contato (1).html': 'contato.html',
  'pagina-Depoimentos (1) (1).html': 'depoimentos.html',
  'pagina-galeria (2) (1).html': 'galeria.html',
  'pagina-kits (4) (1).html': 'kits.html',
  'pagina-personalizados (3) (1).html': 'personalizados.html',
  'pagina-produtos (5) (1).html': 'produtos.html'
};

const navHTML = `
    <nav class="hidden md:flex items-center gap-6">
      <a href="index.html" class="text-[#6B2D49] hover:text-[#E26A96] font-medium transition-colors">Home</a>
      <a href="produtos.html" class="text-[#6B2D49] hover:text-[#E26A96] font-medium transition-colors">Produtos</a>
      <a href="kits.html" class="text-[#6B2D49] hover:text-[#E26A96] font-medium transition-colors">Kits</a>
      <a href="personalizados.html" class="text-[#6B2D49] hover:text-[#E26A96] font-medium transition-colors">Personalizados</a>
      <a href="galeria.html" class="text-[#6B2D49] hover:text-[#E26A96] font-medium transition-colors">Galeria</a>
      <a href="depoimentos.html" class="text-[#6B2D49] hover:text-[#E26A96] font-medium transition-colors">Depoimentos</a>
      <a href="contato.html" class="text-[#6B2D49] hover:text-[#E26A96] font-medium transition-colors">Contato</a>
    </nav>
    <button class="md:hidden text-[#6B2D49] hover:text-[#E26A96] focus:outline-none">
      <i class="ri-menu-line text-2xl"></i>
    </button>
`;

const dir = __dirname;

for (const [oldName, newName] of Object.entries(filesToRename)) {
  const oldPath = path.join(dir, oldName);
  const newPath = path.join(dir, newName);
  
  if (fs.existsSync(oldPath)) {
    fs.renameSync(oldPath, newPath);
    console.log(`Renomeado ${oldName} para ${newName}`);
  }
}

const pages = Object.values(filesToRename);

pages.forEach(page => {
  const filePath = path.join(dir, page);
  if (fs.existsSync(filePath)) {
    let content = fs.readFileSync(filePath, 'utf8');
    
    // Replace the href in the logo link to go to index.html instead of /preview/...
    content = content.replace(/href="\/preview\/[^"]+"/g, 'href="index.html"');
    
    // Remove the script and link tags that point to /preview/
    content = content.replace(/<script type="module" crossorigin="" src="\/preview\/[^"]+"><\/script>/g, '');
    content = content.replace(/<link rel="stylesheet" crossorigin="" href="\/preview\/[^"]+">/g, '');
    
    // Inject the navigation menu into the header before the closing div and header.
    // Ensure we only replace once (the first occurrence which is the header).
    if (!content.includes('href="produtos.html"')) {
       content = content.replace(/(<\/a>)(.*?)(<\/div><\/header>)/, `$1$2${navHTML}$3`);
    }
    
    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`Navegação e links corrigidos em ${page}`);
  }
});
