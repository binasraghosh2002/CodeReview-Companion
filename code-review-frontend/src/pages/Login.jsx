import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";

import { loginUser } from "../services/authService";
import { useAuth } from "../context/AuthContext";

function Login() {

    const navigate = useNavigate();

    const { login } = useAuth();

    const [loading, setLoading] = useState(false);

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm();

    const onSubmit = async (data) => {

        try {

            setLoading(true);

            const response = await loginUser(data);

            login(response.token);

            toast.success("Login Successful!");

            setTimeout(() => {

                navigate("/dashboard");

            }, 1200);

        } catch (error) {

            toast.error(
                error.response?.data?.message || "Invalid Credentials"
            );

        } finally {

            setLoading(false);

        }

    };

    return (

        <>
            <ToastContainer position="top-right" autoClose={2000} />

            <div className="min-h-screen bg-slate-100 flex items-center justify-center">

                <div className="bg-white shadow-xl rounded-xl p-8 w-full max-w-md">

                    <h1 className="text-3xl font-bold text-center text-blue-600 mb-8">
                        CodeReview Companion
                    </h1>

                    <form
                        onSubmit={handleSubmit(onSubmit)}
                        className="space-y-5"
                    >

                        <div>

                            <label className="block mb-2 font-medium">
                                Email
                            </label>

                            <input
                                type="email"
                                placeholder="Enter your email"
                                className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                {...register("email", {
                                    required: "Email is required",
                                })}
                            />

                            <p className="text-red-500 text-sm mt-1">
                                {errors.email?.message}
                            </p>

                        </div>

                        <div>

                            <label className="block mb-2 font-medium">
                                Password
                            </label>

                            <input
                                type="password"
                                placeholder="Enter password"
                                className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                {...register("password", {
                                    required: "Password is required",
                                })}
                            />

                            <p className="text-red-500 text-sm mt-1">
                                {errors.password?.message}
                            </p>

                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-blue-600 hover:bg-blue-700 text-white rounded-lg py-2 font-semibold transition"
                        >

                            {loading ? "Logging in..." : "Login"}

                        </button>

                    </form>

                    <p className="text-center mt-6">

                        Don't have an account?

                        <Link
                            to="/register"
                            className="text-blue-600 ml-2 hover:underline"
                        >
                            Register
                        </Link>

                    </p>

                </div>

            </div>
        </>

    );

}

export default Login;