"use client";

import { useForm } from "@tanstack/react-form";
import { FileText, FileUp, X } from "lucide-react";

import { useCreateEquipment } from "@/hooks";
import { useGetAllCategories } from "@/hooks/category.hook";
import { formateFileSize } from "@/utils/file-size.utils";
import {
  createEquipmentPayloadValidationZodSchema,
  MAX_IMAGE_FILES,
} from "@/validation/equipment.validation";
import { Button } from "../ui/button";
import { Field, FieldError, FieldGroup, FieldLabel } from "../ui/field";
import { Input } from "../ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { Spinner } from "../ui/spinner";
import { toast } from "../ui/toast";

export default function AddEquipmentForm() {
  const { data, isPending: categoryPending } = useGetAllCategories();
  const { mutate: createEquipmentMutate, isPending: createEquipmentPending } =
    useCreateEquipment();
  const form = useForm({
    defaultValues: {
      name: "",
      description: "",
      model: "",
      brand: "",
      quantity: 0,
      rentalPrice: 0,
      securityDeposit: 0,
      categoryId: "",
      imageUrl: [] as File[],
    },
    validators: {
      onSubmit: createEquipmentPayloadValidationZodSchema,
    },
    onSubmit: ({ value }) => {
      console.log(JSON.stringify(value));

      createEquipmentMutate(value, {
        onSuccess: (res) => {
          if (res.success) {
            toast.add({
              title: "Success",
              description: "Equipment created successfully",
              type: "success",
            });
          }
        },
        onError: (err) => {
          const apiError = err as Error & {
            data?: {
              message?: string;
            };
          };

          toast.add({
            title: "Error",
            description: apiError.data?.message || "Failed to create equipment",
            type: "error",
          });
        },
      });
    },
  });
  const categories = data?.data.categories || [];

  const isCategoryLoading = categoryPending;

  if (isCategoryLoading) {
    return (
      <div className="flex gap-2">
        <Spinner className="animate-spin" />
        Loading categories...
      </div>
    );
  }
  return (
    <div className="w-full justify-center mx-auto max-w-md p-4 bg-white rounded-lg shadow-md">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          e.stopPropagation();
          form.handleSubmit();
        }}
      >
        <FieldGroup>
          <form.Field name="name">
            {(field) => {
              const isInvalid =
                field.state.meta.isTouched && !field.state.meta.isValid;
              return (
                <Field data-invalid={isInvalid}>
                  <FieldLabel htmlFor={field.name}>Name</FieldLabel>
                  <Input
                    id={field.name}
                    name={field.name}
                    onChange={(e) => field.handleChange(e.target.value)}
                    value={field.state.value}
                    onBlur={field.handleBlur}
                  />
                  {isInvalid && <FieldError errors={field.state.meta.errors} />}
                </Field>
              );
            }}
          </form.Field>

          <form.Field name="categoryId">
            {(field) => {
              const isInvalid =
                field.state.meta.isTouched && !field.state.meta.isValid;
              const selectedCategory = categories.find(
                (category) => category.id === field.state.value,
              );

              return (
                <Field data-invalid={isInvalid}>
                  <FieldLabel htmlFor={field.name}>Category</FieldLabel>
                  <Select
                    value={selectedCategory?.name ?? ""}
                    onValueChange={(value) => {
                      if (value === null) return;
                      const category = categories.find(
                        (item) => item.name === value,
                      );

                      if (category) {
                        field.handleChange(category.id);
                      }
                    }}
                  >
                    <SelectTrigger
                      id={field.name}
                      onBlur={field.handleBlur}
                      className="w-full"
                    >
                      <SelectValue placeholder="Select a Category" />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map((category) => (
                        <SelectItem key={category.id} value={category.name}>
                          {category.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {isInvalid && <FieldError errors={field.state.meta.errors} />}
                </Field>
              );
            }}
          </form.Field>
          <form.Field name="description">
            {(field) => {
              const isInvalid =
                field.state.meta.isTouched && !field.state.meta.isValid;
              return (
                <Field data-invalid={isInvalid}>
                  <FieldLabel htmlFor={field.name}>Description</FieldLabel>
                  <Input
                    id={field.name}
                    name={field.name}
                    onChange={(e) => field.handleChange(e.target.value)}
                    value={field.state.value}
                    onBlur={field.handleBlur}
                  />
                  {isInvalid && <FieldError errors={field.state.meta.errors} />}
                </Field>
              );
            }}
          </form.Field>

          <form.Field name="model">
            {(field) => {
              const isInvalid =
                field.state.meta.isTouched && !field.state.meta.isValid;
              return (
                <Field data-invalid={isInvalid}>
                  <FieldLabel htmlFor={field.name}>Model</FieldLabel>
                  <Input
                    id={field.name}
                    name={field.name}
                    onChange={(e) => field.handleChange(e.target.value)}
                    value={field.state.value}
                    onBlur={field.handleBlur}
                  />
                  {isInvalid && <FieldError errors={field.state.meta.errors} />}
                </Field>
              );
            }}
          </form.Field>

          <form.Field name="brand">
            {(field) => {
              const isInvalid =
                field.state.meta.isTouched && !field.state.meta.isValid;
              return (
                <Field data-invalid={isInvalid}>
                  <FieldLabel htmlFor={field.name}>Brand</FieldLabel>
                  <Input
                    id={field.name}
                    name={field.name}
                    onChange={(e) => field.handleChange(e.target.value)}
                    value={field.state.value}
                    onBlur={field.handleBlur}
                  />
                  {isInvalid && <FieldError errors={field.state.meta.errors} />}
                </Field>
              );
            }}
          </form.Field>

          <form.Field name="quantity">
            {(field) => {
              const isInvalid =
                field.state.meta.isTouched && !field.state.meta.isValid;
              return (
                <Field data-invalid={isInvalid}>
                  <FieldLabel htmlFor={field.name}>Quantity</FieldLabel>
                  <Input
                    id={field.name}
                    name={field.name}
                    onChange={(e) => field.handleChange(Number(e.target.value))}
                    value={field.state.value}
                    onBlur={field.handleBlur}
                  />
                  {isInvalid && <FieldError errors={field.state.meta.errors} />}
                </Field>
              );
            }}
          </form.Field>

          <form.Field name="rentalPrice">
            {(field) => {
              const isInvalid =
                field.state.meta.isTouched && !field.state.meta.isValid;
              return (
                <Field data-invalid={isInvalid}>
                  <FieldLabel htmlFor={field.name}>Rental Price</FieldLabel>
                  <Input
                    id={field.name}
                    name={field.name}
                    onChange={(e) => field.handleChange(Number(e.target.value))}
                    value={field.state.value}
                    onBlur={field.handleBlur}
                  />
                  {isInvalid && <FieldError errors={field.state.meta.errors} />}
                </Field>
              );
            }}
          </form.Field>

          <form.Field name="securityDeposit">
            {(field) => {
              const isInvalid =
                field.state.meta.isTouched && !field.state.meta.isValid;
              return (
                <Field data-invalid={isInvalid}>
                  <FieldLabel htmlFor={field.name}>Security Deposit</FieldLabel>
                  <Input
                    id={field.name}
                    name={field.name}
                    onChange={(e) => field.handleChange(Number(e.target.value))}
                    value={field.state.value}
                    onBlur={field.handleBlur}
                  />
                  {isInvalid && <FieldError errors={field.state.meta.errors} />}
                </Field>
              );
            }}
          </form.Field>

          <form.Field name="imageUrl">
            {(field) => {
              const isInvalid =
                field.state.meta.isTouched && !field.state.meta.isValid;
              const files = field.state.value;

              const handleFiles = (incoming: File[]) => {
                if (incoming.length === 0) return;

                const nextFiles = [...files, ...incoming].filter(
                  (file, index, allFiles) =>
                    allFiles.findIndex(
                      (candidate) =>
                        candidate.name === file.name &&
                        candidate.size === file.size &&
                        candidate.lastModified === file.lastModified,
                    ) === index,
                );

                field.handleChange(nextFiles.slice(0, MAX_IMAGE_FILES));
                field.handleBlur();
              };

              return (
                <Field data-invalid={isInvalid}>
                  <FieldLabel htmlFor="imageUrl">Image</FieldLabel>
                  <div>
                    <label htmlFor="imageUrl">
                      <span className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-input bg-input/30 px-3 py-2 text-sm font-medium hover:bg-input/50">
                        <FileUp size="4" />
                        Upload your image
                      </span>
                    </label>

                    <input
                      id="imageUrl"
                      type="file"
                      multiple
                      accept="image/*"
                      className="hidden"
                      name={field.name}
                      onChange={(e) => {
                        const incoming = Array.from(e.target.files ?? []);
                        handleFiles(incoming);
                        e.target.value = "";
                      }}
                    />
                    {files.length > 0 && (
                      <span>
                        {files.length} of {MAX_IMAGE_FILES} files Added. Size{" "}
                        {(
                          files.reduce((acc, file) => acc + file.size, 0) /
                          1024 /
                          1024
                        ).toFixed(2)}{" "}
                        MB
                      </span>
                    )}
                    {files.length > 0 && (
                      <ul>
                        {files.map((file, index) => (
                          <li key={`${file.name}-${index}`}>
                            <span className="flex gap-2 items-center">
                              <FileText className="size-4 shrink-0 text-primary" />
                              <span className="truncate">{file.name}</span>
                              <span className="text-xs text-muted-foreground">
                                {formateFileSize(file.size)}
                              </span>
                              <button
                                type="button"
                                aria-label={`Remove ${file.name}`}
                                onClick={() => {
                                  field.handleChange(
                                    files.filter((_, i) => i !== index),
                                  );
                                  field.handleBlur();
                                }}
                                className="text-muted-foreground transition-colors hover:text-destructive"
                              >
                                <X />
                              </button>
                            </span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                  {isInvalid && <FieldError errors={field.state.meta.errors} />}
                </Field>
              );
            }}
          </form.Field>

          <Button
            type="submit"
            variant="default"
            disabled={createEquipmentPending}
          >
            {createEquipmentPending ? (
              <div className="flex gap-2 items-center">
                <Spinner className="animate-spin" />
                Creating...
              </div>
            ) : (
              "Create Equipment"
            )}
          </Button>
        </FieldGroup>
      </form>
    </div>
  );
}
