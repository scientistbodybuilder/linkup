import React, { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { Login } from "@/app/services/authUtils";
import { useRouter } from 'next/navigation'
import Link from "next/link";

type FormFields = {
    email: string;
    password: string;
}

const LoginForm: React.FC = () => {
    const { register, handleSubmit, formState: { errors } } = useForm<FormFields>();
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState<string | null>(null);
    const router = useRouter();

    const onSubmit = async (data: any) => {
        console.log('login data', data);
        try {
            setLoading(true);
            const auth = await Login(data.email, data.password);
            if (auth.success) {
                // update the context
                // router.push('/dashboard');
            } else if (auth.message == "bad credentials") {
                setMessage("Invalid Credentials.");
            } else if (auth.message == "auth error") {
                setMessage("Authentication Error. Please try again.");
            } else {
                setMessage("Incorrect password.");
            }
        } catch (error) {
            console.error("Login error:", error);
            setMessage("Authentication Error. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        setTimeout(() => {
            setMessage(null);
        }, 7000);
    }, [message]);

    return(
        <form className="w-full h-full min-h-screen mx-auto p-4 bg-white flex flex-col items-center justify-center" onSubmit={handleSubmit(onSubmit)}>
            <div className="top-0 left-0 w-full h-auto md:text-2xl text-xl font-semibold text-gray-800">
                <Link href="/">Linkup</Link>
            </div>
            <div className="w-10/12 sm:w-8/12 md:w-7/12 lg:w-9/12 xl:w-8/12 h-full flex flex-col items-center justify-center px-2">
                <h2 className="text-xl md:text-2xl xl:text-3xl font-semibold mb-1 text-center">Login</h2>
                <p className="text-gray-400 mb-12 xl:text-base text-sm">Please enter your email and password to login.</p>

                <div className="w-full h-auto mb-4">
                    <input type="email" placeholder="Email" className="w-full text-base md:text-lg p-2 border border-gray-300 rounded-lg focus:outline-none" {...register("email", { required: true })} />
                    {errors.email && <span className="text-red-500 text-sm md:text-base xl:text-lg">Invalid Credentials</span>}
                </div>

                <div className="w-full h-auto mb-6">
                    <input type="password" placeholder="Password" className="w-full text-base md:text-lg p-2 border border-gray-300 rounded-lg focus:outline-none" {...register("password", { required: true })} />
                    {errors.password && <span className="text-red-500 text-sm md:text-base xl:text-lg">Invalid Credentials</span>}
                </div>

                <button type="submit" className="w-full bg-blue-500 text-white text-base md:text-lg p-2 rounded-lg hover:bg-blue-600 transition duration-300 cursor-pointer flex justify-center items-center">{loading ? <img className="h-8" src="/progress_circle.svg" alt="Loading..." /> : <span>Login</span>}</button>
                {message && <p className="text-red-500 text-sm md:text-base mt-4">{message}</p>}
                <p className="text-gray-400 text-sm md:text-base mt-4">Don't have an account? <a href="/signup" className="text-blue-500 hover:underline cursor-pointer">Sign up</a></p>

            </div>
            
        </form>
    )


}

export default LoginForm