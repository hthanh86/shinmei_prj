export type Service = {
  id: string;
  title: string;
  link: string;
  image?: string;
};

export const SERVICES_JP: Service[] = [
  {
    id: "metal-processing",
    title: "金属加工",
    link: "/services/metal-processing",
    image: "/pictures/services/z6733682957266_b4045f382946082ce82ef2d7016489c7.jpg",
  },
  {
    id: "steel-fence",
    title: "スチールフェンス",
    link: "/services/steel-fence",
    image: "/pictures/services/steelfence.png",
  },
  {
    id: "powder-coating",
    title: "粉体塗装",
    link: "/services/powder-coating",
    image: "/pictures/services/粉体塗装.png",
  },
  {
    id: "tooling",
    title: "JIG・精密部品/金型",
    link: "/services/tooling",
    image: "/pictures/services/modal.jpg",
  },
  {
    id: "IT",
    title: "IT・DTP",
    link: "/services/IT", 
    image: "/pictures/services/it.png",
  },
  {
    id: "vietnam-business",
    title: "ベトナム新規事業",
    link: "/services/vietnam-business",
    image: "/pictures/services/vietnam-tg.png",
  },
  {
    id: "silk-printing",
    title: "シルク印刷",
    link: "/services/silk-printing",
    image: "/pictures/services/silkprinting.png",
  },
  {
    id: "consumables",
    title: "消耗品",
    link: "/services/consumables",
    image: "/pictures/services/consumables.png",
  },
  {
    id: "automated-machine",
    title: "自動機械",
    link: "/services/automated-machine",
    image: "/pictures/services/machine.png",
  },
  {
    id: "automatic-transport-device",
    title: "AGV/AMR・IOT/MES",
    link: "https://stivietnam.com/",
    image: "/pictures/services/agv.jpg",
  },
  {
    id: "volunteering",
    title: "ボランティア活動",
    link: "/services/volunteering",
    image: "/pictures/services/templeoflit.jpg",
  },
];

export const SERVICES_VN: Service[] = [
  { id:"metal-processing", title:"Gia công kim loại", link:"/services/metal-processing", image:"/pictures/services/z6733682957266_b4045f382946082ce82ef2d7016489c7.jpg" },
  { id:"steel-fence", title:"Hàng rào thép", link:"/services/steel-fence", image:"/pictures/services/steelfence.png" },
  { id:"powder-coating", title:"Sơn tĩnh điện", link:"/services/powder-coating", image:"/pictures/services/粉体塗装.png" },
  { id:"tooling", title:"JIG & chi tiết chính xác / Khuôn", link:"/services/tooling", image:"/pictures/services/modal.jpg" },
  { id:"IT", title:"IT", link:"/services/IT", image:"/pictures/services/it.png" },
  { id:"vietnam-business", title:"Kinh doanh mới tại Việt Nam", link:"/services/vietnam-business", image:"/pictures/services/vietnam-tg.png" },
  { id:"silk-printing", title:"In lụa", link:"/services/silk-printing", image:"/pictures/services/silkprinting.png" },
  { id:"consumables", title:"Vật tư tiêu hao", link:"/services/consumables", image:"/pictures/services/consumables.png" },
  { id:"automated-machine", title:"Máy tự động", link:"/services/automated-machine", image:"/pictures/services/machine.png" },
  { id:"automatic-transport-device", title:"AGV/AMR", link:"https://stivietnam.com/", image:"/pictures/services/agv.jpg" },
  { id:"volunteering", title:"Hoạt động tình nguyện", link:"/services/volunteering", image:"/pictures/services/templeoflit.jpg" },
];