import {z} from "zod"



const workHoursSchema = z.object({
    day : z.string(),
    open : z.string(),
    close : z.string(),
    isOpen : z.boolean(),
})


const businessAddressSchema = z.object({
    street : z.string(),
    city : z.string(),
    zip : z.string(),
    state : z.string(),
    country : z.string()

})

const businessPoliciesSchema = z.object({
    privacy : z.string().optional(),
    shipping : z.string().optional(),
    return : z.string().optional(),
    termsAndConditions: z.string().optional()

}) 

const businessDetailsSchema = z.object({
    name : z.string(),  
    identity : z.string(),
    phone : z.string(), 
    email : z.string(), 
    workHours : z.array(z.any()), // TODO i need to change this to the actual type of the array
    isOnlineOnly : z.boolean(),
    policies : businessPoliciesSchema.optional(),
    address : businessAddressSchema.optional()
})


export type BusinessDetailsTypes = z.infer<typeof businessDetailsSchema>
export type BusinessPoliciesTypes = z.infer<typeof businessPoliciesSchema>
export type BusinessAddressTypes = z.infer<typeof businessAddressSchema>
export type WorkHoursType = z.infer<typeof workHoursSchema>

export {
    businessAddressSchema, 
    businessDetailsSchema,
    businessPoliciesSchema
}