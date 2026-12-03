import React from "react";
import { SitePage } from "@/components/site/SitePage";
import { HomeHero } from "@/components/site/home/HomeHero";
import { HomeServices } from "@/components/site/home/HomeServices";
import { HomeApproach } from "@/components/site/home/HomeApproach";
import { HomeNumbers } from "@/components/site/home/HomeNumbers";
import { HomeTestimonials } from "@/components/site/home/HomeTestimonials";
import { HomeWork } from "@/components/site/home/HomeWork";
import { HomeStack } from "@/components/site/home/HomeStack";
import { HomeSectors } from "@/components/site/home/HomeSectors";
import { HomeFaq } from "@/components/site/home/HomeFaq";
import { HomeTalk } from "@/components/site/home/HomeTalk";

/**
 * Home in the new site design. Bands alternate blue / paper / ink so each
 * section reads as its own moment: opening → what we build → how → numbers →
 * client words → work → stack → sectors → questions → contact.
 */
export default function HomeContent() {
  return (
    <SitePage id="site-home">
        <HomeHero />
        <HomeServices />
        <HomeApproach />
        <HomeNumbers />
        <HomeTestimonials />
        <HomeWork />
        <HomeStack />
        <HomeSectors />
        <HomeFaq />
        <HomeTalk />
    </SitePage>
  );
}
