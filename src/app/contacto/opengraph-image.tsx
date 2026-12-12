import { ImageResponse } from "next/og";
export const alt = "4Deploy Studio · Diseño y Desarrollo Web";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image(){
  return new ImageResponse(
    <div style={{width:"100%",height:"100%",display:"flex",flexDirection:"column",justifyContent:"center",background:"radial-gradient(ellipse at 90% 85%, #164886 0%, #081426 48%, #030711 84%)",color:"#f5f7fa",padding:76,position:"relative"}}>
      <div style={{width:840,height:840,border:"2px solid #65b5ff",borderRadius:"50%",position:"absolute",top:295,left:540,boxShadow:"0 -12px 60px #258bff66",background:"#061127"}}/>
      <div style={{display:"flex",color:"#65b5ff",fontSize:20,letterSpacing:5}}>DISEÑO &amp; DESARROLLO WEB</div>
      <div style={{display:"flex",fontSize:102,fontWeight:700,letterSpacing:-7,marginTop:24}}>4Deploy<span style={{color:"#65b5ff"}}>.</span></div>
      <div style={{fontSize:35,display:"flex",marginTop:15}}>Las grandes ideas empiezan con una conversación.</div>
      <div style={{fontSize:22,display:"flex",color:"#a0aec0",marginTop:53}}>Estudio digital · Argentina</div>
    </div>, size
  );
}
