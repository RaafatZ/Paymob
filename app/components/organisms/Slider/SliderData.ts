// src/data/sliderData.ts
export interface SlideData {
    id: number;
    image: StaticImageData;
    title: string;
    description: string;
    buttonText?: string;
}
import image1 from "@/assets/images/BG.png"
import image2 from "@/assets/images/BG2.png"
import image3 from "@/assets/images/BG3.png"
import { StaticImageData } from "next/image";
export const sliderData: SlideData[] = [
    {
        id: 1,
        image: image1,
        title: 'Paymob POS',
        description: 'Set up more in-store payment options and grow your business now with a ready-to-use, out-of-the-box integrated POS.',
        buttonText: 'Learn More'
    },
    {
        id: 2,
        image: image3,
        title: 'Payouts',
        description: 'Set up more in-store payment options and grow your business now with a ready-to-use, out-of-the-box integrated POS.',
        buttonText: 'Learn More'
    },
    {
        id: 3,
        image: image2,
        title: 'Payouts',
        description: 'Set up more in-store payment options and grow your business now with a ready-to-use, out-of-the-box integrated POS.',
        buttonText: 'Learn More'
    },
    {
        id: 4,
        image: image2,
        title: 'Payouts',
        description: 'Set up more in-store payment options and grow your business now with a ready-to-use, out-of-the-box integrated POS.',
        buttonText: 'Learn More'
    }, {
        id: 4,
        image: image2,
        title: 'Payouts',
        description: 'Set up more in-store payment options and grow your business now with a ready-to-use, out-of-the-box integrated POS.',
        buttonText: 'Learn More'
    }, {
        id: 4,
        image: image2,
        title: 'Paymob Checkout',
        description: 'Set up more in-store payment options and grow your business now with a ready-to-use, out-of-the-box integrated POS.',
        buttonText: 'Learn More'
    }, {
        id: 4,
        image: image2,
        title: 'Paymob Checkout',
        description: 'Set up more in-store payment options and grow your business now with a ready-to-use, out-of-the-box integrated POS.',
        buttonText: 'Learn More'
    },
];