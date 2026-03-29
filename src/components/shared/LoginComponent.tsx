"use client";

import { Controller, useForm } from "react-hook-form";
import { Button } from "@/src/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/src/components/ui/card";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/src/components/ui/field";
import { Input } from "@/src/components/ui/input";
import Container from "@/src/components/shared/Container";
import { AcmeLogo } from "@/src/components/shared/AcmeLogo";
import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import Link from "next/link";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter, useSearchParams } from "next/navigation";
import SocialLogin from "./SocialLogin";
import { loginUser } from "@/src/actions/user";
import { toast } from "sonner";
import { signIn } from "next-auth/react";
import { LoginInput, loginSchema } from "@/src/types";
import { TbFidgetSpinner } from "react-icons/tb";
const LoginComponent = () => {
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const router = useRouter();
  const params = useSearchParams();
  const callbackUrl = params.get("callbackUrl") || "/";
  const {
    control,
    handleSubmit,
    reset,
    formState: { isSubmitting },
  } = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = async (data: LoginInput) => {
    try {
      const { email, password } = data;
      const result = await loginUser({ email, password });
      if (result.success) {
        const res = await signIn("credentials", {
          redirect: false,
          email,
          password,
        });
        
        if (res?.status) {
          console.log("Login Successful:", result.user);
          router.push(callbackUrl);
          toast.success("Login Successful!");
        }
      } else {
        toast.error(result.message);
        if (result.errors) {
          console.log("Validation Errors:", result.errors);
        }
      }
    } catch (error) {
      console.error("Unexpected Error:", error);
      toast.error("Something went wrong. Please try again.");
    }
  };

  return (
    <Container className="flex items-center justify-center my-10 md:my-20">
      <Card className="w-full sm:max-w-md">
        <CardHeader>
          <CardTitle className="flex items-center justify-center">
            <AcmeLogo />
            ACME
          </CardTitle>

          <CardDescription className="text-center text-base">
            Welcome back Sign in to continue your creative journey
          </CardDescription>
        </CardHeader>

        <CardContent>
          <form id="form-rhf-demo" onSubmit={handleSubmit(onSubmit)}>
            <FieldGroup>
              <Controller
                name="email"
                control={control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="form-rhf-demo-email">Email</FieldLabel>

                    <Input
                      {...field}
                      id="form-rhf-demo-email"
                      aria-invalid={fieldState.invalid}
                      placeholder="Enter your email"
                      autoComplete="off"
                    />

                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />
              <Controller
                name="password"
                control={control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="form-rhf-demo-password">
                      Password
                    </FieldLabel>

                    <div className="relative">
                      <Input
                        {...field}
                        type={showPassword ? "text" : "password"}
                        id="form-rhf-demo-password"
                        aria-invalid={fieldState.invalid}
                        placeholder="Enter your password"
                        autoComplete="off"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute cursor-pointer right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                      >
                        {showPassword ? (
                          <EyeOff size={18} />
                        ) : (
                          <Eye size={18} />
                        )}
                      </button>
                    </div>
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />
            </FieldGroup>
          </form>
          <p className="mt-4">
            Don't Have an account?{" "}
            <Link
              href={`/register?callbackUrl=${encodeURIComponent(callbackUrl)}`}
              className="text-blue-500"
            >
              Register
            </Link>
          </p>
        </CardContent>
        <CardFooter>
          <Field orientation="horizontal">
            <Button
              type="button"
              variant="outline"
              className="cursor-pointer"
              onClick={() => reset()}
            >
              Reset
            </Button>

            <Button
              className="cursor-pointer"
              type="submit"
              form="form-rhf-demo"
            >
              {
            
                isSubmitting ? (
                  <span className="flex gap-2 items-center">
                    Logging in{" "}
                    <TbFidgetSpinner className="animate-spin" />
                  </span>
                ) : (
                  "Login"
                )}
            </Button>
          </Field>
        </CardFooter>
        <SocialLogin />
      </Card>
    </Container>
  );
};

export default LoginComponent;
