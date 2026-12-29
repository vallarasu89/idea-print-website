import StoreProvider from "@/store/provider";
import { AppRouter } from "@/routes/AppRouter";
import { PrinterLoader } from "@/components/common/PrinterLoader";

export default function App() {
  return (
    <StoreProvider>
      <PrinterLoader />
      <AppRouter />
    </StoreProvider>
  );
}
