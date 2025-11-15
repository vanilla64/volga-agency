import React, { FC } from 'react';
import s from './ContactsSection.module.scss';
import { Navigation, SectionContainer, SectionInnerWrapper, SectionTitle } from '../../common';
import { Col, Divider, Row, Typography } from 'antd';
import classnames from 'classnames';

const { Text } = Typography;

interface ColItemProps {
  firsText: string
  secondText: string
}

const ColItem: FC<ColItemProps> = ({ firsText, secondText }) => (
  <Col className={classnames('gutter-row', s.col)} span={6}>
    <Text>{firsText}</Text>
    <Text>{secondText}</Text>
  </Col>
)

export const ContactsSection: FC = (props) => {
  return (
    <SectionContainer>
      <SectionInnerWrapper className={s.sectionInnerWrapper}>
        <SectionTitle text="Контакты" />

        <Row gutter={[16, 24]}>
          <ColItem firsText='Телефон' secondText="8 (987) 310-10-33" />
          <ColItem firsText='Адрес' secondText="г. Саратов, ул. Шелковичная 138/3" />
          <ColItem firsText='E-mail' secondText="Volga.rpk@gmail.com" />
          <ColItem firsText='Время работы' secondText="10.00-19.00" />
        </Row>

        <SectionTitle text="Мы на карте" level={5} />

        <iframe
          src="https://yandex.ru/map-widget/v1/?um=constructor%3A85e621c35f38fea50ea30aa784ea2576cbc7fba1bd077d3f2fccfe09fa2216e2&amp;source=constructor"
          width="100%"
          height="450"
          frameBorder="0"
        />

        <Divider className={s.divider} />
        <Navigation />
      </SectionInnerWrapper>
    </SectionContainer>
  );
}
