import React, { FC } from 'react';
import s from './ServicesCard.module.scss';
import { Button, Typography } from 'antd';
import { InfoText } from './InfoText';
import { IServiceCardItem } from '../../../../types/ServiceCardItem';

const { Title, Text } = Typography;

export const ServicesCard: FC<IServiceCardItem> = ({ title, description, limits, price, img }) => {
  return (
    <div className={s.card}>
      <img className={s.img} src={img} alt="Service pic"/>
      <div className={s.infoContainer}>
        <Title className={s.title} level={3}>{title}</Title>
        <p className={s.description}>{description}</p>

        <div className={s.priceContainer}>
          <InfoText title="Сроки:" text={limits} />
          <InfoText title="Стоимость:" text={price} />
        </div>

        <Button className={s.button} size="large">Заказать</Button>
      </div>
    </div>
  );
}
