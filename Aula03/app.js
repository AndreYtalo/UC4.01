import express from 'express';
import usuarioRoutes from './src/routes/usuario/usuarioRoutes.js';

const app = express();
const port = 3000;

app.use(express.json());

app.use('/api', usuarioRoutes);

app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.listen(port, () => {
  console.log(`http://localhost:${port}`);
});