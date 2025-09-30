import {  InputField,  SubmitBtn } from "@/components"
import http from "@/http"
import { ValidationError } from "@/library/functions"
import type {  UserFormData } from "@/library/interfaces"
import type { UserType } from "@/library/types"
import { setUser } from "@/store"
import { useFormik } from "formik"
import { Form } from "react-bootstrap"

import { useDispatch } from "react-redux"
import * as Yup from "yup"


export const Edit: React.FC<{user: UserType}> =({user}) => {
    const dispatch = useDispatch()

    const formik = useFormik({
        initialValues:{
            name:user?.name,
            phone:user?.phone,
            address:user?.address,

        } as UserFormData,
        validationSchema: Yup.object({
            name: Yup.string().required(),
            phone: Yup.string().required(),
            address: Yup.string().required(),
        }),
        onSubmit: (data, {setSubmitting}) => {
            http.patch('/profile/update', data)
            .then(() => http.get('/profile/show'))
            .then(({data}) => dispatch(setUser(data)))
            .catch(({response}) => ValidationError(formik,response))
            .finally(() => setSubmitting(false))
            

        }

    })

    return   <>
         <Form onSubmit={formik.handleSubmit}>
              <InputField formik={formik} name="name" label="Name"/>

              <InputField formik={formik} name="phone" label="Phone"/>
              
              <InputField formik={formik} name="address" label="Address" as="textarea"/>

              <SubmitBtn disabled={formik.isSubmitting}/>

        </Form>
                        </>
}