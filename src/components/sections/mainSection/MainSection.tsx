import React, { FC } from 'react';
import { SectionContainer } from '../../common/sectionContainer/SectionContainer';
import s from './MainSection.module.scss';
import { Header } from '../../common/header/Header';

export const MainSection: FC = (props) => {
  return (
    <div className={s.mainSectionContainer}>
      <SectionContainer className={s.mainSection}>
        <Header />
      </SectionContainer>
      <div className={s.overlay} />
    </div>
  );
}
