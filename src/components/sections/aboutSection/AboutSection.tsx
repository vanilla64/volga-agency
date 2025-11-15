import React, { FC } from 'react';
import s from './AboutSection.module.scss';
import { SectionContainer, SectionDescription, SectionInnerWrapper } from '../../common';
import { AboutCard } from './AboutCard';
import { aboutCardsConfig } from '../../../configs/aboutCardsConfig';

export const AboutSection: FC = (props) => {
  return (
    <SectionContainer>
      <SectionInnerWrapper className={s.sectionContainer}>
        <SectionDescription>
          <strong>Мы производители</strong>, поэтому берем на себя ответственность за качество и сроки
        </SectionDescription>

        <div className={s.aboutWrapper}>
          {aboutCardsConfig.map(
            ({ title, description, img }) =>
              <AboutCard key={description} title={title} description={description} img={img} />
          )}
        </div>
      </SectionInnerWrapper>
    </SectionContainer>
  );
}
