/* The TWSBI ECO, drawn in millimetres. x runs from the nib tip, y=0 is the pen's axis.
   Overall lengths follow published figures; details in between are drawn by eye. */
const INKSTART=44, EMPTY=47, FULL=88;
const defs=`<defs>
<linearGradient id="gl" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".25"/><stop offset=".07" stop-color="#fff" stop-opacity=".12"/><stop offset=".15" stop-color="#fff" stop-opacity=".92"/><stop offset=".25" stop-color="#fff" stop-opacity=".85"/><stop offset=".29" stop-color="#fff" stop-opacity=".12"/><stop offset=".74" stop-color="#fff" stop-opacity=".02"/><stop offset=".84" stop-color="#fff" stop-opacity=".4"/><stop offset=".89" stop-color="#22304f" stop-opacity=".12"/><stop offset="1" stop-color="#22304f" stop-opacity=".5"/></linearGradient>
<linearGradient id="st" x2="0" y2="1"><stop offset="0" stop-color="#8e97a6"/><stop offset=".2" stop-color="#fbfcff"/><stop offset=".45" stop-color="#c3cad6"/><stop offset=".62" stop-color="#eef1f6"/><stop offset="1" stop-color="#5d6677"/></linearGradient>
<linearGradient id="sh" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity=".28"/><stop offset=".3" stop-color="#fff" stop-opacity=".16"/><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".42"/></linearGradient>
<linearGradient id="bk" x2="0" y2="1"><stop offset="0" stop-color="#111722"/><stop offset=".28" stop-color="#59647a"/><stop offset=".5" stop-color="#1d2431"/><stop offset="1" stop-color="#0a0d14"/></linearGradient></defs>`;
const R=(x,y,w,h,f,r=0,o='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${o}/>`;
const EDGE='stroke="#26334f" stroke-opacity=".5" stroke-width=".22"';
/* a clear hexagonal prism, turned by deg */
function hex(x,w,r,deg){let s='';
 for(let k=0;k<6;k++){const a=(deg+k*60)*Math.PI/180,b=a+Math.PI/3,n=a+Math.PI/6;if(Math.cos(n)<=0.001)continue;
  const lim=t=>Math.cos(t)<0?Math.sign(Math.sin(t))*r:r*Math.sin(t),y1=lim(a),y2=lim(b);if(y2-y1<.05)continue;
  const l=Math.cos(n+.75);
  s+=`<rect x="${x}" y="${y1}" width="${w}" height="${y2-y1}" fill="${l>.35?'#fff':'#2b395a'}" fill-opacity="${l>.35?(l*.62).toFixed(2):(.1+(.35-l)*.24).toFixed(2)}" stroke="#fff" stroke-opacity=".75" stroke-width=".25"/>`}
 return s+R(x,-r,w,2*r,'none',.8,EDGE)}
const part={
 nib:()=>`<path d="M0 0C5-.5 8.5-3.7 13.5-4.3C17-4.6 20-3.9 24-3.7V3.7C20 3.9 17 4.6 13.5 4.3C8.5 3.7 5 .5 0 0Z" fill="url(#st)" stroke="#4d586c" stroke-width=".18"/><path d="M.4 0H14" stroke="#2b3447" stroke-width=".22"/><path d="M14.6-2.7C17-3 20-2.5 22.4-2.4M14.6 2.7C17 3 20 2.5 22.4 2.4M15.6-1.4Q17.6 0 15.6 1.4M17.6-1.4Q19.6 0 17.6 1.4" fill="none" stroke="#6c778b" stroke-width=".22"/>`,
 grip:()=>R(22,-2.9,21,5.8,'url(#bk)',.6)+[...Array(9)].map((_,i)=>R(24+i*1.7,-2.9,.5,5.8,'#000',0,'opacity=".45"')).join('')+R(38,-2.2,6,4.4,'var(--fill)')+`<path d="M22-4.9Q23-5.4 24.5-5C31-4.5 37-5 42-5.6V5.6C37 5 31 4.5 24.5 5Q23 5.4 22 4.9Z" fill="url(#gl)" ${EDGE}/>`,
 barrel:()=>R(42,-6.3,65,12.6,'url(#gl)',.7,EDGE)+R(INKSTART,-4.9,61,9.8,'none',.6,'stroke="#fff" stroke-opacity=".55" stroke-width=".25"')+[0,1,2,3].map(i=>`<path d="M${43.4+i*1.25}-6.3L${44.2+i*1.25} 6.3" stroke="#33415f" stroke-opacity=".42" stroke-width=".32"/>`).join(''),
 ink:x=>`<g><rect class="i1" x="${INKSTART}" y="-4.9" width="${x-INKSTART}" height="9.8" rx=".5" fill="var(--fill)"/><rect class="i1" x="${INKSTART}" y="-4.9" width="${x-INKSTART}" height="9.8" rx=".5" fill="url(#sh)"/></g>`,
 piston:x=>`<g class="pis" transform="translate(${x})">`+R(5,-1.7,FULL+19-x>0?20+(FULL-EMPTY):20,3.4,'url(#st)',.3)+[...Array(24)].map((_,i)=>`<path d="M${7+i*2.3}-1.7l1 3.4" stroke="#4d586c" stroke-width=".3"/>`).join('')+R(0,-4.9,5.4,9.8,'url(#bk)',.7)+R(1,-4.9,.7,9.8,'#000',0,'opacity=".5"')+R(3.6,-4.9,.7,9.8,'#000',0,'opacity=".5"')+`</g>`,
 ring:()=>R(106.6,-6.5,2,13,'url(#st)',.4),
 knob:(d=12)=>R(108.6,-3.4,15,6.8,'#fff',.6,'opacity=".35"')+`<g class="kn">${hex(108.6,23,6.4,d)}</g>`,
 cap:()=>R(7,-4.7,38,9.4,'#fff',2,'fill-opacity=".3" stroke="#fff" stroke-opacity=".8" stroke-width=".3"')+hex(1.4,55,7.4,-30)+R(0,-6.6,1.8,13.2,'url(#st)',.6)+R(55.8,-7.6,4.6,15.2,'url(#st)',.5)+R(57.7,-7.6,.3,15.2,'#5d6677')+`<path d="M3-1.9H36Q41-1.8 42.6 0Q41 1.8 36 1.9H3Z" fill="#22304f" opacity=".28" transform="translate(.6 1.3)"/><path d="M3-1.7H36Q41-1.6 42.6 0Q41 1.6 36 1.7H3Z" fill="url(#st)" stroke="#4d586c" stroke-width=".15"/>`
};
let clipN=0;
/* x is the piston head's position */
function pen(x=FULL,deg=12){const c='cb'+clipN++;return `<clipPath id="${c}"><rect x="43" y="-7" width="64" height="14"/></clipPath>`+part.grip()+part.nib()+`<g clip-path="url(#${c})">${part.ink(x)+part.piston(x)}</g>`+part.barrel()+part.ring()+part.knob(deg)}
const capped=x=>`<g transform="translate(7.2)">${pen(x)}</g>${part.cap()}`;
