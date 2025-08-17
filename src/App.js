import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Route, Routes, Link } from "react-router-dom";
import { FaShoppingCart } from "react-icons/fa";
import ProductList from "./ProductList";
import CartPage from "./CartPage";
import logoImage from "./images/logo.png";
import phoneImage from "./images/phone.jpg";
import laptopImage from "./images/laptop1.png";
import ipadImage from "./images/tab.png";
import tabletImage from "./images/tablet.jpg";
import WatchImage from "./images/Watch.jpg";
import mouseImage from "./images/mouse.png";
import pressuremachineImage from "./images/pressuremachine.jpg";
import FanImage from "./images/Fan.jpg";
import FridgeImage from "./images/Fridge.jpg";
import HeadphoneImage from "./images/Headphone.jpg";
import ColorPrinterImage from "./images/ColorPrinter.jpg";
import BarcodeReaderImage from "./images/BarcodeReader.jpg";
import ChargercordImage from "./images/Charger+cord.jpg";
import PowerBankImage from "./images/PowerBank.jpg";
import RadioImage from "./images/Radio.jpg";
import GenImage from "./images/Gen.jpg";
import HomeTheaterImage from "./images/HomeTheater.jpg";
import NatdpCalculatorImage from "./images/NatdpCalculator.jpg";
import ProjectorImage from "./images/Projector.jpg";
import SocketImage from "./images/Socket.jpg";
import ToasterImage from "./images/Toaster.jpg";
import BlenderImage from "./images/Blender.jpg";
import OvenImage from "./images/Oven.jpg";
import cameraImage from "./images/camera.jpg";
import EarPhoneImage from "./images/Earphone.jpg";
import GameConsleImage from "./images/GameConsole.jpg";
import IronImage from "./images/Iron.jpg";
import KettleImage from "./images/Kettle.jpg";
import MicrowaveImage from "./images/Microwave.jpg";
import MixerImage from "./images/Mixer.jpg";
import RefrigeratorImage from "./images/Refrigerator.jpg";
import TabletsImage from "./images/Tablets.png";
import wearableWAPImage from "./images/wearableWAP.jpg";
import WifiRouterImage from "./images/WifiRouter.jpg";
import ElectricIronImage from "./images/ElectricIron.jpg";
import CarImage from "./images/Car.jpg";
import DroneImage from "./images/Drone.jpg";
import WristWatchImage from "./images/Wrist Watch.jpg";

