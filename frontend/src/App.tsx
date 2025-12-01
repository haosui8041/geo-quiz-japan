import { useJsApiLoader } from "@react-google-maps/api";
import StreetView from "./components/StreetView/StreetView";

function App() {
  const { isLoaded, loadError } = useJsApiLoader({
    // 実運用では環境変数を使う（Vite）
    googleMapsApiKey: import.meta.env.VITE_GOOGLE_MAPS_API_KEY
  });

  if (loadError) return <div>Google Maps ロードエラー</div>;
  if (!isLoaded) return <div>読み込み中...</div>;

  return <StreetView lat={35.6586} lng={139.7454} />;
}

export default App;
