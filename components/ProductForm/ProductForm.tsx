"use client";
import css from "./ProductForm.module.css";
import * as Yup from "yup";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Formik, Form, Field } from "formik";
import toast from "react-hot-toast";
import { createProduct } from "@/services/api"; 

const validationSchema = Yup.object().shape({
  name: Yup.string().required("Required"),
  imageUrl: Yup.string().url("Invalid URL").required("Required"),
  count: Yup.number().min(1).required("Required"),
  width: Yup.number().min(1).required("Required"),
  height: Yup.number().min(1).required("Required"),
  weight: Yup.string().required("Required"),
});

export default function ProductForm({ onCancel }: { onCancel: () => void }) {
  const queryClient = useQueryClient();

  const { mutate, isPending } = useMutation({
    mutationFn: createProduct,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["products"] });
      toast.success("Product created!");
      onCancel();
    },
    onError: () => toast.error("Error creating product"),
  });

  return (
    <Formik
      initialValues={{ name: "", imageUrl: "", count: 1, width: 0, height: 0, weight: "" }}
      validationSchema={validationSchema}
      onSubmit={(values) => {
        const finalData = {
          name: values.name,
          imageUrl: values.imageUrl,
          count: values.count,
          weight: values.weight,
          size: { width: values.width, height: values.height }
        };
        mutate(finalData);
      }}
    >
      <Form className={css.form}>
        <Field name="name" placeholder="Product Name" className={css.input} />
        <Field name="imageUrl" placeholder="Image URL" className={css.input} />
        <Field name="count" type="number" className={css.input} />
        <Field name="weight" placeholder="Weight (e.g. 200g)" className={css.input} />
        <Field name="width" type="number" placeholder="Width" className={css.input} />
        <Field name="height" type="number" placeholder="Height" className={css.input} />
        
        <div className={css.actions}>
          <button type="button" onClick={onCancel}>Cancel</button>
          <button type="submit" disabled={isPending}>Confirm</button>
        </div>
      </Form>
    </Formik>
  );
}