"use client";
import React, { useEffect } from "react";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

import { Field, FieldGroup } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
// import {  } from "@base-ui/react";
import { Button } from "../ui/button";
import { useForm } from "react-hook-form";
import { title } from "process";
import { Content } from "next/font/google";
import { useAddnews } from "@/hooks/useNews";

interface DialogProps {
  news?: any;
  open?: boolean;
  onClose?: () => void;
}

const NewsForm = ({ news, onClose, open }: DialogProps) => {
  const isEdit = !!news;
  const { mutate, isPending } = useAddnews();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    defaultValues: {
      title: "",
      content: "",
      category: "",
      image: "",
    },
  });

  const onSubmit = async (data: any) => {
    if (isEdit) {
      console.log("edit", data);
    } else {
      //   console.log("add", data);
      mutate(data, {
        onSuccess: (response) => {
            console.log("response from page", response)
            alert(response.message)
            reset({
        title: "",
        content: "",
        category: "",
        image: "",
      })
      onClose
        },
        onError: (error) => console.log("error from the page", error),
      });
    }
  };

  const handleClose = () => {
    onClose;
  };

  useEffect(() => {
    if (news) {
      reset(news);
    } else {
      reset({
        title: "",
        content: "",
        category: "",
        image: "",
      });
    }
  }, [news, reset, onClose]);

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>create article</DialogTitle>
          <form onSubmit={handleSubmit(onSubmit)}>
            <FieldGroup>
              <Field>
                <Label htmlFor="name-1">Title</Label>
                <Input id="name-1" {...register("title")} />
              </Field>
              <Field>
                <Label htmlFor="username-1">Content</Label>
                <Input id="username-1" {...register("content")} />
              </Field>
              <Field>
                <Label htmlFor="username-1">Category</Label>
                <Input id="username-1" {...register("category")} />
              </Field>
              <Field>
                <Label htmlFor="username-1">image</Label>
                <Input id="username-1" type="file" {...register("image")} />
              </Field>
            </FieldGroup>
            <DialogFooter>
              {/* <DialogClose asChild> */}
              <Button variant="outline" onClick={onClose}>
                Cancel
              </Button>
              {/* </DialogClose> */}
              <Button type="submit" disabled={isPending}>
                Post
              </Button>
            </DialogFooter>
          </form>
        </DialogHeader>
      </DialogContent>
    </Dialog>
  );
};

export default NewsForm;
