export type Navigation = { logo: string; avatar: string; links: { href: string; label: string }[] };

export const navigation: Record<"developer" | "designer" | "product-manager", Navigation> = {
  "developer": {
    "logo": "/assets/86c3fcd5f1.png",
    "avatar": "/avatars/developer.jpg",
    "links": [
      {
        "href": "#home",
        "label": "Home"
      },
      {
        "href": "#featured-projects",
        "label": "Projects"
      },
      {
        "href": "#experience",
        "label": "Experience"
      },
      {
        "href": "#achievements",
        "label": "Achievements"
      },
      {
        "href": "#certifications",
        "label": "Certifications"
      },
      {
        "href": "#contact",
        "label": "Contact"
      }
    ]
  },
  "designer": {
    "logo": "/assets/86c3fcd5f1.png",
    "avatar": "/avatars/designer.jpg",
    "links": [
      {
        "href": "#home",
        "label": "Home"
      },
      {
        "href": "#selected-work",
        "label": "Selected Work"
      },
      {
        "href": "#experience",
        "label": "Experience"
      },
      {
        "href": "#design-skills",
        "label": "Design Skills"
      },
      {
        "href": "#contact",
        "label": "Contact"
      }
    ]
  },
  "product-manager": {
    "logo": "/assets/86c3fcd5f1.png",
    "avatar": "/avatars/product-manager.jpg",
    "links": [
      {
        "href": "#home",
        "label": "Home"
      },
      {
        "href": "#products",
        "label": "Products"
      },
      {
        "href": "#case-studies",
        "label": "Case Studies"
      },
      {
        "href": "#toolkit",
        "label": "Toolkit"
      },
      {
        "href": "#experience",
        "label": "Experience"
      },
      {
        "href": "#achievements",
        "label": "Achievements"
      },
      {
        "href": "#contact",
        "label": "Contact"
      }
    ]
  }
};
