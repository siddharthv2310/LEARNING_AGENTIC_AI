import { useState } from "react";
import { Link } from "react-router-dom";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import AuthLayout from "../components/Auth/AuthLayout";
import { loginSchema, type LoginFormData } from "../schemas/AuthSchemas";

export default function Login() {
    const [showPassword, setShowPassword] = useState(false);
    const [submitting, setSubmitting] = useState(false);

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<LoginFormData>({
        resolver: zodResolver(loginSchema),
    });

    const onSubmit = async (data: LoginFormData) => {
        console.log("Login API integration pending:", {
            email: data.email,
        });
    };

    const fieldClass =
        "w-full rounded-xl border border-white/10 bg-[#1b1c25] px-4 py-3 text-sm text-white outline-none transition placeholder:text-gray-600 focus:border-violet-500";

    return (
        <AuthLayout
            title="Welcome back"
            description="Sign in to continue to your Neura workspace."
        >
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                <div>
                    <label className="mb-2 block text-sm font-medium text-gray-300">
                        Email address
                    </label>
                    <input
                        {...register("email")}
                        type="email"
                        placeholder="you@example.com"
                        autoComplete="email"
                        className={fieldClass}
                    />
                    {errors.email && (
                        <p className="mt-2 text-xs text-red-400">
                            {errors.email.message}
                        </p>
                    )}
                </div>

                <div>
                    <label className="mb-2 block text-sm font-medium text-gray-300">
                        Password
                    </label>

                    <div className="relative">
                        <input
                            {...register("password")}
                            type={showPassword ? "text" : "password"}
                            placeholder="Enter your password"
                            autoComplete="current-password"
                            className={`${fieldClass} pr-12`}
                        />

                        <button
                            type="button"
                            onClick={() => setShowPassword((value) => !value)}
                            aria-label={showPassword ? "Hide password" : "Show password"}
                            className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white"
                        >
                            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                        </button>
                    </div>

                    {errors.password && (
                        <p className="mt-2 text-xs text-red-400">
                            {errors.password.message}
                        </p>
                    )}
                </div>

                <div className="flex justify-end">
                    <Link
                        to="/forgot-password"
                        className="text-xs text-violet-400 hover:text-violet-300"
                    >
                        Forgot password?
                    </Link>
                </div>

                <button
                    type="submit"
                    disabled={submitting}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-violet-600 py-3.5 text-sm font-semibold text-white transition hover:bg-violet-500 disabled:opacity-60"
                >
                    {submitting && <Loader2 size={17} className="animate-spin" />}
                    Sign in
                </button>
            </form>

            <p className="mt-8 text-center text-sm text-gray-500">
                Don't have an account?{" "}
                <Link
                    to="/register"
                    className="font-semibold text-violet-400 hover:text-violet-300"
                >
                    Create account
                </Link>
            </p>
        </AuthLayout>
    );
}