import { ApplicationException } from "./appliccation.exception"

export class BadRequestException extends ApplicationException{
    constructor(message:string ="BadRequest" ,cause?:unknown){
        super(message, 400,{cause})
       
    }
}

export class ConflictRequestException extends ApplicationException{
    constructor(message:string ="ConflictRequest" ,cause?:unknown){
        super(message, 409,{cause})
       
    }
}

export class NotfoundRequestException extends ApplicationException{
    constructor(message:string ="NotfoundRequest" ,cause?:unknown){
        super(message, 404,{cause})
       
    }
}

export class UnauthorizedRequestException extends ApplicationException{
    constructor(message:string ="UnauthorizedRequest" ,cause?:unknown){
        super(message, 401,{cause})
       
    }
}

export class ForbiddenRequestException extends ApplicationException{
    constructor(message:string ="ForbiddenRequest" ,cause?:unknown){
        super(message, 403,{cause})
       
    }
}

export class TooManyRequestException extends ApplicationException{
    constructor(message:string ="TooManyRequest" ,cause?:unknown){
        super(message, 429,{cause})
       
    }
}
