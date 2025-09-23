"use server"

import { prisma } from "@/lib/prisma"
import { redirect } from "next/navigation"


export const createSnippet = async(prevState:{message:string}, formData:FormData) =>{
    const title = formData.get('title') as string
        const code = formData.get('code') as string
       if(!title || typeof title !== 'string'){
        return {message:'Title is required and must be atleast 4 characters long'}
       }
       if(!code || typeof code !== 'string'){
        return {message:'Code Sulution is required and must be atleast 4 characters long'}
       }
        const snippet = await prisma.snippet.create({
          data:{
            title,
            code
          }
        })
        redirect("/"); 
}

export const saveEditedSnippet = async(id:number, code:string) =>{
    await prisma.snippet.update({
        where:{
            id
        },
        data:{
            code
        }
    })
    redirect(`/snippet/${id}`)
}


export const deleteSnippet = async(id:number) =>{
    await prisma.snippet.delete({
        where:{
            id
        }
    })
    redirect(`/`)
}