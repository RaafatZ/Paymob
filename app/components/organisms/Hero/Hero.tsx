import styles from "./Hero.module.scss";
import { FlipButton } from './../../atoms/components/Atoms/ButtonAtom/DynamicButton';
import Pin from "../../atoms/components/Atoms/Pinatom/pin";
import Image from 'next/image';
import HeroImage from '@/assets/images/Frame 1000001327.png'

const Hero = () => {
    return (
        <div className={styles.container}>

            <div className={styles.heroHeader}>
                <h1><span>Drive Your Customer</span> Growth, Everyday</h1>
                <div className={styles.heroHeaderContant}>
                    <p>Millions of Business of all sizes, from startups to large enterprises trust Paymob to accept payments, send payouts, manage, and grow their businesses in-store and online.</p>
                    <div className={styles.heroHeaderButton}>
                        <FlipButton
                            headColor="#144DFF"
                            tailColor="black"
                            colorHead="white"
                            colorTail="white"
                            width={240}
                            height={50}
                        >
                            Sign Up Free
                        </FlipButton>
                        <FlipButton
                            headColor="white"
                            tailColor="black"
                            width={240}
                            height={50}
                        >
                            Contact Sales
                        </FlipButton>
                    </div>
                </div>
            </div>
            <div className={styles.heroImageFrame}>
                <Image src={HeroImage} alt="heroImage" width={510} height={652} />
            </div>
            <span className={styles.pin}>
                <Pin></Pin>
                <h3>Our Products</h3>
            </span>
        </div>
    );
};

export default Hero;