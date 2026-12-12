import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Achievements from "@/components/Achievements";
import Certifications from "@/components/Certifications";
import Blogs from "@/components/Blogs";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import PortfolioChatbot from "@/components/PortfolioChatbot";
import {
  PortfolioError,
  PortfolioLoading,
} from "@/components/PortfolioLoadState";
import { PortfolioProvider } from "@/contexts/portfolio-context";
import { usePortfolioQuery } from "@/hooks/use-portfolio-query";

const Index = () => {
  const { data, isPending, isError, error, refetch } = usePortfolioQuery();

  if (isPending) {
    return <PortfolioLoading />;
  }

  if (isError || !data) {
    return (
      <PortfolioError
        message={error instanceof Error ? error.message : "Unknown error"}
        onRetry={() => refetch()}
      />
    );
  }

  return (
    <PortfolioProvider portfolio={data}>
      <div className="min-h-screen">
        <Navbar />
        <Hero />
        <Skills />
        <Projects />
        <Achievements />
        <Certifications />
        <Blogs />
        <Contact />
        <Footer />
        <PortfolioChatbot />
      </div>
    </PortfolioProvider>
  );
};

export default Index;