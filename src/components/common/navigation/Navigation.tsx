import React, { FC } from 'react';
import s from './Navigation.module.scss';
import { PhoneNumber } from '../phoneNumber/PhoneNumber';
import { Logo } from '../logo/Logo';
import { Navbar } from '../navbar/Navbar';

export const Navigation: FC = () => {
  return (
    <div className={s.container}>
      <Logo />
      <Navbar />
      <PhoneNumber />
    </div>
  );
}
