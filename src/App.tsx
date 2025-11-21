import {
  AboutSection,
  FeatureSection,
  Footer,
  Header,
  HeroSection,
  MiniFeatureSection,
} from "./layouts";
import GlobalStyle from "./styles/GlobalStyles";

function App() {
  return (
    <>
      <GlobalStyle />
      <Header />
      <main>
        <HeroSection />
        <AboutSection />
        <MiniFeatureSection />
        <FeatureSection />
      </main>
      <Footer />
    </>
  );
}

export default App;
