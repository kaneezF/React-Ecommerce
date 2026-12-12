import "./Header.css";
import { NavLink, useNavigate } from "react-router-dom";
import { IoCartOutline } from "react-icons/io5";
import { IoSearchOutline } from "react-icons/io5";
import { GiHamburgerMenu } from "react-icons/gi";
import { IoCloseSharp } from "react-icons/io5";
import { useState, useEffect, useContext } from "react";
import products from "../data/products";
import { CartContext } from "../context/CartContextProvider";

export default function Header() {
  const navigate = useNavigate();

  // statefor hamburger menu
  const [isMenuOpen, setisMenuOpen] = useState(false);
  const handleMenuClick = () => {
    setisMenuOpen((prev) => !prev);
  };

  // state for search box
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const handleSearchClick = () => {
    setIsSearchOpen((prev) => !prev);
  };

  // state for srach inp
  const [searchTerm, setSearchTerm] = useState("");
  const filteredProducts = products.filter((prod) => {
    return (
      prod.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      prod.category.toLowerCase().includes(searchTerm.toLowerCase())
    );
  });

  useEffect(() => {
    console.log("Menu open:", isMenuOpen);
  }, [isMenuOpen]);

  const { cart } = useContext(CartContext);

  // const isLightPage = location.pathname.includes("/product");
  return (
    <>
      <div className="navbar">
        <section className={"left"}>
          <ul className="nav-items">
            <li>
              <NavLink to={"/"}>Home</NavLink>
            </li>
            <li>
              <NavLink>About us</NavLink>
            </li>
            <li>
              <NavLink to={"shop"}>Shop</NavLink>
            </li>
            <li>
              <NavLink>Contact us</NavLink>
            </li>
          </ul>
        </section>
        <section className="centre">
          <img src="/images/logo-01.svg" alt="" />
        </section>
        <section className="right">
          <button className="icons">
            <NavLink to={"cart"}>
              <IoCartOutline size={40} />
            </NavLink>
            <span className="cartCount">{cart.length}</span>{" "}
            {/*show cart count */}
          </button>
          <button className="icons" onClick={handleSearchClick}>
            <IoSearchOutline size={30} />
          </button>
        </section>

        {/* Search bar */}
        <div className={`search-box ${isSearchOpen ? "open" : "closed"}`}>
          <input
            type="text"
            placeholder="Search products"
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
            }}
          ></input>

          {searchTerm && (
            <div className="search-results">
              {filteredProducts.length > 0 ? (
                filteredProducts.map((prod) => {
                  return (
                    <div className="search-results-item">
                      <img
                        src={`/images/${prod.images.black}`}
                        alt={prod.name}
                      ></img>
                      <p
                        onClick={() => {
                          navigate(
                            `/shop?productId=${prod.id}#selected-product`,
                          );
                          setSearchTerm("");
                          setIsSearchOpen(false);
                        }}
                      >
                        {prod.name}
                      </p>
                    </div>
                  );
                })
              ) : (
                <p className="no-product">No products found!</p>
              )}
            </div>
          )}
        </div>

        <section className="hamburger">
          {isMenuOpen ? (
            <button onClick={handleMenuClick}>
              <IoCloseSharp size={30} />
            </button>
          ) : (
            <button onClick={handleMenuClick}>
              {" "}
              <GiHamburgerMenu size={30} />
            </button>
          )}
        </section>

        <div className={`mobile-menu ${isMenuOpen ? "open" : "closed"}`}>
          <div className="mobile-nav-items">
            <ul className="nav-items">
              <li>
                <NavLink
                  to={"/"}
                  onClick={() => {
                    setisMenuOpen(false);
                  }}
                >
                  Home
                </NavLink>
              </li>
              <li>
                <NavLink>About us</NavLink>
              </li>
              <li>
                <NavLink
                  to={"/shop"}
                  onClick={() => {
                    setisMenuOpen(false);
                  }}
                >
                  Shop
                </NavLink>
              </li>
              <li>
                <NavLink>Contact us</NavLink>
              </li>
            </ul>

            <section className="mobile-right">
              <button className="mobile-icons">
                <NavLink
                  to={"cart"}
                  onClick={() => {
                    setisMenuOpen(false);
                  }}
                >
                  <IoCartOutline size={30} />
                </NavLink>
                <span className="cartCount">{cart.length}</span>{" "}
                {/*show cart count */}
              </button>
              <button className="icons" onClick={handleSearchClick}>
                <IoSearchOutline size={30} />
              </button>
            </section>
          </div>
        </div>
      </div>
    </>
  );
}
