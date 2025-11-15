import React, { FC, PropsWithChildren } from 'react';
import s from './SectionInnerWrapper.module.scss';
import classnames from 'classnames';

interface Props extends PropsWithChildren {
  className?: string
}

export const SectionInnerWrapper: FC<Props> = ({ children, className }) => {
  return <div className={classnames(s.wrapper, className)}>{children}</div>
}
