import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { userLoginSchema, type LoginInputState } from "@/schema/userSchema";
import { useUserStore } from "@/store/useUserStore";
import { Loader2, LockKeyhole, Mail } from "lucide-react";
import { useState, type ChangeEvent, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
// import { Link } from "react-router-dom";
// interface LoginInputState {
//     email: string;
//     password: string;
// }

// type LoginInputState = {
//   email: string;
//   password: string;
// };

const Login = () => {
  const [input, setInput] = useState<LoginInputState>({
    email: "",
    password: "",
  });
  const [errors, setErrors] = useState<Partial<LoginInputState>>({});
  const changeEventHandler = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setInput({ ...input, [name]: value });
  };
  const { login, loading } = useUserStore();
  const navigate = useNavigate();
  const loginSubmitHandler = async (e: FormEvent) => {
    e.preventDefault();
    // form validation check start
    const result = userLoginSchema.safeParse(input);
    if (!result.success) {
      const fieldErrors = result.error.formErrors.fieldErrors;
      setErrors(fieldErrors as Partial<LoginInputState>);
      return;
    }
    try {
      await login(input);
      navigate("/");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="flex justify-center min-h-screen w-screen items-center ">
      <form
        onSubmit={loginSubmitHandler}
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
            type="email"
            name="email"
            onChange={changeEventHandler}
            value={input.email}
            placeholder="Enter Your Email"
          />
          <Mail className="absolute inset-y-2 left-2 text-gray-500 pointer-events-none" />
          {errors && (
            <span className="text-red-500 text-xs">{errors.email}</span>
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
            <span className="text-red-500 text-xs">{errors.password}</span>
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
              Login
            </Button>
          )}
        </div>
        <Separator />
        <p className="font-semibold text-md text-center mt-2">
          Don't have an account?
          <Link
            to="/register"
            className="hover:text-blue-500 ml-1 hover:underline"
          >
            Register
          </Link>{" "}
        </p>
      </form>
    </div>
  );
};

export default Login;
