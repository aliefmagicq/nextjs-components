"use client";

import { ChevronDownIcon, ChevronRightIcon } from "@heroicons/react/16/solid";
import { useState } from "react";

type Sides = {
  id_string: string;
  type: string;
  data: string;
  child: Sides[];
};

function SideBarLeft({ sidesData }: { sidesData: Sides[] }) {
  return (
    <div className="ring-1 sticky self-start top-24 ring-neutral-800 px-2 py-6 rounded-lg backdrop-blur-2xl">
      {/* outer list */}
      <ul className="flex flex-col items-start justify-center">
        {sidesData.map((side, i) => (
          <SideBarTree side={side} key={i} />
        ))}
      </ul>
    </div>
  );
}

function SideBarTree({ side }: { side: Sides }) {
  const [isOpen, setIsOpen] = useState(true);
  const createSectionId = side.data.split(" ").join("_");

  return (
    <li
      className={`flex flex-col items-start gap-2 ${
        side.child?.length === 0 ? "ml-4" : ""
      }`}
    >
      <span className="flex items-start justify-start gap-1">
        {/**
         * Chevron & OnClick
         */}
        <button onClick={() => setIsOpen((old) => !old)}>
          {isOpen ? (
            side.child.length > 0 && (
              <ChevronDownIcon className="text-neutral-500 w-4" />
            )
          ) : side.child.length < 1 ? null : (
            <ChevronRightIcon className="text-neutral-500 w-4" />
          )}
        </button>

        {/**
         * Icon
         */}
        <span className="text-sm">
          {/* {i + 1}.  */}
          {/* <FolderIcon className="w-5 text-neutral-400" /> */}
        </span>

        {/**
         * Title
         */}
        <p className="text-sm">
          <a href={`#${createSectionId}`}>{side.data}</a>
        </p>
      </span>

      {isOpen && (
        <ul className={`ml-4 flex flex-col items-start justify-center`}>
          {side.child?.map((side, i) => (
            <SideBarTree side={side} key={i} />
          ))}
        </ul>
      )}
    </li>
  );
}

export default SideBarLeft;
