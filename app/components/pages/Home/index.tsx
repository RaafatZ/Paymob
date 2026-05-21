"use client"

import styles from "./styles.module.scss"
import Hero from "../../organisms/Hero/Hero";
import Slider from "../../organisms/Slider/Slider";
import Benefit from './../../organisms/Benefit/Benefit';
import Features from "../../organisms/Features/Features";
import FloatIcon from "../../atoms/components/Atoms/FloatButton/FloatIcon";
import PreFooterCta from "../../organisms/PreFooterCtaAtom/PreFooterCta";
import FooterAtom from "../../organisms/FooterAtom/FooterAtom";





const Home = () => {


    return (
        <div className={styles.container}>
            <FloatIcon />
            <Hero />
            <Slider />
            <Benefit />
            <Features />
            <PreFooterCta />
            <FooterAtom />
        </div>
    )
}

export default Home