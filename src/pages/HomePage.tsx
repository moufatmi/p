import React from 'react';
import HeroV2 from '../components/HeroV2';
import VisitorRouter from '../components/VisitorRouter';
import TheThesis from '../components/TheThesis';
import HowIWork from '../components/HowIWork';
import ImpactPortfolio from '../components/ImpactPortfolio';
import ImpactNumbers from '../components/ImpactNumbers';
import GlobalFootprint from '../components/GlobalFootprint';
import FieldImpact from '../components/FieldImpact';
import Languages from '../components/Languages';
import TestimonialsV2 from '../components/TestimonialsV2';
import LabPreview from '../components/LabPreview';
import InsightsPreview from '../components/InsightsPreview';
import Collaborate from '../components/Collaborate';
import Seo from '../components/Seo';
import { copy } from '../i18n/copy';

const HomePage: React.FC = () => {
  const t = copy.en;

  return (
    <>
      <Seo
        title={t.seo.homeTitle}
        description={t.seo.homeDescription}
        path="/"
      />
      <main>
        <HeroV2 />
        <VisitorRouter />
        <TheThesis />
        <HowIWork />
        <ImpactPortfolio />
        <ImpactNumbers />
        <GlobalFootprint />
        <FieldImpact />
        <Languages />
        <TestimonialsV2 />
        <LabPreview />
        <InsightsPreview />
        <Collaborate />
      </main>
    </>
  );
};

export default HomePage;
