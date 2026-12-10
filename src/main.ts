import express from 'express';
import console = require('node:console');
import { authenticationController } from './modules';
import { globalErrorHandling } from './middleware';
const app : express.Application = express()
app.use(express.json())
app.all("/" , (req:express.Request , res:express.Response , next:express.NextFunction ):express.Response  =>{
 return   res.status(200).json({ message : "Done"})
})

app.use("/auth" , authenticationController)
app.use(globalErrorHandling)

app.listen(3000 , ()=>{
    console.log(`Server is running on port 3000`)
})