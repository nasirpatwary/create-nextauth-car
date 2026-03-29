"use server";
import { LoginInput, loginSchema, RegisterInput } from "@/src/types"; 
import bcrypt from "bcryptjs";
import { dbConnect, collections } from "@/src/lib/dbConnect";
const db = await dbConnect(collections.users);


export const createUser = async (payload: RegisterInput) => {
  try {
    const hasPassword = await bcrypt.hash(payload?.password, 10)
    const existUser = await db.findOne({email: payload?.email})
    if (existUser) {
        return {message: "Email already exists.", insertedId: null}
    }
    const result = await db.insertOne({...payload, password: hasPassword, role:"user", provider: "credentials" });
    if (result.acknowledged) {
      return { 
        success: true, 
        ...result,
        insertedId: result.insertedId.toString(), 
        message: "Account created successfully!" };  
    }
  } catch (error) {
    console.error("Database error:", error);
    return { success: false, message: "Failed to create user" };
  }
};

export const loginUser = async (payload: LoginInput) => {
    
    const validation = loginSchema.safeParse(payload);
    
    if (!validation.success) {
        return { 
            success: false, 
            message: "Validation failed", 
            errors: validation.error.format() 
        };
    }

    const { email, password } = validation.data;

    try {
        // 2. Establish DB Connection
        const collection = await dbConnect(collections.users);
        
        // 3. Find User (Added 'await' which was missing)
        const user = await collection.findOne({ email });
        
        if (!user) {
            return { success: false, message: "Email doesn’t match our records." };
        }

        // 4. Verify Password
        const isPasswordMatch = await bcrypt.compare(password, user.password);
        if (!isPasswordMatch) {
            return { success: false, message: "Password doesn’t match our records." };
        }

        // 5. Security: Remove password from the user object before returning
        const { password: _, ...userWithoutPassword } = user;

        // 6. Serialize MongoDB object (Important for Server Actions)
        const safeUser = JSON.parse(JSON.stringify(userWithoutPassword));

        return { 
            success: true, 
            message: "Login successful!", 
            user: safeUser 
        };

    } catch (error) {
        console.error("Login Error:", error);
        return { success: false, message: "Internal Server Error" };
    }
}