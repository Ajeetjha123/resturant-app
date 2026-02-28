import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardFooter } from "./ui/card";
import { Button } from "./ui/button";

const AvailableMenu = () => {
  const navigate = useNavigate();
  const loading = true;
  if (loading) {
    return <AvailableMenuSkeleton />;
  }
  return (
    <div className="md:p-4">
      <h1 className="font-extrabold text-xl md:text-2xl mb-6">
        Available Menus
      </h1>
      <div className="grid grid-cols-3 space-y-4 md:space-y-0">
        {["1", "2", "3"].map((menu: string) => (
          <Card className="max-w-xs mx-auto shadow-lg rounded-lg overflow-hidden">
            <img
              src="https://imgs.search.brave.com/oC7v1qvkTKHciM1PUa9LmJ5BRAmJfxm0MayXjdaxb8E/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS5nZXR0eWltYWdl/cy5jb20vaWQvMTM1/MTQxMzM5Ni9waG90/by9zY2VuZS1hdC1h/LXRhYmxlLXdpdGgt/YS1jb3VwbGUtZW5q/b3lpbmctbHVuY2gt/YXQtYS12ZWdhbi1j/YWZlLmpwZz9zPTYx/Mng2MTImdz0wJms9/MjAmYz1zeEU1Zkhq/SWE1X3V2c25uYU5D/Xy1HemVCSElfeXNn/U2Y3STdzUlB2cFQw/PQ"
              alt=""
              className="w-full h-20 object-cover"
            />
            <CardContent className="p-4">
              <h2 className="text-xl font-semibold text-gray-800 dark:text-white">
                {"Tanduri Biryani"}
              </h2>
              <p className="text-sm text-gray-600 mt-2">
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Ea.
              </p>
              <h3 className="text-lg font-semibold mt-4">
                Price: <span className="text-[#D19254]">₹{"80"}</span>
              </h3>
            </CardContent>
            <CardFooter className="p-4">
              <Button
                onClick={() => {
                  //addToCart(menu);
                  navigate("/cart");
                }}
                className="w-full bg-[var(--button)] hover:bg-[var(--hoverButtonColor)]"
              >
                Add to Cart
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default AvailableMenu;

import { Skeleton } from "./ui/skeleton";

const AvailableMenuSkeleton = () => {
  return (
    <div className="md:p-4 animate-pulse">
      {/* Title Skeleton */}
      <Skeleton className="h-8 w-48 mb-6 rounded-full" />

      {/* Menu Cards Grid */}
      <div className="grid grid-cols-3 gap-6">
        {[1, 2, 3].map((item) => (
          <div
            key={item}
            className="max-w-xs mx-auto border rounded-lg overflow-hidden shadow-sm"
          >
            {/* Image Placeholder */}
            <Skeleton className="w-full h-40 rounded-none" />

            {/* Content Placeholder */}
            <div className="p-4 space-y-4">
              {/* Title */}
              <Skeleton className="h-6 w-3/4 rounded-full" />

              {/* Description */}
              <div className="space-y-2">
                <Skeleton className="h-4 w-full rounded-full" />
                <Skeleton className="h-4 w-5/6 rounded-full" />
                <Skeleton className="h-4 w-2/3 rounded-full" />
              </div>

              {/* Price */}
              <div className="flex items-center gap-2">
                <Skeleton className="h-5 w-16 rounded-full" />
                <Skeleton className="h-5 w-20 rounded-full" />
              </div>
            </div>

            {/* Button Placeholder */}
            <div className="px-4 pb-4">
              <Skeleton className="h-10 w-full rounded-md" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
