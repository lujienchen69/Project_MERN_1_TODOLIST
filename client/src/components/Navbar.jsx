//imports NavLink from React Router
import { NavLink } from "react-router-dom";

//defines a react component called Navbar
export default function Navbar() {
  return (
    <div>
      {/* nav is html element for navigation bars, className uses TailwindCSS */}
      <nav className="flex justify-between items-center mb-6">
        {/* NavLink is a link that can be clicked and / */}
        <NavLink to="https://google.com">
          Google, because why not
        </NavLink>

        <NavLink className="inline-flex items-center justify-center whitespace-nowrap text-md font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 border border-input bg-background hover:bg-slate-100 h-9 rounded-md px-3" to="/create">
          Create Task
        </NavLink>
      </nav>
    </div>
  );
}
