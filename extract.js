const fs = require('fs');
const { execSync } = require('child_process');

try {
  // Try using system unzip
  execSync('unzip -o glow-realm.zip', { stdio: 'inherit' });
  console.log('Successfully extracted glow-realm.zip');
} catch (error) {
  console.log('System unzip failed, trying alternative...');
  
  // Alternative: try 7zip if available
  try {
    execSync('7z x glow-realm.zip', { stdio: 'inherit' });
    console.log('Successfully extracted with 7zip');
  } catch (e) {
    console.log('7zip also failed');
    
    // Last resort: check what's in the zip
    const zipData = fs.readFileSync('glow-realm.zip');
    console.log('Zip file size:', zipData.length, 'bytes');
    console.log('Zip header:', zipData.slice(0, 10).toString('hex'));
  }
}
