import React, { FC } from 'react';
import s from './Navbar.module.scss';
import { navLinkConfig } from '../../../configs/navLinkConfig';
import { NavLink } from 'react-router';

export const Navbar: FC = () => {
  return (
    <nav className={s.navContainer}>{
      navLinkConfig.map((x) => <NavLink key={x.path} to={x.path}>{x.text}</NavLink>)
    }</nav>
  );
}
