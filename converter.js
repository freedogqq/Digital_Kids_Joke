// 한국어 → 다국어 발음 표기 변환 (뜻이 아니라 소리 나는 대로)
const CHO = [...'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ'];
const JUNG = [...'ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ'];
const JONG = ['', ...'ㄱㄲㄳㄴㄵㄶㄷㄹㄺㄻㄼㄽㄾㄿㅀㅁㅂㅄㅅㅆㅇㅈㅊㅋㅌㅍㅎ'];

const SPLIT = {ㄳ:'ㄱㅅ',ㄵ:'ㄴㅈ',ㄶ:'ㄴㅎ',ㄺ:'ㄹㄱ',ㄻ:'ㄹㅁ',ㄼ:'ㄹㅂ',ㄽ:'ㄹㅅ',ㄾ:'ㄹㅌ',ㄿ:'ㄹㅍ',ㅀ:'ㄹㅎ',ㅄ:'ㅂㅅ'};
const NEUT = {ㄱ:'ㄱ',ㄲ:'ㄱ',ㅋ:'ㄱ',ㄳ:'ㄱ',ㄺ:'ㄱ',ㄴ:'ㄴ',ㄵ:'ㄴ',ㄶ:'ㄴ',
  ㄷ:'ㄷ',ㅅ:'ㄷ',ㅆ:'ㄷ',ㅈ:'ㄷ',ㅊ:'ㄷ',ㅌ:'ㄷ',ㅎ:'ㄷ',
  ㄹ:'ㄹ',ㄼ:'ㄹ',ㄽ:'ㄹ',ㄾ:'ㄹ',ㅀ:'ㄹ',ㅁ:'ㅁ',ㄻ:'ㅁ',ㅂ:'ㅂ',ㅍ:'ㅂ',ㅄ:'ㅂ',ㄿ:'ㅂ',ㅇ:'ㅇ','':''};
const ASP = {ㄱ:'ㅋ',ㄷ:'ㅌ',ㅂ:'ㅍ',ㅈ:'ㅊ'};
const TENSE = {ㄱ:'ㄲ',ㄷ:'ㄸ',ㅂ:'ㅃ',ㅅ:'ㅆ',ㅈ:'ㅉ'};

function pronounce(word) {
  const s = [...word].map(ch => {
    const k = ch.codePointAt(0) - 0xAC00;
    return [CHO[Math.floor(k / 588)], JUNG[Math.floor(k % 588 / 28)], JONG[k % 28]];
  });
  for (let i = 0; i + 1 < s.length; i++) {        // 받침 원형이 필요한 규칙
    const a = s[i], b = s[i + 1], c = a[2];
    if (!c || c === 'ㅇ') continue;
    const [rest, last] = SPLIT[c] ? [SPLIT[c][0], SPLIT[c][1]] : ['', c];
    if (last === 'ㅎ' && ASP[b[0]]) { b[0] = ASP[b[0]]; a[2] = rest; }          // 좋고 → 조코
    else if (b[0] === 'ㅎ' && ASP[NEUT[last]]) { b[0] = ASP[NEUT[last]]; a[2] = rest; }  // 축하 → 추카
    else if (b[0] === 'ㅇ') {                                                    // 연음
      if (last === 'ㅎ') { a[2] = ''; if (rest) b[0] = rest; }
      else { b[0] = last; a[2] = rest; }
    }
  }
  for (const a of s) a[2] = NEUT[a[2]];
  for (let i = 0; i + 1 < s.length; i++) {        // 대표음 기준 규칙
    const a = s[i], b = s[i + 1];
    if ('ㄱㄷㅂ'.includes(a[2]) && a[2] && 'ㄴㅁ'.includes(b[0])) a[2] = {ㄱ:'ㅇ',ㄷ:'ㄴ',ㅂ:'ㅁ'}[a[2]];
    if ((a[2] === 'ㅁ' || a[2] === 'ㅇ') && b[0] === 'ㄹ') b[0] = 'ㄴ';
    if ((a[2] === 'ㄴ' && b[0] === 'ㄹ') || (a[2] === 'ㄹ' && b[0] === 'ㄴ')) a[2] = b[0] = 'ㄹ';
    if (['ㄱ','ㄷ','ㅂ'].includes(a[2]) && TENSE[b[0]]) b[0] = TENSE[b[0]];
  }
  return s;
}

