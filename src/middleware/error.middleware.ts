import { NextFunction, Request, Response } from "express"
import { IError } from "../common/interface" 
import { ApplicationException } from "../common/exception"



export const globalErrorHandling = (error:ApplicationException, req:Request, res:Response, next:NextFunction) => {
    return res.status(error.status ?? 500).json({
        error_message :error.message || `server error`,
        error,
        cause:error.cause,
        stack:error.stack
    })
}