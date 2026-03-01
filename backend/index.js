const express = require('express');
const cors = require('cors');

const sequelize = require('./db/conexion');
const Alumno = require('./modelos/Alumno');
const Asignatura = require('./modelos/Asignaturas');

const app = express();

app.use(cors());
app.use(express.json());


// =============================
// CONEXION DB
// =============================
sequelize.sync()
.then(()=>{
    console.log('base de datos conectada');
})
.catch(err=>{
    console.log(err);
});


// =============================--
// CRUD ALUMNOS
// =============================

// listar alumnos
app.get('/api/alumnos', async(req,res)=>{

    try{
        const datos = await Alumno.findAll();
        res.status(200).json(datos);
    }catch(error){
        res.status(500).json({message:'error al obtener alumnos'});
    }

});

// crear alumno
app.post('/api/alumnos', async(req,res)=>{

    try{
        const datos = await Alumno.create(req.body);
        res.status(200).json(datos);
    }catch(error){
        res.status(500).json({message:'error al crear alumno'});
    }

});

// actualizar alumno
app.put('/api/alumnos/:id', async(req,res)=>{

    try{

        await Alumno.update(req.body,{
            where:{ idAlumno:req.params.id }
        });

        res.status(200).json({message:'alumno actualizado'});

    }catch(error){
        res.status(500).json({message:'error al actualizar alumno'});
    }

});


// =============================
// CRUD ASIGNATURAS
// =============================

// listar asignaturas por alumno
app.get('/api/asignaturas/:idAlumno', async(req,res)=>{

    try{

        const datos = await Asignatura.findAll({
            where:{ idAlumno:req.params.idAlumno }
        });

        res.status(200).json(datos);

    }catch(error){
        res.status(500).json({message:'error al listar asignaturas'});
    }

});


// crear asignatura
app.post('/api/asignaturas', async(req,res)=>{

    try{

        const datos = await Asignatura.create(req.body);
        res.status(200).json(datos);

    }catch(error){
        res.status(500).json({message:'error al crear asignatura'});
    }

});


// editar asignatura
app.put('/api/asignaturas/:id', async(req,res)=>{

    try{

        await Asignatura.update(req.body,{
            where:{ idAsignatura:req.params.id }
        });

        res.status(200).json({message:'asignatura actualizada'});

    }catch(error){
        res.status(500).json({message:'error al actualizar'});
    }

});



app.delete('/api/asignaturas/:id', async(req,res)=>{

    try{

        await Asignatura.destroy({
            where:{ idAsignatura:req.params.id }
        });

        res.status(200).json({message:'asignatura eliminada'});

    }catch(error){
        res.status(500).json({message:'error al eliminar'});
    }

});



app.listen(3000, "0.0.0.0", () => {
  console.log("servidor corriendo en puerto 3000");
});