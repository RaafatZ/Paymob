import styles from './FooterAtom.module.scss'
import img from '@/public/Images/Group 1000000829.png'
import global from "@/public/icons/global 1.svg"
import arrow from '@/public/icons/arrow-circle-down.svg'
import location from "@/public/icons/图层_x0020_1.svg"
import google from '@/public/Images/Google_Play-Badge-Logo.wine.png'
import apple from '@/public/Images/download-on-the-app-store-apple-logo-svgrepo-com.png'
import faceBook from '@/public/Images/Frame 1000001435.png'
import Lin from '@/public/Images/Frame 1000001240.png'
import insta from '@/public/Images/Frame 1000001241.png'
import { navData } from '@/app/components/atoms/components/Atoms/NavLinkAtom/navData'
import { useDevice } from '@/hooks/useDevice'
import Image from 'next/image'
export default function FooterAtom() {
    const { isMobile, isTablet, isDesktop } = useDevice();
    return (
        <div className={styles.container}>
            <div className={styles.Wrapper}>
                <div className={styles.ImageDiv}>
                    <Image className={styles.footerImage} src={img} alt='img' />
                    {isDesktop && <div className={styles.language}>
                        <span>
                            <Image
                                src={global}
                                alt="Icon"
                                width={24}
                                height={24} />
                            <h1>English</h1>
                            <Image
                                src={arrow}
                                alt="Icon"
                                width={24}
                                height={24} />
                        </span>
                        <span>
                            <Image
                                src={location}
                                alt="Icon"
                                width={24}
                                height={24} />
                            <h1>EGYPT</h1>
                            <Image
                                src={arrow}
                                alt="Icon"
                                width={24}
                                height={24} />
                        </span>

                    </div>}
                </div>
                <div className={styles.contentWapper}>
                    {navData
                        .filter((_, index) => index !== 1)
                        .map((data, index) => (
                            <div key={index} className={`${styles.List} ${index === 0 && styles.ListMain}`}>
                                <div className={styles.Content}>
                                    <h1>{data.title}</h1>
                                </div>

                                <div className={`${styles.listWrapper} ${index === 0 && styles.productStyle}`}>
                                    {data.categories.map((items, i) => (
                                        <div
                                            key={i}
                                            className={`${styles.category} ${index === 0 && (i === 0 ? styles.firstCategory : styles.otherCategory)
                                                }`}
                                        >
                                            <div className={styles.title}>
                                                <h2>{index === 0 && items.title}</h2>
                                            </div>

                                            <ul className={styles.List}>
                                                {items.items.map((subItem, i) => (
                                                    <li key={i}>
                                                        <a href="">{subItem}</a>
                                                    </li>
                                                ))}
                                            </ul>

                                        </div>
                                    ))}

                                </div>

                            </div>
                        ))}
                    {isDesktop && <div className={styles.download}>
                        <h1>Download Our App</h1>
                        <div className={styles.downloadImages}>
                            <Image src={google} alt='img' />
                            <Image src={apple} alt='img' />
                        </div>
                        <div className={styles.socialIcons}>
                            <Image
                                src={faceBook}
                                alt="Icon"
                            />
                            <Image
                                src={insta}
                                alt="Icon"
                            />
                            <Image
                                src={Lin}
                                alt="Icon"
                            />
                        </div>

                    </div>}
                </div>
            </div>
            {isMobile && <div className={styles.mobileDownload}>
                <div className={styles.download}>
                    <h1>Download Our App</h1>
                    <div className={styles.downloadImages}>
                        <Image src={google} alt='img' />
                        <Image src={apple} alt='img' />
                    </div>


                </div>
            </div>}
            {
                isMobile && <div className={styles.mobileLang}>
                    <div className={styles.language}>
                        <span>
                            <Image
                                src={global}
                                alt="Icon"
                                width={24}
                                height={24} />
                            <h1>English</h1>
                            <Image
                                src={arrow}
                                alt="Icon"
                                width={24}
                                height={24} />
                        </span>
                        <span>
                            <Image
                                src={location}
                                alt="Icon"
                                width={24}
                                height={24} />
                            <h1>EGYPT</h1>
                            <Image
                                src={arrow}
                                alt="Icon"
                                width={24}
                                height={24} />
                        </span>

                    </div>
                    <div className={styles.socialIcons}>
                        <Image
                            src={faceBook}
                            alt="Icon"
                        />
                        <Image
                            src={insta}
                            alt="Icon"
                        />
                        <Image
                            src={Lin}
                            alt="Icon"
                        />
                    </div>
                </div>
            }
            <div className={styles.copyRight}>
                <p>Paymob © 2023. All rights reserved.</p>
                <div>
                    <a href="">Privacy Policy</a>
                    <a href="">Terms & Conditions</a>
                </div>
            </div>
        </div>
    )
}
