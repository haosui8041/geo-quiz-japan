import { useRef, useEffect } from "react";

type StreetViewProps = {
  lat: number;
  lng: number;
};

export default function StreetView({ lat, lng }: StreetViewProps) {
  const streetViewRef = useRef(null);

  useEffect(() => {
    if (!window.google || !streetViewRef.current) return;

    new window.google.maps.StreetViewPanorama(streetViewRef.current, {
      position: { lat, lng },
      pov: { heading: 100, pitch: 0 },
      zoom: 1,
      addressControl: false,
      fullscreenControl: false,
      motionTrackingControl: false,
      panControl: false,
      linksControl: true,
    });
  }, [lat, lng]);

  return (
    <div
      ref={streetViewRef}
      style={{
        width: "100%",
        height: "500px",
        borderRadius: "8px",
        display: "block",
      }}
    />
  );
}
