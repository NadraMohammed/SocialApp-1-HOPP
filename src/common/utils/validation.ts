import {z} from 'zod';

import { ar, en } from 'zod/locales';
import { GenderEnum, LanguageEnum } from '../enum';
import mongoose from 'mongoose'

const translateObj = {
    username: {
        ar:"عفوا لا يمكن ادخال اسم المستخدم اقل من حرفين", 
        en:"minimum username length is 2 char"
    
    }
}

const matchFields = ({original , copy , data , ctx , lang}:{original:string , copy:string , data:any , ctx:z.RefinementCtx , lang:LanguageEnum}) =>{
     if (data[original] !== data[copy]) {
            ctx.addIssue({
                code: "custom",
                path: [copy],
                message:lang==LanguageEnum.AR?  `   فشل التطابق بين${original} و $[copy]` :   ` fail to match between ${original} and $[copy]`
            });
        }

    }

export const generalValidationFields = {
    id: (lang : LanguageEnum)=> z.string().refine((data) => mongoose.Types.ObjectId.isValid(data) , {message :"invalid Id format"}),
    file: (lang : LanguageEnum)=> z.strictObject({
        fieldname: z.string(),
        originalname: z.string(),
        encoding: z.string(),
        mimetype: z.string(),
        size: z.number(),
        buffer: z.instanceof(Buffer),
        path: z.string()
    }),
        email: (lang : LanguageEnum)=> z.email({message:"invalid email format please add valid email like example@any.com"}),
        otp: (lang : LanguageEnum) => z.string().regex(/^\d{6}$/, {message: "invalid code"}),        password: (lang : LanguageEnum)=> z.string().regex(/^(?=.*[A-Z])(?=.*\s{0,})(?=.*\d)(?=.*[!@#$%^&*()]).{8,16}$/).min(8).max(16),
        username: (lang : LanguageEnum)=>  z.string().min(2 ,{message : lang == LanguageEnum.AR ? translateObj.username.ar : translateObj.username.en }).max(51),
        phone: (lang : LanguageEnum)=>  z.e164(),
        confirmPassword: (lang : LanguageEnum)=>  z.string().min(8).max(16),
        gender:(lang : LanguageEnum)=> z.enum(GenderEnum),
        matchFields     
} 
