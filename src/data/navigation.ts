export const servicesDirectoryPath = "/services/";

export const navigation = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about/" },
  { label: "Services", href: servicesDirectoryPath },
  { label: "Portfolio", href: "/portfolio/" },
  { label: "Blog", href: "/blog/" },
  { label: "Pricing", href: "/pricing/" },
  { label: "Careers", href: "/careers/" },
  { label: "Contact", href: "/contact/" },
] as const;

export const serviceRegions = ["Bengaluru", "Karnataka"] as const;
export const serviceArea = [...serviceRegions, "India"].join(", ");
