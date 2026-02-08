"use server";
import { auth } from "@/lib/auth"

export const signIn = async (email: string, password: string) => {
    try {
        await auth.api.signInEmail({
            body: {
                email,
                password,
            }
        })
        return { success: true, message: "Login successful" }
    } catch (error) {
        return { success: false, message: "Invalid email or password" }
    }
}

export const signUp = async (name: string, email: string, password: string) => {
    
    try {
        await auth.api.signUpEmail({
        body: {
            email,
            password,
            name,
        }
    })
    return { success: true, message: "Account created successfully" }
    } catch (error) {
        return { success: false, message: "Account already exists" }
    }
} 