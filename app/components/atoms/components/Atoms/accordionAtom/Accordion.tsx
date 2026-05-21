'use client';
import styles from './Accordion.module.scss';
import plus from '@/public/icons/plus.svg';
import minus from '@/public/icons/minus-circle-svgrepo-com.svg';
import Image from 'next/image';
import { useState, ReactNode } from 'react';

interface AccordionProps {
    title: string;
    children: ReactNode;
    top?: string;
    bottom?: string;
    left?: string;
    right?: string;
}

const Accordion = ({ title, children, top, bottom, left, right }: AccordionProps) => {
    const [isOpen, setIsOpen] = useState(false);
    return (
        <div className={`${styles.box} ${isOpen ? styles.expanded : ''}`} style={{ top, bottom, left, right }} >
            <div className={styles.header} onClick={() => setIsOpen(!isOpen)}>
                <Image
                    src={isOpen ? minus : plus}
                    alt="plus Icon"
                    width={24}
                    height={24}
                    className={styles.icon}
                />
                <h3>{title}</h3>
            </div>

            <div className={`${styles.content} ${isOpen ? styles.open : ''}`}>
                <p>{children}</p>
            </div>
        </div>
    );
};

export default Accordion;