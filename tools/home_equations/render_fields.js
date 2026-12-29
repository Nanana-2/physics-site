// fields.json の式を分野ごとに白い SVG にし，式の幅と高さを sizes.json に書く（使い方は pick_fields.py の先頭）
const {mathjax}=require('mathjax-full/js/mathjax.js'),{TeX}=require('mathjax-full/js/input/tex.js'),{SVG}=require('mathjax-full/js/output/svg.js'),{liteAdaptor}=require('mathjax-full/js/adaptors/liteAdaptor.js'),{RegisterHTMLHandler}=require('mathjax-full/js/handlers/html.js'),{AllPackages}=require('mathjax-full/js/input/tex/AllPackages.js');
const ad=liteAdaptor();RegisterHTMLHandler(ad);
const doc=mathjax.document('',{InputJax:new TeX({packages:AllPackages}),OutputJax:new SVG({fontCache:'local'})});
const F=JSON.parse(require('fs').readFileSync(__dirname+'/fields.json','utf8'));
const fs=require('fs'),root=__dirname+'/../../docs/assets/images/eq';
for(const [field,E] of Object.entries(F)){
  const out=`${root}/${field}`;fs.rmSync(out,{recursive:true,force:true});fs.mkdirSync(out,{recursive:true});
  const S=[];
  for(const t of E){
    let s=ad.innerHTML(doc.convert(t,{display:true}));if(s.includes('merror'))continue;
    s=s.slice(s.indexOf('<svg'),s.lastIndexOf('</svg>')+6).replace(/currentColor/g,'#fff');const v=s.match(/viewBox="([^"]+)"/)[1].split(' ').map(Number);
    const w=+(v[2]/1000).toFixed(2),h=+(v[3]/1000).toFixed(2);
    if(w>40)continue;  // 横に長すぎる式は帯に収まらないので使わない
    s=s.replace(/width="[^"]+ex"/,`width="${(v[2]/50).toFixed(1)}"`).replace(/height="[^"]+ex"/,`height="${(v[3]/50).toFixed(1)}"`);
    if(!s.includes('xmlns='))s=s.replace('<svg','<svg xmlns="http://www.w3.org/2000/svg"');
    fs.writeFileSync(`${out}/${String(S.length).padStart(2,'0')}.svg`,s);S.push([w,h]);
  }
  fs.writeFileSync(`${out}/sizes.json`,JSON.stringify(S)+'\n');
  console.log(field,S.length);
}
