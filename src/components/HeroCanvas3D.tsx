import React from 'react';
import { StudioScene3D } from './StudioScene3D';

export const HeroCanvas3D: React.FC<{ className?: string }> = ({ className = '' }) => {
  return <StudioScene3D page="home" preset="cross-monolith" className={className} />;
};
