const http = require('http');

http.get('http://localhost:8082/api/student', (res) => {
    let data = '';
    res.on('data', (chunk) => { data += chunk; });
    res.on('end', () => {
        try {
            const students = JSON.parse(data);
            students.filter(s => s.name.toLowerCase().includes('ankit')).forEach(s => {
                console.log(`FOUND: Name: "${s.name}" | Class: "${s.studentClass}" | ID: ${s.id}`);
            });
        } catch (e) { console.log('Error'); }
    });
});
