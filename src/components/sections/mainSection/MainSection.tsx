import React, { FC } from 'react';
import { SectionContainer, Navigation } from '../../common';
import s from './MainSection.module.scss';
import { Typography } from 'antd';
import * as motion from "motion/react-client"

const { Title, Text } = Typography;

export const MainSection: FC = () => {
  return (
    <div className={s.mainSectionContainer}>
      <SectionContainer className={s.mainSection}>
        <Navigation />
        <motion.div
          initial={{ opacity: 0, y: -300 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.3 }}
        >
          <Title className={s.title}>Производство наружной рекламы</Title>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 200 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <Text>Мы предлагаем полный спектр рекламных услуг в Саратове и других регионах России</Text>
        </motion.div>
        <div className={s.bottomGradient} />
      </SectionContainer>
      <div className={s.overlay} />
    </div>
  );
}
