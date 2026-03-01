const { Sequelize } = require('sequelize');

const sequelize = new Sequelize(
    'universidadapp',
    'root',
    'manD7oka',
    {
        host: 'localhost',        
        port: 3306,
        dialect: 'mysql',
       
    }

);

sequelize.authenticate()
    .then(() => {
        console.log('Conexión establecida correctamente');
    })
    .catch((error) => {
        console.log('Error de conexión: ', error);
    });

module.exports = sequelize;