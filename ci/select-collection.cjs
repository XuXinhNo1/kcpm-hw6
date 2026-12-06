const fs = require('node:fs');
const path = require('node:path');

const [scope, outputPath] = process.argv.slice(2);
if (!['smoke', 'full'].includes(scope) || !outputPath) {
  throw new Error('Usage: node ci/select-collection.cjs <smoke|full> <output>');
}

const inputPath = path.join(__dirname, '..', 'postman', 'HW06.postman_collection.json');

if (scope === 'full') {
  fs.copyFileSync(inputPath, outputPath);
} else {
  const collection = JSON.parse(fs.readFileSync(inputPath, 'utf8').replace(/^\uFEFF/, ''));
  const caseIds = new Set(['REG-001', 'CAN-001', 'DEL-001']);
  const selectedIds = new Set();
  collection.item = collection.item
    .map((folder) => {
      if (folder.name === 'Setup') return folder;

      const requests = folder.item.filter((item) => {
        const caseId = /^\[([A-Z]+-\d+)\]/.exec(item.name)?.[1];
        if (!item.request || !caseIds.has(caseId)) return false;
        selectedIds.add(caseId);
        return true;
      });

      return { ...folder, item: requests };
    })
    .filter((folder) => folder.item.length > 0);

  const count = collection.item.reduce((total, folder) => total + folder.item.length, 0);
  if (selectedIds.size !== caseIds.size || count !== 14) {
    throw new Error(`Expected 3 smoke cases and 14 requests, found ${selectedIds.size} cases and ${count} requests`);
  }

  fs.writeFileSync(outputPath, JSON.stringify(collection, null, 2));
}

console.log(`Prepared Newman collection with scope=${scope}`);
