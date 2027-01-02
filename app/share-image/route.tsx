import { ImageResponse } from "next/og"

export const dynamic = "force-static"

export function GET() {
  return new ImageResponse(
    <div style={{display:"flex",flexDirection:"column",width:"100%",height:"100%",padding:"48px 62px",background:"#0d0d0c",color:"#faf4e7",alignItems:"center",justifyContent:"space-between",fontSize:28}}>
      <div style={{display:"flex",width:"100%",justifyContent:"space-between"}}>
        <span>Marcella Bava</span><span style={{color:"#ff6b21"}}>Sydney, Australia</span>
      </div>
      <div style={{display:"flex",width:675,height:270,transform:"rotate(-4deg)"}}>
        <svg width={675} height={270} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 675 270"><g fill="none" stroke="#fff" strokeLinecap="round" strokeLinejoin="round">
            <path d="M154 88 C177 48 161 31 137 32 C88 33 33 106 33 175 C33 213 55 238 99 235 C135 233 170 207 193 187" strokeWidth={46.11} transform="translate(0)" />
            <path d="M10 197 C60 185 110 141 83 125 C46 103 -3 178 22 208 C43 235 93 227 153 174" strokeWidth={32.19} transform="translate(165)" />
            <path d="M2 191 C70 130 133 16 89 25 C48 33 17 128 16 183 C16 208 29 220 48 220 C71 221 103 195 125 174" strokeWidth={31.32} transform="translate(295)" />
            <path d="M2 191 C70 130 133 16 89 25 C48 33 17 128 16 183 C16 208 29 220 48 220 C71 221 103 195 125 174" strokeWidth={31.32} transform="translate(397)" />
            <path d="M102 149 C82 107 25 147 21 190 C18 219 43 225 69 201 Q91 180 103 139 C88 185 81 220 111 217 Q128 216 150 179" strokeWidth={35.67} transform="translate(499)" />
          </g></svg>
      </div>
      <div style={{display:"flex",width:"100%",justifyContent:"space-between",borderTop:"2px solid #ff6b21",paddingTop:22}}>
        <span>Food and travel</span><span>heycella.com</span>
      </div>
    </div>,
    { width:1200, height:630 },
  )
}
