const yauzl = require('yauzl');
const fs = require('fs');
const path = require('path');

yauzl.open('glow-realm.zip', { lazyEntries: true }, (err, zipfile) => {
  if (err) {
    console.error('Error opening zip:', err);
    return;
  }
  
  zipfile.readEntry();
  zipfile.on('entry', (entry) => {
    if (/\/$/.test(entry.fileName)) {
      // Directory entry
      const dirPath = entry.fileName.slice(0, -1);
      if (!fs.existsSync(dirPath)) {
        fs.mkdirSync(dirPath, { recursive: true });
      }
      zipfile.readEntry();
    } else {
      // File entry
      zipfile.openReadStream(entry, (err, readStream) => {
        if (err) {
          console.error('Error reading entry:', err);
          return;
        }
        
        const dirPath = path.dirname(entry.fileName);
        if (!fs.existsSync(dirPath)) {
          fs.mkdirSync(dirPath, { recursive: true });
        }
        
        const writeStream = fs.createWriteStream(entry.fileName);
        readStream.pipe(writeStream);
        
        writeStream.on('close', () => {
          console.log('Extracted:', entry.fileName);
          zipfile.readEntry();
        });
      });
    }
  });
  
  zipfile.on('end', () => {
    console.log('Extraction complete!');
  });
});
