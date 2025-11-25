
// 1.Import component
import { Outlet } from "react-router-dom";
import Navbar from "./components/Navbar";


// 2.Define the main App component
const App = () => {
  return (
    // Main container div with Tailwind CSS classes
    // w-full => full width, p-6 => padding around the content
    <div className="w-full p-6">

      {/* Navbar component always visible at the top */}
      <Navbar />

      {/* Outlet is where the matched child route component will render */}
      <Outlet />

    </div>
  );
};

// 3.Export the App component as the default export
export default App;

