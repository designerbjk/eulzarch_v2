import React from 'react';
import { Outlet } from 'react-router';
import Header from './Header';
import Footer from './Footer';
import StructuredData from './StructuredData';
import { site } from '../config/site';

const organizationStructuredData = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: site.companyName,
  telephone: site.phone,
  email: site.email,
  address: { '@type': 'PostalAddress', streetAddress: site.address, addressCountry: 'KR' },
};

const Layout: React.FC = () => {
  return (
    <>
      <StructuredData data={organizationStructuredData} />
      <Header />
      <main id="container">
        <Outlet />
      </main>
      <Footer />
    </>
  );
};

export default Layout;
