import React, { FC } from 'react';
import s from './AboutSection.module.scss';
import { Typography } from 'antd';
import { IAboutCardItem } from '../../../types/AboutCard';

const { Text } = Typography;

export const AboutCard: FC<IAboutCardItem> = ({ title, description, img }) => {
  return (
    <div className={s.aboutCardContainer}>
      <div className={s.titleContainer}>
        <img src={img} alt="pic"/>
        {title}
      </div>

      <Text>{description}</Text>
    </div>
  );
}
