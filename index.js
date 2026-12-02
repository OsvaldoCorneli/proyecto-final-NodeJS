import express from 'express';
import cors from 'cors';
import productRouter from './src/routes/productsRouter.js';


const app = express();

app.use(express.json());
app.use(cors());
app.use('/api/productos',productRouter);
const PORT = 3000;



app.listen(PORT, ()=>{

    console.log('Servidor conectado http://localhost:'+ PORT);

});