import express from 'express';
import cors from 'cors';
import productRouter from './src/routes/productsRouter.js';

const PORT = 3000;

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req,res)=>{
    res.json({message: "API de productos funcionando correctamente"})
})

app.use('/api/products',productRouter);

app.listen(PORT, ()=>{
    console.log('Servidor conectado http://localhost:'+ PORT);
});

