import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";

import { registerUser } from "../services/authService";

function Register() {

    const navigate = useNavigate();

    const [loading, setLoading] = useState(false);

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm();

    const onSubmit = async (data) => {

        try {

            setLoading(true);

            await registerUser(data);

            toast.success("Registration Successful!");

            setTimeout(() => {

                navigate("/login");

            }, 1500);

        } catch (error) {

            toast.error(
                error.response?.data?.message || "Registration Failed"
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
                        Create Account
                    </h1>

                    <form
                        onSubmit={handleSubmit(onSubmit)}
                        className="space-y-5"
                    >

                        <div>

                            <label className="block mb-2 font-medium">
                                Name
                            </label>

                            <input
                                className="w-full border rounded-lg px-4 py-2"
                                placeholder="Enter your name"
                                {...register("name", {
                                    required: "Name is required",
                                })}
                            />

                            <p className="text-red-500 text-sm">
                                {errors.name?.message}
                            </p>

                        </div>

                        <div>

                            <label className="block mb-2 font-medium">
                                Email
                            </label>

                            <input
                                type="email"
                                className="w-full border rounded-lg px-4 py-2"
                                placeholder="Enter your email"
                                {...register("email", {
                                    required: "Email is required",
                                })}
                            />

                            <p className="text-red-500 text-sm">
                                {errors.email?.message}
                            </p>

                        </div>

                        <div>

                            <label className="block mb-2 font-medium">
                                Password
                            </label>

                            <input
                                type="password"
                                className="w-full border rounded-lg px-4 py-2"
                                placeholder="Enter password"
                                {...register("password", {
                                    required: "Password is required",
                                })}
                            />

                            <p className="text-red-500 text-sm">
                                {errors.password?.message}
                            </p>

                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-blue-600 text-white rounded-lg py-2 hover:bg-blue-700"
                        >

                            {loading
                                ? "Creating Account..."
                                : "Register"}

                        </button>

                    </form>

                    <p className="text-center mt-5">

                        Already have an account?

                        <Link
                            className="text-blue-600 ml-2 hover:underline"
                            to="/login"
                        >
                            Login
                        </Link>

                    </p>

                </div>

            </div>
        </>
    );

}

export default Register;