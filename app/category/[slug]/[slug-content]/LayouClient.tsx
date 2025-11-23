"use client";

import { AuthorInfo } from "@/app/components/single-page-desktop/icon/icons";
import SideBarLeft from "@/app/components/single-page-desktop/SidebarLeft";
import SideBarLeftMobile from "@/app/components/single-page-desktop/SidebarLeftMobile";
import SideBarRight from "@/app/components/single-page-desktop/SidebarRight";
import HTMLTreeBuilder from "@/app/components/single-page-desktop/utils/utils";
import parse from "html-react-parser";
import { JSX, ReactNode } from "react";

type AuthorInfo = {
  avatar: string;
  name: string;
  date: string;
  url?: string;
};

type LayoutClient = {
  content: string;
  title: string;
  authorInfo?: AuthorInfo;
  thumbnail?: string;
  children: ReactNode;
};

function LayoutClient({
  content,
  title,
  authorInfo,
  thumbnail,
  children,
}: LayoutClient) {
  const rawNodes = parse(content) as JSX.Element[];
  const getHTMLTree = new HTMLTreeBuilder(rawNodes).getNodes();

  return (
    <div className="radial_bg">
      <Header thumbnail={thumbnail || ""}>
        <div className="w-[650px] flex flex-col space-y-8 items-center justify-center -mt-10">
          <h1 className="text-center font-extrabold text-white text-[min(6vw,32px)]">
            {title}
          </h1>

          <AuthorInfo
            avatar={
              authorInfo?.avatar ||
              "https://images.unsplash.com/photo-1586351012965-861624544334?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            }
            name={authorInfo?.name || ""}
            date={authorInfo?.date || ""}
          />
        </div>

        <div
          style={{ backgroundImage: `url('${thumbnail}')` }}
          className={`w-[450px] h-[300px] lg:w-[600px] lg:h-[325px] bg-background absolute left-1/2 top-[275px] 
                    lg:top-[250px] -translate-x-1/2 rounded-xl bg-cover bg-center ring-2 ring-neutral-800 z-50`}
        ></div>
      </Header>

      <Main>
        <aside className="px-2.5 hidden xl:block">
          <SideBarLeft sidesData={getHTMLTree} />
        </aside>

        <main>{children}</main>

        {/* Mobile mode */}
        <div className="block xl:hidden absolute inset-0 pointer-events-none -top-20">
          <aside className="sticky self-start top-24 p-2 pointer-events-auto">
            <SideBarLeftMobile sidesData={getHTMLTree} />
          </aside>
        </div>

        <aside className="hidden xl:flex items-start justify-start px-2.5 sticky self-start top-24">
          <SideBarRight />
        </aside>
      </Main>
    </div>
  );
}

function Header({
  children,
  thumbnail,
}: {
  children: ReactNode;
  thumbnail: string;
}) {
  return (
    <header
      style={{ backgroundImage: `url('${thumbnail}')` }}
      className="relative h-[345px] flex items-center justify-center ring-1 bg-cover ring-neutral-800 bg-background"
    >
      {children}
    </header>
  );
}

function Main({ children }: { children: ReactNode }) {
  return (
    <section className="relative container mx-auto mt-[325px] mb-[225px]">
      <div className="w-full grid xl:grid-cols-[350px_auto_350px]">
        {children}
      </div>
    </section>
  );
}

export default LayoutClient;
