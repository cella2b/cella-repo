import { ImageResponse } from "next/og"

export const dynamic = "force-static"
const signature = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NzUgMjcwIj48ZyBmaWxsPSJub25lIiBzdHJva2U9IiNmZmYiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCI+PHBhdGggZD0iTTE1NCA4OCBDMTc3IDQ4IDE2MSAzMSAxMzcgMzIgQzg4IDMzIDMzIDEwNiAzMyAxNzUgQzMzIDIxMyA1NSAyMzggOTkgMjM1IEMxMzUgMjMzIDE3MCAyMDcgMTkzIDE4NyIgc3Ryb2tlLXdpZHRoPSI0Ni4xMSIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMCkiIC8+PHBhdGggZD0iTTEwIDE5NyBDNjAgMTg1IDExMCAxNDEgODMgMTI1IEM0NiAxMDMgLTMgMTc4IDIyIDIwOCBDNDMgMjM1IDkzIDIyNyAxNTMgMTc0IiBzdHJva2Utd2lkdGg9IjMyLjE5IiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgxNjUpIiAvPjxwYXRoIGQ9Ik0yIDE5MSBDNzAgMTMwIDEzMyAxNiA4OSAyNSBDNDggMzMgMTcgMTI4IDE2IDE4MyBDMTYgMjA4IDI5IDIyMCA0OCAyMjAgQzcxIDIyMSAxMDMgMTk1IDEyNSAxNzQiIHN0cm9rZS13aWR0aD0iMzEuMzIiIHRyYW5zZm9ybT0idHJhbnNsYXRlKDI5NSkiIC8+PHBhdGggZD0iTTIgMTkxIEM3MCAxMzAgMTMzIDE2IDg5IDI1IEM0OCAzMyAxNyAxMjggMTYgMTgzIEMxNiAyMDggMjkgMjIwIDQ4IDIyMCBDNzEgMjIxIDEwMyAxOTUgMTI1IDE3NCIgc3Ryb2tlLXdpZHRoPSIzMS4zMiIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMzk3KSIgLz48cGF0aCBkPSJNMTAyIDE0OSBDODIgMTA3IDI1IDE0NyAyMSAxOTAgQzE4IDIxOSA0MyAyMjUgNjkgMjAxIFE5MSAxODAgMTAzIDEzOSBDODggMTg1IDgxIDIyMCAxMTEgMjE3IFExMjggMjE2IDE1MCAxNzkiIHN0cm9rZS13aWR0aD0iMzUuNjciIHRyYW5zZm9ybT0idHJhbnNsYXRlKDQ5OSkiIC8+PC9nPjwvc3ZnPg=="

export function GET() {
  return new ImageResponse(
    <div style={{display:"flex",flexDirection:"column",width:"100%",height:"100%",padding:"48px 62px",background:"#0d0d0c",color:"#faf4e7",alignItems:"center",justifyContent:"space-between",fontSize:28}}>
      <div style={{display:"flex",width:"100%",justifyContent:"space-between"}}>
        <span>Marcella Bava</span><span style={{color:"#ff6b21"}}>Sydney, Australia</span>
      </div>
      <img src={signature} width="726" height="290" alt="Cella" style={{transform:"rotate(-4deg)"}} />
      <div style={{display:"flex",width:"100%",justifyContent:"space-between",borderTop:"2px solid #ff6b21",paddingTop:22}}>
        <span>Food and travel</span><span>heycella.com</span>
      </div>
    </div>,
    { width:1200, height:630 },
  )
}
