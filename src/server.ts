import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import connectDB from './config/dbConnection.ts';
import saveProject from './routes/project.routes.ts';
import leadApis from './routes/lead.routes.ts';
import associateApis from './routes/associate.route.ts';
import unitApis from './routes/unit.routes.ts';
import bookingApis from './routes/booking.route.ts';
import adminApis from './routes/admin.route.ts';
dotenv.config();
const app=express();
app.use(cors());
app.use(express.json());
connectDB();
app.use('/api',saveProject);
app.use('/api',leadApis);
app.use('/api',associateApis);
app.use('/api',unitApis);
app.use('/api',bookingApis);
app.use('/api',adminApis);
const port=process.env.PORT||6000;
app.listen(port,()=>{
    console.log(`server started at port ${port}`)
})