// 그리스어
const G_ON = {ㄱ:'κ',ㄲ:'κ',ㅋ:'κ',ㄴ:'ν',ㄷ:'τ',ㄸ:'τ',ㅌ:'τ',ㅁ:'μ',ㅂ:'π',ㅃ:'π',ㅍ:'π',ㅅ:'σ',ㅆ:'σ',ㅇ:'',ㅈ:'τσ',ㅉ:'τσ',ㅊ:'τσ',ㅎ:'χ'};
const G_VOICED = {ㄱ:'γκ',ㄷ:'ντ',ㅂ:'μπ',ㅈ:'τζ'};
const G_V = {ㅏ:'α',ㅐ:'ε',ㅑ:'ια',ㅒ:'ιε',ㅓ:'ο',ㅔ:'ε',ㅕ:'ιο',ㅖ:'ιε',ㅗ:'ο',ㅘ:'ουα',ㅙ:'ουε',ㅚ:'ουε',ㅛ:'ιο',ㅜ:'ου',ㅝ:'ουο',ㅞ:'ουε',ㅟ:'ουι',ㅠ:'ιου',ㅡ:'ου',ㅢ:'ι',ㅣ:'ι'};
const G_CO = {'':'',ㄱ:'κ',ㄴ:'ν',ㄷ:'τ',ㄹ:'λ',ㅁ:'μ',ㅂ:'π',ㅇ:'γκ'};

function toGreekWord(word) {
  let out = '';
  const s = pronounce(word);
  s.forEach(([o, v, c], i) => {
    let on;
    if (o === 'ㄹ') on = i && s[i - 1][2] !== 'ㄹ' ? 'ρ' : 'λ';
    else if (i && G_VOICED[o]) on = G_VOICED[o];
    else on = G_ON[o];
    let vw = G_V[v];
    if (!on && vw.startsWith('ι') && vw.length > 1) vw = 'γ' + vw;
    let syl = on + vw;
    if (out && 'αεο'.includes(out.at(-1)) && syl[0] === 'ι') syl = 'ϊ' + syl.slice(1);
    out += syl + G_CO[c];
  });
  return out;
}

