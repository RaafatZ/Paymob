import styles from '@/app/components/atoms/components/Atoms/ButtonAtom/DynamicButton.module.scss';
import { ReactNode } from 'react';

interface FlipButtonProps {
    headColor: string;
    tailColor: string;
    colorHead?: string;
    colorTail?: string;
    width?: number;
    height?: number;
    children: ReactNode;
}

export const FlipButton: React.FC<FlipButtonProps> = ({
    headColor,
    tailColor,
    colorHead,
    colorTail,
    width = 240,
    height = 50,
    children,
}) => {
    return (
        <div
            className={styles.signUpContainer}
            style={{ minWidth: width, minHeight: height }}>

            <button
                className={styles.darkSignUp}
                style={{ backgroundColor: tailColor, color: colorHead }}
            >
                {children}
            </button>

            <button
                className={styles.lightSignUp}
                style={{ backgroundColor: headColor, color: colorTail }}
            >
                {children}
            </button>
        </div>
    );
};
