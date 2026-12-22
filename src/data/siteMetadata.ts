import { getHome } from "@/lib/home";
import socialCard from "../../public/_static/eric-zhong-og.png";

export const siteMetadata = {
  title: "Eric Zhong",
  author: "Eric Zhong",
  siteUrl: "https://erictzhong.com",
  socialBanner: {
    url: socialCard.src,
    width: socialCard.width,
    height: socialCard.height,
    alt: "Eric Zhong — chip design and low-level systems",
  },
  description: getHome().description,
};
