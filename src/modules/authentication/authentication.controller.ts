import { Router } from "express";
import { Request , Response , NextFunction } from "express";
import authinticationService from "./authentication.service";
import { ResponseFormatter, validation } from "../../middleware";
import * as validators from './authentication.validation'
import { successResponse } from "../../common/utils";


const router = Router({ strict:true , caseSensitive:true })


router.post("/signup",
    validation(validators.signup),
    ResponseFormatter( 
    async(req:Request & {validate:any}, res:Response , next:NextFunction)=>{
        const data = await authinticationService.signup(req.validate.body)
    return  {status: 201 , data}
    // return res.send("gvhfd");
}))



export default router