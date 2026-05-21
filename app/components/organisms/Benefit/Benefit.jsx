"use client";
import { useRef } from "react";
import styles from "./Benefit.module.scss";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import mobileImage from "@/public/Images/Apple iPhone 11 Pro Max Space Grey.png";
import tabletImage from "@/public/Images/Apple iPad Pro.png";
import payMobIcon from "@/public/Images/Vector.png";
import payMobIconColor from "@/public/Images/Vector 376.png";
import Line1 from "@/public/icons/Vector 379.svg";
import Line1Mob from "@/public/icons/Vector 379 (1).svg";
import Line2 from "@/public/icons/Vector 380.svg";
import Line2Mob from "@/public/icons/Vector 380.svg";
import Line3 from "@/public/icons/Vector 381.png";
import Line3Mob from "@/public/icons/Vector 381.png";
import Accordion from "../../atoms/components/Atoms/accordionAtom/Accordion";
import { useDevice } from "@/hooks/useDevice";
const Benefit = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  const { isMobile } = useDevice();
  return (
    <div className={styles.container} ref={ref}>
      <div className={styles.Header}>
        <h2>
          <span>Powerful</span> Reporting Features
        </h2>
        <p>
          A suite of tools that works smarter for you and for your bottom line.
          Bring every side of your business together — sales, payments, payroll,
          inventory, and more.
        </p>
      </div>

      <div className={styles.framesWrapper}>
        <motion.div
          className={styles.mobileWrapper}
          initial={{ y: 100, opacity: 0.5 }}
          animate={isInView ? { y: 0, opacity: 1 } : { y: 100, opacity: 0.5 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
        >
          <div className={styles.imgs}>
            <Image
              src={mobileImage}
              alt="App Screenshot"
              className={styles.mobileImage}
            />
            <Image
              src={isMobile ? Line1Mob : Line1}
              width={isMobile ? 232 : 67.5}
              height={isMobile ? 96 : 57.5}
              alt="App Screenshot"
              className={styles.dotLine}
            />
            <Accordion title="Accept Payments" top="23%" left="-60%">
              <a href="" className={styles.specialLink}>
                Paymob Soft POS
              </a>
              always you to accept all types of credit card payments
            </Accordion>
          </div>
          <p>Intuitive Mobile Dashboard</p>

          <motion.div
            className={styles.line}
            initial={{ width: "80vw", opacity: 0.5 }}
            animate={
              isInView
                ? { width: "100vw", opacity: 1 }
                : { width: "80vw", opacity: 0.5 }
            }
            transition={{ duration: 0.2, ease: "easeOut" }}
          >
            <div className={styles.iconWrapper}>
              <Image
                src={payMobIconColor}
                alt="End Icon"
                className={styles.iconColor}
              />
              <Image src={payMobIcon} alt="End Icon" className={styles.icon} />
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          className={styles.tabletWrapper}
          initial={{ y: 100, opacity: 0.5 }}
          animate={isInView ? { y: 0, opacity: 1 } : { y: 100, opacity: 0.5 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
        >
          <div className={styles.imgs}>
            <Image
              src={tabletImage}
              alt="App Screenshot"
              className={styles.tablet}
            />
            <Image
              src={Line2}
              width={13}
              height={90}
              alt="App Screenshot"
              className={styles.dotLine1}
            />
            <Accordion title="Drive Sales" top="1%" left="10%">
              keep customers coming back with
              <a href="" className={styles.specialLink}>
                Paymob Grow
              </a>
              and watch your business stand out from rest.
            </Accordion>
            <Image
              src={Line3}
              width={31}
              height={39.5}
              alt="App Screenshot"
              className={styles.dotLine2}
            />
            <Accordion title="Organize Inventory" top="68%" left="80%">
              with an option of customizing your setup, you have complete
              control over
              <a href="" className={styles.specialLink}>
                Organizing Your Inventory
              </a>
            </Accordion>
          </div>
          <p>Secure Online Payments</p>
        </motion.div>
      </div>
    </div>
  );
};

export default Benefit;
