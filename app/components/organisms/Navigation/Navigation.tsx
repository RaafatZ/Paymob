"use client"
import { useEffect, useState } from "react";
import Nav from '../../molecules/Nav/Nav';
import NavMob from '../../molecules/NavMob/NavMob';
import styles from './Navigation.module.scss'
export const useIsMobile = (breakpoint: number = 768) => {
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const checkSize = () => setIsMobile(window.innerWidth < breakpoint);

        checkSize();
        window.addEventListener("resize", checkSize);

        return () => window.removeEventListener("resize", checkSize);
    }, [breakpoint]);

    return isMobile;
};


export default function Navigation() {
    const isMobile = useIsMobile();

    return (<div className={styles.container}>
        <div className={styles.announcement}>
            <p>New products for ecommerce available,  </p>
            <a href="">Explore Now </a>
        </div>
        {!isMobile ? <Nav /> : <NavMob />}
    </div>
    )
}
