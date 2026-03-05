/** @type {import('next').NextConfig} */
const nextConfig = {
  // 静的エクスポートモード（out/ フォルダに出力）
  output: 'export',

  // Next.js の <Image> 最適化を使わない場合
  images: {
    unoptimized: true,
  },
};

module.exports = nextConfig;