const App = () => {
  const [cartItems, setCartItems] = useState([]);
  const [products, setProducts] = useState([
    { id: "1", name: "Phone", price: 90500, image: phoneImage, quantity: 10 },
    { id: "2", name: "Laptop", price: 605000, image: laptopImage, quantity: 5 },
    { id: "3", name: "iPad", price: 99600, image: ipadImage, quantity: 8 },
    { id: "4", name: "Oven", price: 49350, image: OvenImage, quantity: 15 },
    { id: "5", name: "Camera", price: 57000, image: cameraImage, quantity: 49 },
    { id: "6", name: "Tablet", price: 95000, image: tabletImage, quantity: 7 },
    { id: "7", name: "Power Bank", price: 45000, image: PowerBankImage, quantity: 59 },
    { id: "8", name: "Wrist watch", price: 45000, image: WatchImage, quantity: 15 },
    { id: "9", name: "Mouse", price: 1400, image: mouseImage, quantity: 25 },
    { id: "10", name: "Washer", price: 50000000, image: pressuremachineImage, quantity: 22 },
    { id: "11", name: "Headphone", price: 19400, image: HeadphoneImage, quantity: 25 },
    { id: "12", name: "Color Printer", price: 52775, image: ColorPrinterImage, quantity: 43 },
    { id: "13", name: "Drone", price: 57500, image: DroneImage, quantity: 510 },
    { id: "14", name: "Toy Car", price: 7000, image: CarImage, quantity: 49 },
    { id: "15", name: "Bar Reader", price: 29400, image: BarcodeReaderImage, quantity: 25 },
    { id: "16", name: "Charger/Cord", price: 22775, image: ChargercordImage, quantity: 43 },
    { id: "17", name: "Electric Iron", price: 19775, image: ElectricIronImage, quantity: 44 },
    { id: "18", name: "Fan", price: 22500, image: FanImage, quantity: 419 },
    { id: "19", name: "Fridge", price: 422775, image: FridgeImage, quantity: 94 },
    { id: "20", name: "GameConsole", price: 321775, image: GameConsleImage, quantity: 54 },
    { id: "21", name: "Iron", price: 142775, image: IronImage, quantity: 64 },
    { id: "22", name: "Kettle", price: 27175, image: KettleImage, quantity: 49 },
    { id: "23", name: "Microwave", price: 422775, image: MicrowaveImage, quantity: 36 },
    { id: "24", name: "Mixer", price: 122795, image: MixerImage, quantity: 163 },
    { id: "25", name: "Refrigerator", price: 922775, image: RefrigeratorImage, quantity: 62 },
    { id: "26", name: "Wearable WAP", price: 292772, image: wearableWAPImage, quantity: 44 },
    { id: "27", name: "WiFi Router", price: 69788, image: WifiRouterImage, quantity: 16 },
    { id: "28", name: "Wrist-Watch", price: 122775, image: WristWatchImage, quantity: 72 },
    { id: "29", name: "Generator", price: 122775, image: GenImage, quantity: 63 },
    { id: "30", name: "Radio", price: 32775, image: RadioImage, quantity: 663 },
    { id: "31", name: "Blender", price: 25000, image: BlenderImage, quantity: 14 },
    { id: "32", name: "Tablets", price: 259000, image: TabletsImage, quantity: 914 },
    { id: "33", name: "Home Theater", price: 242775, image: HomeTheaterImage, quantity: 643 },
    { id: "34", name: "ND Calculator", price: 20770, image: NatdpCalculatorImage, quantity: 27 },
    { id: "35", name: "Projector", price: 422775, image: ProjectorImage, quantity: 63 },
    { id: "36", name: "EarPhone", price: 22775, image: EarPhoneImage, quantity: 59 },
    { id: "37", name: "Socket", price: 9275, image: SocketImage, quantity: 163 },
    { id: "38", name: "Toaster", price: 14775, image: ToasterImage, quantity: 63 },
  ]);

  const [popupVisible, setPopupVisible] = useState(false);
  const [query, setQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // Filter products based on search query
  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(query.toLowerCase())
  );

  // Calculate pagination for filtered products
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredProducts.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);

  // Reset to page 1 when search query changes
  useEffect(() => {
    setCurrentPage(1);
  }, [query]);

  // Sort products on initial mount
  useEffect(() => {
    setProducts((prevProducts) =>
      [...prevProducts].sort((a, b) => a.name.localeCompare(b.name))
    );
  }, []);

  // Handle page change
  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  const handlePrev = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };

  const handleNext = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
  };

  const addToCart = (product) => {
    setPopupVisible(true);
    setTimeout(() => setPopupVisible(false), 1800); // Hide popup after 2 seconds

    const updatedProducts = products.map((item) =>
      item.name === product.name && item.quantity > 0
        ? { ...item, quantity: item.quantity - 1 }
        : item
    );
    setProducts(updatedProducts);

    const existingProduct = cartItems.find((item) => item.name === product.name);
    if (existingProduct) {
      setCartItems(
        cartItems.map((item) =>
          item.name === product.name
            ? { ...item, quantity: (item.quantity || 0) + 1 }
            : item
        )
      );
    } else {
      setCartItems([...cartItems, { ...product, quantity: 1 }]);
    }
  };

  const removeFromCart = (product) => {
    const existingProduct = cartItems.find((item) => item.name === product.name);
    if (existingProduct.quantity === 1) {
      setCartItems(cartItems.filter((item) => item.name !== product.name));
    } else {
      setCartItems(
        cartItems.map((item) =>
          item.name === product.name
            ? { ...item, quantity: (item.quantity || 1) - 1 }
            : item
        )
      );
    }
    setProducts(
      products.map((item) =>
        item.name === product.name ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  };

  return (
    <Router>
      <div className="app">
        <div className="Header-Title">
          <img src={logoImage} alt="Logo" className="logo" />
          <h1>Shopping Room</h1>
        </div>
        <div className="header">
          <input
            className="search-bar"
            type="text"
            placeholder="Search Product"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <nav >
            <Link to="/">
              <button className="nav-button">Products</button>
            </Link>
            <Link to="/cart">
              <button className="cart-button">
                <FaShoppingCart /> Cart{" "}
                <span className="count">{cartItems.length}</span>
              </button>
            </Link>
          </nav>
        </div>

        {popupVisible && <div className="popup">Added to cart successfully!</div>}

        <Routes>
          <Route
            path="/"
            element={
              <>
                <ProductList products={currentItems} addToCart={addToCart} query={query} />
                <div className="pagination">
                  <button onClick={handlePrev} disabled={currentPage === 1}>
                    Previous
                  </button>
                  {Array.from({ length: totalPages }, (_, index) => index + 1).map((page) => (
                    <button
                      key={page}
                      onClick={() => handlePageChange(page)}
                      className={currentPage === page ? "active" : ""}
                    >
                      {page}
                    </button>
                  ))}
                  <button onClick={handleNext} disabled={currentPage === totalPages}>
                    Next
                  </button>
                </div>
              </>
            }
          />
          <Route
            path="/cart"
            element={<CartPage cartItems={cartItems} removeFromCart={removeFromCart} />}
          />
        </Routes>

        <footer className="footer">
          © 2025 Shopping Room. All rights reserved.
        </footer>
      </div>
    </Router>
  );
};

export default App;