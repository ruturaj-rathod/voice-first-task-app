import { AxiosError } from "axios";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from "react-hot-toast";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ROUTE_PATH } from "@/constant/route-path";
import { useAuthStore } from "@/store/auth";
import { useSignupMutation } from "@/api/auth";

import { signupSchema, type SignupSchema } from "./schema";

const SignupPage = () => {
  const navigate = useNavigate();
  const setAuth = useAuthStore((state) => state.setAuth);
  const signupMutation = useSignupMutation();

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<SignupSchema>({
    resolver: zodResolver(signupSchema),
  });

  const onSubmit = (data: SignupSchema) => {
    signupMutation.mutate(data, {
      onSuccess: (res) => {
        setAuth(res.user, res.token);
        toast.success("Signup successful!");
        navigate(`/${ROUTE_PATH.CHAT}`);
      },
      onError: (error) => {
        if (error instanceof AxiosError) {
          const response = error.response?.data as ApiError
          if (response.errors) {
            Object.entries(response.errors).forEach(([field, message]) => {
              setError(field as keyof SignupSchema, {
                message: Array.isArray(message) ? message[0] : message,
              })
            })
          } else {
            toast.error(response.message || "An error occurred during signup.")
          }
        } else {
          toast.error(error.message || "An error occurred during signup.")
        }
      },
    });
  };

  return (
    <div className="flex min-h-screen items-center justify-center p-4 bg-background">
      <div className="w-full max-w-md space-y-6 rounded-lg border p-6 shadow-md bg-card">
        <h1 className="text-2xl font-bold text-center">Sign Up</h1>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="text-sm font-medium">Name</label>
            <Input {...register("name")} placeholder="John Doe" />
            {errors.name && <p className="text-sm text-red-500 mt-1">{errors.name.message}</p>}
          </div>
          <div>
            <label className="text-sm font-medium">Email</label>
            <Input {...register("email")} placeholder="name@example.com" />
            {errors.email && <p className="text-sm text-red-500 mt-1">{errors.email.message}</p>}
          </div>
          <div>
            <label className="text-sm font-medium">Password</label>
            <Input {...register("password")} type="password" placeholder="••••••••" />
            {errors.password && <p className="text-sm text-red-500 mt-1">{errors.password.message}</p>}
          </div>
          <Button type="submit" className="w-full" disabled={isSubmitting || signupMutation.isPending}>
            {signupMutation.isPending ? "Signing up..." : "Sign Up"}
          </Button>
        </form>
        <p className="text-center text-sm">
          Already have an account?{" "}
          <Button variant="link" className="p-0 h-auto font-semibold" onClick={() => navigate("/auth/login")}>
            Login
          </Button>
        </p>
      </div>
    </div>
  );
};

export default SignupPage;
