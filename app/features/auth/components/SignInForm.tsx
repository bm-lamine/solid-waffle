import {
  Form,
  Field as FormishField,
  reset,
  setErrors,
  useForm,
  type SubmitHandler,
} from "@formisch/react";
import { BetterAuthError } from "better-auth";
import { useId } from "react";
import { Link } from "react-router";
import { toast } from "sonner";
import {
  magicLinkSchema,
  type MagicLinkSchema,
} from "~/features/auth/schema/magic-link";
import { Button } from "~/shared/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "~/shared/components/ui/card";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldSeparator,
} from "~/shared/components/ui/field";
import { Input } from "~/shared/components/ui/input";
import { cn } from "~/shared/lib/utils";
import { authClient } from "~/utils/auth/client";
import { SignInWithGithub } from "./SignInWithGithub";
import { SignInWithGoogle } from "./SignInWithGoogle";

export default function SignInForm({
  className,
  ...props
}: React.ComponentProps<"div">) {
  const id = useId();

  const form = useForm({
    schema: magicLinkSchema,
  });

  const handleSubmit: SubmitHandler<MagicLinkSchema> = async (output) => {
    const { error } = await authClient.signIn.magicLink({
      email: output.email,
      newUserCallbackURL: "/welcome",
      callbackURL: "/dashboard",
    });

    if (error) {
      if (error instanceof BetterAuthError)
        setErrors(form, { path: ["email"], errors: [error.message] });
      toast.error("Something went wrong, please try again later.");
    }

    toast.success("Magic link sent!, please verify your inbox");
    reset(form);
  };

  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card>
        <CardHeader className="text-center">
          <CardTitle className="text-xl font-serif">Welcome back</CardTitle>
          <CardDescription>
            Sign in with your Github or Google account
          </CardDescription>
        </CardHeader>

        <CardContent>
          <Form of={form} onSubmit={handleSubmit} id={id}>
            <FieldGroup>
              <Field>
                <SignInWithGithub />
                <SignInWithGoogle />
              </Field>

              <FieldSeparator className="*:data-[slot=field-separator-content]:bg-card">
                Or continue with
              </FieldSeparator>

              <FormishField of={form} path={["email"]}>
                {(field) => (
                  <Field data-invalid={field.errors !== null}>
                    <FieldLabel htmlFor="magic-link-email">Email</FieldLabel>
                    <Input
                      {...field.props}
                      id="magic-link-email"
                      value={field.input}
                      aria-invalid={field.errors !== null}
                    />

                    {field.errors && (
                      <FieldError
                        errors={field.errors.map((message) => ({ message }))}
                      />
                    )}
                  </Field>
                )}
              </FormishField>

              <Field>
                <Button type="submit" form={id} disabled={form.isSubmitting}>
                  Sign In with Magic Link
                </Button>
              </Field>
            </FieldGroup>
          </Form>
        </CardContent>
      </Card>

      <FieldDescription className="px-6 text-center">
        By clicking continue, you agree to our{" "}
        <Link to="#">Terms of Service</Link> and{" "}
        <Link to="#">Privacy Policy</Link>.
      </FieldDescription>
    </div>
  );
}
