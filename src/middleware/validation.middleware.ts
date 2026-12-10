import { NextFunction, Request, Response } from "express"
import { LanguageEnum } from "../common/enum"
import { BadRequestException } from "../common/exception"
import { ZodType } from "zod"


type ValidationInputType = (lang : LanguageEnum) => ZodType
export const validation = (schema:ValidationInputType) => {
    return (req:Request, res:Response, next:NextFunction) =>{
        const lang = Number([`lang`])  ?? LanguageEnum.EN

        const validationResult = schema(lang).safeParse({
            body: req.body,
            query: req.query,
            params: req.params,
        })
        if (!validationResult.success) {
            throw new BadRequestException("validation error" , validationResult.error.issues)
        }   
        req.validate = validationResult.data
        next()
    }
}