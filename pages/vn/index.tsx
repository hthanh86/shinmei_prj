import Link from "next/link";
import { HISTORY_VN as HISTORY } from "@/data/history"; // 修正ポイント：ベトナム語データをインポート
import styles from "../../styles/history.module.css";
import { SERVICES_JP } from "@/data/homeServices";

// パートナー企業のリスト
const partners = [
  { id: "osg", name: "Okada Shoji", logo: "/pictures/okada.png", link: "https://www.okada-syouji.com/" },
  { id: "goen", name: "Goen System Vietnam", logo: "/pictures/goen.png", link: "https://goen-sys.vn/" },
  { id: "takeuchi", name: "Takeuchi Hi-Pack Vietnam", logo: "/pictures/takeuchi-hipack.png", link: "https://takeuchi-hp.vn/" },
  { id: "miyazaki", name: "Miyazaki", logo: "/pictures/miyazaki.png", link: "https://www.miyazaki-ss.com/" },
  { id: "shinwa", name: "Shinwa Kogyo", logo: "/pictures/shinwa.png", link: "http://shinwa-ind.com/" },
  { id: "goo", name: "Goo Chemical", logo: "/pictures/goo.png", link: "https://www.goo-chem.co.jp/" },
  { id: "sefar", name: "SEFAR", logo: "/pictures/sefar.png", link: "https://www.sefar.com/en/" },
  { id: "napaco", name: "Napaco", logo: "/pictures/napaco.png", link: "https://www.napaco.com.vn/" },
  { id: "sti", name: "STI", logo: "/pictures/stivn.png", link: "https://stivietnam.com/" },
  { id: "Ohara", name: "OharaPress", logo: "/pictures/ohara-press.png", link: "http://www.oharavietnam.com/" },
  { id: "aks", name: "AKS VINA", logo: "/pictures/aks.png",              link: "https://aksvina.com.vn/" },
];

