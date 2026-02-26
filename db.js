const mysql = require('mysql2');

const connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'admin',
    database: 'javascript_connection'
});

connection.connect(err => {
    if (err) {
        console.error('Error de conexion:', err.message);
    } else {
        console.log('Conectado correctamente a la base de datos!');
    }
});

module.exports = connection;