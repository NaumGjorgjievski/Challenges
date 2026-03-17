import type { NextPage } from "next";
import Head from "next/head";
import PageTitle from "../components/PageTitle";

interface AboutProps {
  about: any;
}

const About: NextPage<AboutProps> = ({ about }) => {
  return (
    <>
      <Head>
        <title>Store - About</title>
      </Head>

      <PageTitle title="About" />

      <section className="bg0 p-t-75 p-b-120">
        <div className="container">
          <div className="row p-b-148">
            <div className="col-md-7 col-lg-8">
              <div className="p-t-7 p-r-85 p-r-15-lg p-r-0-md">
                <h3 className="mtext-111 cl2 p-b-16">{about.title}</h3>

                <p className="stext-113 cl6 p-b-26">{about.fifth_content}</p>

                <p className="stext-113 cl6 p-b-26">{about.second_content}</p>

                <p className="stext-113 cl6 p-b-26">{about.third_content}</p>
              </div>
            </div>

            <div className="col-11 col-md-5 col-lg-4 m-lr-auto">
              <div className="how-bor1">
                <div className="hov-img0">
                  <img src={about.first_image} alt="IMG" />
                </div>
              </div>
            </div>
          </div>

          <div className="row">
            <div className="order-md-2 col-md-7 col-lg-8 p-b-30">
              <div className="p-t-7 p-l-85 p-l-15-lg p-l-0-md">
                <h3 className="mtext-111 cl2 p-b-16">{about.second_title}</h3>

                <p className="stext-113 cl6 p-b-26">{about.fourth_content}</p>

                <div className="bor16 p-l-29 p-b-9 m-t-22">
                  <p className="stext-114 cl6 p-r-40 p-b-11">
                    {about.fifth_content}
                  </p>

                  <span className="stext-111 cl8">{about.author}</span>
                </div>
              </div>
            </div>

            <div className="order-md-1 col-11 col-md-5 col-lg-4 m-lr-auto p-b-30">
              <div className="how-bor2">
                <div className="hov-img0">
                  <img src={about.second_image} alt="IMG" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export async function getStaticProps() {
  const res = await fetch("http://localhost:5001/about_page");
  const about = await res.json();

  return {
    props: {
      about,
    },
  };
}

export default About;
