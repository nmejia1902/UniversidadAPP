const { DataTypes } = require('sequelize');
const sequelize = require('../db/conexion');

const Asignatura = sequelize.define('asignatura', {

    idAsignatura: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },

    nombreAsignatura: {
        type: DataTypes.STRING
    },

    codigoAsignatura: {
        type: DataTypes.STRING
    },

    idAlumno: {
        type: DataTypes.INTEGER
    }

},{
    tableName: 'asignaturas',
    timestamps: false
});

module.exports = Asignatura;