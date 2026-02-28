import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Loader2, Mail } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";

const ForgotPassword = () => {
  const [email, setEmail] = useState<string>("");
  const loading = false;
  return (
    <div className="flex justify-center items-center h-screen w-full">
      <form className="text-center flex flex-col md:p-8 w-full max-w-md rounded-lg mx-4 gap-5 md:border">
        <div>
          <h1 className="text-2xl font-extrabold">Forgot Password</h1>
          <p className="text-sm text-gray-600">
            Enter your email address to rest your password
          </p>
        </div>
        <div className="relative w-full">
          <Input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter Your Email"
            className="pl-10"
          />
          <Mail className="absolute inset-y-2 left-2 text-gray-500 pointer-events-none" />
        </div>
        {loading ? (
          <Button
            disabled
            className="w-full  bg-[var(--button)] hover:bg-[var(--hoverButtonColor)] cursor-pointer text-white"
          >
            <Loader2 className="size-4 animate-spin mr-2" />
            Please wait
          </Button>
        ) : (
          <Button className="w-full  bg-[var(--button)] hover:bg-[var(--hoverButtonColor)] cursor-pointer text-white">
            Send Reset Link
          </Button>
        )}
        <span>
          Back to{" "}
          <Link to="/login" className="hover:text-blue-500 hover:underline">
            Login
          </Link>
        </span>
      </form>
    </div>
  );
};

export default ForgotPassword;