// 중국어
const PY = Object.fromEntries(`
a:阿 ai:爱 an:安 ang:昂 ao:奥 e:额 ei:诶 en:恩 er:儿 o:哦 ou:欧 yi:伊 ya:呀 ye:耶 yao:腰 you:优 yo:哟
yan:烟 yin:音 yang:央 ying:英 yong:拥 wu:乌 wa:哇 wo:我 wei:威 wen:温 wan:弯 wang:汪 weng:翁
ba:八 bai:白 ban:班 bang:帮 bao:包 bei:北 ben:本 beng:崩 bi:比 bian:边 biao:表 bie:别 bin:宾 bing:冰 bo:波 bu:布
pa:怕 pai:派 pan:盘 pang:胖 pao:跑 pei:配 pen:喷 peng:朋 pi:皮 pian:偏 piao:票 pin:品 ping:平 po:破 pu:普
ma:妈 mai:买 man:慢 mang:忙 mao:猫 me:么 mei:美 men:门 meng:梦 mi:米 mian:面 miao:秒 mie:灭 min:民 ming:明 mo:摸 mou:某 mu:木
da:达 dai:带 dan:丹 dang:当 dao:到 de:德 deng:等 di:低 dian:点 diao:掉 die:爹 ding:定 diu:丢 dong:东 dou:斗 du:度 duan:短 dui:对 dun:顿 duo:多
ta:他 tai:太 tan:谈 tang:汤 tao:套 te:特 teng:疼 ti:提 tian:天 tiao:跳 tie:铁 ting:听 tong:同 tou:头 tu:图 tuan:团 tui:腿 tun:吞 tuo:拖
na:那 nai:奶 nan:南 nang:囊 nao:脑 ne:呢 nei:内 nen:嫩 neng:能 ni:你 nian:年 niang:娘 niao:鸟 nie:捏 nin:您 ning:宁 niu:牛 nong:农 nu:努 nuan:暖 nuo:诺
la:拉 lai:来 lan:蓝 lang:浪 lao:老 le:勒 lei:雷 leng:冷 li:里 lia:俩 lian:连 liang:两 liao:聊 lie:列 lin:林 ling:零 liu:六 long:龙 lou:楼 lu:路 luan:乱 lun:轮 luo:罗
ga:嘎 gai:该 gan:干 gang:刚 gao:高 ge:哥 gei:给 gen:根 geng:耕 gong:工 gou:狗 gu:古 gua:瓜 guai:怪 guan:关 guang:光 gui:贵 gun:滚 guo:国
ka:咖 kai:开 kan:看 kang:康 kao:靠 ke:可 ken:肯 keng:坑 kong:空 kou:口 ku:哭 kua:夸 kuai:快 kuan:宽 kuang:狂 kui:亏 kun:困 kuo:阔
ha:哈 hai:海 han:汉 hang:航 hao:好 he:喝 hei:嘿 hen:很 heng:哼 hong:红 hou:后 hu:胡 hua:花 huai:坏 huan:欢 huang:黄 hui:灰 hun:混 huo:火
ji:基 jia:家 jian:见 jiang:江 jiao:叫 jie:姐 jin:金 jing:京 jiong:炯 jiu:九 ju:居 jun:军
qi:七 qia:恰 qian:千 qiang:墙 qiao:桥 qie:切 qin:亲 qing:青 qiong:穷 qiu:秋 qu:去 qun:群
xi:西 xia:虾 xian:先 xiang:香 xiao:小 xie:谢 xin:心 xing:星 xiong:熊 xiu:秀 xu:需 xun:寻
za:杂 zai:在 zan:赞 zang:脏 zao:早 ze:则 zei:贼 zen:怎 zeng:增 zi:子 zong:宗 zou:走 zu:组 zuan:钻 zui:最 zun:尊 zuo:做
ca:擦 cai:菜 can:餐 cang:仓 cao:草 ce:策 cen:岑 ceng:层 ci:次 cong:从 cou:凑 cu:粗 cuan:窜 cui:翠 cun:村 cuo:错
sa:撒 sai:赛 san:三 sang:桑 sao:扫 se:瑟 sen:森 seng:僧 si:思 song:送 sou:搜 su:苏 suan:酸 sui:岁 sun:孙 suo:所
`.trim().split(/\s+/).map(x => x.split(':')));
const C_ON = {ㄱ:'g',ㄲ:'g',ㅋ:'k',ㄴ:'n',ㄷ:'d',ㄸ:'d',ㅌ:'t',ㄹ:'l',ㅁ:'m',ㅂ:'b',ㅃ:'b',ㅍ:'p',ㅅ:'s',ㅆ:'s',ㅇ:'',ㅈ:'z',ㅉ:'z',ㅊ:'c',ㅎ:'h'};
const PAL = {g:'j',k:'q',h:'x',s:'x',z:'j',c:'q'};
const _E = [['ei','ai','e'],['en','an'],['eng','ang']], _YE = [['ie','e'],['ian','an'],['ing','eng']];
const _W = [['ui','ei','ai'],['un','en'],['ong','eng']];
const C_V = {ㅏ:[['a'],['an'],['ang']], ㅐ:_E, ㅔ:_E, ㅑ:[['ia','a'],['ian','an'],['iang','ang']],
  ㅒ:_YE, ㅖ:_YE, ㅕ:_YE, ㅓ:[['e','o','uo'],['en','an'],['eng','ong','ang']],
  ㅗ:[['o','uo','ou','u'],['un','en'],['ong','eng']], ㅘ:[['ua','a'],['uan','an'],['uang','ang']],
  ㅙ:_W, ㅞ:_W, ㅚ:_W, ㅛ:[['io','iu','ou'],['in','un'],['iong','ong']],
  ㅜ:[['u'],['un','en'],['ong']], ㅝ:[['uo','o'],['uan','an'],['ong']],
  ㅟ:[['ui','i'],['un','in'],['ong']], ㅠ:[['iu','u'],['un','in'],['iong','ong']],
  ㅡ:[['e','u'],['en'],['eng','ong']], ㅢ:[['i'],['in'],['ing']], ㅣ:[['i'],['in'],['ing']]};
