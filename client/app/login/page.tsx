"use client"
import React, { useState, useEffect } from "react";
import LoginForm from "./LoginForm";

const LoginPage: React.FC = () => { 

    return(
        <div className="w-full h-full min-h-screen lg:grid-cols-2 grid grid-cols-1 gap-4">
            <LoginForm />

            <div className="w-full h-full border border-blue-500 lg:visible invisible">
                <img src="/login_img.jpg" alt="Login Image" className="w-full h-full object-cover"/>
            </div>
        </div>
    )

}

export default LoginPage