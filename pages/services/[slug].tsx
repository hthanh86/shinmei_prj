import { GetStaticPaths, GetStaticProps } from "next";
import { getServiceDetailSlugs, getServiceDetail } from "../../lib/api";

type ServiceDetail = {
  id: string;
  title: string;
  description: string;
  content: string;
  mainimage?: { url: string };
  slug: string;
};

type Props = {
  service: ServiceDetail;
};

export default function ServicePage({ service }: Props) {
  return (
    <>
      <header className="fixed-header">
        <h1>
          Công ty TNHH Sản xuất<br /> và Thương Mại Shinmei
        </h1>
        <nav>
          <a href="/">ホーム</a>
          <a href="/#about">会社案内</a>
          <a href="/#history">沿革</a>
          <a href="/#services">事業内容</a>
          <a href="/#contact">お問い合わせ</a>
          <a href="/vn" className="lang-btn">VN</a>
        </nav>
      </header>

      <main className="service-detail">
        <h2 className="service-title">{service.title}</h2>
        <p className="service-description">{service.description}</p>
        {service.mainimage && (
          <div className="image-wrapper">
            <img
              src={service.mainimage.url}
              alt={service.title}
              className="service-detail-image"
            />
          </div>
        )}
        <div
          className="service-content"
          dangerouslySetInnerHTML={{ __html: service.content }}
        />
      </main>

      <footer className="footer" id="contact">
        <div></div>
      </footer>
    </>
  );
}

export const getStaticPaths: GetStaticPaths = async () => {
  const slugs = await getServiceDetailSlugs();
  const paths = slugs.map((service) => ({
    params: { slug: service.slug },
  }));
  return { paths, fallback: false };
};

export const getStaticProps: GetStaticProps = async ({ params }) => {
  const service = await getServiceDetail(params?.slug as string);
  return {
    props: { service },
  };
};
