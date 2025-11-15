import React, { FC } from 'react';
import s from './PartnersSection.module.scss';
import { SectionContainer, SectionInnerWrapper, SectionTitle } from '../../common';
import { Col, Row } from 'antd';
import vtb from '../../../assets/partners/vtb.svg';
import sber from '../../../assets/partners/sber.svg';
import alfa from '../../../assets/partners/alfa.svg';
import maria from '../../../assets/partners/maria.svg';
import rambler from '../../../assets/partners/rambler.svg';
import msk from '../../../assets/partners/msk.svg';
import metro from '../../../assets/partners/metro.svg';
import sk from '../../../assets/partners/sk.svg';
import classnames from 'classnames';

export const PartnersSection: FC = () => {
  return (
    <SectionContainer>
      <SectionInnerWrapper className={s.sectionInnerWrapper}>
        <SectionTitle text="Партнеры" />

        <Row gutter={[16, 24]}>
          <Col className={classnames('gutter-row', s.col)} span={6}>
            <img src={vtb} alt="vtb"/>
          </Col>
          <Col className={classnames('gutter-row', s.col)} span={6}>
            <img src={sber} alt="sber"/>
          </Col>
          <Col className={classnames('gutter-row', s.col)} span={6}>
            <img src={alfa} alt="alfa"/>
          </Col>
          <Col className={classnames('gutter-row', s.col)} span={6}>
            <img src={maria} alt="maria"/>
          </Col>

          <Col className={classnames('gutter-row', s.col)} span={6}>
            <img src={rambler} alt="rambler"/>
          </Col>
          <Col className={classnames('gutter-row', s.col)} span={6}>
            <img src={msk} alt="msk"/>
          </Col>
          <Col className={classnames('gutter-row', s.col)} span={6}>
            <img src={metro} alt="metro"/>
          </Col>
          <Col className={classnames('gutter-row', s.col)} span={6}>
            <img src={sk} alt="sk"/>
          </Col>
        </Row>
      </SectionInnerWrapper>
    </SectionContainer>
  );
}
