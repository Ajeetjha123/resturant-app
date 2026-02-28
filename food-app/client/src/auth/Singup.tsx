import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { userSignupSchema, type SignupInputState } from "@/schema/userSchema";
import { useUserStore } from "@/store/useUserStore";
import { Loader2, LockKeyhole, Mail, Phone, User } from "lucide-react";
import { useState, type ChangeEvent, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
// import { Link } from "react-router-dom";
// interface loginInputState {
//     email: string;
//     password: string;
// }

// type SignupInputState = {
//   email: string;
//   password: string;
//   fullname: string;
//   contact: string;
// };

const Signup = () => {
  const [input, setInput] = useState<SignupInputState>({
    fullname: "",
    email: "",
    password: "",
    contact: "",
  });
  const [errors, setErrors] = useState<Partial<SignupInputState>>({});
  const { signup, loading } = useUserStore();

  const navigate = useNavigate();
  const changeEventHandler = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setInput({ ...input, [name]: value });
  };
  const signUpSubmitHandler = async (e: FormEvent) => {
    e.preventDefault();
    //form validation check start
    const result = userSignupSchema.safeParse(input);
    if (!result.success) {
      const fieldErrors = result.error.formErrors.fieldErrors;
      setErrors(fieldErrors as Partial<SignupInputState>);
      return;
    }
    try {
      //api implementation start
      await signup(input);
      navigate("/verify-email");
    } catch (error: any) {
      console.log(error);
    }
  };

  return (
    <div className="flex justify-center min-h-screen w-screen items-center ">
      <form
        onSubmit={signUpSubmitHandler}
        className="md:p-8 max-w-md w-full md:border border-gray-200 rounded-lg mr-4 shadow-2xl "
      >
        <div className="mb-4 ">
          <h1 className="font-bold text-2xl text-gray-600 text-center">
            {/* Apna Bhojnalay */}
          </h1>
        </div>
        <div className="relative mb-5">
          <Input
            className="pl-10 focus-visible:ring-1"
            type="text"
            name="fullname"
            onChange={changeEventHandler}
            value={input.fullname}
            placeholder="Enter Your Name"
          />
          <User className="absolute inset-y-2 left-2 text-gray-500 pointer-events-none" />
          {errors && (
            <span className="text-xs text-red-500"> {errors.fullname} </span>
          )}
        </div>
        <div className="relative mb-5">
          <Input
            className="pl-10 focus-visible:ring-1"
            type="email"
            name="email"
            onChange={changeEventHandler}
            value={input.email}
            placeholder="Enter Your Email"
          />
          <Mail className="absolute inset-y-2 left-2 text-gray-500 pointer-events-none" />
          {errors && (
            <span className="text-xs text-red-500"> {errors.email} </span>
          )}
        </div>
        <div className="relative mb-5">
          <Input
            className="pl-10 focus-visible:ring-1"
            type="password"
            name="password"
            onChange={changeEventHandler}
            value={input.password}
            placeholder="Enter Your Password"
          />
          <LockKeyhole className="absolute inset-y-2 left-2 text-gray-500 pointer-events-none" />
          {errors && (
            <span className="text-xs text-red-500"> {errors.password} </span>
          )}
        </div>
        <div className="relative mb-5">
          <Input
            className="pl-10 focus-visible:ring-1"
            type="number"
            name="contact"
            onChange={changeEventHandler}
            value={input.contact}
            placeholder="Enter Your Contact Number"
          />
          <Phone className="absolute inset-y-2 left-2 text-gray-500 pointer-events-none" />
          {errors && (
            <span className="text-xs text-red-500"> {errors.contact} </span>
          )}
        </div>
        <div className="mb-5">
          {loading ? (
            <Button
              disabled
              className="w-full bg-[var(--button)] hover:bg-[var(--hoverButtonColor)] cursor-pointer text-white "
            >
              <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Please Wait
            </Button>
          ) : (
            <Button
              type="submit"
              className="w-full  bg-[var(--button)] hover:bg-[var(--hoverButtonColor)] cursor-pointer text-white"
            >
              Signup
            </Button>
          )}
        </div>
        <div className="hover:text-blue-500 hover:underline text-center my-1">
          <Link to={"/forgot-password"}>Forgot Password</Link>
        </div>
        <Separator />
        <p className="font-semibold text-md text-center mt-2">
          Already have an account?
          <Link
            to="/login"
            className="hover:text-blue-500 ml-1 hover:underline"
          >
            Login
          </Link>{" "}
        </p>
      </form>
    </div>
  );
};

export default Signup;
