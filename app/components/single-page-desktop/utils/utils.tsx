import { JSX } from "react";
import parse, { attributesToProps, Element } from "html-react-parser";
import Image from "next/image";

export type Node = {
  type: string;
  data: string;
  child: Node[];
  id_string: string;
};

type BuildNodesTree = {
  type: string;
  data: string;
};

/**
 * CLASS HTML TREE BUILDER
 * class yang dipanggil untuk convert raw html element ke struktur data fiber tree
 */
export default class HTMLTreeBuilder {
  private ELEMENT: string[] = ["h1", "h2", "h3", "h4", "h5"];
  private rawNodes: BuildNodesTree[] = [];
  private nodes: Node[] = [];

  constructor(rawNodes: JSX.Element[]) {
    this.rawNodes = this.buildRawNodesFromHeadings(rawNodes);
    this.nodes = this.buildNodesTree(this.rawNodes);
  }

  /**
   * function yang dipanggil untuk convert node yang sudah matang
   * ke dalam bentuk fiber tree
   *
   * @param arr
   * @returns arr
   */
  public buildNodesTree(arr: BuildNodesTree[]) {
    const root = [];
    const stack = [];

    for (const tag of arr) {
      const level = parseInt(tag.type[1]);

      /** pilih index ke 1 aja biar enteng performa */
      const randomIds = crypto.randomUUID().split("-").at(1) as string;
      const node: Node = {
        type: tag.type,
        data: tag.data,
        child: [],
        id_string: randomIds,
      };

      /** klo heading 1 */
      if (level === 1) {
        root.push(node);
        stack.length = 0;
        stack.push(node);
        continue;
      }

      while (stack.length > 0) {
        const top = stack[stack.length - 1];
        const topLevel = parseInt(top.type[1]);

        if (topLevel < level) {
          top.child.push(node);
          stack.push(node);
          break;
        }
        stack.pop();
      }
    }
    return root;
  }

  /**
   * function yang dipanggil untuk convert rawNodes dari hasil parser html ke reactNode,
   * untuk diambil type dan data content dari headings
   *
   * @param rawNodes
   * @returns arr
   */
  public buildRawNodesFromHeadings(rawNodes: JSX.Element[]) {
    const nodes = rawNodes
      .filter((c) => this.ELEMENT.includes(c.type))
      .map((c) => ({
        type: c.type,
        data: c.props.children.replace(/^\s+|\s+$/g, ""),
      }));

    return nodes;
  }

  public getNodes() {
    return this.nodes;
  }
}

/**
 * function yang dipanggil untuk parse raw html yang besar ke reactnodes
 *
 * @param content
 * @returns
 */
export function parseHTMLContent(content: string) {
  const parsedContent = parse(content, {
    replace(domNode) {
      if (domNode instanceof Element) {
        /**
         * change heading masih kasaran
         */
        switch (domNode.name) {
          case "h1": {
            const children = domNode.children.filter((d) => d.type === "text");
            const text = children.at(0)?.data;
            const sectionId = text?.split(" ").join("_");
            return <h1 id={`${sectionId}`}>{text}</h1>;
          }

          case "h2": {
            const children = domNode.children.filter((d) => d.type === "text");
            const text = children.at(0)?.data;
            const sectionId = text?.split(" ").join("_");
            return <h2 id={`${sectionId}`}>{text}</h2>;
          }

          case "h3": {
            const children = domNode.children.filter((d) => d.type === "text");
            const text = children.at(0)?.data;
            const sectionId = text?.split(" ").join("_");
            return <h3 id={`${sectionId}`}>{text}</h3>;
          }

          case "h4": {
            const children = domNode.children.filter((d) => d.type === "text");
            const text = children.at(0)?.data;
            const sectionId = text?.split(" ").join("_");
            return <h4 id={`${sectionId}`}>{text}</h4>;
          }

          case "h5": {
            const children = domNode.children.filter((d) => d.type === "text");
            const text = children.at(0)?.data;
            const sectionId = text?.split(" ").join("_");
            return <h5 id={`${sectionId}`}>{text}</h5>;
          }
        }

        /**
         * cvt img ke <Image/> via Next/Image
         */
        if (domNode.name === "img") {
          const props = attributesToProps(domNode.attribs);
          const src = props.src;
          const alt = props.alt || "";

          return (
            <div className="my-6">
              <div className="relative mx-auto w-full lg:w-[520px] aspect-3/2">
                <Image
                  src={src as string}
                  alt={alt as string}
                  fill
                  className="object-cover rounded-lg shadow-md"
                  sizes="(max-width: 768px) 100vw,
                   (max-width: 1200px) 80vw,
                   50vw"
                />
              </div>
            </div>
          );
        }
      }
    },
  });

  // console.log({ parsedContent });
  return { content: parsedContent };
}

/**
 * contoh nodes untuk function buildTree
 */
export const exampleNodes = [
  {
    type: "h1",
    data: "lorem for a h1",
  },

  {
    type: "h2",
    data: "lorem for a h2",
  },

  {
    type: "h3",
    data: "lorem for a h2",
  },

  {
    type: "h4",
    data: "lorem for a h2",
  },

  {
    type: "h1",
    data: "lorem for a h1",
  },

  {
    type: "h2",
    data: "lorem for a h1",
  },
];
