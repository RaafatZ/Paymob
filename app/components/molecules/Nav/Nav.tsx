'use client'
import Image from "next/image";
import logo from "@/assets/images/Group.png";
import styles from './Nav.module.scss';
import CTAs from "../../atoms/components/Atoms/CTAsAtom/CTAs";
import { NavLink } from '../../atoms/components/Atoms/NavLinkAtom/NavLink';


const Nav = () => {

    return (
        <div className={styles.container}>
            <Image src={logo.src} alt="logo" width={148} height={32} />
            <ul>
                <NavLink />
            </ul>
            <CTAs />
        </div>
    )
}

export default Nav