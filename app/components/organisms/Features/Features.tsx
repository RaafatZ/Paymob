import { featureCardsData } from "./FeaturesData";
import styles from "./Features.module.scss";
import FeatureCard from "../../atoms/components/Atoms/FeaturesCardAtom/CardAtom";

export default function Features() {
    return (
        <div className={styles.Container}>
            <div className={styles.FeaturesWrapper}>
                <h1 className={styles.FeaturesTitle}>
                    <span>Powerful Features</span>
                    Built In Our Products
                </h1>
                <div className={styles.cardsWrapper}>
                    {featureCardsData.map((data) => (
                        <FeatureCard key={data.title} icon={data.icon} title={data.title} description={data.description} cornerIcon={data.cornerIcon} />

                    )
                    )}
                </div>
            </div>
        </div>)
}
