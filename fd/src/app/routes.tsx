import { createBrowserRouter } from "react-router";
import { Root } from "./components/Root";
import { Home } from "./components/Home";
import { Login } from "./components/Login";
import { Register } from "./components/Register";
import { Menu } from "./components/Menu";
import { Cart } from "./components/Cart";
import { Orders } from "./components/Orders";
import { Restaurants } from "./components/Restaurants";
import { Reviews } from "./components/Reviews";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: Home },
      { path: "login", Component: Login },
      { path: "register", Component: Register },
      { path: "menu", Component: Menu },
      { path: "cart", Component: Cart },
      { path: "orders", Component: Orders },
      { path: "restaurants", Component: Restaurants },
      { path: "reviews", Component: Reviews },
    ],
  },
]);
