const http = require('http');

http.get('http://localhost:8082/api/student', (res) => {
    let data = '';
    res.on('data', (chunk) => { data += chunk; });
    res.on('end', () => {
        try {
            const students = JSON.parse(data);
            console.log('--- STUDENT DATABASE ---');
            students.forEach(s => {
                console.log(`ID: ${s.id} | Name: [${s.name}] | Class: [${s.studentClass}] | Email: ${s.email}`);
            });
            console.log('-------------------------');
        } catch (e) {
            console.log('Failed to parse response:', data.substring(0, 100));
        }
    });
}).on('error', (err) => {
    console.log('Error:', err.message);
});
