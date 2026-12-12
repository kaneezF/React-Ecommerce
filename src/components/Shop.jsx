import products from "../data/products";
import Banner from "./Banner";
import ProductCard from "./ProductCard";
import { useParams, useSearchParams } from "react-router-dom";
import { useEffect } from "react";

export default function Shop() {

  const [searchParams, setSearchParams] = useSearchParams();
  const productId = searchParams.get("productId"); // get id query param
  const selectedProduct  = products.find((p) => p.id === Number(productId)); // find the product in products array
  // ProductCard expects an array of products But .find() gives us just one product object so convert it inot array of obj
    // if selectedprod exists 
  const prodToDisplay = selectedProduct ? [selectedProduct] : products;

  useEffect(() => {
    if(productId){
      document.getElementById("selected-product")?.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    }
  }, [productId])


  return (
    <>
      <Banner style={{ backgroundImage: `url(/images/shop-banner.jpg)` }}
        maintitle="Shop Your Favorite Styles Today!"
        showPreTitle={false}
        showPostTitle={false}
        showButton={false}
      />
      <div id="selected-product">
        <ProductCard prodToDisplay={prodToDisplay}/>
      </div>
    </>
  );
}