const NO_INI = {i:'yi',in:'yin',ing:'ying',ia:'ya',ie:'ye',iu:'you',io:'yo',ian:'yan',iang:'yang',iong:'yong',
  u:'wu',ua:'wa',uo:'wo',ui:'wei',un:'wen',uan:'wan',uang:'wang',ong:'weng'};

function han(ini, finals) {
  for (let f of finals) {
    const i = f.startsWith('i') ? (PAL[ini] ?? ini) : ini;
    f = f.replace(/^-+/, '');                       // '-i' = 구개음화 없는 i (si/zi/ci)
    const py = i ? i + f : (NO_INI[f] ?? f);
    if (PY[py]) return PY[py];
  }
  return null;
}

function toChineseWord(word) {
  let out = '';
  for (const [o, v, c] of pronounce(word)) {
    const ini = C_ON[o];
    const k = {ㄴ:1,ㅁ:1,ㅇ:2}[c] ?? 0;
    const cands = C_V[v];
    const noCoda = v === 'ㅡ' && ini && 'szc'.includes(ini) ? ['-i','e'] : cands[0];
    out += han(ini, k ? cands[k] : noCoda) || han(ini, noCoda) || han('', cands[0]) || '';
    if (c === 'ㄹ') out += '尔';
  }
  return out;
}

function convert(text, wordFn) {
  let out = text.replace(/[가-힣]+/g, wordFn);
  if (wordFn === toGreekWord) out = out.replace(/σ(?![α-ωάέήίόύώϊϋΐΰ])/g, 'ς');
  return out;
}

// 공통 음소 단계: 실제 발음 → {초성코드, 유성음?, 반모음, 핵모음, 받침코드}
// 초성코드: g(ㄱ) kk k(ㅋ) n d(ㄷ) tt t(ㅌ) r(모음 사이 ㄹ) l m b(ㅂ) pp p(ㅍ) s ss '' j(ㅈ) jj ch(ㅊ) h
const ON_CODE = {ㄱ:'g',ㄲ:'kk',ㅋ:'k',ㄴ:'n',ㄷ:'d',ㄸ:'tt',ㅌ:'t',ㄹ:'r',ㅁ:'m',ㅂ:'b',ㅃ:'pp',ㅍ:'p',ㅅ:'s',ㅆ:'ss',ㅇ:'',ㅈ:'j',ㅉ:'jj',ㅊ:'ch',ㅎ:'h'};
const VOWEL = {ㅏ:['','a'],ㅐ:['','e'],ㅑ:['y','a'],ㅒ:['y','e'],ㅓ:['','eo'],ㅔ:['','e'],ㅕ:['y','eo'],ㅖ:['y','e'],ㅗ:['','o'],ㅘ:['w','a'],ㅙ:['w','e'],ㅚ:['w','e'],ㅛ:['y','o'],ㅜ:['','u'],ㅝ:['w','eo'],ㅞ:['w','e'],ㅟ:['w','i'],ㅠ:['y','u'],ㅡ:['','eu'],ㅢ:['','i'],ㅣ:['','i']};
const CODA_CODE = {'':'',ㄱ:'k',ㄴ:'n',ㄷ:'t',ㄹ:'l',ㅁ:'m',ㅂ:'p',ㅇ:'ng'};
const TENSE_ON = ['kk','tt','pp','ss','jj'];

function phonemes(word) {
  const s = pronounce(word);
  return s.map(([o, v, c], i) => {
    let on = ON_CODE[o];
    if (on === 'r' && !(i && s[i - 1][2] !== 'ㄹ')) on = 'l';     // 첫소리·ㄹㄹ 은 l, 모음 사이는 탄음 r
    const [gl, nuc] = VOWEL[v];
    return { on, voiced: i > 0 && ['g','d','b','j'].includes(on), gl, nuc, coda: CODA_CODE[c],
             first: i === 0, last: i === s.length - 1, prevCoda: i ? CODA_CODE[s[i - 1][2]] : '' };
  });
}

