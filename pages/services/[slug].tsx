import type { GetStaticPaths, GetStaticProps } from "next";
import Head from "next/head";
import Link from "next/link";
import Image from "next/image";
import {
  allSlugs,
  bySlug,
  type ServicePage,
  type Block,
  type VideoItem,
} from "../../src/data/services";

/* === default export === */
export default function ServicePageView({ page }: { page: ServicePage }) {
  const hero = page.blocks.find((b) => b.type === "hero") as
    | Extract<Block, { type: "hero" }>
    | undefined;
  const headTitle = hero?.title ?? page.slug;

  return (
    <>
      <Head>
        <title>{headTitle} | Services</title>
        <meta name="description" content={hero?.subtitle || headTitle} />
      </Head>

      {/* ヘッダー（埋め込み） */}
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
          {/* 言語切り替えボタン（日の丸） */}
          <Link href="/vn" className="lang-btn" aria-label="ベトナム語サイトへ">
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              viewBox="0 0 900 600" 
              width="36" 
              height="24" 
              style={{ verticalAlign: 'middle', border: '1px solid #ccc', borderRadius: '2px' }}
            >
              <rect width="900" height="600" fill="#da251d"/>
              <path d="M450 120l91.6 281.9-239.8-174.2h296.4L358.4 401.9z" fill="#ff0"/>
            </svg>
          </Link>
        </nav>
      </header>

      <main className="container">
        {page.blocks.map((b, i) => (
          <BlockView key={i} block={b} slug={page.slug} />
        ))}
      </main>

      {/* フッター（埋め込み） */}
      <footer className="footer">
        <nav>
          <Link href="/">ホーム</Link>
          <Link href="/#about">会社案内</Link>
          <Link href="/#history">沿革と経歴</Link>
          <Link href="/#services">事業内容</Link>
          <Link href="/#contact">お問い合わせ</Link>
          {/* 言語切り替えボタン（日の丸） */}
          <Link href="/vn" className="lang-btn" aria-label="ベトナム語サイトへ">
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              viewBox="0 0 900 600" 
              width="36" 
              height="24" 
              style={{ verticalAlign: 'middle', border: '1px solid #ccc', borderRadius: '2px' }}
            >
              <rect width="900" height="600" fill="#da251d"/>
              <path d="M450 120l91.6 281.9-239.8-174.2h296.4L358.4 401.9z" fill="#ff0"/>
            </svg>
          </Link>
        </nav>
      </footer>

      <style jsx>{`
        .container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 24px;
          margin-top: 88px; /* 固定ヘッダー分の余白 */
        }
        
        /* ▼▼▼ h2 と h3 のスタイル（緑色＋影） ▼▼▼ */
        .container :global(h2),
        .container :global(h3) {
          font-size: 2rem;
          font-weight: bold;
          margin-top: 40px;
          margin-bottom: 16px;
          line-height: 1.3;
          color: #007c00;
          
          /* 文字の影（シャドウ） */
          text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.25);
        }

        /* 最初の要素だけ上の余白を消す調整 */
        .container > :global(section:first-child) :global(h2),
        .container > :global(section:first-child) :global(h3) {
          margin-top: 0;
        }
      `}</style>
    </>
  );
}

/* === ブロック描画 === */
function BlockView({ block, slug }: { block: Block; slug: string }) {
  if (block.type === "hero") {
    return (
      <section id={(block as any).id} style={{ marginBottom: 24 }}>
        <h2>{(block as any).title}</h2>
        {(block as any).subtitle && (
          <p style={{ opacity: 0.8, marginBottom: 16 }}>{(block as any).subtitle}</p>
        )}
        {(block as any).image && (
          <figure style={{ margin: 0 }}>
            <Image
              src={`/pictures/${slug}/${(block as any).image.file}`}
              alt={(block as any).image.caption || (block as any).title}
              width={1600}
              height={900}
              style={{ width: "100%", height: "auto", borderRadius: 12 }}
              priority
            />
            {(block as any).image.caption && (
              <figcaption className="cap">{(block as any).image.caption}</figcaption>
            )}
          </figure>
        )}
      </section>
    );
  }

  if (block.type === "text") {
    return <section dangerouslySetInnerHTML={{ __html: (block as any).html }} />;
  }

  if (block.type === "image") {
    const img = (block as any).image;
    return (
      <figure style={{ margin: "0 auto 24px", textAlign: "center", maxWidth: 960 }}>
        <Image
          src={`/pictures/${slug}/${img.file}`}
          alt={img.caption || "image"}
          width={1600}
          height={1000}
          style={{ width: "100%", height: "auto", borderRadius: 18 }}
          priority
        />
        {img.caption && <figcaption className="cap" style={{ paddingTop: 10 }}>{img.caption}</figcaption>}
      </figure>
    );
  }

  if (block.type === "gallery") {
    const g = block as any;
    const layout = (g.layout as "grid" | "vertical-center" | undefined) ?? "grid";
    if (layout === "vertical-center") {
      return <VerticalGallery slug={slug} images={g.images} />;
    }
    return <GridGallery slug={slug} images={g.images} fit={g.fit} />;
  }

  if (block.type === "video-gallery") {
    const v = block as any;
    return <VideoGallery videos={v.videos} title={v.title} />;
  }

  if (block.type === "embed") {
    const e = block as any;
    return (
      <section>
        {e.title && <h3>{e.title}</h3>}
        <div className="embedWrap">
          <iframe
            src={e.url}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        </div>

        <style jsx>{`
          .embedWrap {
            width: 20vw;             
            aspect-ratio: 16 / 9;    
            margin: 0 auto;          
            border-radius: 12px;
            overflow: hidden;
          }

          .embedWrap iframe {
            width: 100%;
            height: 100%;
            border: 0;
            display: block;
          }

          @media (max-width: 768px) {
            .embedWrap {
              width: 80vw;
            }
          }
        `}</style>
      </section>
    );
  }

  if (block.type === "pdf") {
  return (
    <div className="pdfWrap">
      <object
        data={block.src}
        type="application/pdf"
        className="pdfFrame"
      >
        <p>
          PDFを表示できない環境です。
          <a href={block.download || block.src} download>
            こちらからダウンロード
          </a>
          してください。
        </p>
      </object>

      <style jsx>{`
        .pdfWrap {
          width: 100%;
          max-width: 1200px;
          margin: 40px auto 0;
        }

        .pdfFrame {
          display: block;
          width: 100%;
          height: 100vh;
          min-height: 900px;
          border: none;
        }

        @media (max-width: 768px) {
          .pdfFrame {
            height: 80vh;
            min-height: 600px;
          }
        }
      `}</style>
    </div>
  );
}

  return null;
}

