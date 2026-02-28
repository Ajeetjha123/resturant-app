import {
  useState,
  type ChangeEvent,
  type Dispatch,
  type FormEvent,
  type SetStateAction,
} from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogTitle,
} from "./ui/dialog";
import { Label } from "./ui/label";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { Loader2 } from "lucide-react";

const CheckoutConfirmPage = ({
  open,
  setOpen,
}: {
  open: boolean;
  setOpen: Dispatch<SetStateAction<boolean>>;
}) => {
  const [input, setInput] = useState({
    name: "",
    email: "",
    contact: "",
    address: "",
    city: "",
    country: "",
  });
  const loading = false;
  const changeEveltHandler = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setInput({ ...input, [name]: value });
  };
  const checkoutHandler = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log(input);
  };
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent>
        <DialogTitle className="font-semibold">Review Your Order</DialogTitle>
        <DialogDescription className="text-xs">
          Double-check your delivery details and ensure everything is in order.
          When you are ready, hit confirm button to finalize your order
        </DialogDescription>
        <form
          onSubmit={checkoutHandler}
          className="md:grid grid-cols-2 gap-2 space-y-1 md:space-y-0"
        >
          <div>
            <Label>Fullname</Label>
            <Input
              type="text"
              value={input.name}
              name="name"
              onChange={changeEveltHandler}
            />
          </div>
          <div>
            <Label>Email</Label>
            <Input
              type="email"
              disabled
              name="email"
              value={input.email}
              onChange={changeEveltHandler}
            />
          </div>
          <div>
            <Label>Contact</Label>
            <Input
              type="text"
              value={input.contact}
              name="contact"
              onChange={changeEveltHandler}
            />
          </div>
          <div>
            <Label>Address</Label>
            <Input
              type="text"
              value={input.address}
              name="address"
              onChange={changeEveltHandler}
            />
          </div>
          <div>
            <Label>City</Label>
            <Input
              type="text"
              value={input.city}
              name="city"
              onChange={changeEveltHandler}
            />
          </div>
          <div>
            <Label>Country</Label>
            <Input
              type="text"
              value={input.country}
              name="country"
              onChange={changeEveltHandler}
            />
          </div>
          <DialogFooter className="col-span-2 pt-5">
            {loading ? (
              <Button
                disabled
                className="bg-[var(--button)] hover:bg-[var(--hoverButtonColor)] "
              >
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Please wait
              </Button>
            ) : (
              <Button className="bg-[var(--button)] hover:bg-[var(--hoverButtonColor)] cursor-pointer">
                Continue To Payment
              </Button>
            )}
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default CheckoutConfirmPage;
