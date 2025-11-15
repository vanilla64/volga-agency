import React, { FC } from 'react';
import s from './SectionTitle.module.scss';
import { Typography } from 'antd';
import { TitleProps } from 'antd/lib/typography/Title';
import classnames from 'classnames';
import * as motion from "motion/react-client"

const { Title } = Typography;

interface Props extends TitleProps {
  text: string
}
export const SectionTitle: FC<Props> = ({ text, level = 2 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: -200 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Title className={classnames(s.title, { [s.level5]: level === 5 })} level={level}>{text}</Title>
    </motion.div>
  )
}
