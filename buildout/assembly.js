// Yoshi Dossier / section 06 / workshop assembly map
(() => {
  'use strict';

  // Coordinates follow the assembled dash from the driver's seat. Each key
  // identifies a physical piece, even when it appears in several views.
  const stages = ['Final design pending', 'Printed', 'Finished', 'Installed'];
  const colors = ['#ad5518','#20659d','#7451a2','#14724d'];
  const parts = {
    'hood-14h':['Display hood','14h','stack'],
    'bezel-14h':['CRT bezel','14h','stack'],
    'carrier-14g':['Isolated CRT bridge frame','14g','inside'],
    'support':['Top controls support · 14H drill study','14h','inside',1],
    'controls-01gc':['Upper controls · layout','01g-c','stack'],
    'audio-01e':['Audio fascia','01e','stack'],
    'face-01f':['WE-001 drawer face','01f','stack'],
    'drawer-01e':['Cassette drawer','01e','inside'],
    'beam-r1':['R1 drawer beam','01e','inside'],
    'runner-l':['Left drawer runner','01e','inside'],
    'runner-r':['Right drawer runner','01e','inside'],
    'frame-l':['Left 02K tape frame','02k1','stack'],
    'frame-r':['Right 02K tape frame','02k1','stack'],
    'hook-l':['Left 02D frame hook','02k1','mounts'],
    'hook-r':['Right 02D frame hook','02k1','mounts'],
    'splice-top':['Upper frame splice','02k1','mounts'],
    'splice-base':['Lower frame splice','02k1','mounts'],
    'rack-02k1':['Eight-case rack','02k1','stack'],
    'keeper-l1':['Left tape keeper 1','02k1','stack'],
    'keeper-l2':['Left tape keeper 2','02k1','stack'],
    'keeper-l3':['Left tape keeper 3','02k1','stack'],
    'keeper-l4':['Left tape keeper 4','02k1','stack'],
    'keeper-r1':['Right tape keeper 1','02k1','stack'],
    'keeper-r2':['Right tape keeper 2','02k1','stack'],
    'keeper-r3':['Right tape keeper 3','02k1','stack'],
    'keeper-r4':['Right tape keeper 4','02k1','stack'],
    'wing-l':['Driver side wing','03b','console'],
    'surround-03b':['Fixed sill and surround','03b','console'],
    'cover-03b':['Lift-out cover','03b','console'],
    'wing-r':['Passenger side wing','03b','console'],
    'console-base':['Console base','02h','console',1],
    'top':['Front console top plate','02h','console',1],
    'plate-02h':['Rounded shifter plate','02h','console'],
    'tray-02h':['Shifter tray','02h','console'],
    'badge-02h':['Shift legend','02h','console'],
    'flap':['Storage flap','02l1','console',1],
    'bin-02l1':['Under-flap bin','02l1','inside'],
    'pocket-02l1':['Small-items pocket','02l1','inside'],
    'phone-02l1':['Phone cradle','02l1','inside'],
    'cleat-l':['Left bin cleat','02l1','inside'],
    'cleat-r':['Right bin cleat','02l1','inside'],
    'clamp-l':['Left plate clamp','02h','mounts'],
    'clamp-r':['Right plate clamp','02h','mounts'],
    'seat-02h':['Scalloped locating frame','02h','mounts'],
    'cup-l':['Left cupholder','cupholder','console',1],
    'cup-r':['Right cupholder','cupholder','console',1],
    'cradle-l':['Left wraparound cradle','cupholder','inside'],
    'cradle-r':['Right wraparound cradle','cupholder','inside']
  };
  for (const [side,place] of [['l','Driver'],['r','Passenger']]) {
    for (const [key,name] of [['shell','speaker shroud'],['ring','speaker bezel'],['grille','snap grille'],['clip1','left vent clip'],['clip2','right vent clip']]) {
      parts[key+'-'+side]=[place+' '+name,'05','speakers'];
    }
  }
  // The original part IDs carry the shared progress history across revisions.
  const pair=(key,name,guide,view)=>{
    for (const [suffix,label] of [['l','Left'],['r','Right']])
      parts[key+'-'+suffix]=[label+' '+name,guide,view];
  };
  pair('heater','heater support','frames','frames');
  parts['heater-l'][3]=1;
  pair('backing','T3 guide plate','03b','frames');
  pair('slider','T3 cover slider','03b','frames');
  pair('riser','rack top riser','02k1','frames');
  pair('guide','slotted drawer guide','01e','frames');
  pair('stop','drawer shoulder stop','01e','frames');
  pair('anti','rear anti-lift','01e','frames');
  pair('receiver','CRT receiver channel','14g','frames');
  pair('web','CRT adapter web','14g','frames');
  pair('return','CRT short return','14g','frames');
  pair('shoe','vent clamp shoe','14h','frames');
  pair('steel-a','A fixed steel strip','03c-r1','nuc');
  pair('steel-b','B removable steel strip','03c-r1','nuc');
  pair('p4','P4 upright','03c-r2','nuc');
  Object.assign(parts,{
    'enclosure':['Base enclosure','frames','frames',1],
    'box-ply':['½″ plywood open box','frames','frames'],
    'guide-tie':['Front guide tie','01e','frames'],
    'hanger':['Drawer bar hanger','01e','frames'],
    'spring-carrier':['Twin spring carrier','01e','frames'],
    'audio-clamps':['Audio fascia clamps × 4','01e','frames'],
    'posts-14g':['Isolated post stations × 4','14g','frames'],
    'p1':['P1 fixed NUC frame','03c-r1','nuc'],
    'p2':['P2 cable comb cap','03c-r1','nuc'],
    'p3':['P3 lift-out crossbar','03c-r1','nuc'],
    's1':['S1 formed steel saddle','03c-r2','nuc'],
    'deck-d2':['D2 sleeved rear top plate','03c-r2','nuc'],
    'sleeves':['Compression sleeves × 12','03c-r2','nuc'],
    'fascia-d':['D1 full faceplate with posts','01g-d','bench'],
    'board-d':['D2 mechanical board template','01g-d','bench'],
    'clamps-d':['D3 toe clamps × 8','01g-d','bench'],
    'sample-e':['E1 support sample','01g-e','bench'],
    'strip-e':['E2 faceplate sample','01g-e','bench'],
    'clip-t':['E3 upper flex clip','01g-e','bench'],
    'clip-b':['E4 lower flex clip','01g-e','bench']
  });
  const structures=[
    ['Display and top support','support hood-14h bezel-14h shoe-l shoe-r carrier-14g receiver-l receiver-r web-l web-r return-l return-r posts-14g'],
    ['Upper controls · full size','controls-01gc fascia-d board-d clamps-d'],
    ['Upper controls · test pieces only','sample-e strip-e clip-t clip-b'],
    ['Audio and drawer','audio-01e drawer-01e beam-r1 runner-l runner-r guide-l guide-r guide-tie hanger spring-carrier audio-clamps stop-l stop-r anti-l anti-r'],
    ['Tape frame and insert','frame-l frame-r splice-top splice-base hook-l hook-r rack-02k1 riser-l riser-r'],
    ['Heater, wings and access','heater-l heater-r wing-l wing-r surround-03b backing-l backing-r slider-l slider-r cover-03b'],
    ['Console and storage','box-ply console-base top enclosure flap seat-02h plate-02h clamp-l clamp-r cleat-l cleat-r bin-02l1 phone-02l1 cradle-l cradle-r'],
    ['03C R1 · NUC carrier','p1 p2 p3 steel-a-l steel-a-r steel-b-l steel-b-r'],
    ['03C R2 · foundation','deck-d2 s1 p4-l p4-r sleeves'],
    ['Speaker mounts','shell-l shell-r ring-l ring-r clip1-l clip2-l clip1-r clip2-r']
  ].map(([title,keys])=>[title,keys.split(' ')]);
  const structuralCount=structures.reduce((sum,[,keys])=>sum+keys.length,0);
  const views = {
    cabin:['In the van','hood-14h','0 0 1200 740'],
    stack:['Center stack','controls-01gc','405 27 390 355'],
    console:['Console','plate-02h','333 354 534 386'],
    speakers:['Speakers','grille-l','0 0 820 440'],
    inside:['Inside','carrier-14g','0 0 880 582'],
    frames:['Frames','heater-l','0 0 880 582'],
    nuc:['NUC','p1','0 0 880 582'],
    bench:['Clip test','sample-e','0 0 880 582'],
    mounts:['Mounts','clamp-l','0 0 820 440']
  };
  const piece=(key,art)=>`<g data-part="${key}"><title>${parts[key][0]}</title>${art}</g>`;
  const group=(transform,art)=>`<g transform="${transform}">${art}</g>`;
  const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
  const paint=c=>c[0]==='@'?`url(#${c.slice(1)})`:c;
  const style=(c,b,w)=>`fill="${paint(c)}" stroke="${b}" stroke-width="${w}"`;
  const path=(d,c,b='none',w=1)=>`<path d="${d}" ${style(c,b,w)}/>`;
  const line=(d,c='#231c19',w=1)=>path(d,'none',c,w);
  const box=(x,y,w,h,r,c,b='none',sw=1)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" ${style(c,b,sw)}/>`;
  const oval=(x,y,a,b,c,s='none',sw=1)=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" ${style(c,s,sw)}/>`;
  const text=(x,y,s,size=9,color='#eadac2')=>`<text x="${x}" y="${y}" font-family="var(--mono)" font-size="${size}" fill="${color}" text-anchor="middle">${s}</text>`;
  const gradient=(name,colors,axis='y')=>`<linearGradient id="${name}" x2="${axis==='x'?1:0}" y2="${axis==='x'?0:1}">${colors.split(' ').map((color,i,a)=>`<stop offset="${i/(a.length-1)}" stop-color="#${color}"/>`).join('')}</linearGradient>`;
  const defs=`<defs>
    ${gradient('sky','d8e4e4 e9eeeb f4f2e9')}
    ${gradient('foot','52463d 251f1e 181817')}
    ${gradient('dash','63524a 473b35 55463e 382e2a')}
    ${gradient('brown','ab7856 8b6045 774c36 69422e')}
    ${gradient('side','4a3126 77503b 916247 67412e','x')}
    ${gradient('face','8a5d42 80573f 6f4934')}
    ${gradient('black','44413d 292925 141413')}
    ${gradient('rim','5e5a51 34332f 20201f 101110')}
    ${gradient('glass','152423 273b37 182824')}
    ${gradient('hole','181514 39271f 55382a')}
    ${gradient('teal','298981 0e635e 10403e')}
    ${gradient('steel','979990 576564 2c3735')}
    ${gradient('cup','38251b 5f412e 835b42 462c21','x')}
    ${gradient('seat','7e6e5d 665749 473b31')}
    <pattern id="cloth" width="13" height="13" patternUnits="userSpaceOnUse"><path d="M0 1h13M2 0v13" stroke="#dcc3a0" opacity=".18" fill="none"/></pattern>
    <pattern id="paper" width="20" height="20" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".72" fill="#d4d2c7"/></pattern>
    ${colors.map((color,i)=>`<filter id="wash${i}" color-interpolation-filters="sRGB"><feFlood flood-color="${color}" flood-opacity=".74"/><feComposite in2="SourceGraphic" operator="in"/><feComposite in2="SourceGraphic" operator="over"/></filter>`).join('')}
    </defs>`;
  function speaker(side) {
    const grille=oval(0,0,34,34,'#131311','#2f2924',2)+repeat(13,i=>{
      const y=(i-6)*4.8,x=Math.sqrt(30*30-y*y);
      return box(-x,y-1.36,x*2,2.72,1.3,'@rim');
    });
    return group(`scale(${side==='l'?1:-1} 1)`,
      piece('shell-'+side,path('M-61 43Q-73 38 -65 2L-54 -34Q-50 -49 -34 -51L12 -48Q25 -46 34 -30L48 44Z','@side','#39271d',1.7)+line('M-56 -26Q-50 -48 -32 -48L8 -46','#cb9471',1.5))+
      piece('ring-'+side,path('M-47 44L-39 -22Q-37 -44 -18 -45L14 -44Q33 -44 37 -21L48 44Z','@brown','#43291f',1.5)+oval(0,0,37,37,'@hole','#bc8665',1.7))+
      piece('grille-'+side,grille));
  }
  function wheel(){
    const dial=()=>oval(0,0,43,43,'#201f1c','#4c4540',3)+oval(0,0,38,38,'#2d2c29','#ac9880',.9)+
      repeat(41,i=>group('rotate('+(-125+i*6.25)+')',line('M0 -35v'+(i%5?3:6),'#ded2b8',i%5?.75:1.6)))+
      repeat(9,i=>{const a=(i*31.25-125)*Math.PI/180;return text(Math.sin(a)*24,-Math.cos(a)*24+2,i*10,6)})+
      line('M-23 18L5 -4','#fa7743',2)+oval(0,0,4,4,'#191918');
    return group('translate(300 214)',
      path('M-149 8L-138 -81Q-134 -107 -109 -109Q0 -116 109 -109Q135 -107 138 -81L149 8Z','@dash','#332c27',2)+
      box(-145,-85,290,109,14,'@rim','#8f8174',2)+box(-136,-77,272,94,9,'#151515')+
      group('translate(-66 -31)',dial())+group('translate(66 -31)',dial())+
      box(-18,-59,36,44,3,'#262522')+repeat(6,i=>box(-11+i%2*13,-54+Math.floor(i/2)*11,9,5,1,['#77372a','#72663e','#304932'][i%3]))+
      box(-15,-6,30,12,1,'#8f906c')+text(0,3,'12:35',8,'#2a2f21')+
      repeat(2,i=>group('translate('+(i?116:-131)+' -63)',repeat(3,j=>box(0,j*23,15,20,2,'@black','#524b42'))))+
      box(-29,64,58,148,12,'@black')+box(-151,60,302,9,4,'#1c1d1c')+box(-167,53,38,22,6,'@black')+box(135,53,38,22,6,'@black')+
      oval(0,86,131,122,'none','#141513',22)+oval(0,83,131,122,'none','#363634',15)+oval(0,79,131,122,'none','#53514d',2)+
      path('M-135 57L-62 68L62 68L135 57L133 87L65 109L34 126L18 203H-18L-34 126L-65 109L-133 87Z','@black','#151514',3)+
      box(-68,57,136,66,16,'@rim','#151513',2)+box(-57,67,114,45,11,'@black','#55504b')+
      oval(0,89,16,16,'#222321','#a99f8f',1.8)+line('M-7 76L0 87L7 76M-14 84L-7 101L0 89L7 101L14 84','#a99f8f',2));
  }


  function cabin(){
    const seat=path('M-12 805L-12 578Q-2 516 78 517L308 542Q380 549 401 628L430 800Z','@seat','#2d2722',4)+
      path('M24 760L37 610Q40 565 103 572L269 593Q315 599 326 654L342 768Z','url(#cloth)','#a38e74',2)+
      repeat(5,i=>line(`M${78+i*47} ${573+i*6}l${-14+i*8} 176`,'#4f4238',1.7));
    const half=path('M0 0H61L23 151V411L0 445Z','#dccaa5','#554f43',4)+path('M20 162L53 10L69 0L46 157Z','#292826')+
      line('M39 20L10 137','#f7efcf',5)+path('M0 331L58 359L79 529H0Z','@dash','#1a1a18',2)+
      box(30,235,114,61,5,'@rim','#8d7c6c',2)+box(37,243,100,46,2,'#131411')+
      repeat(7,i=>line('M39 '+(246+i*6)+'h96','#625c54',2.6))+box(96,251,11,28,1,'@rim')+seat;
    return box(0,0,1200,740,0,'@sky')+
      path('M16 70L160 22L282 72L337 48L492 99L666 74L772 23L851 65L918 28L1041 76L1180 32V153H16Z','#c3d1ca')+
      path('M0 101Q220 65 389 93T707 79T1200 91V181H0Z','#afc0b9')+
      line('M41 132Q600 65 1159 132','#33302b',12)+
      repeat(2,i=>group(`translate(${370+i*500} 99)`,line('M85 35L-117 0M-285 -3L25 2','#292b29',6)))+
      box(0,254,1200,490,0,'@foot')+path('M17 136Q600 106 1183 136L1194 315L1159 347H40L6 312Z','@dash','#241f1b',3)+
      box(16,205,1168,92,9,'@black','#241f1a',4)+box(16,210,1168,8,4,'#73675b')+
      box(23,306,1154,37,6,'@dash','#241e19')+line('M32 309H1168','#97826a',1.4)+
      path('M774 153Q774 143 785 143H1042L1060 198H756Z','@hole','#9a826d',2)+
      path('M755 302H1104L1090 403Q1086 420 1069 420H785Q769 420 767 403Z','@dash','#251f1c',3)+
      box(882,312,98,34,6,'@black','#958574')+box(893,320,76,11,3,'#171715')+oval(930,337,5,5,'#999386','#171715')+
      text(904,263,'V O L K S W A G E N',12,'#ad9c87')+
      repeat(3,i=>group(`translate(${181+i*74} 459) rotate(${i===2?-8:4})`,box(0,-77,13,94,4,'#191817')+box(-16,0,45,53,6,'@rim','#161614',2)+repeat(6,j=>line('M-12 '+(7+j*7)+'h37','#161614',2))))+
      half+group('translate(1200 0) scale(-1 1)',half)+wheel()+
      group('translate(100 163) scale(.83 .92) rotate(-4)',speaker('l'))+
      group('translate(1100 163) scale(.83 .92) rotate(4)',speaker('r'));
  }
  function stack(){
    const knob=(x,y,r)=>oval(x+1,y+2,r+1,r+1,'#4e3326')+oval(x,y,r,r,'@black','#1a1816')+line(`M${x} ${y-r+1}v${r*.55}`,'#e6d1aa',1.5);
    const buttons=[['SYS','⏻'],['SCREEN','☼'],['PAGE','·'],['BACK','↵'],['ROOF','A/C'],['TEMP','+'],['FAN','+'],['AUDIO','◀'],['',''],['CABIN','◉']];
    return group('translate(600 48)',
      piece('hood-14h',path('M-128 152L-126 65Q-123 8 -87 4Q0 -4 87 4Q123 8 126 65L128 152Z','@brown','#412a20',2)+
        line('M-121 55Q-114 12 -84 9Q0 1 84 9Q114 12 121 55','#ca9872',2)+
        box(-127,35,254,119,22,'@face','#553728',2))+
      piece('bezel-14h',box(-119,42,238,102,16,'@hole','#bb8661',1.7)+box(-111,49,222,89,12,'#141514','#241c16',2)+
        box(-105,53,210,80,10,'@glass','#384339')+
        path('M-102 65Q-102 55 -91 55H36L-57 101H-102Z','#ffffff09')+
        text(0,91,'Y O S H I',18,'#e5bc70')+line('M-33 102h66','#bd9d62',1)+text(0,116,'S Y S T E M   0 1',6,'#c1cdbc'))+
      piece('controls-01gc',box(-127,149,254,42,2,'@face','#35231b',1.3)+line('M-124 151H124','#bb8666')+
        buttons.map(([label,icon],i)=>{let x=[-113,-89,-60,-37,-9,15,39,66,89,112][i];
          return text(x,158,label,4.9)+(i===1||i===2?knob(x,171,i===1?8:11):box(x-7,162,14,19,2,'@black','#30251b'))+
            text(x,174,icon,i===4?6:9)+(i===5||i===6?text(x,180,'−',7):'')+([0,4,7,9].includes(i)?oval(x,185,1.6,1.6,'#ef742a'):'');
        }).join(''))+
      piece('audio-01e',box(-127,191,254,53,2,'@face','#38231a',1.5)+line('M-123 193H123','#ac785a')+
        knob(-109,206,9)+knob(-109,229,9)+text(-88,209,'AUX',5)+oval(-88,217,6,6,'#1f1c1a')+oval(-88,217,2,2,'#181819','#d69e4a')+
        text(101,205,'USB',5)+box(93,209,16,7,3,'#181615')+box(92,220,18,10,2,'#181615')+box(94,222,14,3,1,'#48413a'))+
      piece('face-01f',box(-77,200,151,37,4,'#714a35','#37251d')+box(-74,209,8,13,2,'@black')+text(-70,207,'▲',5)+
        repeat(6,i=>text(-43+i*17,215,['BT','●','▶','◀◀','▶▶','■'][i],4.8)+oval(-43+i*17,225,4.6,4.6,i===1?'#e7aa2c':'@black','#30221a',.5))+
        oval(-59,225,1.4,1.4,'#e15e1e')+oval(-54,225,1.4,1.4,'#33231d'))+
      ['l','r'].map((s,i)=>piece('frame-'+s,group('scale('+(i?-1:1)+' 1)',
        path('M-127 245H0V324H-172V276Z','@teal','#211f1a',2)+
        box(-130,244,130,81,4,'@side','#39231b',2)+box(-126,248,126,73,2,'#261c17')))).join('')+
      piece('rack-02k1',box(-113,248,226,73,2,'#130f0d')+line('M0 248V321','#6d4836',4)+
        repeat(8,i=>{const x=i>3?3:-110,y=251+i%4*17.4;
          return line('M'+x+' '+(y+15)+'h29m49 0h29','#855b43',2)+(i===2||i===4?'':box(x,y,107,14,1,['#b28450','#7e9182','','#9e805e','','#ac947d','#526c66','#76564b'][i],'#1e1a18')+box(x+8,y+2,82,10,1,'#e0ceac')+line(`M${x+12} ${y+5}h34m-34 4h58`,'#917b61',1))}))+
      ['l','r'].map((s,i)=>group('scale('+(i?-1:1)+' 1)',
        repeat(4,j=>piece('keeper-'+s+(j+1),box(-125,254+j*17.5,19,9,4,'@brown','#3e2d21')+oval(-120,258+j*17.5,3,3,'#423227'))))).join(''));
  }


  function cup(side,cutaway=false) {
    const bowl=oval(0,0,47,27,'@brown','#311f17',2)+oval(0,-2,44,24,'@hole','#d0996e',2)+
      oval(0,3,35,16,'#291d16','#614231',2)+oval(0,5,29,13,'@hole','#40271b')+oval(0,7,5,3,'#130f0d');
    const body=path('M-44 2L-43 52L-36 62V96Q0 121 36 96V62L43 52L44 2Z','@cup','#342219',1.5)+
      path('M-43 52Q0 79 43 52L36 62Q0 86 -36 62Z','#492d20');
    return piece('cup-'+side,(cutaway?body:'')+bowl)+(cutaway?piece('cradle-'+side,
      path('M-40 81Q0 108 40 81V104Q0 130 -40 104Z','@teal','#183d35',2)+
      repeat(5,j=>group('translate('+[-39,-28,0,28,39][j]+' '+[69,76,81,76,69][j]+')',box(-4,0,8,34,2,'@teal','#123e35')+box(-5,-4,10,16,2,'#1f796f','#14483c')))+
      line('M-40 100Q0 125 40 100','#39998f',2)):'');
  }
  function lower(){
    const wing=path('M-237 0L-125 0V133L-196 153Q-230 122 -237 0Z','@side','#362319',2)+
      line('M-234 38L-126 51','#2a1f18',3)+line('M-234 41L-126 54','#ae7b5d',1.6);
    return group('translate(600 373)',
      piece('wing-l',wing)+piece('wing-r',group('scale(-1 1)',wing))+
      piece('surround-03b',box(-126,0,252,142,2,'@face','#352219',2)+line('M-126 51H126','#362419',3))+
      piece('cover-03b',box(-109,11,218,111,6,'@face','#40271d',1.7)+line('M-108 51H108','#3f291d',3)+
        line('M-108 54H108','#b98462',1.5)+box(-44,20,88,18,4,'@hole','#b58b6c')+
        path('M-37 35L-32 25H32L37 35Z','#81583f')+
        repeat(2,i=>box(i?55:-95,21,40,13,3,'#251c19','#97684a',1.5)+repeat(5,j=>box((i?58:-92)+j*7,23,4,9,1,'#10100f'))))+
      piece('console-base',path('M-125 133H125L164 334V370H-164V334Z','@dash','#291e19',2)+
        path('M-148 269H148L162 337Q165 357 142 358H-142Q-165 357 -162 337Z','@face','#37251b',2)+line('M-150 350H150','#ad7855',2))+
      piece('top',path('M-122 128H122L149 268Q150 278 137 278H-137Q-150 278 -149 268Z','@brown','#39241b',2)+
        line('M-128 173L-142 272M128 173L142 272','#ba8965',1.7))+
      piece('plate-02h',box(-90,130,180,95,13,'@brown','#4e3225',2)+line('M-86 142Q-84 133 -74 133H75Q84 133 87 142','#dfac81',1.6)+
        box(-25,138,81,57,12,'@hole','#e5ac81',1.6)+box(-21,141,73,51,9,'#171716','#2e1e17',2)+
        repeat(4,i=>box(-18+i*5,144+i*4,67-i*10,45-i*8,8,'@rim','#161514',1.3))+
        line('M15 166L5 110','#161410',11)+line('M14 166L4 110','#70685d',2)+oval(5,105,17,17,'@rim','#141413',1.8)+oval(5,101,11,8,'#393834','#615d55'))+
      piece('tray-02h',box(-54,199,108,22,5,'@black','#432c1f')+box(-49,202,98,15,3,'#494942','#161513',2))+
      piece('badge-02h',box(-75,161,40,30,5,'#38332a','#d3a773',1)+line('M-57 171V182M-43 171V182M-67 171V176H-43','#ebdfc1',1.5)+text(-67,170,'R',7)+text(-57,170,'1',7)+text(-43,170,'3',7)+text(-57,188,'2',7)+text(-43,188,'4',7))+
      piece('flap',box(-117,232,234,38,6,'@face','#462c22',1.5)+line('M-111 235H111','#b98661')+box(-38,263,76,7,3,'@hole'))+
      group('translate(-67 315) scale(1.16)',cup('l'))+group('translate(67 315) scale(1.16)',cup('r')));
  }
  function speakers(){
    return ['l','r'].map((side,i)=>group('translate('+(i?612:208)+' 175)',
      text(0,-137,i?'PASSENGER  /  05':'DRIVER  /  05',14,'#514d43')+
      path('M-140 110H140L170 130H-170Z','#ddd5ca')+
      group('scale(2.18)',speaker(side))+
      line('M-48 110v37M48 110v37','#847669',1.3)+
      repeat(2,j=>piece('clip'+(j+1)+'-'+side,group('translate('+(j?48:-48)+' 166)',path('M-27 -6L14 -14L29 -7L-14 3Z','@teal','#164d47')+
        path('M-27 -6L-14 3L29 -7V1L15 4L10 25H-7L-13 10L-27 4Z','#1c6660','#103f38')+oval(0,-6,5,3,'#123630'))))+
      text(0,228,'Vent clips',15,'#574e42'))).join('')+
      line('M410 32V406','#c7bfae');
  }
  function mounts(){
    const sidewall=box(-155,-64,155,128,5,'@teal','#103e34',2)+box(-137,-48,132,96,3,'@hole','#154639',2);
    const clamp=box(-24,-67,48,134,7,'@brown','#472c1e',2)+repeat(2,i=>oval(0,i?52:-52,5,5,'#42271f','#ce956f'));
    const hook=path('M-17 19V-28Q-17 -37 -9 -37H15V-22H0V19Z','@teal','#143e38',1.5);
    return line('M410 30V410','#cbc6bb')+
      group('translate(205 218)',text(0,-176,'02K  /  FRAME',15,'#50493e')+
        piece('frame-l',sidewall)+piece('frame-r',group('scale(-1 1)',sidewall))+
        piece('hook-l',group('translate(-117 -94)',hook))+piece('hook-r',group('translate(117 -94) scale(-1 1)',hook))+
        piece('splice-top',box(-39,-75,78,24,4,'@steel','#283834'))+
        piece('splice-base',box(-39,51,78,24,4,'@steel','#283834'))+
        text(0,161,'Hooks and splice keys',14,'#514639'))+
      group('translate(616 218)',text(0,-176,'02H  /  UNDERSIDE',15,'#50493e')+
        piece('plate-02h',box(-143,-132,286,264,22,'@side','#462f24',2)+
          box(-45,-5,136,116,20,'#f6f4ec','#39261f',5))+
        piece('seat-02h',path('M-121 -105Q-120 -121 -92 -121H93Q121 -121 121 -105V87H100V-9Q99 -22 84 -22H-82Q-100 -22 -100 -9V87H-121Z','@brown','#472c1e',2))+
        piece('tray-02h',box(-83,-100,166,57,9,'@rim','#201b18',2))+
        piece('clamp-l',group('translate(-132 10)',clamp))+piece('clamp-r',group('translate(132 10)',clamp))+
        text(0,161,'Tray, seat and clamps',14,'#514639'));
  }
  function inside(){
    const support=box(-137,-8,274,38,5,'@steel','#2c322f',2)+box(-119,-2,238,23,3,'#312f28');
    const carrier=repeat(2,i=>group('translate('+(i?98:-98)+' 0)',
        path('M-27 35L-3 -46H11L0 35Z','@steel','#2f3833',2)+
        repeat(2,j=>group('translate('+(j?6:-14)+' '+(j?-45:27)+')',oval(0,9,13,6,'@teal','#253e36')+box(-4,-21,8,31,1,'#a39e87')+oval(0,-21,13,6,'@teal')+oval(0,-24,8,4,'#88867a')))))+
      box(-118,27,236,13,2,'@steel','#27332e')+repeat(2,i=>box(i?104:-116,1,12,35,3,'@brown','#46321d'));
    return line('M445 24V557M20 270H860','#cfc9bc')+
      group('translate(224 139)',text(0,-94,'14G  /  CRT CARRIER',15,'#50493e')+
        piece('support',group('translate(0 61)',support))+piece('carrier-14g',carrier))+
      group('translate(660 139)',text(0,-94,'01E  /  DRAWER',15,'#50493e')+
        piece('beam-r1',box(-145,-63,290,21,4,'@black','#171716'))+
        repeat(2,i=>piece(i?'runner-r':'runner-l',path(i?'M93 -54H118L159 63H130Z':'M-93 -54H-118L-159 63H-130Z','@steel','#25231c',2)))+
        piece('drawer-01e',path('M-81 -36H81L125 57H-125Z','@brown','#493123',2)+path('M-72 -27H72L108 49H-108Z','@hole')+
          path('M-63 -17H63L91 40H-91Z','#c06529','#452b19',2))+
        piece('face-01f',box(-125,53,250,48,4,'@face','#3e281d',2)+box(-118,67,12,22,2,'@rim')+
          repeat(6,i=>oval(-69+i*26,82,7,7,i===1?'#e7aa2c':'@rim','#352418'))))+
      group('translate(224 413)',text(0,-106,'02L1  /  UNDER THE FLAP',15,'#50493e')+
        repeat(2,i=>piece(i?'cleat-r':'cleat-l',group('translate('+(i?170:-170)+' 0)',box(-14,-60,28,120,5,'@steel','#3b352b',2)+
          repeat(2,j=>oval(0,j?40:-40,6,6,'#24221e')))))+
        piece('bin-02l1',box(-150,-74,300,173,12,'@brown','#553724',2)+box(-139,-62,278,124,9,'@hole')+
          line('M-135 70H135','#45291b',2))+
        piece('phone-02l1',box(-126,-47,252,39,6,'#78543d','#301e16',2)+box(-117,-38,234,20,4,'#263536')+box(-111,-35,222,12,3,'#6d969d'))+
        piece('pocket-02l1',box(-123,1,246,52,6,'@brown','#37271b',2)+box(-113,9,226,35,4,'@hole')+box(-26,30,52,13,3,'#a5bbad')))+
      group('translate(660 413)',text(0,-106,'DASH 3  /  CUPHOLDERS',15,'#50493e')+
        group('translate(-85 -45) scale(1.42)',cup('l',true))+group('translate(85 -45) scale(1.42)',cup('r',true)));
  }


  // Store one plain label per row. The editor only handles section HTML.
  // The shared model survives section re-rendering, including edit / cancel.
  const prefix='yoshi-part-';
  const defaults=()=>Object.fromEntries(Object.entries(parts).map(([k,p])=>[k,p[3]||0]));
  let state=defaults(), ready=false, reading=false, generation=0;
  let note='Connecting…', trouble=false, timer;
  const pending=new Set(), subscribers=new Set();
  const refresh=()=>subscribers.forEach(component=>component.update());
  const report=(message,problem=false)=>{note=message;trouble=problem;refresh()};
  async function request(query,options={}) {
    const controller=new AbortController();
    const timeout=setTimeout(()=>controller.abort(),12000);
    try {
      const response=await DossierApp.sb('section_content'+query,{...options,signal:controller.signal});
      if (!response.ok) throw Error('Workshop connection failed');
      return await response.json();
    } finally { clearTimeout(timeout); }
  }
  async function sync(){
    if (reading || pending.size || !subscribers.size) return;
    reading=true;
    const before=generation;
    try {
      const rows=await request('?select=id,html&id=like.'+prefix+'*');
      if (before!==generation) return;
      const next=defaults();
      for (const row of rows) {
        const key=row.id.slice(prefix.length);
        if (Object.hasOwn(parts,key) && stages.includes(row.html)) next[key]=stages.indexOf(row.html);
      }
      const changed=Object.keys(parts).some(k=>state[k]!==next[k]);
      state=next;
      if (!ready || trouble || changed) {
        ready=true;
        report('Shared · up to date');
      }
    } catch {
      if (before===generation) {
        ready=false;
        report('Offline · shared status unavailable',true);
      }
    } finally { reading=false; }
  }
  async function setStage(key,stage){
    if (!ready || pending.has(key) || state[key]===stage || !Object.hasOwn(parts,key) || !stages[stage]) return;
    generation++;
    pending.add(key);
    report('Saving…');
    try {
      const id=prefix+key;
      const result=await request('',{
        method:'POST',
        headers:{apikey:DossierApp.KEY,Authorization:'Bearer '+DossierApp.KEY,'Content-Type':'application/json',Prefer:'resolution=merge-duplicates,return=representation'},
        body:JSON.stringify({id,html:stages[stage],updated_at:new Date().toISOString()})
      });
      if (!Array.isArray(result) || result[0]?.id!==id || result[0].html!==stages[stage]) throw Error('Unconfirmed');
      state[key]=stage;
      if (!trouble) note='Saved · '+parts[key][0];
    } catch {
      ready=false;trouble=true;
      note='Save unconfirmed · refresh to check';
    } finally {
      pending.delete(key);
      refresh();
    }
  }
  function poll(){ if (!document.hidden) sync(); }
  window.addEventListener('focus',poll);
  window.addEventListener('online',poll);
  document.addEventListener('visibilitychange',poll);

  // Separate exploded views keep hardware accessible even behind the casing.
  const iron='#506372',fir='#296150',cocoa='#724a35',bronze='#a45324',ink='#42382e',bone='#faf7f0';
  const tag=(x,y,s)=>text(x,y,s,14,ink);
  const cap=(x,y,s)=>text(x,y,s,16,'#853812');
  const rivet=(x,y)=>oval(x,y,3,3,bone,'#25383a',1);
  const rail=(x,y,w,h,c)=>box(x,y,w,h,3,c,'#34383b',1)+rivet(x+w/2,y+9)+rivet(x+w/2,y+h-9);
  function frames(){
    const frame=(x,y,w,h,c)=>box(x,y,w,h,5,c)+box(x+9,y+8,w-18,h-16,2,bone);
    const shapes={
      strip:box(0,10,64,15,2,iron)+rivet(7,17)+rivet(57,17),
      slot:box(0,7,64,21,4,fir)+box(9,14,46,7,3,bone),
      shoe:path('M5 0H22V19H60V32H5Z',iron)+rivet(46,25),
      block:box(3,4,58,26,4,cocoa)+rivet(14,17)+rivet(50,17),
      spring:box(2,4,60,27,3,iron)+oval(18,17,8,8,bone)+oval(46,17,8,8,bone),
      set:repeat(4,i=>box(i*17,3,12,28,2,bronze)+rivet(6+i*17,12)),
      channel:path('M0 3H10V22H54V3H64V32H0Z',iron),
      outer:frame(0,0,64,35,cocoa),
      wedge:path('M0 33L19 1H61V33Z',fir)+rivet(27,14)+rivet(52,22)
    };
    const rows=[
      ['14G   /   CRT MOUNT',['receiver','Channel','channel'],['web','Web','block'],['return','Return','shoe'],['posts-14g','Posts × 4','set',1]],
      ['14H + 02K1   /   VENT AND RACK',['shoe','Vent shoe','shoe'],['riser','Top riser','wedge'],['frame','Rack half','outer']],
      ['01E   /   DRAWER TRAVEL',['guide','Guide','slot'],['stop','Stop','block'],['anti','Anti-lift','shoe']],
      ['01E   /   FASCIA AND TIE',['guide-tie','Guide tie','strip',1],['hanger','Bar hanger','shoe',1],['spring-carrier','Twin carrier','spring',1],['audio-clamps','Clamps × 4','set',1],['beam-r1','Beam','channel',1]],
      ['03B   /   HEATER AND ACCESS',['heater','Heater','wedge'],['backing','T3 guide','slot'],['slider','Slider','strip']],
      ['BASE   /   CONSOLE',['box-ply','Plywood','outer',1],['console-base','Base','channel',1],['top','Top plate','block',1],['enclosure','Enclosure','outer',1],['deck-d2','Rear D2','slot',1]]
    ];
    return rows.map(([label,...items],row)=>{
      const y=12+row*94, tiles=items.flatMap(([key,short,shape,one])=>one?[[key,short,shape]]:['l','r'].map(s=>[key+'-'+s,short+' '+s.toUpperCase(),shape]));
      return line('M24 '+y+'H856','#c9c0b1')+cap(440,y+20,label)+tiles.map(([key,short,shape],i)=>{
        const x=30+(i+.5)*820/tiles.length;
        return piece(key,group('translate('+(x-32)+' '+(y+30)+')',shapes[shape])+tag(x,y+84,short));
      }).join('');
    }).join('');
  }
  function nuc(){
    let art=cap(211,38,'03C R1  /  FIXED')+cap(626,38,'03C R1  /  LIFT-OUT')+
      line('M422 19V320M26 336H854','#c9c0b1')+cap(432,365,'03C R2  /  CONSOLE FOUNDATION');
    for(const [i,k] of ['l','r'].entries()){
      const x=70+i*276, b=522+i*213, u=190+i*474;
      art+=piece('steel-a-'+k,rail(x,65,20,213,iron)+tag(x+10,302,'A '+k.toUpperCase()))+
        piece('steel-b-'+k,rail(b,82,20,183,iron)+tag(b+10,292,'B '+k.toUpperCase()))+
        piece('p4-'+k,rail(u,384,21,71,fir)+box(u-19,449,59,12,2,fir)+tag(u+(i?59:-38),416,'P4 '+k.toUpperCase()));
    }
    art+=piece('p1',path('M122 265V72H146V234H282V72H306V265Z',fir)+rivet(134,85)+rivet(294,85)+tag(214,291,'P1 · fixed frame'))+
      piece('p2',box(164,162,99,22,3,cocoa)+repeat(7,i=>box(171+i*13,175,6,9,2,bone))+tag(214,148,'P2 · comb'))+
      piece('p3',box(566,149,147,34,3,fir)+rivet(576,166)+rivet(703,166)+tag(639,135,'P3 · tie bar'))+
      piece('sleeves',repeat(12,i=>oval(358+i*14,425,6,9,iron)+oval(358+i*14,425,3,5,bone))+tag(435,402,'12 sleeves'))+
      piece('deck-d2',box(140,475,602,37,4,cocoa)+repeat(13,i=>box(277+i*26,482,15,23,3,bone))+text(201,498,'D2 · deck',14,bone))+
      piece('s1',path('M140 558V528H742V558H714V546H168V558Z',iron)+text(441,542,'S1 · saddle with blank flange',14,bone));
    return art;
  }
  function bench(){
    const clip=path('M0 14H32L50 4H118L131 18L119 25L114 16H54L34 28H0Z',bronze)+rivet(15,21);
    return cap(439,43,'01G-E  /  BENCH SAMPLE  ·  TEST IN PROGRESS')+
      piece('strip-e',box(106,90,26,185,5,cocoa)+repeat(3,i=>box(128,100+i*71,48,22,3,cocoa))+tag(146,302,'E2 · faceplate'))+
      piece('clip-t',group('translate(261 90)',clip)+tag(326,79,'E3 · upper'))+
      piece('clip-b',group('translate(261 273) scale(1 -1)',clip)+tag(326,303,'E4 · lower'))+
      line('M185 183H468L451 173M468 183L451 193',iron,3)+tag(327,169,'Push from cabin')+
      piece('sample-e',path('M522 75H708V290H522V239H549V267H681V98H549V126H522Z',iron)+tag(616,176,'E1 · support')+tag(616,199,'35.30 opening')+tag(616,221,'5.00 lips'))+
      line('M30 334H850','#c9c0b1')+cap(440,370,'01G-D  /  FULL SIZE  ·  REAR ACCESS REQUIRED')+
      piece('fascia-d',box(42,417,287,74,6,cocoa)+repeat(8,i=>rivet(60+i*36,428)+rivet(60+i*36,479))+repeat(6,i=>box(60+i*43,439,30,28,3,bone))+tag(185,522,'D1 · fascia and posts'))+
      piece('clamps-d',repeat(8,i=>box(374+(i%4)*27,412+Math.floor(i/4)*48,19,38,2,bronze)+rivet(384+(i%4)*27,425+Math.floor(i/4)*48))+tag(426,522,'D3 · 8 toes'))+
      piece('board-d',box(525,417,309,74,4,fir)+repeat(4,i=>rivet(550+i*86,428)+rivet(550+i*86,480))+text(680,460,'MECHANICAL ONLY',16,bone)+tag(680,522,'D2 · separate board'));
  }
  const css=`
    :host{display:block;font:14px/1.4 var(--sans,sans-serif);color:var(--ink);container-type:inline-size;break-inside:avoid}
    *{box-sizing:border-box}
    .board{border-top:2px solid var(--ink);border-bottom:1px solid var(--ink);padding:0 0 12px}
    .top,.strip,.selection,.bottom,.modes{display:flex;align-items:center;gap:10px;flex-wrap:wrap}
    .top,.strip,.bottom,.selection{justify-content:space-between}
    .top{padding:13px 0 10px}
    .top strong{font:500 12px var(--mono);letter-spacing:.1em;text-transform:uppercase}
    .top b{color:var(--signal);font-weight:500;margin-right:9px}
    .network{display:flex;align-items:center;gap:5px;font:11px var(--mono);color:var(--ink-mid)}
    .network.bad{color:#9a3218}
    button,select{color:inherit;background:white;font:inherit;cursor:pointer;touch-action:manipulation}
    button{border:1px solid var(--rule);border-radius:3px;padding:8px 11px;min-height:38px;font-size:13px;font-weight:500}
    button:not(:disabled):hover{border-color:#65645d;background:#f6f5ed;color:#171712}
    :is(button,select,a):focus-visible{outline:3px solid var(--signal);outline-offset:2px}
    button:disabled{cursor:wait}
    .strip{padding:0 0 10px;gap:7px}
    .modes{gap:4px}
    .modes button[aria-pressed=true]{background:var(--ink);color:white;border-color:var(--ink)}
    .tint{display:flex;align-items:center;gap:6px}
    .tint i{height:13px;width:13px;border-radius:50%;background:conic-gradient(${colors.map((c,i)=>`${c} ${i*25}% ${i*25+25}%`).join(',')})}
    .tint[aria-pressed=true]{border-color:var(--ink);box-shadow:inset 0 0 0 1px var(--ink)}
    svg{display:block;width:100%;overflow:hidden;background:#f6f4ec}
    @container(min-width:651px){svg{height:min(61.6cqw, max(385px, 100svh - 365px));width:auto;max-width:100%;margin:auto}.canvas{background:#f6f4ec}}
    @container(min-width:651px) and (max-width:730px){.strip button{font-size:12px;padding-inline:7px}}
    .canvas{position:relative;isolation:isolate;overflow:hidden}
    .caption{color:var(--ink-mid);display:flex;justify-content:space-between;gap:4px;flex-wrap:wrap;padding:6px 0;font:11px/1.55 var(--mono);border-bottom:1px solid var(--rule)}
    .hover{position:absolute;pointer-events:none;color:white;background:#181815ed;padding:6px 10px;font:11px/1.4 var(--mono);border-radius:2px;max-width:90%}
    [data-part]{cursor:pointer}
    [data-part] text{user-select:none}
    [data-part].lit{filter:drop-shadow(0px 1px 2px #ffe094) brightness(1.22)}
    [data-part].selected{filter:drop-shadow(0 0 1px #fff5cf) drop-shadow(0 0 2px #ffbd37) drop-shadow(0 0 2px #ffbd37) brightness(1.12)}
    .selection{margin:12px 0;gap:8px}
    .choose{display:flex;align-items:center;gap:12px;flex:1;min-width:min(100%,235px)}
    select{border:1px solid #aaa9a0;font-size:16px;font-weight:600;border-radius:3px;min-height:42px;width:100%;padding:7px;min-width:0}
    a{font:500 12px var(--mono);color:var(--ink);text-decoration-color:var(--signal);text-underline-offset:4px;padding:9px 0}
    .stages{display:grid;grid-template-columns:1.4fr 1fr 1fr 1fr;gap:6px}
    .stages button{display:flex;align-items:center;gap:7px;text-align:left;padding:8px;min-height:46px;border-color:#cccac3}
    .stages i{display:inline-grid;place-items:center;min-width:15px;width:15px;height:15px;border-radius:50%;background:var(--tone);color:white;font:600 11px sans-serif}
    .stages small{margin-left:auto;font:12px var(--mono)}
    .stages button[aria-pressed=true]{border-color:var(--tone);box-shadow:inset 0 0 0 1px var(--tone);background:color-mix(in srgb,var(--tone) 8%,white)}
    .stages button[aria-pressed=true] i::before{content:'✓'}
    .bottom{margin-top:9px;gap:4px;font-size:12px;color:var(--ink-mid)}
    .top output{font:500 12px var(--mono);color:var(--ink)}
    .strip button{scroll-margin-top:94px}
    .stages button{scroll-margin-bottom:88px}
    .progress{display:flex;gap:2px;height:5px;margin-top:10px}
    .progress span{transition:width .18s}
    [hidden]{display:none!important}
    .index{border-top:1px solid var(--rule);margin-top:12px;padding:10px 0 0}
    .index summary{font-size:15px;font-weight:600;cursor:pointer}
    .index summary span{font:12px var(--mono);color:var(--ink-mid);margin-left:6px;white-space:nowrap}
    .index p{font-size:13px;color:var(--ink-mid);margin:10px 0}
    .family{border-top:1px solid var(--rule);padding:10px 0 6px}
    .family strong{font:500 12px/1.5 var(--mono);text-transform:uppercase;letter-spacing:.05em;color:var(--signal)}
    .family div{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(200px,100%),1fr));gap:5px;margin-top:6px}
    .family button{display:flex;align-items:center;text-align:left;gap:7px;padding:6px 9px}
    .family button i{width:9px;height:9px;border-radius:50%;flex:none}
    .family button[aria-current=true]{border-color:var(--ink);background:#f9f3e6}
    @container(min-width:651px){.strip{display:grid;grid-template-columns:repeat(5,minmax(0,1fr))}.modes{display:contents}.strip button{padding:6px 4px}.tint{justify-content:center}}
    @container(max-width:650px){
      .top{gap:5px}.stages{grid-template-columns:1fr 1fr}.stages button{font-size:13px}
      .strip{display:grid;grid-template-columns:repeat(3,1fr);gap:4px}
      .modes{display:contents}.strip button{padding:7px 2px;font-size:12px;min-height:42px}
      .tint{justify-content:center;grid-column:1/-1;min-height:34px!important}
      .selection{gap:4px}.choose{flex-basis:100%}
      .caption{font-size:10px}.selection a{padding:7px 0 4px}
    }
    @container(max-width:340px){.strip button{font-size:11px}.tint i{display:none}.stages button{font-size:12px;padding:6px;gap:5px}}
    @media print{.strip,.selection,.network,.hover,.bottom span{display:none}.canvas{max-width:160mm;margin:auto}.board{print-color-adjust:exact}.stages button{border:none;box-shadow:none!important}.stages button i:before{content:none!important} [data-part].selected{filter:none}}
  `;
  class Assembly extends HTMLElement {
    constructor(){
      super();
      this.view='cabin';
      this.key='hood-14h';
      this.tinted=false;
      const root=this.attachShadow({mode:'open'});
      const $=q=>root.querySelector(q);
      root.innerHTML=`<style>${css}</style>
        <section class="board" aria-label="Yoshi assembly and shared build status">
          <div class="top"><strong><b>06 / 01</b>Assembly map</strong><output></output></div>
          <div class="strip">
            <div class="modes" role="group" aria-label="Choose a view">
              ${Object.entries(views).map(([k,v])=>`<button data-view="${k}">${v[0]}</button>`).join('')}
            </div>
            <button class="tint" aria-pressed="false"><i></i>Status colors</button>
          </div>
          <div class="canvas"><svg xmlns="http://www.w3.org/2000/svg" role="img"></svg><span class="hover" hidden></span></div>
          <div class="caption"><span>Tap a piece or browse the frame list below.</span><span></span></div>
          <div class="selection">
            <div class="choose"><select aria-label="Piece and current status">${Object.keys(parts).map(k=>`<option value="${k}"></option>`).join('')}</select></div>
            <a></a>
          </div>
          <div class="stages" role="group" aria-label="Set build status">
            ${stages.map((label,i)=>`<button data-stage="${i}" style="--tone:${colors[i]}" aria-label="${label}"><i></i>${label}<small></small></button>`).join('')}
          </div>
          <div class="progress" aria-hidden="true">${colors.map(c=>`<span style="background:${c}"></span>`).join('')}</div>
          <div class="bottom">
            <div class="network"><span role="status"></span><button hidden>Refresh</button></div>
            <span>Anyone with the link can change these statuses.</span>
          </div>
          <details class="index">
            <summary>Structural frames &amp; mounts <span>${structuralCount} entries</span></summary>
            <p>Select a part to locate it and see its workshop guide. Colored dots follow the shared build status. Test pieces are separate from full-size parts.</p>
            ${structures.map(([name,keys])=>`<div class="family"><strong>${name}</strong><div>${keys.map(k=>`<button type="button" data-find="${k}"><i></i>${parts[k][0]}</button>`).join('')}</div></div>`).join('')}
          </details>
        </section>`;
      root.querySelectorAll('[data-find]').forEach(btn=>btn.onclick=()=>{
        const k=btn.dataset.find;
        this.show(parts[k][2],k);
        $('.index').open=false;
        $('select').focus({preventScroll:true});
        $('.canvas').scrollIntoView({block:'center',behavior:'instant'});
      });
      $('.network button').onclick=sync;
      $('.tint').onclick=()=>{this.tinted=!this.tinted;this.update()};
      $('select').onchange=e=>this.show(parts[e.target.value][2],e.target.value);
      root.querySelectorAll('[data-view]').forEach(btn=>btn.onclick=()=>this.show(btn.dataset.view));
      root.querySelectorAll('[data-stage]').forEach(btn=>btn.onclick=()=>setStage(this.key,Number(btn.dataset.stage)));
      const tip=$('.hover'), svg=$('svg');
      svg.onclick=e=>{
        const p=e.target.closest('[data-part]');
        if (p){this.key=p.dataset.part; tip.hidden=true; this.update()}
      };
      const hide=()=>{tip.hidden=true;svg.querySelector('.lit')?.classList.remove('lit')};
      svg.onpointerleave=hide;
      svg.onpointermove=e=>{
        if (e.pointerType==='touch') return;
        const key=e.target.closest('[data-part]')?.dataset.part;
        hide();
        if(!key)return;
        const bounds=svg.getBoundingClientRect();
        svg.querySelector('[data-part="'+key+'"]').classList.add('lit');
        tip.textContent=parts[key][0]+' · '+stages[state[key]];
        tip.hidden=false;
        tip.style.left=(bounds.left-svg.parentElement.getBoundingClientRect().left)+Math.max(4,Math.min(bounds.width-tip.offsetWidth-4,e.clientX-bounds.left+14))+'px';
        tip.style.top=Math.max(3,e.clientY-bounds.top-tip.offsetHeight-10)+'px';
      };
      this.show('cabin');
    }
    connectedCallback(){
      subscribers.add(this);
      this.update();
      if (!timer) timer=setInterval(poll,15000);
      sync();
    }
    disconnectedCallback(){
      subscribers.delete(this);
      if (!subscribers.size) {clearInterval(timer);timer=null}
    }
    show(view,key){
      this.view=view;
      const svg=this.shadowRoot.querySelector('svg');
      const [name,initial,bounds]=views[view];
      const service={speakers,inside,mounts,frames,nuc,bench};
      const art=service[view]?box(0,0,880,582,0,'@paper')+service[view]():cabin()+stack()+lower();
      svg.setAttribute('viewBox',bounds);
      svg.setAttribute('aria-label',name+' schematic. Use the piece list below for keyboard access.');
      svg.innerHTML=defs+art;
      // Wrap each object once so tint and selection can run independently.
      svg.querySelectorAll('[data-part]').forEach(p=>{
        const layer=document.createElementNS(svg.namespaceURI,'g');
        layer.append(...p.children);
        p.append(layer);
      });
      this.key=key || (view==='cabin' && svg.querySelector('[data-part="'+this.key+'"]') ? this.key : initial);
      this.shadowRoot.querySelector('.hover').hidden=true;
      this.update();
    }
    update(){
      const root=this.shadowRoot,$=q=>root.querySelector(q);
      const [label,guide]=parts[this.key];
      $('.network span').textContent=pending.size?'Saving…':note;
      $('.network').classList.toggle('bad',trouble);
      $('.network button').hidden=!trouble;
      $('.caption span:last-child').textContent=['inside','speakers','mounts','frames','nuc','bench'].includes(this.view)?'Service view · schematic':'Driver at left · schematic';
      $('.tint').setAttribute('aria-pressed',this.tinted);
      root.querySelectorAll('[data-view]').forEach(el=>el.setAttribute('aria-pressed',this.view===el.dataset.view));
      root.querySelectorAll('[data-part]').forEach(el=>{
        const k=el.dataset.part;
        el.classList.toggle('selected',k===this.key);
        el.firstElementChild.style.filter=this.tinted?'url(#wash'+state[k]+')':'';
      });
      root.querySelectorAll('[data-find]').forEach(btn=>{
        const k=btn.dataset.find;
        btn.querySelector('i').style.background=colors[state[k]];
        btn.title=parts[k][0]+' · '+stages[state[k]];
        btn.setAttribute('aria-label',btn.title);
        btn.setAttribute('aria-current',String(k===this.key));
      });
      for (const option of $('select').options) {
        const k=option.value;
        option.textContent=parts[k][0]+(k===this.key?'':' · '+stages[state[k]]);
      }
      $('select').value=this.key;
      const url=$('a');
      url.href='#build-'+guide;
      url.textContent=guide==='frames'?'Structural notes ↓':(guide==='cupholder'?'Dash 3':guide.toUpperCase())+' workshop ↓';
      const values=Object.values(state);
      root.querySelectorAll('[data-stage]').forEach((el,i)=>{
        const count=values.filter(s=>s===i).length;
        el.disabled=!ready || pending.has(this.key);
        el.setAttribute('aria-pressed',state[this.key]===i);
        el.title=`${count} of ${values.length} pieces · ${stages[i]}`;
        el.querySelector('small').textContent=count;
        $('.progress').children[i].style.width=(100*count/values.length)+'%';
      });
      $('output').textContent=values.filter(s=>s===3).length+' / '+values.length+' installed';
      $('.stages').setAttribute('aria-label','Set build status for '+label);
    }
  }
  customElements.define('yoshi-assembly',Assembly);

})();
