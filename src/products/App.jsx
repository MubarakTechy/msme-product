import "../styles/globals.css";
import { ProductProvider } from "../app/context/ProductContext";
import Layout from "../components/Layout";

function MyApp({ Component, pageProps }) {
  return (
    <ProductProvider>
      <Layout>
        <Component {...pageProps} />
      </Layout>
    </ProductProvider>
  );
}

export default MyApp;
