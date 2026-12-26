import {
  GitHubIcon,
  InstagramIcon,
  LinkedInIcon,
  MailIcon,
  XIcon,
} from "../components/icons";

const email = {
  label: "Email Eric",
  href: "mailto:eric@erictzhong.com",
  icon: MailIcon,
  target: "_self",
};
const linkedin = {
  label: "Follow on LinkedIn",
  href: "https://linkedin.com/in/erictzhong",
  icon: LinkedInIcon,
};
const x = {
  label: "Follow on X",
  href: "https://x.com/etzhong",
  icon: XIcon,
};
const github = {
  label: "Follow on GitHub",
  href: "https://github.com/etzhong",
  icon: GitHubIcon,
};
const instagram = {
  label: "Follow on Instagram",
  href: "https://www.instagram.com/etzhong_",
  icon: InstagramIcon,
};

export const CONTACTS = [email, linkedin, github];
export const SOCIALS = [email, linkedin, x, github, instagram];
