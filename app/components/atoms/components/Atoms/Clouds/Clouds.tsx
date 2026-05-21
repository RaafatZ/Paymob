import CloudIcon from "@/assets/icons/Union.svg";
import styles from "./Clouds.module.scss";
import Image from "next/image";

type Position = "top" | "bottom" | "left" | "right";

interface CloudsProps {
    position?: Position;
}

export default function Clouds({ position = "bottom" }: CloudsProps) {
    return (
        <Image
            src={CloudIcon}
            alt="cloud icon"
            className={styles.cloud}
            style={{
                [position]: "100%",
            }}
        />
    );
}
