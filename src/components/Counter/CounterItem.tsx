import React, { FC, useRef } from 'react';
import { Typography } from 'antd';
import { ICounterItem } from '../../types/CounterItem';
import s from './CounterItem.module.scss';

import { animate, motion, useMotionValue, useTransform, useInView } from "motion/react"
import { useEffect } from "react"

const { Text } = Typography;

export const CounterItem: FC<ICounterItem> = ({ count, text }) => {
  const motionValue = useMotionValue(0)
  const rounded = useTransform(() => Math.round(motionValue.get()))

  const ref = useRef(null)
  const isInView = useInView(ref)

  useEffect(() => {
    if (isInView) {
      const controls = animate(motionValue, Number(count), { duration: 2 })
      return () => controls.stop()
    }

  }, [isInView])

  return (
    <div className={s.container} ref={ref}>
      <motion.pre className={s.count}>{rounded}</motion.pre>
      <Text className={s.text}>{text}</Text>
    </div>
  );
}
