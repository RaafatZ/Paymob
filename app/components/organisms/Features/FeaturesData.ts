import type { FeatureCard } from "@/app/components/atoms/components/Atoms/FeaturesCardAtom/featureCardsType";
import icon1 from "@/assets/icons/Feature Icon.svg";
import ContainerImage1 from "@/assets/images/Illustration Container.png";
import icon2 from "@/assets/icons/Feature2Icon.svg";
import ContainerImage2 from "@/assets/images/Illustration2Container.png";
import icon3 from "@/assets/icons/Feature3Icon.svg";
import ContainerImage3 from "@/assets/images/Illustration3Container.png";
import icon4 from "@/assets/icons/Feature 4con.svg";
import ContainerImage4 from "@/assets/images/Illustration4Container.png";

export const featureCardsData: FeatureCard[] = [
    {
        icon: icon1,
        title: "Powerful APIs",
        description:
            "Integrate payment solutions easily with existing systems. Built to preserve simplicity and allow flexibility. Built to preserve simplicity and allow flexibility.",
        cornerIcon: ContainerImage1,
    }, {
        icon: icon2,
        title: "Fraud Detection",
        description:
            "PayMob’s advanced machine learning algorithms are deeply integrated into all our solutions to protect against known global fraud patterns.",
        cornerIcon: ContainerImage2,
    }, {
        icon: icon3,
        title: "Interactive Dashboards",
        description:
            "Make data driven decisions with interactive dashboards that allow you to monitor transactions in real-time and analyze performance on the go.",
        cornerIcon: ContainerImage3,
    }, {
        icon: icon4,
        title: "PCI Security Certification",
        description:
            "PCI Security Certification allows your customers to complete secure payments without ever leaving your platform.",
        cornerIcon: ContainerImage4,
    },
];
