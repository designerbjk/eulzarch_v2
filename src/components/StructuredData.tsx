import React from 'react';

type StructuredDataProps = { data: unknown };

const StructuredData: React.FC<StructuredDataProps> = ({ data }) => {
  const serializedData = JSON.stringify(data)
    .replace(/</g, '\\u003c')
    .replace(/>/g, '\\u003e')
    .replace(/&/g, '\\u0026');

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializedData }} />;
};

export default StructuredData;
