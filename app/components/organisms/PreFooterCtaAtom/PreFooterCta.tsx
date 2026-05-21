import styles from './PreFooterCta.module.scss'
import Image from 'next/image'
import Combined from '@/assets/images/Combined.png'
import Clouds from '../../atoms/components/Atoms/Clouds/Clouds'
import { FlipButton } from '../../atoms/components/Atoms/ButtonAtom/DynamicButton';

export default function PreFooterCta() {
    return (
        <div className={styles.container}>
            <div className={styles.Wrapper}>
                <div className={styles.content}>
                    <Clouds />
                    <h1>
                        Let’s Build the Future
                        <span> of Fintech Together</span>
                    </h1>
                    <div className={styles.CTAWrapper}>
                        <FlipButton width={240} height={50} headColor='#144DFF' tailColor='black' colorTail='white'>Sign Up Free</FlipButton>
                        <FlipButton width={240} height={50} headColor='#99FFE4' tailColor='black' colorTail='#144DFF'>Contact Sales</FlipButton>
                    </div>
                </div>

                <Image
                    src={Combined}
                    alt="Combined Image"
                    className={styles.CombinedImage}
                />


            </div></div>
    )
}