// 알파벳 계열 (라틴·키릴): 표만 바꿔서 언어 추가
const BASE_ON = {g:'k',kk:'k',k:'k',n:'n',d:'t',tt:'t',t:'t',r:'r',l:'l',m:'m',b:'p',pp:'p',p:'p',s:'s',ss:'s','':'',j:'ch',jj:'ch',ch:'ch',h:'h'};
const BASE_V = {g:'g',d:'d',b:'b',j:'j'};
const BASE_CODA = {'':'',k:'k',n:'n',t:'t',l:'l',m:'m',p:'p',ng:'ŋ'};   // ŋ 는 post 뒤에 ng 로 (g 규칙에 안 걸리게)
const medialSS = p => p.first ? 's' : 'ss';                       // 모음 사이 s 가 z 로 읽히는 언어용

function alphabet(spec) {
  return word => {
    const parts = phonemes(word).map(p => {
      let on = p.voiced && spec.V?.[p.on] != null ? spec.V[p.on] : (spec.on?.[p.on] ?? (p.voiced ? BASE_V[p.on] : BASE_ON[p.on]));
      if (typeof on === 'function') on = on(p);
      const nuc = spec.nuc[p.nuc];
      let v = nuc;
      if (p.gl === 'y') v = spec.ymap ? spec.ymap[p.nuc] : (on ? spec.y[0] : spec.y[1]) + nuc;
      if (p.gl === 'w') v = (typeof spec.w === 'function' ? spec.w(p.nuc, on) : (on ? spec.w[0] : spec.w[1])) + nuc;
      let cd = spec.coda?.[p.coda] ?? BASE_CODA[p.coda];
      if (typeof cd === 'function') cd = cd(p);
      return on + v + cd;
    });
    const out = parts.join(spec.sep || '');
    return (spec.post ? spec.post(out) : out).replace(/ŋ/g, 'ng');
  };
}

const NUC_LATIN = {a:'a',e:'e',eo:'o',o:'o',u:'u',eu:'u',i:'i'};
const toEnglishWord = alphabet({ sep: '-', on: {j:'ch'}, V: {j:'j'},
  nuc: {a:'ah',e:'eh',eo:'uh',o:'oh',u:'oo',eu:'uh',i:'ee'}, y: ['y','y'], w: ['w','w'] });
const toSpanishWord = alphabet({ on: {h:'j'}, V: {j:'y'}, nuc: NUC_LATIN, y: ['i','y'], w: ['u','hu'],
  post: s => s.replace(/g(?=[ei])/g, 'gu') });
const toFrenchWord = alphabet({ on: {h:'', j:'tch', jj:'tch', ch:'tch', s: medialSS, ss: medialSS}, V: {j:'dj'},
  nuc: {a:'a',e:'é',eo:'o',o:'o',u:'ou',eu:'eu',i:'i'}, y: ['i','y'], w: ['ou','ou'],
  coda: {n: p => p.last ? 'nne' : 'n', m: p => p.last ? 'mme' : 'm', t: p => p.last ? 'tte' : 't'},  // 단어 끝 자음 묵음/비음화 방지
  post: s => s.replace(/g(?=[eéi])/g, 'gu') });
const toVietnameseWord = alphabet({ sep: ' ',                     // 베트남어는 음절마다 띄어 씀. ơ=ㅓ ư=ㅡ, t/th = ㄷ/ㅌ
  on: {g:'c', kk:'c', k:'c', d:'t', tt:'t', t:'th', b:'b', pp:'b', p:'p', s:'x', ss:'x'}, V: {g:'g', d:'đ', b:'b', j:'ch'},
  nuc: {a:'a',e:'e',eo:'ơ',o:'ô',u:'u',eu:'ư',i:'i'}, y: ['i','i'], w: n => (n === 'a' || n === 'e') ? 'o' : 'u',
  coda: {k:'c'},
  post: s => s.replace(/c(?=[ieêy])/g, 'k').replace(/g(?=[ieê])/g, 'gh') });
