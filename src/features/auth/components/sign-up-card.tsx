"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import Link from "next/link";
import z from "zod";

import { DottedSeparator } from "@/components/dotted-separator";
import { GitHubIcon, GoogleIcon, LogoIcon } from "@/components/icons";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";

import { SignUpSchema } from "@/features/auth/schemas";
import { useRegister } from "@/features/auth/api/use-register";

export const SignUpCard = () => {
  const form = useForm<z.infer<typeof SignUpSchema>>({
    resolver: zodResolver(SignUpSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
    },
  });

  const { mutate: signUp } = useRegister();

  const onSubmit = (values: z.infer<typeof SignUpSchema>) => {
    console.log(values);
    signUp({ json: values });
  };

  return (
    <Card className="w-full h-full md:w-121.5 shadow-none">
      <CardHeader className="flex flex-col items-center justify-center text-center px-4 lg:px-7">
        <CardTitle className="w-full flex flex-col items-center justify-center gap-2 text-lg lg:text-2xl">
          <p className="flex items-center gap-2 text-lg lg:text-2xl">
            Welcome to
            <LogoIcon className="size-6 lg:size-8" /> Aira!
          </p>
          Create an account to Get started!
        </CardTitle>
      </CardHeader>

      <div className="px-7">
        <DottedSeparator />
      </div>

      <CardContent className="px-7">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              name="name"
              control={form.control}
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Name</FormLabel>
                  <FormControl>
                    <Input
                      {...field}
                      type="text"
                      placeholder="Enter your name"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              name="email"
              control={form.control}
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email Address</FormLabel>
                  <FormControl>
                    <Input
                      {...field}
                      type="email"
                      placeholder="Enter email address"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              name="password"
              control={form.control}
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Password</FormLabel>
                  <FormControl>
                    <Input
                      {...field}
                      type="password"
                      placeholder="Enter password"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button
              className="w-full dark:text-white"
              disabled={false}
              size="lg"
              type="submit"
            >
              Sign Up
            </Button>
          </form>
        </Form>
        <CardDescription className="mt-2">
          By signing up, you agree to our{" "}
          <Link href={"/privacy"}>
            <span className="dark:text-blue-500 text-blue-700">
              Privacy Policy
            </span>
          </Link>{" "}
          and{" "}
          <Link href={"/terms"}>
            <span className="dark:text-blue-500 text-blue-700">
              Terms of Service
            </span>
          </Link>
        </CardDescription>
      </CardContent>
      <div className="relative flex items-center px-7">
        <DottedSeparator />
        <span className=" px-2 text-sm">or</span>
        <DottedSeparator />
      </div>
      <CardContent className="px-7 flex flex-col gap-y-4 md:flex-row md:gap-4 justify-around">
        <Button
          className="w-full md:w-fit"
          variant="secondary"
          disabled={false}
          size="lg"
        >
          <GoogleIcon className="size-5" />
          Continue with Google
        </Button>
        <Button
          className="w-full md:w-fit"
          variant="secondary"
          disabled={false}
          size="lg"
        >
          <GitHubIcon className="size-5" />
          Continue with GitHub
        </Button>
      </CardContent>
      <div className="px-7">
        <DottedSeparator />
      </div>
      <CardContent className="flex items-center justify-center">
        <p>
          Already have an account?{" "}
          <Link className="dark:text-blue-500 text-blue-700" href={"/sign-in"}>
            Sign In
          </Link>
        </p>
      </CardContent>
    </Card>
  );
};
