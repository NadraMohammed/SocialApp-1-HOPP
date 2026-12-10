// import {Request, Response, NextFunction } from "express";

import { email } from "zod";
import { BadRequestException , ApplicationException } from "../../common/exception";
import { ISignupDto  } from "./dto/authentication.dto";




export class AuthinticationService{
    public name : string ="nadoraaa"
    constructor() {
        console.log("");
        this.signup = this.signup.bind(this)
    }

    signup = async ({confirmPassword , email, password , phone , username}:ISignupDto['body']) => {
        console.log({confirmPassword , email, password , phone , username});
        
        return 200
    }

//  signup(data:ISignupDto):string {
//     // data.email=250;
//     console.log({data,e:typeof data.email});
//     // data.email=55
//     throw new BadRequestException("ERROR","hh" )
//     return "success";
// }

//   signup =async(req:Request , res:Response , next:NextFunction):Promise<Response>=>{
//     console.log({this:this});
    
//     return res.status(201).json({message: "Done" })
// }

//  async signup(req:Request , res:Response , next:NextFunction):Promise<Response>{
//     console.log({this:this});
    
//     return res.status(201).json({message: "Done" })
// }
}
export default new AuthinticationService()