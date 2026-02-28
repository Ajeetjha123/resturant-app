import { Minus, Plus } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Button } from "./ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";
import { useState } from "react";
import CheckoutConfirmPage from "./CheckoutConfirmPage";

const Cart = () => {
  const [open, setOpen] = useState<boolean>(false);
  return (
    <div className="flex flex-col max-w-7xl mx-auto my-10">
      <div className="flex justify-end">
        <Button variant={"link"}>Clear All</Button>
      </div>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Items</TableHead>
            <TableHead>Title</TableHead>
            <TableHead>Price</TableHead>
            <TableHead>Qunatity</TableHead>
            <TableHead>Total</TableHead>
            <TableHead className="text-right">Remove</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {["biryani", "thali", "momos", "burger"].map(
            (item: string, index: number) => (
              <TableRow key={index}>
                <TableCell>
                  <Avatar>
                    <AvatarImage />
                    <AvatarFallback>CN</AvatarFallback>
                  </Avatar>
                </TableCell>
                <TableCell>{"Biryani"}</TableCell>
                <TableCell>₹{"200"}</TableCell>
                <TableCell>
                  <div className="flex w-fit items-center rounded-full border border-gray-100 dark:border-gray-800 shadow-md">
                    <Button
                      //  onClick={() => decrementQuantity(item._id)}
                      size={"icon"}
                      variant={"outline"}
                      className="rounded-full bg-gray-200"
                    >
                      <Minus />
                    </Button>
                    <Button
                      size={"icon"}
                      className="font-bold border-none"
                      disabled
                      variant={"outline"}
                    >
                      {"1"}
                    </Button>
                    <Button
                      // onClick={() => incrementQuantity(item._id)}
                      size={"icon"}
                      className="rounded-full bg-[var(--button)] hover:bg-[var(--hoverButtonColor)]"
                      variant={"outline"}
                    >
                      <Plus />
                    </Button>
                  </div>
                </TableCell>
                <TableCell>₹{"200"}</TableCell>
                <TableCell className="text-right">
                  <Button
                    size={"sm"}
                    className="bg-[var(--button)] hover:bg-[var(--hoverButtonColor)]"
                  >
                    Remove
                  </Button>
                </TableCell>
              </TableRow>
            )
          )}
        </TableBody>
        <TableFooter>
          <TableRow className="text-2xl font-bold">
            <TableCell colSpan={5}>Total</TableCell>
            <TableCell className="text-right">{"₹200"}</TableCell>
          </TableRow>
        </TableFooter>
      </Table>
      <div className="flex justify-end my-5">
        <Button
          onClick={() => setOpen(true)}
          className="bg-[var(--button)] hover:bg-[var(--hoverButtonColor)]"
        >
          Proceed To Checkout
        </Button>
      </div>
      <CheckoutConfirmPage open={open} setOpen={setOpen} />
    </div>
  );
};

export default Cart;
