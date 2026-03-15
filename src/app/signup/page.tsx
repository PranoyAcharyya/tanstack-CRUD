"use client"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {useForm} from "react-hook-form"
import * as yup from "yup"
import {yupResolver} from "@hookform/resolvers/yup"


export default function Signuppage() {

  

  const signupSchema = yup.object().shape({
    name:yup.string().required("Name is required"),
    email:yup.string().email("Invalid email").required("Email is required"),
    password:yup.string().min(6,"Password must be at least 6 characters").required("Password is required")
  })

const {register, handleSubmit , formState:{errors},reset} = useForm({
  resolver:yupResolver(signupSchema),
  defaultValues:{
    name:"",
    email:"",
    password:""
  }
})

const onSubmit = (data:any) => {
  console.log(data)
  // reset()
}


  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>Register account</CardTitle>
        <CardDescription>
          Enter your email below to login to your account
        </CardDescription>
        <CardAction>
          <Button variant="link">Sign Up</Button>
        </CardAction>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="flex flex-col gap-6">
            <div className="grid gap-2">
              <Label htmlFor="email">Name</Label>
              <Input
                id="name"
                type="text"
                placeholder="enter name"
                required
                {...register("name")}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="m@example.com"
                required
                {...register("email")}
              />
            </div>
            <div className="grid gap-2">
              <div className="flex items-center">
                <Label htmlFor="password">Password</Label>

              </div>
              <Input id="password" type="password" required {...register("password")} />
              <Button type="submit" className="w-full">
          Signup
        </Button>
       
            </div>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
