const {NodeCompiler} = require('@myriaddreamin/typst-ts-node-compiler');
const path = require('node:path');
const fs = require('node:fs');
process.chdir(__dirname);
const compiler = NodeCompiler.create();
for (const name of ['manuscript','boolean']) {
  const opts = {mainFilePath:path.join(__dirname,name+'.typ')};
  const result = compiler.compile(opts);
  if (result.hasError()) {
    console.error(compiler.fetchDiagnostics(result.takeError()));
    process.exit(1);
  }
  fs.writeFileSync(path.join(__dirname,name+'.pdf'),compiler.pdf(opts));
}