export default function Home() {
  return (
    <>
      <header className="fixed-header" role="banner">
        <h1>Công ty TNHH Shinmei</h1>
        <nav aria-label="Điều hướng trang web">
          <a href="#home">Trang chủ</a>
          <a href="#about">Giới thiệu công ty</a>
          <a href="#history">Lịch sử hình thành</a>
          <a href="#services">Lĩnh vực kinh doanh</a>
          <a href="#contact">Liên hệ</a>
          <Link href="/" className="lang-btn" aria-label="Đến trang tiếng Nhật">JP</Link>
        </nav>
      </header>

      <section id="home" className="hero">
        <img src="/pictures/top_img.png" className="top_img" alt="Hình ảnh trang chủ" />
        <div className="text-overlay">
          <h2>Chào mừng bạn đến với<br />Shinmei.</h2>
        </div>
      </section>

      <div className="aboutus" id="about">
        <h3>Bắt đầu từ con số âm tại Việt Nam</h3>
        <p className="explaination">
          Tại Nhật Bản, chúng tôi đã tham gia vào lĩnh vực linh kiện điện tử, màn hình tinh thể lỏng, bảng điều khiển cảm ứng, in lụa và thiết bị ướt.
          <br />Để phát huy những kinh nghiệm đó, chúng tôi đã thành lập pháp nhân tại Việt Nam vào năm 2015.
          <br />Với hơn 10 năm hoạt động tại Việt Nam, chúng tôi luôn đứng trên lập trường của khách hàng để giải quyết các vấn đề như một "thành trì cuối cùng".
          <br />Bắt đầu từ nghiên cứu thị trường, chúng tôi hỗ trợ hết mình cho việc thành lập, khởi động và phát triển công ty.
          <br />Thế mạnh của SHINMEI là thiết lập hệ thống có thể đáp ứng mọi yêu cầu và thách thức thông qua sự liên kết chặt chẽ với các đối tác mạnh trong nhiều lĩnh vực chuyên môn khác nhau.
          <br />Đặc biệt trong lĩnh vực gia công kim loại, chúng tôi tự sản xuất các sản phẩm sử dụng robot hàn và nội bộ hóa quy trình sơn tĩnh điện bột.
          <br />Chúng tôi có thế mạnh về khung xe máy điện, pallet vận chuyển đặc biệt và kệ khuôn mẫu độc quyền.
        </p>
      </div>

      {/* 会社概要セクション（CSS込み） */}
      <section className="company-profile-section">
        <div className="container">
          <h3 className="profile-title">Thông tin công ty</h3>
          <div className="profile-card">
            <dl className="profile-list">
              <div className="profile-row"><dt>Tên công ty</dt><dd>CÔNG TY TNHH SẢN XUẤT VÀ THƯƠNG MẠI SHINMEI</dd></div>
              <div className="profile-row"><dt>Văn phòng</dt><dd>Tầng 5, Số 30, Phố Đặng Thùy Trâm, Phường Dịch Vọng Hậu, Quận Cầu Giấy, Hà Nội.</dd></div>
              <div className="profile-row"><dt>Nhà máy</dt><dd>Thôn Mộ Đạo, Xã Đạo Đức, Huyện Bình Xuyên, Tỉnh Vĩnh Phúc, Việt Nam.</dd></div>
              <div className="profile-row"><dt>Ngày thành lập</dt><dd>Tháng 2 năm 2015</dd></div>
              <div className="profile-row"><dt>Người đại diện</dt><dd>Nishiyama Katsumi</dd></div>
              <div className="profile-row"><dt>Số lượng nhân viên</dt><dd>40</dd></div>
              <div className="profile-row"><dt>Vốn điều lệ</dt><dd>150,000 $</dd></div>
              <div className="profile-row"><dt>Ngân hàng giao dịch</dt><dd>VietinBank</dd></div>
              <div className="profile-row"><dt>Số điện thoại</dt><dd>02466663559</dd></div>
              <div className="profile-row"><dt>Mã số thuế</dt><dd>02466663559</dd></div>
            </dl>
          </div>
        </div>
        <style jsx>{`
          .company-profile-section { padding: 60px 20px; }
          .container { max-width: 900px; margin: 0 auto; }
          .profile-title { font-size: 2rem; color: #007c00; text-align: center; margin-bottom: 40px; font-weight: bold; text-shadow: 1px 1px 2px rgba(0,0,0,0.1); }
          .profile-card { background-color: #fff; padding: 40px; border-radius: 12px; box-shadow: 0 4px 12px rgba(0,0,0,0.05); }
          .profile-list { display: flex; flex-direction: column; gap: 20px; }
          .profile-row { display: flex; align-items: flex-start; border-bottom: 1px solid #f0f0f0; padding-bottom: 20px; }
          .profile-row:last-child { border-bottom: none; padding-bottom: 0; }
          .profile-list dt { width: 140px; min-width: 140px; font-weight: bold; color: #007c00; line-height: 1.6; }
          .profile-list dd { margin: 0; flex: 1; line-height: 1.6; color: #333; word-break: break-word; }
          @media (max-width: 600px) {
            .company-profile-section { padding: 40px 16px; }
            .profile-card { padding: 24px; }
            .profile-row { gap: 10px; padding-bottom: 16px; }
            .profile-list dt { width: 100px; min-width: 100px; font-size: 0.95rem; }
            .profile-list dd { font-size: 0.95rem; }
          }
        `}</style>
      </section>

      {/* 時系列年表セクション */}
      <section className={styles.history} id="history" aria-label="Lịch sử">
        <h3 className={styles.historyTitle}>Lịch sử hình thành</h3>
        <div className={styles.timeline}>
          {HISTORY.map((block) => (
            <section key={block.year} className={styles.yearBlock} id={`year-${block.year}`}>
              <div className={styles.yearBadge}>{block.year}</div>
              <ul className={styles.items}>
                {block.items.map((it, i) => {
                  const isExternal = !!it.slug && it.slug.startsWith("http");
                  const href = isExternal ? it.slug! : it.slug ? `/services/${it.slug}${it.hash ? `#${it.hash}` : ""}` : undefined;
                  const text = <span className={styles.content} dangerouslySetInnerHTML={{ __html: it.html }} />;

                  return (
                    <li key={`${block.year}-${i}`} className={styles.item}>
                      <div className={styles.month}>{it.month ?? ""}</div>
                      {href ? (
                        <Link href={href} className={styles.contentCard} aria-label={`Chi tiết năm ${block.year} ${it.month ?? ""}`}>
                          {text}
                        </Link>
                      ) : (
                        <span className={styles.contentCard}>{text}</span>
                      )}
                    </li>
                  );
                })}
              </ul>
            </section>
          ))}
        </div>
      </section>

      <div className="services" id="services">
        <h4>Lĩnh vực kinh doanh</h4>
        <section className="service-list">
          {SERVICES_JP.map((service) => (
            <a key={service.id} href={service.link} className="service-item">
              <div className="service-image" style={{ backgroundImage: `url(${service.image})` }}>
                <span className="overlay-text">{service.title}</span>
              </div>
            </a>
          ))}
        </section>
      </div>

      <div className="partners">
        <h4>Đối tác hợp tác</h4>
        <div className="partner-list">
          {partners.map((p) => (
            <a href={p.link} key={p.id} className="partner-item" target="_blank" rel="noopener noreferrer">
              <img src={p.logo} alt={p.name} className="partner-logo" />
            </a>
          ))}
        </div>
      </div>

      <footer className="footer" id="contact">
        <div className="footer-container">
          <div className="footer-right">
            <p className="company-name">Công ty TNHH Shinmei</p>
            <p>Văn phòng: Tầng 5, Số 30, Phố Đặng Thùy Trâm, Phường Dịch Vọng Hậu, Quận Cầu Giấy, Hà Nội.</p>
            <p>Điện thoại: 02466861683</p>
            <p>Email: <a href="mailto:nishiyama@shinmeism.com">nishiyama@shinmeism.com</a></p>
          </div>
        </div>
      </footer>
    </>
  );
}