import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useUserStore } from "@/store/useUserStore";
import { Loader2 } from "lucide-react";
import { useRef, useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";

const VerifyEmail = () => {
  const [otp, setOtp] = useState<string[]>(["", "", "", "", "", ""]);
  const inputRef = useRef<(HTMLInputElement | null)[]>([]);
  const { verifyEmail, loading } = useUserStore();
  const navigate = useNavigate();
  // Initialize the ref array
  if (inputRef.current.length !== otp.length) {
    inputRef.current = Array(otp.length).fill(null);
  }
  const handleChange = (index: number, value: string) => {
    if (/^[a-zA-Z0-9]$/.test(value) || value === "") {
      //   setOtp(otp.map((latter, i) => (index === i ? value : latter)));
      const newOtp = [...otp];
      newOtp[index] = value;
      setOtp(newOtp);
    }
    //!move to next filed if a digit is entered
    if (value !== "" && index < 5) {
      inputRef.current[index + 1]?.focus();
    }
  };

  //!move to previous filed if backspace is pressed
  const handelKeyDown = (
    index: number,
    e: React.KeyboardEvent<HTMLInputElement>
  ) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRef.current[index - 1]?.focus();
    }
  };
  const submitVerifyEmailHandler = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      const verificationcode: string = otp.join("");
      await verifyEmail(verificationcode);
      navigate("/");
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <div className="flex justify-center items-center h-screen w-full">
      <div className="p-8 rounded-md w-full max-w-md flex flex-col gap-10 border border-gray-200">
        <div className="text-center">
          <h1 className="text-2xl font-extrabold">Verify your email</h1>
          <p className="text-sm text-gray-600">
            Please check your email to verify your account
          </p>
        </div>
        <form onSubmit={submitVerifyEmailHandler}>
          <div className="flex justify-between">
            {otp.map((latter, index) => (
              <Input
                value={latter}
                key={index}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                  handleChange(index, e.target.value)
                }
                onKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) =>
                  handelKeyDown(index, e)
                }
                ref={(element: HTMLInputElement | null) => {
                  inputRef.current[index] = element;
                }}
                maxLength={1}
                type="text"
                className="size-8 md:size-12 text-sm md:text-12 font-semibold  focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            ))}
          </div>
          <div className="mt-5">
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
                Verify
              </Button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};

export default VerifyEmail;
