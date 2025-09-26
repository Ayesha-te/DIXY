import { useCart } from "@/lib/cart-context";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

interface MenuItem {
  id: string;
  name: string;
  description: string;
  image: string;
  variants: {
    size: string;
    price: number;
  }[];
}

interface MenuGridProps {
  category: string;
  items: MenuItem[];
}

const MenuGrid = ({ category, items }: MenuGridProps) => {
  const { addToCart } = useCart();

  return (
    <div className="flex-1 p-6">
      <h2 className="text-2xl font-bold text-gray-900 mb-6 uppercase">
        {category}
      </h2>

      <div className="space-y-8">
        {items.map((item) => (
          <div key={item.id} className="bg-white rounded-lg border p-6">
            <div className="flex gap-6">
              <div className="flex-1">
                <Link to={`/product/${item.id}`}>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2 hover:text-red-600 transition-colors">
                    {item.name}
                  </h3>
                </Link>
                <p className="text-gray-600 mb-4">{item.description}</p>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {item.variants.map((variant, index) => (
                    <div key={index} className="border rounded-lg p-3">
                      <div className="font-medium text-gray-900">
                        {variant.size}
                      </div>
                      <div className="text-lg font-bold text-gray-900 mb-2">
                        £{variant.price.toFixed(2)}
                      </div>
                      <Button
                        onClick={() => addToCart(item.id, index)}
                        className="w-full"
                        size="sm"
                      >
                        Add to Cart
                      </Button>
                    </div>
                  ))}
                </div>
              </div>

              {item.image && (
                <div className="flex-shrink-0">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-48 h-32 object-cover rounded-lg"
                  />
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MenuGrid;