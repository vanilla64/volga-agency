import React, { FC, PropsWithChildren } from 'react';
import s from './SectionDescription.module.scss';
import { Typography } from 'antd';
import classnames from 'classnames';

const { Title } = Typography;

export const SectionDescription: FC<PropsWithChildren> = ({ children }) => {
  return <Title className={classnames(s.title)} level={2}>{children}</Title>;
}
