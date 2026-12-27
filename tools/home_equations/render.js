// eqs.json の式を白い SVG にする（使い方は pick.py の先頭）
const {mathjax}=require('mathjax-full/js/mathjax.js'),{TeX}=require('mathjax-full/js/input/tex.js'),{SVG}=require('mathjax-full/js/output/svg.js'),{liteAdaptor}=require('mathjax-full/js/adaptors/liteAdaptor.js'),{RegisterHTMLHandler}=require('mathjax-full/js/handlers/html.js'),{AllPackages}=require('mathjax-full/js/input/tex/AllPackages.js');
const ad=liteAdaptor();RegisterHTMLHandler(ad);
const doc=mathjax.document('',{InputJax:new TeX({packages:AllPackages}),OutputJax:new SVG({fontCache:'local'})});
const E=JSON.parse(require('fs').readFileSync(__dirname+'/eqs.json','utf8'));
const fs=require('fs'),out=__dirname+'/../../docs/assets/images/eq';fs.rmSync(out,{recursive:true,force:true});fs.mkdirSync(out,{recursive:true});
const S=E.map((t,i)=>{let s=ad.innerHTML(doc.convert(t,{display:true}));if(s.includes('merror'))console.log('BAD',i);
 s=s.slice(s.indexOf('<svg'),s.lastIndexOf('</svg>')+6).replace(/currentColor/g,'#fff');const v=s.match(/viewBox="([^"]+)"/)[1].split(' ').map(Number);
 s=s.replace(/width="[^"]+ex"/,`width="${(v[2]/50).toFixed(1)}"`).replace(/height="[^"]+ex"/,`height="${(v[3]/50).toFixed(1)}"`);
 if(!s.includes('xmlns='))s=s.replace('<svg','<svg xmlns="http://www.w3.org/2000/svg"');
 fs.writeFileSync(`${out}/${String(i).padStart(2,'0')}.svg`,s);return[+(v[2]/1000).toFixed(2),+(v[3]/1000).toFixed(2)]});
console.log(JSON.stringify(S));
