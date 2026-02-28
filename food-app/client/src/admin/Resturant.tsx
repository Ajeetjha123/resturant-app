import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  resturantSchema,
  type ResturantFormSchema,
} from "@/schema/resturantSchema";
import { useRestaurantStore } from "@/store/useRestaurantStore";
import { Loader2 } from "lucide-react";
import { useEffect, useState, type ChangeEvent } from "react";

const Resturant = () => {
  const [input, setInput] = useState<ResturantFormSchema>({
    resturantName: "",
    city: "",
    country: "",
    deliveryTime: 0,
    cuisines: [],
    imageFile: undefined,
  });
  const [error, setError] = useState<Partial<ResturantFormSchema>>({});
  const {
    loading,
    createRestaurant,
    updateRestaurant,
    restaurant,
    getRestaurant,
  } = useRestaurantStore();
  const changeEventHandler = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value, type } = e.target;

    setInput({ ...input, [name]: type === "number" ? Number(value) : value });
  };

  const submitHandler = async (e: ChangeEvent<HTMLFormElement>) => {
    e.preventDefault();
    const result = resturantSchema.safeParse(input);
    if (!result.success) {
      const fieldError = result.error.formErrors.fieldErrors;
      setError(fieldError as Partial<ResturantFormSchema>);
      return;
    }
    try {
      const formData = new FormData();
      formData.append("restaurantName", input.resturantName);
      formData.append("city", input.city);
      formData.append("country", input.country);
      formData.append("deliveryTime", input.deliveryTime.toString());
      formData.append("cuisines", JSON.stringify(input.cuisines));
      if (input.imageFile) {
        formData.append("imageFile", input.imageFile);
      }
      if (restaurant) {
        await updateRestaurant(formData);
        return;
      }
      formData.forEach((value, key) => console.log(key, value));

      await createRestaurant(formData);
    } catch (error) {
      console.log(error);
    }
  };
  useEffect(() => {
    const fetchedRestaurant = async () => {
      await getRestaurant();
      setInput({
        resturantName: restaurant?.restaurantName || "",
        city: restaurant?.city || "",
        country: restaurant?.country || "",
        deliveryTime: restaurant?.deliveryTime || 0,
        cuisines: restaurant?.cuisines
          ? restaurant.cuisines.map((cuisine: string) => cuisine)
          : [],
        imageFile: undefined,
      });
    };
    fetchedRestaurant();
  }, []);
  return (
    <div className="max-w-6xl mx-auto my-10">
      <div>
        <div>
          <h1 className="font-extrabold text-2xl mb-5">Add Resturant</h1>
          <form onSubmit={submitHandler}>
            <div className="md:grid grid-cols-2  gap-6 space-y-6 md:space-y-0">
              <div>
                <Label>Resturant Name</Label>
                <Input
                  type="text"
                  name="resturantName"
                  value={input.resturantName}
                  onChange={changeEventHandler}
                  placeholder="Enter Your Resturant Name"
                />
                {error && (
                  <span className="text-xs font-medium text-red-600">
                    {error.resturantName}
                  </span>
                )}
              </div>
              <div>
                <Label>City</Label>
                <Input
                  type="text"
                  name="city"
                  value={input.city}
                  onChange={changeEventHandler}
                  placeholder="Enter Your City Name"
                />
                {error && (
                  <span className="text-xs font-medium text-red-600">
                    {error.city}
                  </span>
                )}
              </div>
              <div>
                <Label>Country</Label>
                <Input
                  type="text"
                  name="country"
                  value={input.country}
                  onChange={changeEventHandler}
                  placeholder="Enter Your Country Name"
                />
                {error && (
                  <span className="text-xs font-medium text-red-600">
                    {error.country}
                  </span>
                )}
              </div>
              <div>
                <Label>Delivery Time</Label>
                <Input
                  type="number"
                  name="deliveryTime"
                  value={input.deliveryTime}
                  onChange={changeEventHandler}
                  placeholder="Enter Your Delivery Time"
                />
                {error && (
                  <span className="text-xs font-medium text-red-600">
                    {error.deliveryTime}
                  </span>
                )}
              </div>
              <div>
                <Label>Cuisines</Label>
                <Input
                  type="text"
                  name="cuisines"
                  value={input.cuisines}
                  onChange={(e) =>
                    setInput({ ...input, cuisines: e.target.value.split(",") })
                  }
                  placeholder="e.g. Momos, Biryani"
                />
                {error && (
                  <span className="text-xs font-medium text-red-600">
                    {error.cuisines}
                  </span>
                )}
              </div>
              <div>
                <Label>Upload Resturnt Banner</Label>
                <Input
                  type="file"
                  accept="image/*"
                  onChange={(e) =>
                    setInput({
                      ...input,
                      imageFile: e.target.files![0] || undefined,
                    })
                  }
                />
                {error && (
                  <span className="text-xs font-medium text-red-600">
                    {error.imageFile?.name}
                  </span>
                )}
              </div>
            </div>
            <div className="my-5 w-fit">
              {loading ? (
                <Button
                  disabled
                  className="bg-[var(--button)] hover:bg-[var(--hoverButtonColor)]"
                >
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Please wait
                </Button>
              ) : (
                <Button className="bg-[var(--button)] hover:bg-[var(--hoverButtonColor)]">
                  {restaurant ? "Update Your Restaurant" : "Add New Resturant"}
                </Button>
              )}
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Resturant;
