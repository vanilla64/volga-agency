import React, { FC } from 'react';
import s from './Header.module.scss';
import { PhoneNumber } from '../phoneNumber/PhoneNumber';
import { Logo } from '../logo/Logo';
import { Navbar } from '../navbar/Navbar';

export const Header: FC = () => {
  return (
    <div className={s.container}>
      <Logo />
      <Navbar />
      <PhoneNumber />
    </div>
  );
}
