import { useParams, useNavigate } from "react-router-dom";
import { useCart } from "@/lib/cart-context";
import { menuData } from "@/data/menuData";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const ProductDetail = () => {
  const { id } = useParams<{ id: string }>();
  const { addToCart } = useCart();
  const navigate = useNavigate();

  const item = Object.values(menuData).flat().find(m => m.id === id);

  if (!item) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="max-w-4xl mx-auto p-6 text-center">
          <h1 className="text-2xl font-bold text-gray-900">Product not found</h1>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <div className="max-w-4xl mx-auto p-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {item.image && (
            <div>
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-96 object-cover rounded-lg"
              />
            </div>
          )}
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">{item.name}</h1>
              <p className="text-gray-600">{item.description}</p>
            </div>

            <div className="space-y-4">
              <h2 className="text-xl font-semibold">Choose your size</h2>
              {item.variants.map((variant, index) => (
                <Card key={index}>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-medium">{variant.size}</h3>
                        <p className="text-2xl font-bold text-gray-900">
                          £{variant.price.toFixed(2)}
                        </p>
                      </div>
                      <div className="flex gap-3">
                        <Button
                          onClick={() => addToCart(item.id, index)}
                          size="lg"
                          variant="outline"
                        >
                          Add to Cart
                        </Button>
                        <Button
                          onClick={() => {
                            addToCart(item.id, index);
                            navigate('/checkout');
                          }}
                          size="lg"
                        >
                          Buy Now
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default ProductDetail;