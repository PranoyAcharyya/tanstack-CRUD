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
import * as yup from "yup"
import {yupResolver} from "@hookform/resolvers/yup"
import {useForm} from "react-hook-form"
import { useAuthstore } from "@/store/useAuthstore"
import { useRouter } from "next/navigation"


export default function Loginpage() {

  const router = useRouter();

  const loginSchema = yup.object().shape({
    email:yup.string().email("Invalid email").required("Email is required"),
    password:yup.string().min(6,"Password must be at least 6 characters").required("Password is required")
  })

  

  const {loading,error,token,role,user,loginuser} = useAuthstore()

const {register, handleSubmit , formState:{errors},reset} = useForm({
  resolver:yupResolver(loginSchema),
  defaultValues:{
    email:"",
    password:""
  }
})

const onSubmit = async (data:any) => {
  console.log(data);
try {
  const response = await loginuser(data);
  console.log(response);
  if(response?.status === 200){
   alert(response?.data?.message || "Login successful");
   reset()

  if(response?.data?.user?.role === "admin"){

    router.push("/admin")
    

  }else{
    router.push("/")
  }
}
  
} catch (error) {
  console.log(error);
}
  // reset()
}


  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>Login to your account</CardTitle>
        <CardDescription>
          Enter your email below to login to your account
        </CardDescription>
        <CardAction>
          <Button variant="link">login</Button>
        </CardAction>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="flex flex-col gap-6">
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
          login
        </Button>
       
            </div>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
