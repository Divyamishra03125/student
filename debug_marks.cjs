const http = require('http');

http.get('http://localhost:8082/api/marks/7', (res) => {
    let data = '';
    res.on('data', (chunk) => { data += chunk; });
    res.on('end', () => {
        console.log('MARKS FOR ID 7:', data);
    });
});
