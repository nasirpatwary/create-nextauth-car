"use client";

import { zodResolver } from "@hookform/resolvers/zod";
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
import {
  InputGroupAddon,
  InputGroupText,
} from "@/src/components/ui/input-group";
import { RegisterInput, registerSchema } from "@/src/types";
import Container from "@/src/components/shared/Container";
import { AcmeLogo } from "@/src/components/shared/AcmeLogo";
import { useState } from "react";
import { TbFidgetSpinner } from "react-icons/tb";
import { Eye, EyeOff } from "lucide-react";
import Link from "next/link";
import SocialLogin from "./SocialLogin";
import { createUser } from "@/src/actions/user";
import { toast } from "sonner";
import { signIn } from "next-auth/react";
import { useRouter, useSearchParams } from "next/navigation";
const RegisterComponent = () => {
  const router = useRouter();
  const params = useSearchParams();
  const callbackUrl = params.get("callbackUrl") || "/";
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const {
    control,
    handleSubmit,
    reset,
    formState: { isSubmitting },
  } = useForm<RegisterInput>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      image: "",
      name: "",
      email: "",
      password: "",
    },
  });

  const onSubmit = async (data: RegisterInput) => {
    console.log("Form Data:", data);
    try {
      const response = await createUser(data);
      if (response?.success) {
        const res = await signIn("credentials", {
          redirect: false,
          callbackUrl: callbackUrl,
          email: data.email,
          password: data.password,
        });
        if (res?.ok) {
          toast.success(response?.message);
          router.push(callbackUrl);
        }
      } else {
        toast.error(response?.message);
      }
    } catch (error) {
      console.log(error);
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
            Welcome back Register in to continue your creative journey
          </CardDescription>
        </CardHeader>

        <CardContent>
          <form id="form-rhf-demo" onSubmit={handleSubmit(onSubmit)}>
            <FieldGroup>
              <Controller
                name="image"
                control={control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="form-rhf-demo-img">Image</FieldLabel>

                    <Input
                      {...field}
                      id="form-rhf-demo-img"
                      aria-invalid={fieldState.invalid}
                      placeholder="https//:example.com/image.jpg"
                      autoComplete="off"
                    />

                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />

              <Controller
                name="name"
                control={control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="form-rhf-demo-name">Name</FieldLabel>

                    <Input
                      {...field}
                      id="form-rhf-demo-name"
                      aria-invalid={fieldState.invalid}
                      placeholder="Enter your name"
                      autoComplete="off"
                    />

                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />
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
                    <InputGroupAddon align="block-end" className="border-0">
                      <InputGroupText className="text-xs text-muted-foreground border-0">
                        {field.value?.length || 0}/26
                      </InputGroupText>
                    </InputGroupAddon>
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />
            </FieldGroup>
            <p>
              Alrady Have an account?{" "}
              <Link href="/login" className="text-blue-500">
                {" "}
                Login
              </Link>
            </p>
          </form>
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
              type="submit"
              className="cursor-pointer"
              form="form-rhf-demo"
            >
              {isSubmitting ? (
                <span className="flex gap-2 items-center">
                  Submitting{" "}
                  <TbFidgetSpinner size={16} className="animate-spin" />
                </span>
              ) : (
                "Register"
              )}
            </Button>
          </Field>
        </CardFooter>
        <SocialLogin />
      </Card>
    </Container>
  );
};

export default RegisterComponent;
