import Link from "next/link";
import { HISTORY } from "@/data/history";
import styles from "../styles/history.module.css";
import { SERVICES_JP } from "@/data/homeServices";

const partners = [
  { id: "osg", name: "岡田商事", logo: "/pictures/okada.png",             link: "https://www.okada-syouji.com/" },
  { id: "goen", name: "Goen System Vietnam", logo: "/pictures/goen.png",  link: "https://sodaisystem.co.jp/" },
  { id: "takeuchi", name: "Takeuchi Hi-Pack Vietnam", logo: "/pictures/takeuchi-hipack.png", link: "https://takeuchi-hp.vn/" },
  { id: "miyazaki", name: "Miyazaki", logo: "/pictures/miyazaki.png",    link: "https://www.miyazaki-ss.com/" },
  { id: "shinwa", name: "進和工業", logo: "/pictures/shinwa.png",        link: "http://shinwa-ind.com/" },
  { id: "goo", name: "Goo Chemical", logo: "/pictures/goo.png",          link: "https://www.goo-chem.co.jp/" },
  { id: "sefar", name: "SEFAR", logo: "/pictures/sefar.png",             link: "https://www.sefar.com/en/" },
  { id: "napaco", name: "Napaco", logo: "/pictures/napaco.png",          link: "https://www.napaco.com.vn/" },
  { id: "sti", name: "STI", logo: "/pictures/stivn.png",                 link: "https://stivietnam.com/" },
  { id: "Ohara", name: "OharaPress", logo: "/pictures/ohara-press.png",  link: "http://www.oharavietnam.com/" },
  { id: "aks", name: "AKS VINA", logo: "/pictures/aks.png",              link: "https://aksvina.com.vn/" },
];