const toRussianWord = alphabet({ on: {g:'к',kk:'к',k:'к',n:'н',d:'т',tt:'т',t:'т',r:'р',l:'л',m:'м',b:'п',pp:'п',p:'п',s:'с',ss:'с',j:'ч',jj:'ч',ch:'ч',h:'х'},
  V: {g:'г', d:'д', b:'б', j:'дж'}, nuc: {a:'а',e:'э',eo:'о',o:'о',u:'у',eu:'ы',i:'и'},   // ы = ㅡ
  ymap: {a:'я',e:'е',eo:'ё',o:'ё',u:'ю',i:'и',eu:'ы'}, w: ['у','у'],
  coda: {k:'к',n:'н',t:'т',l:'ль',m:'м',p:'п',ng:'нг'} });

// 일본어 가타카나 (한본어 원조 방식)
const KANA = {'':'アイウエオ', k:'カキクケコ', g:'ガギグゲゴ', s:'サシスセソ', n:'ナニヌネノ', h:'ハヒフヘホ',
  b:'バビブベボ', p:'パピプペポ', m:'マミムメモ', r:'ラリルレロ',
  t:['タ','ティ','トゥ','テ','ト'], d:['ダ','ディ','ドゥ','デ','ド'], j:['ジャ','ジ','ジュ','ジェ','ジョ'],
  c:['チャ','チ','チュ','チェ','チョ'], y:['ヤ','イ','ユ','イェ','ヨ'], w:['ワ','ウィ','ウ','ウェ','ウォ']};
for (const k in KANA) if (typeof KANA[k] === 'string') KANA[k] = [...KANA[k]];
const JA_IDX = {a:0,i:1,u:2,eu:2,e:3,eo:4,o:4};
const JA_ON = {g:'k',kk:'k',k:'k',n:'n',d:'t',tt:'t',t:'t',r:'r',l:'r',m:'m',b:'p',pp:'p',p:'p',s:'s',ss:'s','':'',j:'c',jj:'c',ch:'c',h:'h'};
const JA_V = {g:'g', d:'d', b:'b', j:'j'};

function toJapaneseWord(word) {
  const P = phonemes(word);
  return P.map(p => {
    const c = p.voiced ? JA_V[p.on] : JA_ON[p.on];
    const i = JA_IDX[p.nuc];
    let syl;
    if (p.gl === 'y') syl = !c ? KANA.y[i] : (c === 'j' || c === 'c') ? KANA[c][i] : KANA[c][1] + ['ャ','','ュ','ェ','ョ'][i];
    else if (p.gl === 'w') syl = !c ? KANA.w[i] : KANA[c][2] + ['ァ','ィ','','ェ','ォ'][i];
    else syl = KANA[c][i];
    if (TENSE_ON.includes(p.on) && !p.first && !p.prevCoda) syl = 'ッ' + syl;   // 오빠 → オッパ
    const coda = {'':'', k:'ク', n:'ン', t: p.last ? 'ト' : 'ッ', l:'ル', m:'ム', p:'プ', ng:'ン'}[p.coda];
    return syl + coda;
  }).join('');
}

// 태국어: ㄱ/ㅋ, ㄷ/ㅌ, ㅂ/ㅍ 를 ก/ค, ต/ท, ป/พ 로 구분 (한국어처럼 평음·격음 있음)
const TH_ON = {g:'ก',kk:'ก',k:'ค',n:'น',d:'ต',tt:'ต',t:'ท',r:'ร',l:'ล',m:'ม',b:'ป',pp:'ป',p:'พ',s:'ซ',ss:'ซ','':'อ',j:'จ',jj:'จ',ch:'ช',h:'ฮ'};
const TH_CODA = {'':'',k:'ก',n:'น',t:'ด',l:'ล',m:'ม',p:'บ',ng:'ง'};
function toThaiWord(word) {
  return phonemes(word).map(p => {
    let C = p.voiced ? {g:'ก', d:'ด', b:'บ', j:'จ'}[p.on] : TH_ON[p.on], gl = p.gl;
    if (!p.on && gl) { C = gl === 'y' ? 'ย' : 'ว'; gl = ''; }
    const K = TH_CODA[p.coda], closed = !!K;
    if (gl === 'y') return ['o','u'].includes(p.nuc) ? C + 'ิว' + K : 'เ' + C + 'ีย' + K;
    if (gl === 'w') return p.nuc === 'a' || p.nuc === 'eo' ? C + (closed ? 'ว' : 'ัว') + K : C + 'ุย' + K;
    return {a: C + 'า', e: 'เ' + C, eo: 'เ' + C + (closed ? 'ิ' : 'อ'), o: 'โ' + C, u: C + 'ู',
            eu: C + (closed ? 'ึ' : 'ือ'), i: C + 'ี'}[p.nuc] + K;
  }).join('');
}

