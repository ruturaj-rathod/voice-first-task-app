import { AxiosError } from "axios"
import { useForm } from "react-hook-form"
import { useNavigate } from "react-router"
import { zodResolver } from "@hookform/resolvers/zod"
import toast from "react-hot-toast"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ROUTE_PATH } from "@/constant/route-path"
import { useAuthStore } from "@/store/auth"
import { useLoginMutation } from "@/api/auth"

import { loginSchema, type LoginSchema } from "./schema"

const LoginPage = () => {
  const navigate = useNavigate()
  const setAuth = useAuthStore((state) => state.setAuth)
  const loginMutation = useLoginMutation()

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<LoginSchema>({
    resolver: zodResolver(loginSchema),
  })

  const onSubmit = (data: LoginSchema) => {
    loginMutation.mutate(data, {
      onSuccess: (res) => {
        setAuth(res.user, res.token)
        toast.success("Login successful!")
        navigate(`/${ROUTE_PATH.CHAT}`)
      },
      onError: (error) => {
        if (error instanceof AxiosError) {
          const response = error.response?.data as ApiError
          if (response.errors) {
            Object.entries(response.errors).forEach(([field, message]) => {
              setError(field as keyof LoginSchema, {
                message: Array.isArray(message) ? message[0] : message,
              })
            })
          } else {
            toast.error(response.message || "An error occurred during login.")
          }
        } else {
          toast.error(error.message || "An error occurred during login.")
        }
      },
    })
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      <div className="w-full max-w-md space-y-6 rounded-lg border bg-card p-6 shadow-md">
        <h1 className="text-center text-2xl font-bold">Login</h1>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="text-sm font-medium">Email</label>
            <Input {...register("email")} placeholder="name@example.com" />
            {errors.email && (
              <p className="mt-1 text-sm text-red-500">
                {errors.email.message}
              </p>
            )}
          </div>
          <div>
            <label className="text-sm font-medium">Password</label>
            <Input
              {...register("password")}
              type="password"
              placeholder="••••••••"
            />
            {errors.password && (
              <p className="mt-1 text-sm text-red-500">
                {errors.password.message}
              </p>
            )}
          </div>
          <Button
            type="submit"
            className="w-full"
            disabled={isSubmitting || loginMutation.isPending}
          >
            {loginMutation.isPending ? "Logging in..." : "Login"}
          </Button>
        </form>
        <p className="text-center text-sm">
          Don't have an account?{" "}
          <Button
            variant="link"
            className="h-auto p-0 font-semibold"
            onClick={() => navigate("/auth/register")}
          >
            Sign up
          </Button>
        </p>
      </div>
    </div>
  )
}

export default LoginPage
