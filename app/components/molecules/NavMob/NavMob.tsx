
'use client'
import Image from "next/image";
import logo from "@/assets/images/Group.png";
import styles from './NavMob.module.scss';
import { NavLinkMob } from "@/app/components/atoms/components/Atoms/NavLinkMobAtom/NavLinkMob";
export default function NavMob() {
    return (
        <div className={styles.container}>
            <Image src={logo.src} alt="logo" width={148} height={32} />
            <NavLinkMob />
        </div>
    )
}
