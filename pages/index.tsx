import type { GetStaticProps, NextPage } from "next";
import { Activity } from "react-activity-calendar";
import Head from "next/head";
import { Navbar } from "../components/Navbar";
import Splash from "../components/Splash";
import About from "../components/About";
import { Footer } from "../components/Footer";
import Projects from "../components/Projects";
import { getActivity } from "../components/GitHubActivity";
import Skills from "../components/Skills";
import Experience from "../components/Experience";

interface HomeProps {
  activity: Activity[] | null;
}

// Rebuilt in the background once a day to keep the GitHub calendar current
export const getStaticProps: GetStaticProps<HomeProps> = async () => {
  const activity = await getActivity();
  return { props: { activity }, revalidate: activity ? 86400 : 600 };
};

const Home: NextPage<HomeProps> = ({ activity }) => {
  return (
    <main>
      <Head>
        <title>David Chen</title>
        <meta
          name="description"
          content="David Chen Personal Portfolio Website"
        />
        <link rel="icon" href="/favicon.ico" />
        <meta property="og:title" content="David Chen" />
        <meta property="og:url" content="https://davidxchen.com" />
        <meta property="og:type" content="website" />
        <meta
          property="og:description"
          content="David Chen Personal Portfolio Website"
        />
        <meta
          property="og:image"
          content="https://davidxchen.com/images/Tropical-sunset.png"
        />
      </Head>
      <Navbar />
      <Splash />
      <About />
      <Experience />
      <Projects />
      <Skills activity={activity} />
      <Footer />
    </main>
  );
};

export default Home;
