import { useNavigate } from "react-router-dom";
import { QrReader } from "react-qr-reader";

export default function QRScanner() {
  const navigate = useNavigate();

  const handleScan = (result) => {
    if (result?.text) {
      console.log("QR Code:", result.text);
      const url = new URL(result.text);
      if (url.pathname.startsWith("/restaurant/")) {
        navigate(url.pathname); // redirect user
      }
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-6">
      <h2 className="text-2xl font-bold mb-4">📷 Scan Restaurant QR Code</h2>
      <div className="w-80 h-80 bg-white shadow-lg rounded-xl overflow-hidden">
        <QrReader
          constraints={{ facingMode: "environment" }}
          onResult={(result, error) => {
            if (!!result) {
              handleScan(result);
            }
            if (!!error) {
              console.error(error);
            }
          }}
          style={{ width: "100%" }}
        />
      </div>
    </div>
  );
}
