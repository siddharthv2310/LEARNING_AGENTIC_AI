import { useState } from "react";
import { Link } from "react-router-dom";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import AuthLayout from "../components/Auth/AuthLayout";
import {registerSchema,type RegisterFormData,} from "../schemas/AuthSchemas";

export default function Register() {
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [submitting, setSubmitting] = useState(false);

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<RegisterFormData>({
        resolver: zodResolver(registerSchema),
    });

    const onSubmit = async (data: RegisterFormData) => {
        setSubmitting(true);

        try {
            // Backend registration will be integrated here.
            console.log("Registration form ready:", {
                name: data.name,
                email: data.email,
            });
        } finally {
            setSubmitting(false);
        }
    };

    const fieldClass =
        "w-full rounded-xl border border-white/10 bg-[#1b1c25] px-4 py-3 text-sm text-white outline-none transition placeholder:text-gray-600 focus:border-violet-500";

    return (
        <AuthLayout
            title="Create your account"
            description="Join Neura and start exploring your AI workspace."
        >
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <div>
                    <label className="mb-2 block text-sm font-medium text-gray-300">
                        Full name
                    </label>
                    <input
                        {...register("name")}
                        placeholder="Your name"
                        autoComplete="name"
                        className={fieldClass}
                    />
                    {errors.name && (
                        <p className="mt-2 text-xs text-red-400">{errors.name.message}</p>
                    )}
                </div>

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
                            placeholder="At least 8 characters"
                            autoComplete="new-password"
                            className={`${fieldClass} pr-12`}
                        />
                        <button
                            type="button"
                            onClick={() => setShowPassword((value) => !value)}
                            aria-label="Toggle password visibility"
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

                <div>
                    <label className="mb-2 block text-sm font-medium text-gray-300">
                        Confirm password
                    </label>
                    <div className="relative">
                        <input
                            {...register("confirmPassword")}
                            type={showConfirmPassword ? "text" : "password"}
                            placeholder="Re-enter your password"
                            autoComplete="new-password"
                            className={`${fieldClass} pr-12`}
                        />
                        <button
                            type="button"
                            onClick={() => setShowConfirmPassword((value) => !value)}
                            aria-label="Toggle confirmation password visibility"
                            className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white"
                        >
                            {showConfirmPassword ? (
                                <EyeOff size={18} />
                            ) : (
                                <Eye size={18} />
                            )}
                        </button>
                    </div>
                    {errors.confirmPassword && (
                        <p className="mt-2 text-xs text-red-400">
                            {errors.confirmPassword.message}
                        </p>
                    )}
                </div>

                <button
                    type="submit"
                    disabled={submitting}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-violet-600 py-3.5 text-sm font-semibold text-white transition hover:bg-violet-500 disabled:opacity-60"
                >
                    {submitting && <Loader2 size={17} className="animate-spin" />}
                    Create account
                </button>
            </form>

            <p className="mt-7 text-center text-sm text-gray-500">
                Already have an account?{" "}
                <Link
                    to="/login"
                    className="font-semibold text-violet-400 hover:text-violet-300"
                >
                    Sign in
                </Link>
            </p>
        </AuthLayout>
    );
}