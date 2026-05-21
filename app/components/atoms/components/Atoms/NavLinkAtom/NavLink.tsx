import styles from './NavLink.module.scss';
import arrow from "@/assets/icons/Vector.svg";
import RightArrow from "@/assets/icons/right-arrow-next-svgrepo-com.svg";
import { Popover } from "antd";
import Image from "next/image";
import { navData } from '@/app/components/atoms/components/Atoms/NavLinkAtom/navData';

export const NavLink: React.FC = () => {
    return (
        <ul className={styles.NavList}>
            {navData.map((data, index) => (
                <Popover
                    key={index}
                    placement={index === 0 ? "bottomLeft" : "bottom"}
                    trigger="hover"
                    overlayClassName={styles.popOver}
                    content={
                        <div className={styles.popWrapper}>
                            <div className={styles.popContent}>
                                <h2>{data.title}</h2>
                                <p>{data.description}</p>
                            </div>

                            <div className={`${styles.listWrapper} ${index === 0 && styles.productStyle}`}>
                                {data.categories.map((items, i) => (
                                    <div
                                        key={i}
                                        className={`${styles.category} ${index === 0 && (i == 0 ? styles.firstCategory : styles.otherCategory)
                                            }`}
                                    >
                                        <div className={styles.title}>
                                            {items.icon && (
                                                <Image
                                                    src={items.icon}
                                                    alt={`${items.title} icon`}
                                                    width={40}
                                                    height={40}
                                                />
                                            )}
                                            <h3>{items.title}</h3>
                                        </div>

                                        <ul className={styles.popList}>
                                            {items.items.map((subItem, index) => (
                                                <li key={index}>
                                                    <a href="">
                                                        {subItem}
                                                        <Image
                                                            src={RightArrow}
                                                            alt="Right Arrow"
                                                            className={styles.RightArrow}
                                                            width={20}
                                                            height={20}
                                                        />
                                                    </a>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                ))}
                            </div>
                        </div>
                    }
                >
                    <li className={styles.NavLinkItem}>
                        <h1>{data.title}</h1>
                        <Image src={arrow} alt="arrow icon" className={styles.arrow} />
                    </li>
                </Popover>
            ))}
        </ul>
    );
};
