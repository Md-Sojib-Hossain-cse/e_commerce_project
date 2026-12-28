"use client"

import * as React from "react"
import { zodResolver } from "@hookform/resolvers/zod"
import { Controller, useForm } from "react-hook-form"
import { toast } from "sonner"
import * as z from "zod"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { CircleCheckBig, Eye, EyeOff } from "lucide-react"
import Link from "next/link"
import { Checkbox } from "@/components/ui/checkbox"
import { useAppDispatch, useAppSelector } from "@/redux/hooks"
import {
  loginCustomer,
  logoutCustomer,
  registerCustomer,
  selectAuthLoading,
} from "@/redux/features/auth/authSlice"
import {
  clearUser,
  initializeCurrentUser,
} from "@/redux/features/user/userSlice"
import { clearGuestCart, loadCustomerCart } from "@/redux/features/cart/cartSlice"
import { useRouter, useSearchParams } from "next/navigation"

type TType = "login" | "register"

const registerFormSchema = z.object({
  name: z
    .string()
    .min(2, "Name must be at least 2 characters.")
    .max(50, "Name must be at most 50 characters."),
  email: z.string().email("Invalid email format"),
  password: z
    .string()
    .min(6, "Password must be at least 6 characters")
    .max(50, "Password must be at most 50 characters")
    .regex(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]+$/,
      "Password must contain uppercase, lowercase, number, and special character"
    ),
})

const loginFormSchema = z.object({
  name: z.string().optional(),
  email: z.string().email("Invalid email format"),
  password: z
    .string()
    .min(1, "Password is required")
    .max(72, "Invalid credentials"),
  isRemember: z.boolean().optional(),
})

