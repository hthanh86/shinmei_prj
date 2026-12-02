export type HistoryItem = {
  month?: string;
  html: string;
  slug?: string;
  hash?: string;
};

export type HistoryBlock = { year: number; items: HistoryItem[] };

// 🇯🇵 日本語版
export const HISTORY: HistoryBlock[] = [
  {
    year: 2013,
    items: [
      { month: "2月", html: "タッチパネル製造装置一式を納品、据え付け〜立ち上げ" },
    ],
  },
  {
    year: 2014,
    items: [
      { month: "3月", html: "ベトナムでのボランティア活動スタート📷️", slug: "https://www.facebook.com/nishi.yama.359"  },
    ],
  },
  {
    year: 2015,
    items: [
      { month: "3月", html: "ベトナムに合弁会社 <strong>SHINWA-MD</strong> を北部ビンフック省にて設立。" },
      { html: "シルク製版製造、消耗品の販売、シルク印刷事業の立ち上げ支援（4社実績）。" },
    ],
  },
  {
    year: 2017,
    items: [
      { month: "3月", html: "金属加工 事業開始。溶接ロボットにて安定した品質で量産。📷️", slug: "metal-processing" },
      { month: "8月", html: "運搬用特殊台車・金型棚・作業台（オリジナル図面作成〜製作）単品〜量産まで。📷️", slug: "metal-processing" },
      { month: "6月", html: "シェアオフィスにてDTP事業開始。カレンダーなどを制作。📷️", slug: "IT" },
    ],
  },
  {
    year: 2018,
    items: [
      { month: "2月", html: "AGV自動搬送装置・自動装置の開発販売。作業工程改善→半自動→自動化。📷️", slug: "https://stivietnam.com/" },
      { month: "4月", html: "貿易事業開始、金属加工製品を日本へ輸出。" },
      { html: "ストレッチフィルムを日本へ輸出。" },
      { html: "中型の液体、粉体陽コンテナを日本へ輸出開始。" },
      { month: "6月", html: "産廃処理会社<strong>Green industrial</strong>コーディネーター就任。" },
      { month: "8月", html: "ハノイオフィス設立。" },
      { html: "ITとDTP事業を集約。📷️", slug: "IT" },
      { month: "10月", html: "ウエディング、アイドルドレスの制作支援。📷️", slug: "vietnam-business" },
      { month: "11月", html: "STI業務提携アドバイザー就任。📷️", slug: "https://stivietnam.com/" },
    ],
  },
  {
    year: 2019,
    items: [
      { month: "3月", html: "IT 会社 GOEN 設立" },
      { month: "4月", html: "タケウチハイパックベトナム（アドバイザー就任）📷️", slug: "https://takeuchi-hp.vn/" },
    ],
  },
  {
    year: 2020,
    items: [
      { month: "4月", html: "スチールフェンス製造販売開始。📷️", slug: "steel-fence" },
      { month: "5月", html: "樹脂・アルミ治具製作／半自動機を自社製作。📷️", slug: "automated-machine" },
    ],
  },
  {
    year: 2021,
    items: [
      { month: "4月", html: "社名変更<strong>SHINWA-MD -> SHINMEI PRODUCTION & TRADING</strong>" },
      { month: "5月", html: "人が集まらない工程を自動化し、安定した品質の生産自動化を対応<br>バフ研磨の判事動機を自社にて制作📷️", slug: "automated-machine" },
      { month: "6月", html: "粉体塗装内製化📷️", slug: "powder-coating" },
      { month: "11月", html: "アルミ型製作開始（工業用／パルプモールド）" },
    ],
  },
  {
    year: 2022,
    items: [
      { month: "4月", html: "日本大使館へスチールフェンス施工。📷️", slug: "steel-fence" },
      { month: "10月", html: "LILATEX アドバイザー就任。" },
      { html: "コストコジャパン向け紙ナプキンの製造支援" },
    ],
  },
  {
    year: 2023,
    items: [
      { month: "8月", html: "IOT MES システムへ参入。" },
      { month: "12月", html: "VERITE のレンタカー・配送業務提携。📷️", slug: "rent-a-car" },
    ],
  },
  {
    year: 2024,
    items: [
      { month: "4月", html: "バイオガスプロジェクト HCM 支援。📷️", slug: "vietnam-business", },
      { month: "5月", html: "人材紹介会社 Job House 業務提携（アドバイザー就任）。" },
      { month: "6月", html: "SEIBI VINA 業務提携（テクニカルコンサル就任）。" },
      { month: "8月", html: "食品用パルプモード製造支援" },
    ],
  },
  {
    year: 2025,
    items: [
      { month: "3月", html: "NAPACO TECHNICAL ADVISER就任📷️", slug: "https://www.napaco.com.vn/" },
      { month: "6月", html: "HACHI PROJECTサポート📷️", slug: "hachi" },
      { month: "7月", html: "発泡(PS)メーカーと新規立ち上げ。" },
      { month: "8月", html: "NIKKO CNCの顧問就任" },
    ],
  },
{
      year: 2026,
    items: [
      { month: "1月", html: "経営コンサルタンとのライセンス取得。",},
      { html: "OHARA PRESS VIETNAM  FACTORYADVISER就任。"},
      { month: "2月", html: "工場移転ビンフック→Binh Xuyenビンスエンへ移転",},
      { month: "3月", html: "エレベーター販売協力開始📷️", slug:"elevator", },
      {html: "日本品質靴下のOEM製造販売",},
      {html: "ソファーフレーム 金属加工と粉体塗装(日系ブランド)",},
      {html: "クッション用　羽毛充填製造 (日系ブランド)",},
      {html: "電気バイクフレーム→完成品まで製         作開始",},
      { month: "5月", html: "日本品質OEM靴下販売（スポーツ、カジュアル）",},
      { month: "6月", html: "AIKO SPRING CO.,LTD 業務提携", slug: "vietnam-business", hash: "spring" },
      { month: "7月", html: "商材追加　手すり、ノンスリップ、緩衝保護材、コーナーガード",},
      { month: "8月", html: "SDS CONSULTING CO.,LTD 業務提携（ライセンス、労働、人事、会計、税務について法律顧問）",},
      { month: "9月", html: "駒澤大学よりベトナムSHINMEI工場視察",},
      { month: "10月", html: "AKS顧問就任", slug: "https://aksvina.com.vn/" },
    ],
},
];

