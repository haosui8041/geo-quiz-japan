
import StreetView from "./components/StreetView/StreetView";

export default function App() {
  return (
    <div style={{ width: "100%", maxWidth: "800px", margin: "0 auto" }}>
      <h1 style={{ marginBottom: "20px" }}>Geo-Quiz-japan</h1>
      <StreetView lat={34.687315} lng={135.52593} />
    </div>
  );
}

