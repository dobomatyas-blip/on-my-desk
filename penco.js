/* Penco Composition Notebook, drawn in millimetres. Origin: top left corner of the cover; the coil sticks out to the left. */
const PENCO={red:'#f0494f',yellow:'#ffd500'};
const pencoCoil=(h,n=Math.round(h/8.2))=>[...Array(n)].map((_,i)=>{const y=6+i*(h-12)/(n-1);return `<rect x="1.800" y="${y-1.1}" width="2.600" height="2.200" rx=".4" fill="#2a2015"/><path d="M3.200 ${y-.5}H-4a2 2 0 0 0 0 2.400M3.200 ${y+.7}H-3.200" fill="none" stroke="#8a6231" stroke-width=".95" stroke-linecap="round"/><path d="M2.600 ${y-.7}H-3.600" stroke="#dcb67c" stroke-width=".3"/>`}).join('');
const pencoCover=(w,h,fill,size)=>{const c=w/2+2,t=(y,s,txt,len,wt=600,f='Besley,serif')=>`<text x="${c}" y="${y*h}" text-anchor="middle" textLength="${len*w}" lengthAdjust="spacingAndGlyphs" style="font:${wt} ${s*w}px ${f};fill:#211c17">${txt}</text>`,sans="'Instrument Sans',sans-serif",r=.085*w,ey=.545*h;
return `<path class="cover" d="M0 0H${w-4}a4 4 0 0 1 4 4V${h-4}a4 4 0 0 1-4 4H0Z" fill="${fill}"/><path d="M6 0V${h}" stroke="#000" stroke-opacity=".07" stroke-width="1"/>`+
t(.165,.062,'COMPOSITION',.46,500)+t(.202,.044,'NOTEBOOK',.27,500)+t(.355,.118,'PENCO',.67,900)+
`<g fill="none" stroke="#211c17" stroke-width="${.006*w}"><circle cx="${c}" cy="${ey}" r="${r}"/>${[-.6,-.3,0,.3,.6].map(k=>{const x=Math.sqrt(1-k*k)*r;return `<path d="M${c-x} ${ey+k*r}h${2*x}"/>`}).join('')}</g>`+
t(.715,.05,size,.2,600,sans)+t(.76,.04,'80 SHEETS',.2,600,sans)+t(.803,.04,'7mm RULED',.21,600,sans)+t(.9,.028,'MADE IN JAPAN',.2,500)+pencoCoil(h)};