/* === 動画ギャラリー（横並び） === */
function VideoGallery({ videos, title }: { videos: VideoItem[]; title?: string }) {
  return (
    <section>
      {title && <h3>{title}</h3>}
      <div className="video-grid">
        {videos.map((v, i) => (
          <div key={i} className="video-item">
            <div className="video-frame">
              <iframe
                src={v.url}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
            {v.title && <p className="video-title">{v.title}</p>}
          </div>
        ))}
      </div>

      <style jsx>{`
        .video-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
          gap: 20px;
          margin-bottom: 32px;
        }
        .video-item {
          width: 100%;
        }
        .video-frame {
          width: 100%;
          aspect-ratio: 16 / 9;
          border-radius: 12px;
          overflow: hidden;
          background: #000;
        }
        .video-frame iframe {
          width: 100%;
          height: 100%;
          border: 0;
        }
        .video-title {
          margin-top: 8px;
          text-align: center;
          font-size: 0.95rem;
          color: #333;
        }
        @media (max-width: 500px) {
          .video-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
}

/* === ギャラリー：グリッド（ここを変更） === */
function GridGallery({
  slug,
  images,
  fit = "contain",
}: {
  slug: string;
  images: { file: string; caption?: string; aspectRatio?: number; width?: string }[];
  fit?: "contain" | "cover";
}) {
  return (
    <>
      <section className="gallery">
        {images.map((img, i) => (
          <figure key={`${img.file}-${i}`} className="card">
            <div
              className="media"
              style={{
                ['--ratio' as any]: String(img.aspectRatio ?? 4 / 3),
                width: img.width || "100%",
                margin: "0 auto",
              }}
            >
              <Image
                src={`/pictures/${slug}/${img.file}`}
                alt={img.caption || `image-${i + 1}`}
                fill
                sizes="(max-width: 1200px) 50vw, 25vw"
                // ▼▼▼ ここを変更： cover から contain へ ▼▼▼
                style={{ objectFit: fit }}
                priority={i < 2}
              />
            </div>
            {img.caption && <figcaption className="cap">{img.caption}</figcaption>}
          </figure>
        ))}
      </section>

      <style jsx>{`
        .gallery {
          --gap: 20px;
          --cols: 5;
          display: flex;
          flex-wrap: wrap;
          gap: var(--gap);
          justify-content: center;
          margin: 24px 0 8px;
        }
        .card {
          margin: 0;
          flex: 1 1 calc((100% - (var(--cols) - 1) * var(--gap)) / var(--cols));
          max-width: calc((100% - (var(--cols) - 1) * var(--gap)) / var(--cols));
          background: none;
          border: none;
        }
        .media {
          position: relative;
          width: 100%;
          aspect-ratio: var(--ratio);
          overflow: hidden;
          border-radius: 18px;
          /* ▼▼▼ 画像全体が見えるように背景色を追加（任意） ▼▼▼ */
          background-color: #f9f9f9; 
        }
        .cap {
          font-size: 0.95rem;
          text-align: center;
          padding: 10px 4px 0;
          color: #1e293b;
        }
        @media (max-width: 1200px) { .gallery { --cols: 4; } }
        @media (max-width: 900px)  { .gallery { --cols: 3; } }
        @media (max-width: 600px)  { .gallery { --cols: 2; } }
      `}</style>
    </>
  );
}

/* === ギャラリー：縦並び === */
function VerticalGallery({
  slug,
  images,
}: {
  slug: string;
  images: { file: string; caption?: string }[];
}) {
  return (
    <>
      <section className="vgal">
        {images.map((img, i) => (
          <figure key={`${img.file}-${i}`} className="vcard">
            <Image
              src={`/pictures/${slug}/${img.file}`}
              alt={img.caption || `image-${i + 1}`}
              width={1600}
              height={1000}
              style={{ width: "100%", height: "auto", display: "block", borderRadius: 18 }}
              priority={i < 2}
            />
            {img.caption && <figcaption className="cap">{img.caption}</figcaption>}
          </figure>
        ))}
      </section>

      <style jsx>{`
        .vgal {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 24px;
          margin: 24px 0;
        }
        .vcard {
          margin: 0;
          width: min(100%, 960px);
          background: none;
          border: none;
        }
        .cap {
          font-size: 0.95rem;
          text-align: center;
          padding: 10px 4px 0;
          color: #1e293b;
        }
      `}</style>
    </>
  );
}

/* === SSG === */
export const getStaticPaths: GetStaticPaths = async () => {
  const paths = allSlugs().map((slug) => ({ params: { slug } }));
  return { paths, fallback: false };
};

export const getStaticProps: GetStaticProps<{ page: ServicePage }> = async ({
  params,
}) => {
  const page = bySlug(String(params?.slug || ""));
  if (!page) return { notFound: true };
  return { props: { page } };
};