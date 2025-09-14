import React, { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { Signup } from "@/app/services/authUtils";

type FormFields = {
    email: string;
    password: string;
    organization?: string;
}

const SignupForm: React.FC = () => {
    const { register, handleSubmit, formState: { errors } } = useForm<FormFields>();

    const onSubmit = async (data: any) => {
        console.log('signup data', data);
        try {
            await Signup(data.email, data.password, data.organization);
        } catch (error) {
            console.error("Signup error:", error);
        }
    };

    return(
        <form className="w-full h-full min-h-screen mx-auto p-4 bg-white flex flex-col items-center justify-center" onSubmit={handleSubmit(onSubmit)}>
            <div className="top-0 left-0 w-full h-auto md:text-2xl text-xl font-semibold text-gray-800">
                Linkup
            </div>
            <div className="w-10/12 sm:w-8/12 md:w-7/12 lg:w-9/12 xl:w-8/12 h-full flex flex-col items-center justify-center px-2">
                <h2 className="text-xl md:text-2xl xl:text-3xl font-semibold mb-1 text-center">Sign up</h2>
                <p className="text-gray-400 mb-12 xl:text-base text-sm">Please enter your email and password to sign up.</p>

                <div className="w-full h-auto mb-4">
                    <input type="email" placeholder="Email" className="w-full text-base md:text-lg p-2 border border-gray-300 rounded-lg focus:outline-none" {...register("email", { required: "Email is required", validate: (value)=> {
                        if(!value.includes("@")) {
                            return "Invalid email address";
                        }
                    return true }, })} />
                    {errors.email && <span className="text-red-500 text-sm md:text-base">{errors.email?.message}</span>}
                </div>

                <div className="w-full h-auto mb-6">
                    <input type="password" placeholder="Password" className="w-full text-base md:text-lg p-2 border border-gray-300 rounded-lg focus:outline-none" {...register("password", { required: "Password is required", minLength: 8, validate: (value) => {
                        if(!/[0-9]/.test(value) && /[a-zA-Z]/.test(value)) {
                            return "Password must contain at least one letter and one number";
                        }
                        return true;
                    }, })} />
                    {errors.password && <span className="text-red-500 text-sm md:text-base">{errors.password?.message}</span>}
                </div>

                <div className="w-full h-auto mb-6">
                    <input type="text" placeholder="Organization (Optional)" className="w-full text-base md:text-lg p-2 border border-gray-300 rounded-lg focus:outline-none" {...register("organization", { required: false })} />
                    {/* {errors.organization && <span className="text-red-500 text-sm md:text-base xl:text-lg">Organization is required</span>} */}
                </div>

                <button type="submit" className="w-full bg-blue-500 text-white text-base md:text-lg p-2 rounded-lg hover:bg-blue-600 transition duration-300 cursor-pointer">Sign up</button>

                <p className="text-gray-400 text-sm md:text-base mt-4">Already have an account? <a href="/login" className="text-blue-500 hover:underline">Log in</a></p>


            </div>
            
        </form>
    )


}

export default SignupForm