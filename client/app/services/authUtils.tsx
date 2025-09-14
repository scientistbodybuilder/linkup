import { createClient } from "@/api/client";

const supabase = createClient();

export async function Signup(email: string, password: string, organization?: string) {
    try {
        if (!email || !password) {
            throw new Error("Email and password are required");
        }
        const normalizedEmail = email.toLowerCase().trim();

        const { data, error } = await supabase.from("users").select("*").eq("email", normalizedEmail).single();
        console.log("Data from checking email existence:", data);
        if (data != null) {
            return { success: false, message: "existing email" }
        }

        const signUp = await supabase.auth.signUp({ email: normalizedEmail, password });
        if (signUp.error) {
            console.error("Error signing up:", signUp.error.message);
            return { success: false, message: "auth error" }
        } else {
            console.log("Signup successful:", signUp.data);
            const addToTable = await supabase.from("users").insert({
                email: email,
                organization: organization || null,
                password: password,
                id: data.user?.id
            })
            if (addToTable.error) {
                console.error("Error adding user to table:", addToTable.error.message);
                return { success: false, message: "auth error" }
            } else {
                console.log("User added to table:", addToTable.data);
                return { success: true }
            }
        }
    } catch (error) {
        return { success: false, message: "auth error" }
    }
}


export async function Login(email: string, password: string) {
    try {
        if (!email || !password) {
            throw new Error("Email and password are required");
        }
        const normalizedEmail = email.toLowerCase().trim();
        //check if the email exist already
        const { data, error } = await supabase.from("users").select("*").eq("email", normalizedEmail).single();
        console.log("Data from checking email existence:", data);
        if (data === null) {
            return { success: false, message: "bad credentials" }
        }

        const signIn = await supabase.auth.signInWithPassword({ email: normalizedEmail, password });
        if (signIn.error && data != null) {
            console.error("Error logging in:", signIn.error.message);
            return { success: false, message: "Incorrect password" }
        } else {
            console.log("Login successful:", signIn.data);
            return { success: true }
        }
    } catch (error) {
        return { success: false, message: "auth error" }
    }

}