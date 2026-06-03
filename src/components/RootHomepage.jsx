import { Outlet } from "react-router";
import Header from "./Header";

export default function RootHomepage() {

  return (
    <>
    <Header/>
    <Outlet/>
    </>
  )
}
