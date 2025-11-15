import React, { FC } from 'react';
import s from './ServicesSection.module.scss';
import { SectionContainer, SectionTitle, SectionInnerWrapper } from '../../common';
import { ServicesCard } from './servicesCard';
import { servicesConfig } from '../../../configs';

export const ServicesSection: FC = () => {
  return (
    <SectionContainer>
      <SectionInnerWrapper className={s.container}>
        <SectionTitle text="Услуги" />
        {servicesConfig.map(
          ({ title, description, limits, price, img }) =>
            <ServicesCard key={description} title={title} description={description} limits={limits} price={price} img={img} />
        )}
      </SectionInnerWrapper>
    </SectionContainer>
  );
}
