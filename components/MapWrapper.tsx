"use client";

import dynamic from "next/dynamic";

const Map = dynamic(() => import("@/components/Map"), {
  ssr: false,
});

interface MapWrapperProps {
  center?: number[];
}

const MapWrapper: React.FC<MapWrapperProps> = ({ center }) => {
  return <Map center={center} />;
};

export default MapWrapper;
