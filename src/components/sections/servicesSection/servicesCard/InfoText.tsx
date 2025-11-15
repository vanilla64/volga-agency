import React, { FC } from 'react';
import { Typography } from 'antd';
import s from './ServicesCard.module.scss';

const { Text } = Typography;

interface Props {
  title: string
  text: string
}

export const InfoText: FC<Props> = ({ title, text }) => (
  <div className={s.infoTextContainer}>
    <Text strong>{title}</Text>
    <Text>{text}</Text>
  </div>
)
