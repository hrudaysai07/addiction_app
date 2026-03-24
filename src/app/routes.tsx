import { createBrowserRouter, Navigate } from "react-router";
import { Root } from "./components/Root";
import { Home } from "./components/Home";
import { Levels } from "./components/Levels";
import { Hobbies } from "./components/Hobbies";
import { Diary } from "./components/Diary";
import { Resources } from "./components/Resources";
import { Library } from "./components/Library";
import { Profile } from "./components/Profile";
import { Login } from "./components/Login";
import { Signup } from "./components/Signup";

export const router = createBrowserRouter([
  {
    path: "/login",
    Component: Login,
  },
  {
    path: "/signup",
    Component: Signup,
  },
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: Home },
      { path: "levels", Component: Levels },
      { path: "hobbies", Component: Hobbies },
      { path: "diary", Component: Diary },
      { path: "resources", Component: Resources },
      { path: "library", Component: Library },
      { path: "profile", Component: Profile },
    ],
  },
]);
