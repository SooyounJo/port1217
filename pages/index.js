import Head from "next/head";
import Portfolio from "@/components/portfolio/Portfolio";

export default function Home() {
  return (
    <>
      <Head>
        <title>Portfolio</title>
        <meta name="viewport" content="width=device-width,initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <Portfolio />
    </>
  );
}
