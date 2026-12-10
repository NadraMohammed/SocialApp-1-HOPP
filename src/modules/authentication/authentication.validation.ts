import { email, object, z } from "zod";
import { generalValidationFields } from "../../common/utils/validation.js";
import { LanguageEnum } from "../../common/enum/security.enum.js";

export const loginScema = (lang: LanguageEnum)=>
   {  return z.strictObject({
    email:generalValidationFields.email(lang),
    password:generalValidationFields.password(lang)
})};

export const login = (lang:LanguageEnum)=>
    {{z.object({
    body: loginScema
})}};

export const signup = (lang:LanguageEnum) =>{
    return z.object({
    body: loginScema(lang).safeExtend({
        username:generalValidationFields.username(lang),
        phone:generalValidationFields.phone(lang),
        confirmPassword:generalValidationFields.confirmPassword(lang),
        otp:generalValidationFields.otp(lang),
        confirmEmail:generalValidationFields.email(lang),
        gender:generalValidationFields.gender(lang)
    }).superRefine((data, ctx) => {
        generalValidationFields.matchFields({original:"password" , copy: "confirmPassword" , data , ctx , lang})
    })



});
}

export const resendConfirmEmail =(lang:LanguageEnum) =>{
    return z.object({
        body:z.strictObject({
            email: generalValidationFields.email(lang),
            
        })
    })
}
export const confirmEmail =(lang:LanguageEnum) =>{
    return z.object({
        body:z.strictObject({
            email: generalValidationFields.email(lang),
            otp:generalValidationFields.otp(lang),
            
        })
    })
}