import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { menuSchema, type MenuFormSchema } from "@/schema/menuSchema";
import { Loader2, Plus } from "lucide-react";
import { useState, type ChangeEvent } from "react";
import EditMenu from "./EditMenu";

const AddMenu = () => {
  const loading = false;
  const [input, setInput] = useState<MenuFormSchema>({
    name: "",
    description: "",
    price: 0,
    image: undefined,
  });
  const [open, setOpen] = useState<boolean>(false);
  const [editOpen, setEditOpen] = useState<boolean>(false);
  const [selectedMenu, setSelectedMenu] = useState<MenuFormSchema>();
  const [error, setError] = useState<Partial<MenuFormSchema>>({});

  const menus = [
    {
      name: "Menu 1",
      description: "Description 1",
      price: 10,
      image:
        "https://static.india.com/wp-content/uploads/2022/08/WhatsApp-Image-2022-08-18-at-3.08.37-PM.jpeg?impolicy=Medium_Resize&w=1200&h=800",
    },
    {
      name: "Menu 2",
      description: "Description 1",
      price: 10,
      image:
        "https://static.india.com/wp-content/uploads/2022/08/WhatsApp-Image-2022-08-18-at-3.08.37-PM.jpeg?impolicy=Medium_Resize&w=1200&h=800",
    },
    {
      name: "Menu 3",
      description: "Description 1",
      price: 10,
      image:
        "https://static.india.com/wp-content/uploads/2022/08/WhatsApp-Image-2022-08-18-at-3.08.37-PM.jpeg?impolicy=Medium_Resize&w=1200&h=800",
    },
  ];

  const changeEventHandler = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value, type } = e.target;
    setInput({ ...input, [name]: type === "number" ? Number(value) : value });
  };

  const submitHandler = (e: ChangeEvent<HTMLFormElement>) => {
    e.preventDefault();

    const result = menuSchema.safeParse(input);
    if (!result.success) {
      const fieldErrors = result.error.formErrors.fieldErrors;
      setError(fieldErrors as Partial<MenuFormSchema>);
      return;
    }

    console.log(input);
  };

  return (
    <div className="max-w-6xl mx-auto my-10">
      <div className="flex justify-between">
        <h1 className="font-bold md:font-extrabold text-xl md:text-2xl">
          Available Menus
        </h1>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger>
            <Button className="bg-[var(--button)] hover:bg-[var(--hoverButtonColor)]">
              <Plus className="mr-2" />
              Add Menu
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add A New Menu</DialogTitle>
              <DialogDescription>
                Create a menu that will make your restaurant stand out.
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={submitHandler} className="space-y-4">
              <div>
                <Label>Name</Label>
                <Input
                  type="text"
                  name="name"
                  value={input.name}
                  onChange={changeEventHandler}
                  placeholder="Enter Menu Name"
                />
                {error.name && (
                  <p className="text-xs font-medium text-red-500">
                    {error.name}
                  </p>
                )}
              </div>
              <div>
                <Label>Description</Label>
                <Input
                  type="text"
                  name="description"
                  value={input.description}
                  onChange={changeEventHandler}
                  placeholder="Enter Menu Description"
                />
                {error.description && (
                  <p className="text-xs font-medium text-red-500">
                    {error.description}
                  </p>
                )}
              </div>
              <div>
                <Label>Price in (Rupees)</Label>
                <Input
                  type="number"
                  name="price"
                  value={input.price}
                  onChange={changeEventHandler}
                  placeholder="Enter Menu Price"
                />
                {error.price && (
                  <p className="text-xs font-medium text-red-500">
                    {error.price}
                  </p>
                )}
              </div>
              <div>
                <Label>Upload Menu Image</Label>
                <Input
                  type="file"
                  name="name"
                  onChange={(e) =>
                    setInput({
                      ...input,
                      image: e.target.files![0] || undefined,
                    })
                  }
                />
                {error.image && (
                  <p className="text-xs font-medium text-red-500">
                    {error.image.name}
                  </p>
                )}
              </div>
              <DialogFooter className="mt-5">
                {loading ? (
                  <Button
                    disabled
                    className="bg-[var(--button)] hover:bg-[var(--hoverButtonColor)]"
                  >
                    <Loader2 className="mr-2 w-4 h-4 animate-spin" />
                    Please wait
                  </Button>
                ) : (
                  <Button
                    type="submit"
                    className="bg-[var(--button)] hover:bg-[var(--hoverButtonColor)]"
                  >
                    Submit
                  </Button>
                )}
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>
      <div className="mt-6 space-y-4">
        {menus.map((menu: any, index: number) => (
          <div
            key={index}
            className="flex flex-col md:flex-row md:items-center md:space-x-4 md:p-4 p-2 shadow-md rounded-lg border"
          >
            <img
              src={menu.image}
              alt=""
              className="md:h-24 md:w-24 h-16 w-full object-cover rounded-lg"
            />
            <div className="flex-1">
              <h1 className="text-lg font-semibold text-gray-800">
                {menu.name}
              </h1>
              <p className="text-sm mt-1 text-gray-600">{menu.description}</p>
              <h2 className="text-md font-semibold mt-2">
                Price: <span className="text-[#D19254]">₹ {menu.price}</span>{" "}
              </h2>
            </div>
            <Button
              onClick={() => {
                setSelectedMenu(menu);
                setEditOpen(true);
              }}
              size={"sm"}
              className="bg-[var(--button)] hover:bg-[var(--hoverButtonColor)] mt-2"
            >
              Edit
            </Button>
          </div>
        ))}
      </div>
      <EditMenu
        editOpen={editOpen}
        setEditOpen={setEditOpen}
        selectedMenu={selectedMenu}
      />
    </div>
  );
};

export default AddMenu;
