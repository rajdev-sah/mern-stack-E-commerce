import { InputField, SubmitBtn } from "@/components";
import http from "@/http";
import { ValidationError } from "@/library/functions";
import type { PasswordFormData } from "@/library/interfaces";
import type { UserType } from "@/library/types";

import { useFormik } from "formik";
import { Form } from "react-bootstrap";
import * as Yup from "yup";
import YupPassword from "yup-password";

YupPassword(Yup);

export const Password: React.FC<{ user: UserType }> = ({ user }) => {
  const formik = useFormik({
    initialValues: {
      oldPassword: "",
      password: "",
      confirmPassword: "",
    } as PasswordFormData,

    validationSchema: Yup.object({
      oldPassword: Yup.string().required("Old password is required"),
      password: Yup.string()
        .required("New password is required")
        .min(8, "Password must be at least 8 characters")
        .minLowercase(1, "Must contain at least 1 lowercase letter")
        .minUppercase(1, "Must contain at least 1 uppercase letter")
        .minSymbols(1, "Must contain at least 1 special character"),
      confirmPassword: Yup.string()
        .required("Please confirm your password")
        .oneOf([Yup.ref("password")], "Passwords do not match"),
    }),

    onSubmit: (data, { setSubmitting, resetForm }) => {
      http
        .patch("/profile/password", data)
        .then(() => {
          resetForm();
        })
        .catch(({ response }) => ValidationError(formik, response))
        .finally(() => setSubmitting(false));
    },
  });

  return (
    <Form onSubmit={formik.handleSubmit}>
      <InputField formik={formik} name="oldPassword" label="Old Password" type="password" />
      <InputField formik={formik} name="password" label="New Password" type="password" />
      <InputField formik={formik} name="confirmPassword" label="Confirm Password" type="password" />
      <SubmitBtn disabled={formik.isSubmitting} />
    </Form>
  );
};
