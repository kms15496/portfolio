import { ImageResponse } from 'next/og';

export const alt = 'Kaung Myat San — Senior Backend Engineer in Bangkok';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function PortfolioPreview() {
  return new ImageResponse(
    <div style={{ display:'flex', flexDirection:'column', width:'100%', height:'100%', padding:76, background:'#090909', color:'#fafafa', justifyContent:'space-between' }}>
      <div style={{ display:'flex', justifyContent:'space-between', fontSize:26, letterSpacing:3 }}>
        <strong>KMS</strong><span>BANGKOK, THAILAND</span>
      </div>
      <div style={{ display:'flex', flexDirection:'column' }}>
        <strong style={{ fontSize:120, letterSpacing:-7 }}>Kaung Myat San</strong>
        <span style={{ fontSize:56, color:'#ccc' }}>Senior Backend Engineer</span>
      </div>
      <div style={{ display:'flex', borderTop:'1px solid #666', paddingTop:28, fontSize:30 }}>Laravel   ·   APIs   ·   Cloud infrastructure</div>
    </div>, size
  );
}
