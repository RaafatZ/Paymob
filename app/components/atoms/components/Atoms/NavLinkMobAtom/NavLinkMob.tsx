"use client";

import { useState } from "react";
import styles from "./NavLinksMob.module.scss";
import Image from "next/image";
import { Drawer } from "antd";
import logo from "@/assets/images/Group.png";
import iconOpen from "@/assets/icons/IconMenu.svg";
import iconClose from "@/assets/icons/close.svg";
import { navData } from "../NavLinkAtom/navData";
import SquarePlus from "@/assets/icons/SquarePlus.svg";
import Squareminus from "@/assets/icons/SquareMinus.svg";
import arrow from '@/assets/icons/right-arrow-next-svgrepo-com.svg'
import { FlipButton } from "../ButtonAtom/DynamicButton";
import flag from '@/assets/images/Flags/EG.png';
export const NavLinkMob: React.FC = () => {
    const [open, setOpen] = useState(false);
    const [openItems, setOpenItems] = useState<{ [key: string]: boolean }>({});

    const menuToggle = (id: string) => {
        setOpenItems((prev) => ({
            ...prev,
            [id]: !prev[id],
        }));
    };

    const toggle = () => setOpen((prev) => !prev);

    const close = () => setOpen(false);

    return (
        <div className={styles.container}>
            <button
                className={styles.iconButton}
                onClick={toggle}
                aria-label={open ? "Close menu" : "Open menu"}
            >
                <Image
                    src={open ? iconClose : iconOpen}
                    alt="menu icon"
                    width={24}
                    height={8}
                    priority
                />
            </button>
            <Drawer
                open={open}
                onClose={close}
                placement="right"
                width="100vw"
                closable={false}
                maskClosable={true}
                bodyStyle={{ padding: 0 }}
                className={styles.drawer}
            >
                <div className={styles.drawerTitle}>
                    <Image src={logo.src} alt="logo" width={148} height={32} />
                    <button
                        className={styles.iconButton}
                        onClick={toggle}
                        aria-label={open ? "Close menu" : "Open menu"}
                    >
                        <Image
                            src={open ? iconClose : iconOpen}
                            alt="menu icon"
                            width={18}
                            height={18}
                            priority
                        />
                    </button>
                </div>
                <ul className={styles.listWrapper}>
                    {navData.map((data, index) => (
                        <li key={index}>
                            <div>
                                <h1>{data.title}</h1>
                                <span onClick={() => menuToggle(data.id)} className={styles.icon}>
                                    <Image
                                        src={openItems[data.id] ? Squareminus : SquarePlus}
                                        alt="menu icon"
                                        width={32}
                                        height={32}
                                        priority
                                    />

                                </span>
                            </div>

                            <div className={`${styles.content} ${openItems[data.id] ? styles.open : ""}`}>

                                <p>{data.description}</p>
                                <ul className={styles.list}>
                                    {data.categories.map(((subData, subIndex) => (
                                        <li>
                                            <div className={styles.title}>
                                                {subData.icon && (
                                                    <Image
                                                        src={subData.icon}
                                                        alt={`${subData.title} icon`}
                                                        width={24}
                                                        height={24}
                                                    />
                                                )}
                                                <h2>{subData.title}</h2>
                                            </div >
                                            <ul className={styles.links}>{subData.items.map(((item, i) => (
                                                <li>{item}</li>
                                            )))}</ul>
                                        </li>
                                    )))}
                                </ul>

                            </div>
                        </li>
                    ))}
                </ul>
                <div className={styles.langWrapper}>
                    <div className={styles.langBox}>
                        <span>Language: English</span>
                        <Image src={arrow.src} alt="logo" width={24} height={24} />
                    </div>
                    <div className={styles.langBox}>
                        <span>Country: <Image src={flag.src} alt="logo" width={24} height={16} /> Egypt</span>
                        <Image src={arrow.src} alt="logo" width={24} height={24} />
                    </div>
                </div>
                <div className={styles.buttonWrapper}>
                    <FlipButton headColor="#144DFF" tailColor="black" colorHead="white" colorTail="white" width={374} height={50}>Sign Up</FlipButton>
                    <FlipButton headColor="white" tailColor="black" colorHead="white" colorTail="#144DFF" width={374} height={50}>Login</FlipButton>
                </div>
            </Drawer>
        </div >
    );
};
