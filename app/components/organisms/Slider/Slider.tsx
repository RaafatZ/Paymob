'use client';

import React, { useState, useRef } from 'react';
import { Carousel } from 'antd';
import styles from './Slider.module.scss';
import Image from 'next/image';
import rightArrowLogo from '@/assets/icons/right-arrow-next-svgrepo-com.svg'
import ArrowLeft from '@/assets/icons/ArrowLeft.svg';
import ArrowRight from '@/assets/icons/ArrowRight.svg';
import { sliderData, SlideData } from '@/app/components/organisms/Slider/SliderData';
import { FlipButton } from '../../atoms/components/Atoms/ButtonAtom/DynamicButton';
import { useDevice } from '@/hooks/useDevice';
const Slider: React.FC = () => {
    const sliderRef = useRef<any>(null);
    const [currentSlide, setCurrentSlide] = useState<number>(0);
    const { isMobile, isTablet } = useDevice();
    const slidesToShow = isMobile ? 1 : isTablet ? 1 : 3;
    const centerPadding = isMobile ? "0px" : isTablet ? "120px" : "250px";


    const next = () => sliderRef.current?.next();
    const prev = () => sliderRef.current?.prev();

    const handleBeforeChange = (current: number, next: number) => {
        setCurrentSlide(next);
    };
    const isNextPlusTwo = (current: number, index: number, length: number) => {
        return index === (current + 2) % length;
    };

    return (
        <div className={styles.sliderContainer}>
            <h2>Browse <span> Our Products </span></h2>
            <Carousel
                dots={true}
                centerMode={true}
                centerPadding={centerPadding}
                infinite
                slidesToShow={slidesToShow}
                beforeChange={(_, next) => setCurrentSlide(next)}

                ref={sliderRef}
                className={styles.Slider}
            >
                {sliderData.map((slide: SlideData, index: number) =>
                (
                    <>

                        {currentSlide === index ? (
                            <figure key={slide.id} className={styles.slide}>
                                <div className={styles.imageWrapper}>
                                    <Image
                                        src={slide.image}
                                        alt={slide.title}
                                        width={396.3299560546875}
                                        height={528}
                                        className={styles.Image}
                                    />
                                    <span className={styles.markActive}></span>

                                    <figcaption className={styles.content}>
                                        <h3>{slide.title}</h3>
                                        <p>{slide.description} </p>
                                        {currentSlide === index ? (
                                            <div className={styles.SliderActiveButton}>
                                                <FlipButton
                                                    headColor="white"
                                                    tailColor="#06ffc3"
                                                    colorHead="#144DFF"
                                                    colorTail="#144DFF"
                                                    width={240}
                                                    height={50}
                                                >
                                                    Explore POS
                                                </FlipButton>
                                            </div>)
                                            : (
                                                <div></div>
                                            )}
                                    </figcaption>
                                </div>
                            </figure>
                        ) : (<figure key={slide.id} className={styles.slide}>
                            <div className={styles.imageWrapper}>
                                <Image
                                    src={slide.image}
                                    alt={slide.title}
                                    width={396.3299560546875}
                                    height={528}
                                    className={styles.Image}
                                />

                            </div>
                            <figcaption className={styles.content}>
                                <div className={styles.titleContainer}>
                                    <h3>{slide.title}</h3>
                                    <Image
                                        src={rightArrowLogo}
                                        alt={slide.title}
                                        width={25}
                                        height={25}
                                        className={styles.rightArrow}
                                    />
                                </div>
                                <p>{slide.description} </p>
                                {currentSlide === index ? (
                                    <div className={styles.SliderActiveButton}>
                                        <FlipButton
                                            headColor="white"
                                            tailColor="#06ffc3"
                                            colorHead="#144DFF"
                                            colorTail="#144DFF"
                                            width={240}
                                            height={50}
                                        >
                                            Explore POS
                                        </FlipButton>
                                    </div>)
                                    : (
                                        <div></div>
                                    )}
                            </figcaption>

                        </figure>)}

                    </>
                ))}
            </Carousel>
            <div className={styles.SliderButtons}>
                <div className={styles.arrowButton} onClick={prev}>
                    <Image src={ArrowLeft} alt="prev" width={16} height={16} className={styles.arrowLeft} />
                </div>
                <div className={styles.arrowButton} onClick={next}>
                    <Image src={ArrowRight} alt="next" width={16} height={16} className={styles.arrowRight} />
                </div>
            </div>
        </div >
    );
};

export default Slider;