// 🇻🇳 Phiên bản Tiếng Việt
export const HISTORY_VN: HistoryBlock[] = [
{
    year: 2013,
    items: [
      { month: "Tháng 2", html: "Bàn giao, lắp đặt và vận hành trọn gói thiết bị sản xuất màn hình cảm ứng." },
    ],
  },
  {
    year: 2015,
    items: [
      { month: "Tháng 3", html: "Thành lập công ty liên doanh <strong>SHINWA-MD</strong> tại tỉnh Vĩnh Phúc, miền Bắc Việt Nam." },
      { html: "Sản xuất khung lưới in lụa, bán vật tư tiêu hao, hỗ trợ triển khai hoạt động in lụa (đã thực hiện cho 4 công ty)." },
    ],
  },
  {
    year: 2017,
    items: [
      { month: "Tháng 3", html: "Bắt đầu mảng gia công kim loại. Sản xuất hàng loạt với chất lượng ổn định bằng robot hàn. 📷️", slug: "metal-processing" },
      { month: "Tháng 8", html: "Sản xuất xe đẩy chuyên dụng, kệ khuôn, bàn làm việc (từ thiết kế bản vẽ gốc đến sản xuất) từ đơn chiếc đến hàng loạt. 📷️", slug: "metal-processing" },
      { month: "Tháng 6", html: "Bắt đầu mảng DTP tại văn phòng chia sẻ. Sản xuất lịch và các ấn phẩm khác. 📷️", slug: "IT" },
    ],
  },
  {
    year: 2018,
    items: [
      { month: "Tháng 2", html: "Phát triển và kinh doanh thiết bị vận chuyển tự động AGV, thiết bị tự động hóa. Cải thiện quy trình: bán tự động → tự động hóa. 📷️", slug: "https://stivietnam.com/" },
      { month: "Tháng 4", html: "Bắt đầu mảng thương mại, xuất khẩu các sản phẩm gia công kim loại sang Nhật Bản." },
      { html: "Xuất khẩu màng quấn pallet (stretch film) sang Nhật Bản." },
      { html: "Bắt đầu xuất khẩu bồn chứa chất lỏng và bột loại trung bình sang Nhật Bản." },
      { month: "Tháng 6", html: "Nhậm chức điều phối viên cho công ty xử lý rác thải công nghiệp <strong>Green industrial</strong>." },
      { month: "Tháng 8", html: "Thành lập văn phòng tại Hà Nội." },
      { html: "Hợp nhất mảng IT và DTP. 📷️", slug: "IT" },
      { month: "Tháng 10", html: "Hỗ trợ sản xuất váy cưới và trang phục idol. 📷️", slug: "vietnam-business" },
      { month: "Tháng 11", html: "Nhậm chức cố vấn hợp tác nghiệp vụ cho STI. 📷️", slug: "https://stivietnam.com/" },
    ],
  },
  {
    year: 2019,
    items: [
      { month: "Tháng 3", html: "Thành lập công ty IT GOEN." },
      { month: "Tháng 4", html: "Nhậm chức cố vấn cho Takeuchi Hy-pack Vietnam. 📷️", slug: "https://takeuchi-hp.vn/" },
    ],
  },
  {
    year: 2020,
    items: [
      { month: "Tháng 4", html: "Bắt đầu sản xuất và kinh doanh hàng rào thép. 📷️", slug: "steel-fence" },
      { month: "Tháng 5", html: "Sản xuất đồ gá nhựa, nhôm / Tự sản xuất máy bán tự động. 📷️", slug: "automated-machine" },
    ],
  },
  {
    year: 2021,
    items: [
      { month: "Tháng 4", html: "Đổi tên công ty từ <strong>SHINWA-MD -> SHINMEI PRODUCTION & TRADING</strong>" },
      { month: "Tháng 5", html: "Tự động hóa các công đoạn thiếu nhân lực, đáp ứng sản xuất tự động với chất lượng ổn định.<br>Tự sản xuất máy đánh bóng bán tự động.", slug: "automated-machine" },
      { month: "Tháng 6", html: "Nội bộ hóa quy trình sơn tĩnh điện bột. 📷️", slug: "powder-coating" },
      { month: "Tháng 11", html: "Bắt đầu sản xuất khuôn nhôm (cho công nghiệp / khuôn đúc bột giấy)." },
    ],
  },
  {
    year: 2022,
    items: [
      { month: "Tháng 4", html: "Thi công hàng rào thép cho Đại sứ quán Nhật Bản. 📷️", slug: "steel-fence" },
      { month: "Tháng 10", html: "Nhậm chức cố vấn cho LILATEX." },
      { html: "Hỗ trợ sản xuất khăn giấy cho Costco Japan." },
    ],
  },
  {
    year: 2023,
    items: [
      { month: "Tháng 8", html: "Gia nhập thị trường hệ thống IOT MES." },
      { month: "Tháng 12", html: "Hợp tác nghiệp vụ cho thuê xe và giao hàng với VERITE. 📷️", slug: "rent-a-car" },
    ],
  },
  {
    year: 2024,
    items: [
      { month: "Tháng 4", html: "Hỗ trợ dự án Biogas tại TP.HCM.", slug: "vietnam-business", },
      { month: "Tháng 5", html: "Hợp tác nghiệp vụ với công ty giới thiệu nhân sự Job House (nhậm chức cố vấn)." },
      { month: "Tháng 6", html: "Hợp tác nghiệp vụ với SEIBI VINA (nhậm chức tư vấn kỹ thuật)." },
      { month: "Tháng 8", html: "Hỗ trợ sản xuất khuôn đúc bột giấy dùng cho thực phẩm." },
    ],
  },
  {
    year: 2025,
    items: [
      { month: "Tháng 3", html: "Nhậm chức CỐ VẤN KỸ THUẬT NAPACO. 📷️", slug: "https://www.napaco.com.vn/" },
      { month: "Tháng 6", html: "Hỗ trợ HACHI PROJECT. 📷️", slug: "hachi" },
      { month: "Tháng 7", html: "Triển khai dự án mới với nhà sản xuất xốp (PS)." },
      { month: "Tháng 8", html: "Nhậm chức cố vấn cho NIKKO CNC." },
    ],
  },
  {
    year: 2026,
    items: [
      { month: "Tháng 1", html: "Nhận giấy phép tư vấn quản lý doanh nghiệp. Nhậm chức CỐ VẤN NHÀ MÁY OHARA PRESS VIETNAM.",},
      { month: "Tháng 2", html: "Chuyển nhà máy từ Vĩnh Phúc →  Đường 310 - Sơn Bi - Bình Xuyên - Phú Thọ.", },
      { month: "Tháng 3", html: "Bắt đầu hợp tác bán hàng thang máy.📷️", slug: "elevator"},
    ],
  },
];