"use client";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { DottedSeparator } from "@/components/dotted-separator";
import { GitHubIcon, GoogleIcon, LogoIcon } from "@/components/icons";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import Link from "next/link";
import { SignInSchema } from "@/features/auth/schemas";
import { useLogin } from "../api/use-login";

export const SignInCard = () => {
  const { mutate: signIn } = useLogin();

  const form = useForm<z.infer<typeof SignInSchema>>({
    resolver: zodResolver(SignInSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = (values: z.infer<typeof SignInSchema>) => {
    signIn({ json: values });
  };

  return (
    <Card className="w-full h-full md:w-121.5 shadow-none">
      <CardHeader className="flex items-center justify-center text-center px-7">
        <CardTitle className="flex flex-col items-center justify-center gap-2 text-2xl">
          Welcome, Back!
          <p className="flex items-center gap-2">
            Login to your <LogoIcon className="size-6 lg:size-8" /> Aira Account
          </p>
        </CardTitle>
      </CardHeader>

      <div className="px-7">
        <DottedSeparator />
      </div>

      <CardContent className="px-7">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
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
              Sign In
            </Button>
          </form>
        </Form>
      </CardContent>
      <div className="relative flex items-center px-7">
        <DottedSeparator />
        <span className="px-2 text-sm">or</span>
        <DottedSeparator />
      </div>
      <CardContent className="px-7 flex flex-col gap-y-4 justify-around">
        <Button
          className="w-full"
          variant="secondary"
          disabled={false}
          size="lg"
        >
          <GoogleIcon className="size-5" />
          Login with Google
        </Button>
        <Button
          className="w-full"
          variant="secondary"
          disabled={false}
          size="lg"
        >
          <GitHubIcon className="size-5" />
          Login with GitHub
        </Button>
      </CardContent>

      <div className="px-7">
        <DottedSeparator />
      </div>

      <CardContent className="px-7 flex items-center justify-center">
        <p>
          Don&apos;t have an account?
          <Link href={"/sign-up"} className="dark:text-blue-500 text-blue-700">
            {" "}
            Sign Up
          </Link>
        </p>
      </CardContent>
    </Card>
  );
};