// 힌디어 (데바나가리): 기본 모음 a(ə) ≈ ㅓ
const HI_ON = {g:'क',kk:'क',k:'ख',n:'न',d:'त',tt:'त',t:'थ',r:'र',l:'ल',m:'म',b:'प',pp:'प',p:'फ',s:'स',ss:'स',j:'च',jj:'च',ch:'छ',h:'ह'};
const HI_MATRA = {a:'ा',e:'े',eo:'',o:'ो',u:'ू',eu:'ु',i:'ी'};
const HI_INDEP = {a:'आ',e:'ए',eo:'अ',o:'ओ',u:'ऊ',eu:'उ',i:'ई'};
const HI_CODA = {'':'',k:'क्',n:'न्',t:'त्',l:'ल्',m:'म्',p:'प्',ng:'ं'};
function toHindiWord(word) {
  return phonemes(word).map(p => {
    let syl;
    if (!p.on) syl = p.gl ? (p.gl === 'y' ? 'य' : 'व') + HI_MATRA[p.nuc] : HI_INDEP[p.nuc];
    else syl = (p.voiced ? {g:'ग', d:'द', b:'ब', j:'ज'}[p.on] : HI_ON[p.on])
             + (p.gl === 'y' ? '्य' : p.gl === 'w' ? '्व' : '') + HI_MATRA[p.nuc];
    return syl + HI_CODA[p.coda];
  }).join('');
}

// 아랍어: 모음은 장모음 글자로 (ا و ي)
const AR_ON = {g:'ك',kk:'ك',k:'ك',n:'ن',d:'ت',tt:'ت',t:'ت',r:'ر',l:'ل',m:'م',b:'ب',pp:'ب',p:'ب',s:'س',ss:'س',j:'تش',jj:'تش',ch:'تش',h:'ه'};
const AR_V = {a:'ا',e:'ي',eo:'و',o:'و',u:'و',eu:'و',i:'ي'};
const AR_INIT = {a:'آ',e:'إي',eo:'أو',o:'أو',u:'أو',eu:'أو',i:'إي'};
const AR_CODA = {'':'',k:'ك',n:'ن',t:'ت',l:'ل',m:'م',p:'ب',ng:'نغ'};
function toArabicWord(word) {
  return phonemes(word).map(p => {
    const glide = p.gl === 'y' ? 'ي' : p.gl === 'w' ? 'و' : '';
    const syl = !p.on ? (glide ? glide + AR_V[p.nuc] : AR_INIT[p.nuc])
      : (p.voiced ? {g:'ك', d:'د', b:'ب', j:'ج'}[p.on] : AR_ON[p.on]) + glide + AR_V[p.nuc];
    return syl + AR_CODA[p.coda];
  }).join('');
}

// 팝업 순서. tl = 구글 TTS 언어 코드
const LANGS = [
  ['ja', '일본어 (가타카나)', 'ja', toJapaneseWord],
  ['zh', '중국어 (한자)', 'zh-CN', toChineseWord],
  ['el', '그리스어', 'el', toGreekWord],
  ['ru', '러시아어', 'ru', toRussianWord],
  ['ar', '아랍어', 'ar', toArabicWord],
  ['hi', '힌디어', 'hi', toHindiWord],
  ['th', '태국어', 'th', toThaiWord],
  ['vi', '베트남어', 'vi', toVietnameseWord],
  ['en', '영어', 'en', toEnglishWord],
  ['es', '스페인어', 'es', toSpanishWord],
  ['fr', '프랑스어', 'fr', toFrenchWord],
].map(([code, name, tl, fn]) => ({ code, name, tl, fn }));

if (typeof module !== 'undefined') module.exports = { convert, toChineseWord, toGreekWord, LANGS, phonemes };
