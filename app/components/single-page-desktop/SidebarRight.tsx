import { FacebookIcon, LinkedInIcon, RedditIcon, XIcon } from "./icon/icons";

function SideBarRight() {
  return (
    <ul className="flex flex-col items-center justify-center p-2 ring-1 ring-neutral-800 shadow rounded">
      <li className="h-[50px] w-[50px]">
        <XIcon />
      </li>
      <li className="h-[50px] w-[50px]">
        <FacebookIcon />
      </li>
      <li className="h-[50px] w-[50px]">
        <RedditIcon />
      </li>
      <li className="h-[50px] w-[50px]">
        <LinkedInIcon />
      </li>
    </ul>
  );
}

export default SideBarRight;
