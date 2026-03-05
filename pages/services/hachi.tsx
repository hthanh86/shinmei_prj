// pages/services/rent-a-car.tsx
import Head from "next/head";
import Link from "next/link";

export default function RentACarPage() {
  const headTitle = "レンタカー";

  return (
    <>
      <Head>
        <title>{headTitle} | Services</title>
        <meta name="description" content="COEDO HACHIプロジェクトサポート" />
      </Head>

      {/* ヘッダー（[slug].tsx と同じ構造） */}
      <header className="fixed-header">
        <h1>
          Công ty TNHH Sản xuất<br /> và Thương Mại Shinmei
        </h1>
        <nav>
          <Link href="/">ホーム</Link>
          <Link href="/#about">会社案内</Link>
          <Link href="/#history">沿革</Link>
          <Link href="/#services">事業内容</Link>
          <Link href="/#contact">お問い合わせ</Link>
          <Link href="/vn" className="lang-btn">VN</Link>
        </nav>
      </header>

<main className="container">
  <div className="pdfWrap">
    <object
      data="/pdfs/hachi_VNJP.pdf#zoom=90"
      type="application/pdf"
      className="pdfFrame"
    >
    <object
      data="/pdfs/hachi_VNEN.pdf#zoom=90"
      type="application/pdf"
      className="pdfFrame"
    ></object>
      {/* Fallback（PDF埋め込み非対応ブラウザ用） */}
      <p>PDFを表示できない環境です。<a href="/pdfs/rentacar.pdf" download>こちらからダウンロード</a>してください。</p>
    </object>
  </div>

</main>

      {/* フッター（[slug].tsx と同じ構造） */}
      <footer className="footer">
        <nav>
          <Link href="/">ホーム</Link>
          <Link href="/#about">会社案内</Link>
          <Link href="/#history">沿革</Link>
          <Link href="/#services">事業内容</Link>
          <Link href="/#contact">お問い合わせ</Link>
          <Link href="/vn" className="lang-btn">VN</Link>
        </nav>
      </footer>

  <style jsx>{`
    .container {
      max-width: 100%;
      margin: 0;
      padding-top: 5vh;
    }

    .pdfWrap {
      position: relative;
      width: 100%;
      height: calc(100vh - 100px); 
      margin: 0 auto;
      display: flex;
      justify-content: center;
      align-items: center;
    }

    .pdfFrame {
      width: 90vw;          /* ← 横幅をほぼ全体に */
      height: 100%;
      border: none;
      border-radius: 12px;
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
    }

    @media (max-width: 768px) {
      .pdfFrame {
        width: 100vw;       /* スマホでは全幅に */
        height: calc(100vh - 140px);
      }
    }
  `}</style>
    </>
  );
}
