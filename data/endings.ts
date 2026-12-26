import type { TheEndProps } from "@/components/TheEnd";

export const endings: Record<"developer" | "designer" | "product-manager", TheEndProps> = {
  "developer": {
    "title": "THE END",
    "prompt": "Want to explore another side of me?",
    "links": [
      {
        "href": "/designer/",
        "icon": "auto_awesome",
        "label": "Designer"
      },
      {
        "href": "/product-manager/",
        "icon": "hub",
        "label": "Product Manager"
      },
      {
        "href": "/about/",
        "icon": "person",
        "label": "About Me"
      }
    ]
  },
  "designer": {
    "title": "THE END",
    "prompt": "Want to explore another side of me?",
    "links": [
      {
        "href": "/developer/",
        "icon": "terminal",
        "label": "Developer"
      },
      {
        "href": "/product-manager/",
        "icon": "hub",
        "label": "Product Manager"
      },
      {
        "href": "/about/",
        "icon": "person",
        "label": "About Me"
      }
    ]
  },
  "product-manager": {
    "title": "THE END",
    "prompt": "Want to explore another side of me?",
    "links": [
      {
        "href": "/developer/",
        "icon": "code",
        "label": "Developer"
      },
      {
        "href": "/designer/",
        "icon": "auto_awesome",
        "label": "Designer"
      },
      {
        "href": "/about/",
        "icon": "person",
        "label": "About Me"
      }
    ]
  }
};
