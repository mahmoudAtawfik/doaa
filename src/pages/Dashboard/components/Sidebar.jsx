import {
  LayoutDashboard,
  Users,
  FlaskConical,
  BookOpen,
  Settings,
  CircleHelp,
  Lock,
  Expand,
    Plus,
Sparkles
} from "lucide-react";
import { Link, NavLink } from "react-router-dom";

export default function Sidebar() {
  return (
    <aside className="w-3xs min-h-full  bg-sidebar border-r border-[#49445433] shadow-[0px_8px_10px_-6px_#D0BCFF0D,0px_20px_25px_-5px_#D0BCFF0D] backdrop-blur-[40px] flex flex-col justify-between py-6">

      {/* Header */}
      <div className="h-[919px]">
        <div className="flex flex-col items-center px-6 pb-20 ">
          <div className="flex h-15.5 w-15.5 items-center justify-center rounded-[12px]  gradient-border  ">
<Sparkles className=" w-6 h-6 text-primary"/>        
  </div>

          <h2 className=" text-primary leading-6 text- font-extrabold pt-2">
            Registry
          </h2>

          <p className="text-[12px] leading-[16px] tracking-[.6px] text-[#CBC3D7] text-center opacity-70">
            Ministry of Alchemical Records
          </p>
        </div>

        {/* Menu */}
        <nav className="px-3 ">
          <ul className="space-y-2">

            <li>
<NavLink
  to="/"
  className={({ isActive }) =>
    `w-full  flex items-center gap-4 px-6 py-3 text-[#CBC3D7] text-sm leading-5 tracking-[.28px] font-semibold  not-last: ${
      isActive ? "active text-primary" : ""
    }`
  }
>
  <LayoutDashboard size={18}  className="text-primary"/>
  Dashboard
</NavLink>     
 </li>

            <li>
<Link
  to="#"
  className={
    `hover:bg-slate-800 transition rounded-lg text-[#CBC3D7] text-sm leading-5 tracking-[.28px] font-semibold w-full  flex items-center gap-4 px-6 py-3 `
  }
>
                <Users className="w-5.5 h-4" />
                Wizards
              </Link>
            </li>

            <li>
<Link
  to="#"
  className={
    `hover:bg-slate-800 transition rounded-lg text-[#CBC3D7] text-sm leading-5 tracking-[.28px] font-semibold w-full  flex items-center gap-4 px-6 py-3 `
  }
>
                <FlaskConical className="w-5.5 h-4" />
                Elixirs
              </Link>
            </li>

            <li>
<Link
  to="#"
  className={
    `hover:bg-slate-800 transition rounded-lg text-[#CBC3D7] text-sm leading-5 tracking-[.28px] font-semibold w-full  flex items-center gap-4 px-6 py-3 `
  }
>
                <BookOpen className="w-5.5 h-4" />
                Archives
              </Link>
            </li>

          </ul>
        </nav>
      </div>

      {/* Footer */}
<div className="py-6 px-6"> 
        <button className="w-full cursor-pointer shadow-[0px_4px_6px_-4px_#D0BCFF33,0px_10px_15px_-3px_#D0BCFF33]  leading-5 tracking-[.28px] text-sm rounded-[12px] bg-[#D0BCFF] py-3 px-6 text-black font-medium hover:opacity-90 transition">
<Plus className="w-2 h-2 inline-block mr-2 text-[#3C0091]" />
           New Elixir
        </button>

</div>

        <div className="  px-4 border-t border-[#4944541A]">

          <Link className="w-full flex items-center gap-4 px-6 py-3 rounded-lg text-[#CBC3D7] cursor-pointer leading-5 tracking-[.28px] text-sm hover:bg-slate-800 transition">
            <Settings className="w-5 h-5" />
            Settings
          </Link>

          <Link className="w-full  flex items-center gap-4 px-6 py-3 rounded-lg text-[#CBC3D7] cursor-pointer leading-5 tracking-[.28px ] text-sm hover:bg-slate-800 transition">
            <CircleHelp className="w-5 h-5" />
            Support
          </Link>

        </div>

    </aside>
  );
}