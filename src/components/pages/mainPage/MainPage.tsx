import React, { FC } from 'react';
import {
  AboutSection,
  CountersSection,
  MainSection,
  OfferSection,
  ServicesSection,
  PartnersSection,
  ContactsSection
} from '../../sections';

export const MainPage: FC = () => {
  return (
    <>
      <MainSection />
      <OfferSection />
      <CountersSection />
      <ServicesSection />
      <AboutSection />

      <PartnersSection />
      <ContactsSection />
    </>
  );
}