export default function Home() {
  return (
    <>
      <header className="fixed-header" role="banner">
        <h1>Shinmei有限会社</h1>
        <nav aria-label="サイト内ナビゲーション">
          <a href="#home">ホーム</a>
          <a href="#about">会社案内</a>
          <a href="#history">時系列年表</a>
          <a href="#services">事業内容</a>
          <a href="#contact">お問い合わせ</a>
          <Link href="/vn" className="lang-btn" aria-label="ベトナム語サイトへ">
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              viewBox="0 0 900 600" 
              width="26" 
              height="18" 
              style={{ verticalAlign: 'middle', border: '1px solid #ccc', borderRadius: '2px' }}
            >
              <rect width="900" height="600" fill="#da251d"/>
              <path d="M450 120l91.6 281.9-239.8-174.2h296.4L358.4 401.9z" fill="#ff0"/>
            </svg>
          </Link>

        </nav>
      </header>

      {/* ヒーロー */}
      <section id="home" className="hero">
        <img src="/pictures/top_img.png" className="top_img" alt="トップ画像" />
        <div className="text-overlay">
          <h2>
            ようこそ、<br />Shinmeiへ。
          </h2>
        </div>
      </section>

      {/* 会社案内（メッセージ） */}
      <div className="aboutus" id="about">
        <h3>マイナスからのベトナム</h3>
        <p className="explaination">
          日本では電子部品、液晶、タッチパネル、シルク印刷、ウェット設備に携わり、
          <br />
          経験を活かすため2015年ベトナムにて法人設立。
          <br />
          ベトナムでも10年を超え最後の砦としてお客様の立場で課題を解決。
          <br />
          市場調査から始まり会社設立、立ち上げと発展に全力でサポートします。
          <br />
          SHINMEIの強みは様々な得意分野での強力なパートナー会社と連携し、要求や課題に対応できる体制を構築。
          <br />
          特に金属加工においては自社にて溶接ロボットを活用した製品づくりと、粉体塗装まで内製化、電動バイクのフレーム、
          <br />
          特殊輸送パレット、オリジナル金型棚を得意としています。
        </p>
      </div>

      {/* ▼▼▼ 会社概要（横並びリスト形式） ▼▼▼ */}
      <section className="company-profile-section">
        <div className="container">
          <h3 className="profile-title">会社概要</h3>
          <div className="profile-card">
            <dl className="profile-list">
              <div className="profile-row">
                <dt>会社名</dt>
                <dd>SHINMEI PRODUCTION AND TRADING CO.,LTD</dd>
              </div>

              <div className="profile-row">
                <dt>Office</dt>
                <dd>
                  2F, N07B2 Thanh Binh Building, Thanh Thai Str., Dich Vong Ward, Cau Giay Dist., HaNoi.
                </dd>
              </div>

              <div className="profile-row">
                <dt>Factory</dt>
                <dd>
                  Mo Dao Village, Dao Duc Commune, Binh Xuyen District, Vinh Phuc Province, Viet Nam.
                </dd>
              </div>

              <div className="profile-row">
                <dt>設立日</dt>
                <dd>2015年2月</dd>
              </div>

              <div className="profile-row">
                <dt>代表者</dt>
                <dd>西山 勝巳</dd>
              </div>

              <div className="profile-row">
                <dt>従業員数</dt>
                <dd>40</dd>
              </div>

              <div className="profile-row">
                <dt>資本金</dt>
                <dd>150,000 $</dd>
              </div>

              <div className="profile-row">
                <dt>取引銀行</dt>
                <dd>VietinBank</dd>
              </div>

              <div className="profile-row">
                <dt>電話番号</dt>
                <dd>02466663559</dd>
              </div>
              <div className="profile-row">
                <dt>TAX-code</dt>
                <dd>2500662118</dd>
              </div>
            </dl>
          </div>
        </div>

        <style jsx>{`
          .company-profile-section {
            padding: 60px 20px;
          }
          .container {
            max-width: 900px;
            margin: 0 auto;
          }
          .profile-title {
            font-size: 2rem;
            color: #007c00;
            text-align: center;
            margin-bottom: 40px;
            font-weight: bold;
            text-shadow: 1px 1px 2px rgba(0,0,0,0.1);
          }
          .profile-card {
            background-color: #fff;
            padding: 40px;
            border-radius: 12px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.05);
          }
          .profile-list {
            display: flex;
            flex-direction: column;
            gap: 20px;
          }
          .profile-row {
            display: flex;
            align-items: flex-start;
            border-bottom: 1px solid #f0f0f0;
            padding-bottom: 20px;
          }
          .profile-row:last-child {
            border-bottom: none;
            padding-bottom: 0;
          }
          .profile-list dt {
            width: 140px;
            min-width: 140px;
            font-weight: bold;
            color: #007c00;
            line-height: 1.6;
          }
          .profile-list dd {
            margin: 0;
            flex: 1;
            line-height: 1.6;
            color: #333;
            word-break: break-word;
          }

          /* スマホ対応 */
          @media (max-width: 600px) {
            .company-profile-section {
              padding: 40px 16px;
            }
            .profile-card {
              padding: 24px;
            }
            .profile-row {
              gap: 10px;
              padding-bottom: 16px;
            }
            .profile-list dt {
              width: 100px;
              min-width: 100px;
              font-size: 0.95rem;
            }
            .profile-list dd {
              font-size: 0.95rem;
            }
          }
        `}</style>
      </section>

      {/* 沿革 */}
      <section className={styles.history} id="history" aria-label="沿革">
        <h3 className={styles.historyTitle}>時系列年表</h3>
        <div className={styles.timeline}>
          {HISTORY.map((block) => (
            <section key={block.year} className={styles.yearBlock} id={`year-${block.year}`}>
              <div className={styles.yearBadge}>{block.year}</div>
              <ul className={styles.items}>
                {block.items.map((it, i) => {
                  const isExternal = !!it.slug && it.slug.startsWith("http");
                  const href =
                    isExternal
                      ? it.slug!
                      : it.slug
                      ? `/services/${it.slug}${it.hash ? `#${it.hash}` : ""}`
                      : undefined;

                  const text = (
                    <span
                      className={styles.content}
                      dangerouslySetInnerHTML={{ __html: it.html }}
                    />
                  );

                  return (
                    <li key={`${block.year}-${i}`} className={styles.item}>
                      <div className={styles.month}>{it.month ?? ""}</div>

                      {href ? (
                        isExternal ? (
                          <a
                            href={href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={styles.contentCard}
                            aria-label={`${block.year}年 ${it.month ?? ""} の外部リンク`}
                          >
                            {text}
                          </a>
                        ) : (
                          <Link
                            href={href}
                            className={styles.contentCard}
                            aria-label={`${block.year}年 ${it.month ?? ""} の詳細へ`}
                            prefetch
                          >
                            {text}
                          </Link>
                        )
                      ) : (
                        <span className={styles.contentCard}>
                          {text}
                        </span>
                      )}
                    </li>
                  );
                })}
              </ul>
            </section>
          ))}
        </div>
      </section>

      {/* 事業内容 */}
      <div className="services" id="services">
        <h4>事業内容</h4>
        <section className="service-list">
          {SERVICES_JP.map((service) => {
            const imageUrl = service.image ?? null;
            const isExternal = service.link.startsWith("http");

            return (
              <a
                key={service.id}
                href={service.link}
                className="service-item"
                target={isExternal ? "_blank" : undefined}
                rel={isExternal ? "noopener noreferrer" : undefined}
              >
                {imageUrl ? (
                  <div
                    className="service-image"
                    style={{ backgroundImage: `url(${imageUrl})` }}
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

      {/* 協力会社 */}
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

      {/* フッター */}
      <footer className="footer" id="contact">
        <div className="footer-container">
          <div className="footer-left">
            <div className="map-container"> 
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d14895.10639777745!2d105.793132!3d21.041623!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3135ab330a6e6923%3A0x4ac12a8ec633fe32!2zMzAgUC4gxJDhurduZyBUaMO5eSBUcsOibSwgQ-G7lSBOaHXhur8sIELhuq9jIFThu6sgTGnDqm0sIEjDoCBO4buZaSwgVmnhu4d0IE5hbQ!5e0!3m2!1svi!2sus!4v1751539661268!5m2!1svi!2sus"
                width="400"
                height="335"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Shinmei Hanoi Office"
              ></iframe>
            </div>
            <div className="map-container">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d14862.962469877379!2d105.62443100000002!3d21.360724!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3134e5b7010f4aeb%3A0x964405e741844345!2zQ8O0bmcgdHkgQ1AgU-G6o24geHXhuqV0IFRo4budaSB0cmFuZyBDYW8gY-G6pXAgR2lvdmFubmk!5e0!3m2!1sja!2sus!4v1779684228778!5m2!1sja!2sus"
                width="400"
                height="335"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Shinmei Factory"
              ></iframe>
            </div>
          </div>
          <div className="footer-right">
            <p className="company-name">Shinmei 有限会社</p>
            <p>
              Office:<br /> 5Floor, No.30, Dang Thuy Tram Street, Dich Vong Hau Ward, Cau Giay Dist, Ha Noi City
            </p>
            <p>
              Factory:<br />Mo Dao Village, Dao Duc Commune, Binh Xuyen District, Vinh Phuc Province, Viet Nam.
            </p>
            <p>
              Phone:<br />02466861683
            </p>
            <p>
              Email:<br />
              <a href="mailto:nishiyama@shinmeism.com?subject=Shinmeiへのお問い合わせ">nishiyama@shinmeism.com</a>
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}