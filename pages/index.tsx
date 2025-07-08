import { GetStaticProps } from "next";
import { getServices } from "../lib/api";
import Image from "next/image";

type Service = {
  id: string;
  title: string;
  link: string;
  image?: { url: string };
};

type Props = {
  services: Service[];
};

const partners = [
  {
    id: "osg",
    name: "岡田商事",
    logo: "/pictures/okada.png",
    link: "https://www.okada-syouji.com/",
  },
  {
    id: "goen",
    name: "Goen System Vietnam",
    logo: "/pictures/goen.png",
    link: "https://goen-sys.vn/",
  },
  {
    id: "tanaka",
    name: "田中ケミカル",
    logo: "/pictures/tanaka-chemical.png",
    link: "https://www.tanaka-chemical.co.jp/",
  },
  {
    id: "takeuchi",
    name: "Takeuchi Hi-Pack Vietnam",
    logo: "/pictures/takeuchi-hipack.png",
    link: "https://takeuchi-hp.vn/",
  },
  {
    id: "miyazaki",
    name: "Miyazaki",
    logo: "/pictures/miyazaki.png",
    link: "https://www.miyazaki-ss.com/",
  },
  {
    id: "shinwa",
    name: "進和工業",
    logo: "/pictures/shinwa.png",
    link: "http://shinwa-ind.com/",
  },
  {
    id: "goo",
    name: "Goo Chemical",
    logo: "/pictures/goo.png",
    link: "https://www.goo-chem.co.jp/",
  },
  {
    id: "sefar",
    name: "SEFAR",
    logo: "/pictures/sefar.png",
    link: "https://www.sefar.com/en/",
  },
];
/*
上に書いてあるのが、協力会社一覧に表示させる、会社の情報の一覧です。
ページに表示する会社を変更する場合は、協力会社のID、名前、ロゴの写真のロケーションとリンクを、必要に応じて追加したり、削除したりしてください。
Những thông tin được ghi ở trên chính là danh sách thông tin của các công ty hợp tác sẽ được hiển thị trong phần “Danh sách công ty hợp tác”.
Nếu muốn thay đổi các công ty hiển thị trên trang, vui lòng thêm hoặc xóa ID công ty, tên công ty, vị trí ảnh logo và liên kết theo nhu cầu.
*/

export default function Home({ services }: Props) {
  return (
    <>
<header className="fixed-header">
  <h1>
    Công ty TNHH Sản xuất<br /> và Thương Mại Shinmei
  </h1>
  <nav>
    <a href="#home">ホーム</a>
    <a href="#about">会社案内</a>
    <a href="#history">沿革</a>
    <a href="#services">事業内容</a>
    <a href="#contact">お問い合わせ</a>
    <a href="/vn" className="lang-btn">VN</a>
  </nav>
</header>

      <div className="page1" id="home">
        <img src="/pictures/top_img.png" className="top_img" alt="トップ画像" />
        <div className="text-overlay">
          <h2>ようこそ、<br />Shinmeiへ。</h2>
        </div>
      </div>

      <div className="aboutus" id="about">
        <h3>マイナスからのベトナム</h3>
        <p className="explaination">
          日本では電子部品、液晶、タッチパネル、シルク印刷に携わり、
          <br />
          経験を活かすため2015年ベトナムにて法人設立。
          <br />
          ベトナムでも10年を超え最後の砦としてお客様の立場で課題を解決。
          <br />
          市場調査から始まり会社設立、立ち上げと発展に全力でサポートします。
          <br />
          <br />
          SHINMEIの強みは様々な得意分野での強力なパートナー会社と連携し、要求や課題に対応できる体制を構築。
          <br />
          特に金属加工においては自社にて溶接ロボットを活用した製品づくりと、粉体塗装まで内製化、電動バイクのフレーム、
          <br />
          特殊輸送パレット、オリジナル金型棚を得意としています。
        </p>
      </div>

      <div className="history" id="history">
        <img src="/pictures/history_jp.svg" alt="沿革" />
      </div>

      <div className="services" id="services">
        <section className="service-list">
          {services.map((service) => {
            const imageUrl = service.image?.url ?? null;
            return (
              <a key={service.id} href={service.link} className="service-item">
                {imageUrl ? (
                  <div
                    className="service-image"
                    style={{
                      backgroundImage: `url(${imageUrl})`,
                    }}
                  >
                    <span className="overlay-text">{service.title}</span>
                  </div>
                ) : (
                  <div className="service-image">
                    <span className="service-name">{service.title}</span>
                  </div>
                )}
              </a>
            );
          })}
        </section>
      </div>

      <div className="partners">
        <h4>協力会社</h4>
        <div className="partner-list">
          {partners.map((partner) => (
            <a
              href={partner.link}
              key={partner.id}
              className="partner-item"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img src={partner.logo} alt={partner.name} className="partner-logo" />
            </a>
          ))}
        </div>
      </div>

<footer className="footer" id="contact">
  <div className="footer-container">
    <div className="footer-left">
<iframe src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d14895.10639777745!2d105.793132!3d21.041623!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3135ab330a6e6923%3A0x4ac12a8ec633fe32!2zMzAgUC4gxJDhurduZyBUaMO5eSBUcsOibSwgQ-G7lSBOaHXhur8sIELhuq9jIFThu6sgTGnDqm0sIEjDoCBO4buZaSwgVmnhu4d0IE5hbQ!5e0!3m2!1svi!2sus!4v1751539661268!5m2!1svi!2sus" 
        width="600" height="450" 
        loading="lazy" 
        referrerpolicy="no-referrer-when-downgrade">
        </iframe>
<iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3718.6186077835405!2d105.66796302584554!3d21.246967280247112!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3134fb9988057125%3A0xa4732e6deb6941b7!2zTeG7mSDEkOG6oW8sIMSQ4bqhbyDEkOG7qWMsIELDrG5oIFh1ecOqbiBEaXN0cmljdCwgVsSpbmggUGjDumMsIFZpZXRuYW0!5e0!3m2!1sen!2sus!4v1751539727418!5m2!1sen!2sus" 
        width="600" 
        height="450" 
        allowfullscreen="" 
        loading="lazy" 
        referrerpolicy="no-referrer-when-downgrade">
        </iframe>
    </div>
    <div className="footer-right">
      <p className="company-name">SHINMEI 有限会社</p>
      <p>Office:<br /> 5Floor, No.30, Dang Thuy Tram Street, Dich Vong Hau Ward, Cau Giay Dist, Ha Noi City</p>
      <p>Factory:<br />Mo Dao Village, Dao Duc Commune, Binh Xuyen District, Vinh Phuc Province, Viet Nam.</p>
      <p>Phone:<br />02466861683</p>
      <p>Email:<br />nishiyama@shinmeism.com</p>
    </div>
  </div>
</footer>
    </>
  );  
}

export const getStaticProps: GetStaticProps<Props> = async () => {
  const services = await getServices();

  return {
    props: {
      services,
    },
  };
};
