import React, { FC } from 'react';
import s from './OfferSection.module.scss';
import { Typography } from 'antd';
import logo from '../../../assets/bg-logo.svg';
import { SectionContainer, SectionInnerWrapper, SectionDescription } from '../../common';

const { Text } = Typography;

export const OfferSection: FC = () => {
  return (
    <SectionContainer>
      <SectionInnerWrapper className={s.container}>
        <SectionDescription>
          Мы предлагаем <strong>полный спектр услуг</strong> для развития вашей компании.
          Если Вы не найдете нужной услуги, мы всегда готовы обсудить, чем можем <strong>помочь Вам</strong>
        </SectionDescription>
        <Text className={s.text}>
          "Наши возможности и опыт позволяют решать для Вас любые задачи, не выходя за рамки бюджета."
        </Text>
        <img className={s.bgLogo} src={logo} alt="Logo"/>
      </SectionInnerWrapper>
    </SectionContainer>
  )
}
