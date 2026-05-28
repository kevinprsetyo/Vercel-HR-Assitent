const fs = require('fs');
const pdf = require('pdf-parse');
async function run() {
  try {
    const buf = fs.readFileSync('test-cv.pdf');
    const data = await pdf(buf);
    console.log('Success:', data.text.substring(0, 50));
  } catch(e) {
    console.error('Error:', e.message);
  }
}
run();
