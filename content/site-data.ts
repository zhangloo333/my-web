import type { IconName } from "@/components/common/icons";

export type SocialProfile = {
  key: "github" | "linkedin" | "email";
  name: string;
  href: string;
  display: string;
  icon: IconName;
};

export const siteProfile = {
  name: "Lei Zhang",
  role: "Software Engineer",
  location: "Kirkland, WA",
  blurb:
    "Passionate about creating efficient, scalable web applications with modern technologies. Based in Kirkland, WA.",
};

export const socialProfiles: SocialProfile[] = [
  {
    key: "github",
    name: "GitHub",
    href: "https://github.com/zhangloo333",
    display: "github.com/zhangloo333",
    icon: "github",
  },
  {
    key: "linkedin",
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/leizhang6/",
    display: "linkedin.com/in/leizhang6",
    icon: "linkedin",
  },
  {
    key: "email",
    name: "Email",
    href: "mailto:zhanglee666@gmail.com",
    display: "zhanglee666@gmail.com",
    icon: "email",
  },
  {
    key: "email",
    name: "Email (Personal)",
    href: "mailto:zhangloo333@gmail.com",
    display: "zhangloo333@gmail.com",
    icon: "email",
  },
];

const profileByKey = (key: SocialProfile["key"]) => {
  const profile = socialProfiles.find((item) => item.key === key);
  if (!profile) {
    throw new Error(`Missing social profile: ${key}`);
  }
  return profile;
};

export const emailProfiles = socialProfiles.filter(({ key }) => key === "email");

export const socialLinks = socialProfiles
  .filter(
    (profile) =>
      profile.key !== "email" || profile === emailProfiles[0],
  )
  .map(({ key, name, href, icon }) => ({
    key,
    name,
    href,
    icon,
  }));

export type ContactItem = {
  key: string;
  title: string;
  description: string;
  href: string | null;
  icon: IconName;
};

export const contactItems: ContactItem[] = [
  ...(["email", "linkedin", "github"] as const).map((key) => {
    const profile = profileByKey(key);
    return {
      key: profile.key,
      title: profile.name,
      description: profile.display,
      href: profile.href as string | null,
      icon: profile.icon,
    };
  }),
  {
    key: "location",
    title: "Location",
    description: siteProfile.location,
    href: null,
    icon: "location" as IconName,
  },
];

export const footerLinks = [
  {
    title: "Navigation",
    links: [
      { name: "Home", href: "/" },
      { name: "Projects", href: "/projects" },
      // { name: "Experience", href: "/experience" },
      { name: "About", href: "/about" },
    ],
  },
  {
    title: "Resources",
    links: [
      { name: "Resume", href: "/resume" },
      { name: "Contact", href: "/contact" },
      { name: "Skills", href: "/skills" },
    ],
  },
];