export function AuthForm(props: { type: TType }) {
  const { type } = props
  const [showPassword, setShowPassword] = React.useState(false)
  const [rememberMe, setRememberMe] = React.useState(false)
  const dispatch = useAppDispatch()
  const router = useRouter()
  const searchParams = useSearchParams()
  const isLoading = useAppSelector(selectAuthLoading)

  type AuthFormValues = {
    name?: string
    email: string
    password: string
    isRemember?: boolean
  }

  const form = useForm<AuthFormValues>({
    resolver: zodResolver(
      type === "login"
        ? loginFormSchema
        : registerFormSchema.extend({ isRemember: z.boolean().optional() })
    ),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      isRemember: false,
    },
  })

  const loginSubmit = async (data: AuthFormValues) => {
    const result = await dispatch(
      loginCustomer({
        email: data.email,
        password: data.password,
        isRemember: rememberMe ? "true" : "false",
      })
    )

    if (loginCustomer.fulfilled.match(result)) {
      const session = await dispatch(initializeCurrentUser({ force: true }))
      if (
        !initializeCurrentUser.fulfilled.match(session) ||
        session.payload?.role !== "CUSTOMER"
      ) {
        await dispatch(logoutCustomer())
        dispatch(clearUser())
        toast.error("This account cannot access the customer storefront.")
        return
      }
      dispatch(clearGuestCart())
      void dispatch(loadCustomerCart())
      toast("Logged in successfully", {
        duration: 5000,
        icon: <CircleCheckBig />,
        position: "top-right",
      })
      const returnUrl = searchParams.get("returnUrl")
      router.replace(
        returnUrl?.startsWith("/") && !returnUrl.startsWith("//")
          ? returnUrl
          : "/dashboard"
      )
      router.refresh()
    } else {
      toast.error(
        typeof result.payload === "string"
          ? result.payload
          : "Login failed. Please try again."
      )
    }

  }

  const registrationSubmit = async (data: AuthFormValues) => {
    if (!data.name) return
    const result = await dispatch(
      registerCustomer({
        name: data.name,
        email: data.email,
        password: data.password,
      })
    )

    if (registerCustomer.fulfilled.match(result)) {
      toast("Registration successful. Please log in.", {
        duration: 5000,
        icon: <CircleCheckBig />,
        position: "top-right",
      })
      router.push("/auth/login")
    } else {
      toast.error(
        typeof result.payload === "string"
          ? result.payload
          : "Registration failed. Please try again."
      )
    }
  }

  return (
    <Card className="my-6 w-full rounded-md bg-primary-white p-4 py-6 sm:max-w-md md:my-8 md:max-w-lg md:p-5 md:py-8 lg:my-10 lg:max-w-xl lg:p-6 lg:py-10">
      <CardHeader className="space-y-2">
        <CardTitle className="text-center text-xl font-bold md:text-2xl lg:text-3xl">
          Chaity
        </CardTitle>
        <CardDescription className="text-center">
          {type === "login"
            ? "Welcome back! Please enter your details to sign in."
            : "Create an account to get started with us today."}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form
          id="form-rhf-demo"
          onSubmit={form.handleSubmit(
            type === "login" ? loginSubmit : registrationSubmit
          )}
        >
          <FieldGroup>
            {type === "register" && (
              <Controller
                name="name"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid} className="gap-1">
                    <FieldLabel htmlFor="form-name">Name</FieldLabel>
                    <Input
                      {...field}
                      id="form-name"
                      aria-invalid={fieldState.invalid}
                      placeholder="Enter your name"
                      autoComplete="off"
                      className="rounded-sm py-2 md:py-3 lg:py-4"
                    />
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />
            )}
            <Controller
              name="email"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid} className="gap-1">
                  <FieldLabel htmlFor="form-email">Email</FieldLabel>
                  <Input
                    {...field}
                    id="form-email"
                    aria-invalid={fieldState.invalid}
                    placeholder="Enter your email"
                    autoComplete="off"
                    className="rounded-sm py-2 md:py-3 lg:py-4"
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
            <Controller
              name="password"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid} className="gap-1">
                  <FieldLabel htmlFor="form-password">Password</FieldLabel>

                  <div className="relative">
                    <Input
                      {...field}
                      id="form-password"
                      type={showPassword ? "text" : "password"}
                      aria-invalid={fieldState.invalid}
                      placeholder="Enter your password"
                      autoComplete="current-password"
                      className="rounded-sm py-2 pr-10 md:py-3 lg:py-4"
                    />

                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      className="absolute top-1/2 right-3 -translate-y-1/2 text-muted-foreground transition-colors hover:text-foreground"
                      aria-label={
                        showPassword ? "Hide password" : "Show password"
                      }
                    >
                      {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>

                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
            {type === "login" && (
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <Checkbox
                    id="remember-me"
                    checked={rememberMe}
                    onCheckedChange={(checked) =>
                      setRememberMe(checked === true)
                    }
                  />

                  <label
                    htmlFor="remember-me"
                    className="cursor-pointer text-sm font-medium"
                  >
                    Remember me
                  </label>
                </div>

                <Link
                  href="/forgot-password"
                  className="text-sm font-medium text-primary underline-offset-4 transition-colors hover:text-primary/80 hover:underline"
                >
                  Forgot password?
                </Link>
              </div>
            )}
          </FieldGroup>
        </form>
      </CardContent>
      <CardFooter className="flex flex-col items-start gap-4 rounded-b-md bg-primary-white md:gap-6">
        <Field orientation="horizontal">
          <Button
            type="submit"
            form="form-rhf-demo"
            disabled={isLoading}
            className="w-full rounded-md py-2 md:py-4 lg:py-5"
          >
            {isLoading
              ? "Please wait..."
              : type === "login"
                ? "Login"
                : "Register"}
          </Button>
        </Field>
        <p className="space-x-2">
          <span>
            {type === "login"
              ? "Dont Have an Account?"
              : "Already Have an Account?"}
          </span>
          {type === "login" ? (
            <Link href="/auth/register" className="text-blue-500 underline">
              Register
            </Link>
          ) : (
            <Link href="/auth/login" className="text-blue-500 underline">
              Login
            </Link>
          )}
        </p>
      </CardFooter>
    </Card>
  )
}
