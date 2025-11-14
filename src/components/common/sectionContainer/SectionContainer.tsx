import React, { FC, PropsWithChildren } from 'react';
import s from './SectionContainer.module.scss';
import classnames from 'classnames';

interface Props extends PropsWithChildren {
  className?: string
}
export const SectionContainer: FC<Props> = ({ children, className }) => {
  return (
    <div className={classnames(s.container, className)}>{children}</div>
  );
}
