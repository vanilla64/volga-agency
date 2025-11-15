import React, { FC } from 'react';
import s from './CountersSection.module.scss';
import { counterConfig } from '../../../configs';
import { CounterItem } from '../../Counter/CounterItem';
import { SectionContainer, SectionInnerWrapper } from '../../common';

export const CountersSection: FC = () => {
  return (
    <SectionContainer className={s.sectionContainer}>
      <SectionInnerWrapper className={s.container}>
        {counterConfig.map((item) => <CounterItem key={item.text + item.count} count={item.count} text={item.text} />)}
      </SectionInnerWrapper>
    </SectionContainer>
  );
}
