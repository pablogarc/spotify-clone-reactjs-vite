import { FiSearch } from "react-icons/fi";
import { GrHomeRounded } from "react-icons/gr";
import { VscLibrary } from "react-icons/vsc";
import { NavLink } from "react-router-dom";

interface SideMenuProps {
  href?: string;
  text: string;
}

const SideMenuItem = ({ href, text }: SideMenuProps) => {
  const linksMap: { [key: string]: JSX.Element } = {
    Home: <GrHomeRounded size={24} />,
    Search: <FiSearch size={24} />,
    Library: <VscLibrary size={24} />,
  };

  return (
    <>
      <li>
        <NavLink
          to={`${href}`}
          end={href === "/"}
          className={({ isActive }) =>
            `flex items-center gap-4 rounded-lg px-5 py-3 font-medium transition duration-300 ${
              isActive ? "bg-white/10 text-white" : "text-zinc-400 hover:bg-white/5 hover:text-zinc-100"
            }`
          }
        >
          {linksMap[text]}
          {text === "Library" ? "Your " + text : text}
        </NavLink>
      </li>
    </>
  );
};

export default SideMenuItem;
