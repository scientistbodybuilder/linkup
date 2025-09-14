import { createClient } from "@/api/client";

const supabase = createClient();

export async function Signup(email: string, password: string, organization?: string) {
    if (!email || !password) {
        throw new Error("Email and password are required");
    }
    const { data, error } = await supabase.auth.signUp({ email, password });
    if (error) {
        console.error("Error signing up:", error.message);
    } else {
        console.log("Signup successful:", data);
        const addToTable = await supabase.from("users").insert({
            email: email,
            organization: organization || null,
            password: password,
            id: data.user?.id
        })
        if (addToTable.error) {
            console.error("Error adding user to table:", addToTable.error.message);
        } else {
            console.log("User added to table:", addToTable.data);
        }
    }
}


export async function Login(email: string, password: string) {
    if (!email || !password) {
        throw new Error("Email and password are required");
    }
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) {
        console.error("Error logging in:", error.message);
    } else {
        console.log("Login successful:", data);
    }

}