
import { createBrowserRouter } from "react-router";
import RootHomepage from "../components/RootHomepage";
import Homepage from "../pages/Homepage";
import Create from "../pages/Create";
import Users from "../pages/Users";

export const router = createBrowserRouter([
{
    path: "/",
    element: <RootHomepage/> ,
    children: [
      {
        index: true,
        element: <Homepage/>,
      },
    //   {
    //     path:"/users/:userId/notes",
    //     element: <Users/>
    //   },
    ],
  },

{path:"/create", element: <Create/>},
// {
//         index: "/",
//         element: <EditPage/>
//       },









])


