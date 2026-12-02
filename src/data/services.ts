export type Img = {
  file: string;
  caption?: string;

  aspectRatio?: number;

  width?: string;
};

export type VideoItem = {
  url: string;
  title?: string;
};

export type Block =
  | { type: "hero"; id?: string; title: string; subtitle?: string; image?: Img }
  | { type: "text"; html: string }
  | { type: "image"; image: Img }

  | { type: "gallery"; title?: string; images: Img[]; layout?: "grid" | "vertical-center"; fit?: "contain" | "cover" }
  | { type: "embed"; url: string; title?: string }

  | { type: "video-gallery"; title?: string; videos: VideoItem[] }

  | { type: "pdf"; src: string; download?: string };

export type ServicePage = {
  slug: string;    
  blocks: Block[];  
};

export const SERVICES: ServicePage[] = [
  {
    slug: "metal-processing",
    blocks: [
      { type: "hero", title: "金属加工" },
      { type: "text", html: "オーダー棚・輸送パレット" },
      {
        type: "gallery",
        layout: "grid",
        images: [
          { file: "optimised-transport-pallet.jpg", caption: "専用輸送用パレット" },
          { file: "optimised-transport-pallet2.jpg", caption: "" },
          { file: "optimised-transport-pallet3.jpg", caption: "" },
          { file: "optimised-transport-pallet4.jpg", caption: "" },
         
          { file: "optimised-transport-pallet5.jpg", caption: "タイヤ運搬用折り畳みパレット" },
          { file: "optimised-transport-pallet6.jpg", caption: "" },
          { file: "optimised-transport-pallet7.jpg", caption: "" },
          { file: "optimised-transport-pallet8.jpg", caption: "" },
          { file: "optimised-transport-pallet9.jpg", caption: "" },

          { file: "optimised-mold-pallet.jpg", caption: "専用金型用棚" },
          { file: "optimised-mold-pallet2.jpg", caption: "" },
          { file: "optimised-mold-pallet3.jpg", caption: "" },
          { file: "optimised-shelf2.png", caption: "" },
          { file: "optimised-shelf3.png", caption: "" },
          { file: "optimised-shelf4.png", caption: "" },
          { file: "steel-shelf.jpg", caption: "スチール棚" },
          { file: "steel-shelf2.jpg", caption: "" },
          { file: "infactory-booth.jpg", caption: "工場内各種ブース" },
          { file: "infactory-booth2.jpg", caption: "" },
          { file: "infactory-booth3.jpg", caption: "" },
        ],
      },
      {
        type: "gallery",
        layout: "grid",
        images: [
          { file: "handle-pallet.png", caption: "ハンドル輸送パレット" },
          { file: "mold-shelf.png", caption: "金型の棚" },
          { file: "mold-shelf2.png", caption: "金型の棚" },
          { file: "tool-hanger.jpg", caption: "機械吊り棚" },
          { file: "pallet-for-chemicals.png", caption: "薬品用メッキパレット" },
          { file: "pallet-for-chemicals2.png", caption: "薬品用ステンレスパレット" },
          { file: "optimised-pellet.png", caption: "専用ペレット" },
          { file: "optimised-pellet2.png", caption: "専用ペレット" },
          { file: "glass-shelf.png", caption: "薬品用メッキパレット" },
          { file: "pallet-for-apico-vinfast.png", caption: "Apico Vinfast車部品輸送パレット" },
          { file: "bike_frame.jpg", aspectRatio: 1.3, width: "100%", caption: "バイクフレーム" },
          { file: "bike_frame2.jpg", caption: "" },
          { file: "bike_frame3.jpg", caption: "" },
        ],
      },
      { type: "text", html: "専用台車" },
      {
        type: "gallery",
        layout: "grid",
        images: [
          { file: "optimised-trolley.png", caption: "" },
          { file: "optimised-trolley2.png", caption: "" },
          { file: "optimised-trolley3.png", caption: "" },
          { file: "optimised-trolley4.png", caption: "" },
          { file: "optimised-trolley5.png", caption: "" },
          { file: "optimised-trolley6.png", caption: "" },
          { file: "optimised-trolley7.png", caption: "" },
          { file: "optimised-trolley8.png", caption: "" },
          { file: "optimised-trolley9.png", caption: "" },
          { file: "optimised-trolley10.png", caption: "" },
          { file: "optimised-trolley11.png", caption: "" },
        ],
      },
    ],
  },

  {
    slug: "steel-fence",
    blocks: [
      { type: "hero", title: "スチールフェンス" },
      { type: "image", image: { file: "steel-fence.png", caption: "" } },
      { type: "image", image: { file: "steel-fence2.png", caption: "" } },
      { type: "image", image: { file: "steel-fence3.png", caption: "" } },
      { type: "hero", title: "日本大使館へスチールフェンス施工" },
      {
        type: "gallery",
        layout: "grid",
        images: [
          { file: "embassy-fence.jpg", caption: "" },
          { file: "embassy-fence1.jpg", caption: "" },
          { file: "embassy-fence2.jpg", caption: "" },
          { file: "embassy-fence3.jpg", caption: "" },
          { file: "embassy-fence4.jpg", caption: "" },
        ],
      },
    ],
  },

  {
    slug: "powder-coating",
    blocks: [
      { type: "hero", title: "粉体塗装" },
      {
        type: "gallery",
        layout: "grid",
        images: [
          { file: "powder-coating1.jpg", caption: "" },
          { file: "powder-coating2.jpg", caption: "" },
          { file: "powder-coating3.jpg", caption: "" },
          { file: "powder-coating4.jpg", caption: "" },
          { file: "powder-coating5.jpg", caption: "" },
        ],
      },
    ],
  },

  {
    slug: "tooling",
    blocks: [
      { type: "hero", title: "JIG・精密部品 金型" },
      { type: "image", image: { file: "JIG-1.jpg", caption: "" } },
      { type: "image", image: { file: "JIG-2.jpg", caption: "" } },
      { type: "image", image: { file: "JIG-3.jpg", caption: "" } },
      { type: "image", image: { file: "JIG-4.jpg", caption: "" } },
      { type: "image", image: { file: "JIG-5.jpg", caption: "" } },
      { type: "image", image: { file: "25-5-02-01-min.png", caption: "" } },
      { type: "image", image: { file: "1-01.png", caption: "" } },
      { type: "image", image: { file: "mainproduct-01-min.png", caption: "" } },

      { type: "hero", title: "樹脂成型" },
      { type: "image", image: { file: "CATALOG2-01-2.png", caption: "" } },
      { type: "image", image: { file: "CATALOG1-01-2.png", caption: "" } },
    ],
  },

  {
    slug: "IT",
    blocks: [
      { type: "hero", title: "IT" },
      { type: "image", image: { file: "IT-1-01-1.png", caption: "" } },
      { type: "image", image: { file: "DTPoutline2-01.png", caption: "" } },
      {
        title: "印刷物の事例",
        type: "gallery",
        layout: "grid",
        images: [
          { file: "e19ae316-2781-434f-8a2a-99f6ffad3254.png", caption: "カレンダー" },
          { file: "bao-gia-in-phong-bi-a5.jpg", caption: "封筒" },
          { file: "bao-gia-in-hoa-don-a5.jpg", caption: "領収書" },
          { file: "anh-sp-in-profile.jpg", caption: "パンフレット" },
          { file: "anh-sp-catalogue.jpg", caption: "様々なニーズに応えた印刷が可能です" },
        ],
      },
    ],
  },

  {
    slug: "vietnam-business",
    blocks: [
      { type: "hero", title: "ベトナム新規事業" },
      {
        title: "ウェディング、アイドルドレス製作",
        type: "gallery",
        layout: "grid",
        images: [
          { file: "dress1.jpg", aspectRatio: 0.8, width: "60%" },
          { file: "dress1-2.jpg", aspectRatio: 0.8, width: "60%" },
          { file: "dress2.jpg", aspectRatio: 0.8, width: "60%" },
          { file: "dress2-2.jpg", aspectRatio: 0.8, width: "60%" },
          { file: "dress3.jpg", aspectRatio: 0.8, width: "60%" },
          { file: "dress3-2.jpg", aspectRatio: 0.8, width: "60%" },
          { file: "dress4.jpg", aspectRatio: 0.8, width: "60%" },
          { file: "dress4-2.jpg", aspectRatio: 0.8, width: "60%" },
          { file: "dress5.jpg", aspectRatio: 0.8, width: "60%" },
          { file: "dress5-2.jpg", aspectRatio: 0.8, width: "60%" },
          { file: "dress6.jpg", aspectRatio: 0.8, width: "60%" },
          { file: "dress6-2.jpg", aspectRatio: 0.8, width: "60%" },
          { file: "dress7.jpg", aspectRatio: 0.8, width: "60%" },
          { file: "dress7-2.jpg", aspectRatio: 0.8, width: "60%" },
          { file: "dress8.jpg", aspectRatio: 0.8, width: "60%" },
          { file: "dress9.jpg", aspectRatio: 0.8, width: "60%" },
          { file: "dress10.jpg", aspectRatio: 0.8, width: "60%" },
          { file: "dress11.jpg", aspectRatio: 0.8, width: "60%" },
          { file: "dress12.jpg", aspectRatio: 0.8, width: "60%" },
        ],
      },
      { type: "hero", title: "ウェディング、アイドルドレス製作" },
      {
        title: "",
        type: "gallery",
        layout: "grid",
        images: [
          { file: "storage1.jpg", aspectRatio: 1.77 },
          { file: "storage2.jpg", aspectRatio: 1.77 },
          { file: "store.jpg", aspectRatio: 1.77 },
          { file: "store2.jpg", aspectRatio: 1.77 },
        ],
      },

      { type: "hero", id: "spring", title: "SPRING" },
      {
        title: "",
        type: "gallery",
        layout: "grid",
        images: [
          { file: "spring.jpg", aspectRatio: 1.77 },
        ],
      },

      { type: "hero", title: "バイオガスプロジェクト" },
      {
        title: "バイオガスプロジェクト",
        type: "gallery",
        layout: "grid",
        images: [
          { file: "bio1.jpg", aspectRatio: 1.28 },
          { file: "bio2.jpg", aspectRatio: 1.28 },
          { file: "bio3.jpg", aspectRatio: 1.28 },
          { file: "bio4.jpg", aspectRatio: 1.28 },
          { file: "bio5.jpg", aspectRatio: 1 },
          { file: "bio6.jpg", aspectRatio: 1.28 },
          { file: "bio7.jpg", aspectRatio: 1.28 },
          { file: "bio8.jpg", aspectRatio: 1.28 },

        ],
      },
    ],
  },

  {
    slug: "agv-amr",
    blocks: [
      { type: "hero", title: "AGV/AMR" },
      {
        type: "video-gallery",
        title: "AGV/AMR",
        videos: [
          { url: "https://www.youtube.com/embed/LJ8mtcCF6sQ", title: "昇降機" },
          { url: "https://www.youtube.com/embed/hY6AvzYQRsE", title: "" },
          { url: "https://www.youtube.com/embed/vWNxGB2_s1Q", title: "四国電線" },
          { url: "https://www.youtube.com/embed/ekkJUfq7vkc", title: "" },
          { url: "https://www.youtube.com/embed/NiO5nYwsfjc", title: "" },
          { url: "https://www.youtube.com/embed/XXVEJ9meOag", title: "" },
          { url: "https://www.youtube.com/embed/GGAnVIMSs0Y", title: "" },
          { url: "https://www.youtube.com/embed/2gBzxSWlcNs", title: "" },
          { url: "https://www.youtube.com/embed/SBFCABq4-CI", title: "" },
          { url: "https://www.youtube.com/embed/B9aAfaFSZkU", title: "" },
          { url: "https://www.youtube.com/embed/d6hTG669Pf0", title: "S上部" },
        ],
      },
    ],
  },

  {
    slug: "silk-printing",
    blocks: [
      { type: "hero", title: "シルク印刷" },
      {
        type: "gallery",
        layout: "grid",
        images: [
          { file: "silk-printing.jpg", caption: "" },
          { file: "silk-printing2.jpg", caption: "" },
          { file: "silk-printing3.jpg", caption: "" },
          { file: "silk-printing4.jpg", caption: "" },
          { file: "silk-printing5.jpg", caption: "" },
          { file: "silk-printing6.jpg", caption: "" },
          { file: "silk-printing7.jpg", caption: "" },
          { file: "silk-printing8.jpg", caption: "" },
          { file: "silk-printing9.jpg", caption: "" },
          { file: "silk-printing10.jpg", caption: "" },
          { file: "silk-printing11.jpg", caption: "" },
          { file: "silk-printing12.jpg", caption: "" },
          { file: "silk-printing13.jpg", caption: "" },
          { file: "silk-printing14.jpg", caption: "" },
          { file: "silk-printing15.jpg", caption: "" },
          { file: "silk-printing16.jpg", caption: "" },
          { file: "silk-printing17.jpg", caption: "" },
        ],
      },
    ],
  },

  {
    slug: "consumables",
    blocks: [
      { type: "hero", title: "消耗品販売" },

      // ▼▼▼ 単独で大きく表示する画像 ▼▼▼
      { type: "image", image: { file: "konpo-sizai.jpg", caption: "" } },
      { type: "image", image: { file: "梱包資材-01.png", caption: "" } },
      { type: "image", image: { file: "182bff921069ec37b578.jpg", caption: "マスク販売" } },

      // ▼▼▼ ストレッチフィルムの特徴テキスト ▼▼▼
      {
        type: "text",
        html: `
          <h3>ストレッチフィルムの特徴</h3>
          <p>厚み一般的には15〜17μが主流ですが弊社では9μと10μが主体で強度も変わらなく巻数が%up</p>
        `,
      },

      // ▼▼▼ ギャラリー（ストレッチフィルムのみ） ▼▼▼
      {
        title: "ストレッチフィルム",
        type: "gallery",
        layout: "grid",
        images: [
          { file: "stretch-film.jpg", caption: "" },
          { file: "stretch-film2.jpg", caption: "" },
          { file: "stretch-film3.jpg", caption: "" },
          { file: "stretch-film4.jpg", caption: "" },
          { file: "stretch-film5.jpg", caption: "" },
          { file: "stretch-film-machine.jpg", caption: "" },
        ],
      },
    ],
  },

  {
    slug: "automated-machine",
    blocks: [
      { type: "hero", title: "自動機械" },
      { type: "image", image: { file: "AMA-2-scaled.jpg", caption: "" } },
      { type: "image", image: { file: "2-01-min.png", caption: "" } },
      { type: "image", image: { file: "AMA-3-scaled.jpg", caption: "" } },
      { type: "embed", url: "https://www.youtube.com/embed/jCBC24R4TUo", title: "事例動画" },
      { type: "embed", url: "https://www.youtube.com/embed/eeBE26MdXOY", title: "" },
      { type: "embed", url: "https://www.youtube.com/embed/tHRrCuoAPTA", title: "自動バフ研磨機" },
    ],
  },

  {
    slug: "volunteering",
    blocks: [
      { type: "hero", title: "ボランティア活動", subtitle: "文廟（Van Mieu）ボランティア活動、毎週日曜日8時～" },
      { type: "text", html: "文廟ゴミ拾い" },
      {
        type: "gallery",
        layout: "grid",
        fit: "cover",
        images: [
          { file: "20140316.jpg", caption: "2014年3月16日" },
          { file: "20150426.jpg", caption: "2015年4月26日" },
          { file: "20150816.jpg", caption: "2015年8月16日" },
          { file: "20151213.jpg", caption: "2015年12月13日" },
          { file: "20160110.jpg", caption: "2016年1月10日" },
          { file: "20160731.jpg", caption: "2016年7月31日" },
          { file: "20161113.jpg", caption: "2016年11月13日" },
          { file: "20170402.jpg", caption: "2017年4月2日" },
          { file: "20170910.jpg", caption: "2017年9月10日" },
          { file: "20170910.jpg", caption: "2017年9月10日" },
          { file: "20180401.jpg", caption: "2018年4月1日" },
          { file: "20181209.jpg", caption: "2018年12月09日" },
          { file: "20190505.jpg", caption: "2019年5月5日" },
          { file: "20191117.jpg", caption: "2019年11月17日" },
          { file: "20200517.jpg", caption: "2020年5月17日" },
          { file: "20210411.jpg", caption: "2021年4月11日" },
          { file: "20220515.jpg", caption: "2022年5月15日" },
          { file: "20230409.jpg", caption: "2023年4月9日" },
          { file: "20230702.jpg", caption: "2023年7月2日" },
          { file: "20230806.jpg", caption: "2023年8月6日" },
          { file: "20231029.jpg", caption: "2023年10月29日" },
          { file: "20240128.jpg", caption: "2024年1月28日" },
          { file: "20240512.jpg", caption: "2024年5月12日" },
          { file: "20241201.jpg", caption: "2024年12月1日" },
          { file: "20250316.jpg", caption: "2025年3月16日" },
          { file: "20250629.jpg", caption: "2025年6月29日" },
          { file: "20250629.jpg", caption: "2025年6月29日" },
          { file: "20260615.jpg", caption: "2026年6月15日" },
          { file: "20260920.jpg", caption: "2026年9月20日" },
        ],
      },
    ],
  },

  {
    slug: "elevator",
    blocks: [
      { type: "hero", title: "エレベーター販売実績" },
      { type: "text", html: "" },
      {
        type: "gallery",
        layout: "grid",
        images: [
          { file: "F1.jpg", caption: "" },
          { file: "F2.jpg", caption: "" },
          { file: "F3.jpg", caption: "" },
          { file: "F4.jpg", caption: "" },
          { file: "F5.jpg", caption: "" },
          { file: "F6.jpg", caption: "" },
          { file: "F7.jpg", caption: "" },
          { file: "F8.jpg", caption: "" },
          { file: "F9.jpg", caption: "" },
          { file: "F10.jpg", caption: "" },
          { file: "F11.jpg", caption: "" },
          { file: "F12.jpg", caption: "" },
          { file: "F13.jpg", caption: "" },
          { file: "F14.jpg", caption: "" },
          { file: "F15.jpg", caption: "" },
          { file: "F16.jpg", caption: "" },
          { file: "F17.jpg", caption: "" },
          { file: "F18.jpg", caption: "" },
          { file: "F19.jpg", caption: "" },
          { file: "F20.jpg", caption: "" },
          { file: "F21.jpg", caption: "" },
          { file: "F22.jpg", caption: "" },
          { file: "F23.jpg", caption: "" },
          { file: "F24.jpg", caption: "" },
          { file: "F25.jpg", caption: "" },
          { file: "F26.jpg", caption: "" },
          { file: "F27.jpg", caption: "" },
          { file: "F28.jpg", caption: "" },
          { file: "F29.jpg", caption: "" },
          { file: "F30.jpg", caption: "" },
          { file: "F31.jpg", caption: "" },
          { file: "F32.jpg", caption: "" },
          { file: "F33.jpg", caption: "" },
          { file: "F34.jpg", caption: "" },
          { file: "F35.jpg", caption: "" },
          { file: "F36.jpg", caption: "" },
          { file: "F37.jpg", caption: "" },
          { file: "F38.jpg", caption: "" },
          { file: "F39.jpg", caption: "" },
          { file: "F40.jpg", caption: "" },
          { file: "F41.jpg", caption: "" },
          { file: "F42.jpg", caption: "" },
          { file: "F43.jpg", caption: "" },
          { file: "F44.jpg", caption: "" },
        ],
      },
    ],
  },
];

export const bySlug = (slug: string) => SERVICES.find((s) => s.slug === slug);

export const allSlugs = () => SERVICES.map((s) => s.slug);