const https = require('https');
https.get('https://registry.npmjs.org/', (res) => {
  console.log('Status:', res.statusCode);
  res.on('data', () => {});
  res.on('end', () => console.log('OK - network works'));
}).on('error', (e) => console.log('Error:', e.message));
