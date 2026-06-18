const express = require('express');
const app = express();
const PORT = 3000;

// Middleware obligatorio para que Express pueda entender datos en formato JSON que vienen en el body
app.use(express.json());

// --- ARRAY DE DATOS QUEMADOS (HARDCODED) ---
// Usamos "let" para que la variable pueda modificarse al agregar/eliminar
let students = [
  {
    id: 1,
    firstName: "Juan",
    lastName: "Pérez",
    age: 20,
    email: "juan.perez@email.com",
    phone: "+503 7000 0000",
    address: {
      country: "El Salvador",
      city: "San Salvador"
    },
    isActive: true,
    courses: ["Matemáticas", "Programación", "Base de Datos"]
  }
];

// --- ENDPOINTS (RUTAS) ---

// 1. GET - Obtener todos los estudiantes
app.get('/students', (req, res) => {
  res.status(200).json(students);
});

// 2. GET por ID - Obtener un estudiante específico
app.get('/students/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const student = students.find(s => s.id === id);

  if (!student) {
    return res.status(404).json({ message: "Estudiante no encontrado" });
  }

  res.status(200).json(student);
});

// 3. POST - Agregar un nuevo estudiante
app.post('/students', (req, res) => {
  const newStudent = {
    id: students.length > 0 ? students[students.length - 1].id + 1 : 1, // Autoincrementar ID
    firstName: req.body.firstName,
    lastName: req.body.lastName,
    age: req.body.age,
    email: req.body.email,
    phone: req.body.phone,
    address: req.body.address || { country: "", city: "" },
    isActive: req.body.isActive !== undefined ? req.body.isActive : true,
    courses: req.body.courses || []
  };

  students.push(newStudent);
  res.status(201).json({ message: "Estudiante agregado con éxito", student: newStudent });
});

// 4. PUT - Actualizar un estudiante existente
app.put('/students/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = students.findIndex(s => s.id === id);

  if (index === -1) {
    return res.status(404).json({ message: "Estudiante no encontrado" });
  }

  // Modificamos el objeto mezclando los datos actuales con los nuevos que vienen en el body
  students[index] = {
    ...students[index],
    ...req.body,
    id: id // Aseguramos que el ID no cambie
  };

  res.status(200).json({ message: "Estudiante actualizado con éxito", student: students[index] });
});

// 5. DELETE - Eliminar un estudiante
app.delete('/students/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = students.findIndex(s => s.id === id);

  if (index === -1) {
    return res.status(404).json({ message: "Estudiante no encontrado" });
  }

  // Eliminamos el estudiante del array
  const deletedStudent = students.splice(index, 1);

  res.status(200).json({ message: "Estudiante eliminado con éxito", student: deletedStudent[0] });
});

// --- INICIAR EL SERVIDOR ---
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});