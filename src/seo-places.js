// Location, bride/groom, profession and life-stage landing pages, generated from data.
// Levels: India → state / region → district city → town, plus Gulf & abroad cities.
// Every page exists in English (/…) and Tamil (/ta/…). Wording stays honest: ENikah matches
// on age both ways with the same city first; profession is shown on cards, not filtered.
import { esc } from './config.js';

export const GEN_UPDATED = '2026-12-05';
const tl = (lang, p) => lang === 'ta' ? (p === '/' ? '/ta' : '/ta' + p) : p;
const links = (lang, items) => `<ul class="glinks">${items.map(([p, label]) => `<li><a href="${tl(lang, p)}">${esc(label)}</a></li>`).join('')}</ul>`;
const list = (a, lang) => {
  if (a.length < 2) return a.join('');
  return lang === 'ta' ? a.join(', ') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1];
};

// ---------- regions (hub pages) ----------
// TN uses the existing /tamil-muslim-matrimony page as its hub.
export const REGIONS = {
  india: { path: '/muslim-matrimony-india', en: 'India', ta: 'இந்தியா' },
  tn: { path: '/tamil-muslim-matrimony', en: 'Tamil Nadu', ta: 'தமிழ்நாடு', parent: 'india' },
  kerala: { path: '/muslim-matrimony-kerala', en: 'Kerala', ta: 'கேரளா', parent: 'india' },
  karnataka: { path: '/muslim-matrimony-karnataka', en: 'Karnataka', ta: 'கர்நாடகா', parent: 'india' },
  telangana: { path: '/muslim-matrimony-telangana-andhra', en: 'Telangana & Andhra Pradesh', ta: 'தெலங்கானா, ஆந்திரா', parent: 'india' },
  maharashtra: { path: '/muslim-matrimony-mumbai', en: 'Maharashtra', ta: 'மகாராஷ்டிரா', parent: 'india', cityHub: true },
  abroad: { path: '/nri-muslim-matrimony', en: 'Gulf & abroad', ta: 'வளைகுடா, வெளிநாடு' },
};

// [slug, English, Tamil, region, nearby towns "En|Ta", parent district slug (towns only)]
const C = (slug, en, ta, region, near = [], parent = null) => ({ slug, en, ta, region, near: near.map(x => { const [e, t] = x.split('|'); return { en: e, ta: t }; }), parent });
export const CITIES = [
  C('chennai', 'Chennai', 'சென்னை', 'tn', ['Triplicane|திருவல்லிக்கேணி', 'Royapettah|ராயப்பேட்டை', 'Perambur|பெரம்பூர்', 'Tambaram|தாம்பரம்', 'Pallavaram|பல்லாவரம்', 'Avadi|ஆவடி']),
  C('coimbatore', 'Coimbatore', 'கோயம்புத்தூர்', 'tn', ['Ukkadam|உக்கடம்', 'Kottaimedu|கோட்டைமேடு', 'Pollachi|பொள்ளாச்சி', 'Mettupalayam|மேட்டுப்பாளையம்']),
  C('madurai', 'Madurai', 'மதுரை', 'tn', ['Goripalayam|கோரிப்பாளையம்', 'Melur|மேலூர்', 'Thirumangalam|திருமங்கலம்', 'Usilampatti|உசிலம்பட்டி']),
  C('trichy', 'Trichy (Tiruchirappalli)', 'திருச்சி', 'tn', ['Palakkarai|பாலக்கரை', 'Lalgudi|லால்குடி', 'Manapparai|மணப்பாறை', 'Thuraiyur|துறையூர்']),
  C('tirunelveli', 'Tirunelveli', 'திருநெல்வேலி', 'tn', ['Melapalayam|மேலப்பாளையம்', 'Palayamkottai|பாளையங்கோட்டை', 'Pettai|பேட்டை', 'Ambasamudram|அம்பாசமுத்திரம்']),
  C('thoothukudi', 'Thoothukudi', 'தூத்துக்குடி', 'tn', ['Kayalpattinam|காயல்பட்டினம்', 'Tiruchendur|திருச்செந்தூர்', 'Kovilpatti|கோவில்பட்டி']),
  C('nagapattinam', 'Nagapattinam', 'நாகப்பட்டினம்', 'tn', ['Nagore|நாகூர்', 'Vedaranyam|வேதாரண்யம்', 'Thirumarugal|திருமருகல்']),
  C('mayiladuthurai', 'Mayiladuthurai', 'மயிலாடுதுறை', 'tn', ['Nidur|நீடூர்', 'Sirkazhi|சீர்காழி', 'Kuthalam|குத்தாலம்']),
  C('thanjavur', 'Thanjavur', 'தஞ்சாவூர்', 'tn', ['Adirampattinam|அதிராம்பட்டினம்', 'Kumbakonam|கும்பகோணம்', 'Pattukkottai|பட்டுக்கோட்டை', 'Ayyampettai|அய்யம்பேட்டை']),
  C('tiruvarur', 'Tiruvarur', 'திருவாரூர்', 'tn', ['Muthupet|முத்துப்பேட்டை', 'Koothanallur|கூத்தாநல்லூர்', 'Podakkudi|பொதக்குடி', 'Mannargudi|மன்னார்குடி']),
  C('ramanathapuram', 'Ramanathapuram', 'இராமநாதபுரம்', 'tn', ['Kilakarai|கீழக்கரை', 'Erwadi|ஏர்வாடி', 'Paramakudi|பரமக்குடி', 'Devipattinam|தேவிபட்டினம்']),
  C('pudukkottai', 'Pudukkottai', 'புதுக்கோட்டை', 'tn', ['Aranthangi|அறந்தாங்கி', 'Kottaipattinam|கோட்டைப்பட்டினம்', 'Gandarvakottai|கந்தர்வகோட்டை']),
  C('sivaganga', 'Sivaganga', 'சிவகங்கை', 'tn', ['Karaikudi|காரைக்குடி', 'Ilayangudi|இளையான்குடி', 'Devakottai|தேவகோட்டை']),
  C('vellore', 'Vellore', 'வேலூர்', 'tn', ['Ambur|ஆம்பூர்', 'Vaniyambadi|வாணியம்பாடி', 'Pernambut|பேர்ணாம்பட்டு', 'Gudiyatham|குடியாத்தம்']),
  C('ranipet', 'Ranipet', 'இராணிப்பேட்டை', 'tn', ['Arcot|ஆற்காடு', 'Walajapet|வாலாஜாபேட்டை', 'Arakkonam|அரக்கோணம்']),
  C('tirupattur', 'Tirupattur', 'திருப்பத்தூர்', 'tn', ['Ambur|ஆம்பூர்', 'Vaniyambadi|வாணியம்பாடி', 'Jolarpettai|ஜோலார்பேட்டை']),
  C('tiruvannamalai', 'Tiruvannamalai', 'திருவண்ணாமலை', 'tn', ['Arani|ஆரணி', 'Vandavasi|வந்தவாசி', 'Polur|போளூர்']),
  C('salem', 'Salem', 'சேலம்', 'tn', ['Attur|ஆத்தூர்', 'Omalur|ஓமலூர்', 'Mettur|மேட்டூர்']),
  C('erode', 'Erode', 'ஈரோடு', 'tn', ['Gobichettipalayam|கோபிசெட்டிபாளையம்', 'Bhavani|பவானி', 'Sathyamangalam|சத்தியமங்கலம்']),
  C('tiruppur', 'Tiruppur', 'திருப்பூர்', 'tn', ['Udumalaipettai|உடுமலைப்பேட்டை', 'Palladam|பல்லடம்', 'Avinashi|அவிநாசி']),
  C('dindigul', 'Dindigul', 'திண்டுக்கல்', 'tn', ['Palani|பழனி', 'Oddanchatram|ஒட்டன்சத்திரம்', 'Vedasandur|வேடசந்தூர்']),
  C('theni', 'Theni', 'தேனி', 'tn', ['Cumbum|கம்பம்', 'Bodinayakanur|போடிநாயக்கனூர்', 'Periyakulam|பெரியகுளம்', 'Uthamapalayam|உத்தமபாளையம்']),
  C('virudhunagar', 'Virudhunagar', 'விருதுநகர்', 'tn', ['Rajapalayam|இராஜபாளையம்', 'Sivakasi|சிவகாசி', 'Aruppukottai|அருப்புக்கோட்டை']),
  C('tenkasi', 'Tenkasi', 'தென்காசி', 'tn', ['Kadayanallur|கடையநல்லூர்', 'Puliyangudi|புளியங்குடி', 'Sengottai|செங்கோட்டை']),
  C('kanyakumari', 'Kanyakumari', 'கன்னியாகுமரி', 'tn', ['Nagercoil|நாகர்கோவில்', 'Colachel|குளச்சல்', 'Thengapattanam|தேங்காய்ப்பட்டணம்', 'Thuckalay|தக்கலை']),
  C('cuddalore', 'Cuddalore', 'கடலூர்', 'tn', ['Parangipettai|பரங்கிப்பேட்டை', 'Lalpet|லால்பேட்டை', 'Chidambaram|சிதம்பரம்', 'Panruti|பண்ருட்டி']),
  C('villupuram', 'Villupuram', 'விழுப்புரம்', 'tn', ['Tindivanam|திண்டிவனம்', 'Gingee|செஞ்சி', 'Kallakurichi|கள்ளக்குறிச்சி']),
  C('kanchipuram', 'Kanchipuram', 'காஞ்சிபுரம்', 'tn', ['Sriperumbudur|ஸ்ரீபெரும்புதூர்', 'Chengalpattu|செங்கல்பட்டு', 'Madurantakam|மதுராந்தகம்']),
  C('tiruvallur', 'Tiruvallur', 'திருவள்ளூர்', 'tn', ['Pazhaverkadu (Pulicat)|பழவேற்காடு', 'Ponneri|பொன்னேரி', 'Tiruttani|திருத்தணி']),
  C('krishnagiri', 'Krishnagiri', 'கிருஷ்ணகிரி', 'tn', ['Hosur|ஓசூர்', 'Kaveripattinam|காவேரிப்பட்டினம்', 'Dharmapuri|தர்மபுரி']),
  C('namakkal', 'Namakkal', 'நாமக்கல்', 'tn', ['Tiruchengode|திருச்செங்கோடு', 'Rasipuram|இராசிபுரம்', 'Karur|கரூர்']),
  C('nilgiris', 'Nilgiris (Ooty)', 'நீலகிரி', 'tn', ['Ooty|உதகமண்டலம்', 'Gudalur|கூடலூர்', 'Coonoor|குன்னூர்']),
  C('puducherry', 'Puducherry', 'புதுச்சேரி', 'tn', ['Karaikal|காரைக்கால்', 'Villianur|வில்லியனூர்', 'Cuddalore|கடலூர்']),
  // towns with their own pages (parent = district page)
  C('kayalpattinam', 'Kayalpattinam', 'காயல்பட்டினம்', 'tn', ['Tiruchendur|திருச்செந்தூர்', 'Arumuganeri|ஆறுமுகநேரி'], 'thoothukudi'),
  C('nagore', 'Nagore', 'நாகூர்', 'tn', ['Nagapattinam|நாகப்பட்டினம்', 'Karaikal|காரைக்கால்'], 'nagapattinam'),
  C('adirampattinam', 'Adirampattinam', 'அதிராம்பட்டினம்', 'tn', ['Pattukkottai|பட்டுக்கோட்டை', 'Muthupet|முத்துப்பேட்டை'], 'thanjavur'),
  C('kumbakonam', 'Kumbakonam', 'கும்பகோணம்', 'tn', ['Ayyampettai|அய்யம்பேட்டை', 'Papanasam|பாபநாசம்'], 'thanjavur'),
  C('muthupet', 'Muthupet', 'முத்துப்பேட்டை', 'tn', ['Adirampattinam|அதிராம்பட்டினம்', 'Thiruthuraipoondi|திருத்துறைப்பூண்டி'], 'tiruvarur'),
  C('koothanallur', 'Koothanallur', 'கூத்தாநல்லூர்', 'tn', ['Mannargudi|மன்னார்குடி', 'Podakkudi|பொதக்குடி'], 'tiruvarur'),
  C('kilakarai', 'Kilakarai', 'கீழக்கரை', 'tn', ['Ramanathapuram|இராமநாதபுரம்', 'Erwadi|ஏர்வாடி'], 'ramanathapuram'),
  C('karaikudi', 'Karaikudi', 'காரைக்குடி', 'tn', ['Devakottai|தேவகோட்டை', 'Ilayangudi|இளையான்குடி'], 'sivaganga'),
  C('ambur', 'Ambur', 'ஆம்பூர்', 'tn', ['Vaniyambadi|வாணியம்பாடி', 'Pernambut|பேர்ணாம்பட்டு'], 'vellore'),
  C('vaniyambadi', 'Vaniyambadi', 'வாணியம்பாடி', 'tn', ['Ambur|ஆம்பூர்', 'Jolarpettai|ஜோலார்பேட்டை'], 'vellore'),
  C('pernambut', 'Pernambut', 'பேர்ணாம்பட்டு', 'tn', ['Ambur|ஆம்பூர்', 'Gudiyatham|குடியாத்தம்'], 'vellore'),
  C('melapalayam', 'Melapalayam', 'மேலப்பாளையம்', 'tn', ['Tirunelveli|திருநெல்வேலி', 'Pettai|பேட்டை'], 'tirunelveli'),
  C('kadayanallur', 'Kadayanallur', 'கடையநல்லூர்', 'tn', ['Puliyangudi|புளியங்குடி', 'Tenkasi|தென்காசி'], 'tenkasi'),
  C('parangipettai', 'Parangipettai', 'பரங்கிப்பேட்டை', 'tn', ['Chidambaram|சிதம்பரம்', 'Lalpet|லால்பேட்டை'], 'cuddalore'),
  C('lalpet', 'Lalpet', 'லால்பேட்டை', 'tn', ['Chidambaram|சிதம்பரம்', 'Kattumannarkoil|காட்டுமன்னார்கோயில்'], 'cuddalore'),
  C('nagercoil', 'Nagercoil', 'நாகர்கோவில்', 'tn', ['Thuckalay|தக்கலை', 'Colachel|குளச்சல்'], 'kanyakumari'),
  C('hosur', 'Hosur', 'ஓசூர்', 'tn', ['Krishnagiri|கிருஷ்ணகிரி', 'Bengaluru|பெங்களூரு'], 'krishnagiri'),
  C('karaikal', 'Karaikal', 'காரைக்கால்', 'tn', ['Nagore|நாகூர்', 'Thirunallar|திருநள்ளாறு'], 'puducherry'),
  // other states
  C('bengaluru', 'Bengaluru', 'பெங்களூரு', 'karnataka', ['Shivajinagar|சிவாஜிநகர்', 'Frazer Town|ஃப்ரேசர் டவுன்', 'Jayanagar|ஜெயநகர்', 'Hosur|ஓசூர்']),
  C('mysuru', 'Mysuru', 'மைசூரு', 'karnataka', ['Mandya|மண்டியா', 'Chamarajanagar|சாமராஜநகர்']),
  C('hyderabad', 'Hyderabad', 'ஹைதராபாத்', 'telangana', ['Secunderabad|செகந்திராபாத்', 'Tolichowki|டோலிசௌக்கி', 'Mehdipatnam|மெஹதிபட்னம்']),
  C('nellore', 'Nellore', 'நெல்லூர்', 'telangana', ['Kavali|காவலி', 'Gudur|கூடூர்']),
  C('tirupati', 'Tirupati & Chittoor', 'திருப்பதி, சித்தூர்', 'telangana', ['Chittoor|சித்தூர்', 'Madanapalle|மதனப்பள்ளி']),
  C('kozhikode', 'Kozhikode', 'கோழிக்கோடு', 'kerala', ['Feroke|ஃபெரோக்', 'Vadakara|வடகரை', 'Koyilandy|கொயிலாண்டி']),
  C('malappuram', 'Malappuram', 'மலப்புரம்', 'kerala', ['Manjeri|மஞ்சேரி', 'Tirur|திரூர்', 'Perinthalmanna|பெரிந்தல்மண்ணா']),
  C('kochi', 'Kochi', 'கொச்சி', 'kerala', ['Aluva|ஆலுவா', 'Mattancherry|மட்டாஞ்சேரி', 'Perumbavoor|பெரும்பாவூர்']),
  C('thiruvananthapuram', 'Thiruvananthapuram', 'திருவனந்தபுரம்', 'kerala', ['Attingal|ஆற்றிங்கல்', 'Neyyattinkara|நெய்யாற்றின்கரை']),
  C('palakkad', 'Palakkad', 'பாலக்காடு', 'kerala', ['Ottapalam|ஒற்றப்பாலம்', 'Mannarkkad|மண்ணார்க்காடு', 'Coimbatore|கோயம்புத்தூர்']),
  // Gulf & abroad
  C('dubai', 'Dubai', 'துபாய்', 'abroad', ['Deira|தேரா', 'Bur Dubai|பர் துபாய்', 'Karama|கராமா']),
  C('abu-dhabi', 'Abu Dhabi', 'அபுதாபி', 'abroad', ['Mussafah|முஸஃபா', 'Al Ain|அல் ஐன்']),
  C('sharjah', 'Sharjah', 'ஷார்ஜா', 'abroad', ['Ajman|அஜ்மான்', 'Rolla|ரோலா']),
  C('riyadh', 'Riyadh', 'ரியாத்', 'abroad', ['Batha|பத்ஹா', 'Al Kharj|அல் கர்ஜ்']),
  C('jeddah', 'Jeddah', 'ஜித்தா', 'abroad', ['Makkah|மக்கா', 'Madinah|மதீனா']),
  C('dammam', 'Dammam & Al Khobar', 'தம்மாம், அல் கோபர்', 'abroad', ['Al Khobar|அல் கோபர்', 'Jubail|ஜுபைல்']),
  C('doha', 'Doha (Qatar)', 'தோஹா (கத்தார்)', 'abroad', ['Al Wakrah|அல் வக்ரா', 'Al Khor|அல் கோர்']),
  C('kuwait', 'Kuwait', 'குவைத்', 'abroad', ['Farwaniya|ஃபர்வானியா', 'Salmiya|சால்மியா']),
  C('muscat', 'Muscat (Oman)', 'மஸ்கட் (ஓமன்)', 'abroad', ['Ruwi|ரூவி', 'Sohar|சோஹார்', 'Salalah|சலாலா']),
  C('bahrain', 'Bahrain', 'பஹ்ரைன்', 'abroad', ['Manama|மனாமா', 'Muharraq|முஹர்ரக்']),
  C('singapore', 'Singapore', 'சிங்கப்பூர்', 'abroad', ['Little India|லிட்டில் இந்தியா', 'Jurong|ஜூரோங்']),
  C('kuala-lumpur', 'Kuala Lumpur (Malaysia)', 'கோலாலம்பூர் (மலேசியா)', 'abroad', ['Klang|கிள்ளான்', 'Penang|பினாங்கு']),
  C('london', 'London (UK)', 'லண்டன் (இங்கிலாந்து)', 'abroad', ['East Ham|ஈஸ்ட் ஹாம்', 'Birmingham|பர்மிங்ஹாம்']),
  C('mumbai', 'Mumbai', 'மும்பை', 'maharashtra', ['Kurla|குர்லா', 'Mumbra|மும்ப்ரா', 'Bhiwandi|பிவண்டி', 'Pune|புனே']),
];
const cityPath = slug => slug === 'mumbai' ? '/muslim-matrimony-mumbai' : '/muslim-matrimony-' + slug;
const BRIDE_GROOM = ['chennai', 'coimbatore', 'madurai', 'trichy', 'tirunelveli', 'vellore', 'salem', 'erode', 'thanjavur', 'kayalpattinam', 'bengaluru', 'dubai'];

// ---------- city page ----------
function cityPage(c) {
  const abroad = c.region === 'abroad', R = REGIONS[c.region];
  const parentPath = c.parent ? cityPath(c.parent) : R.cityHub ? REGIONS.india.path : R.path;
  const nearE = c.near.slice(0, 3).map(x => x.en), nearT = c.near.slice(0, 3).map(x => x.ta);
  const sib = CITIES.filter(x => x !== c && (x.parent === c.slug || c.parent === x.slug || (c.parent && x.parent === c.parent) || (!c.parent && !x.parent && x.region === c.region))).slice(0, 8);
  const nearbyBlock = lang => {
    const L = lang === 'ta';
    const items = sib.map(x => [cityPath(x.slug), L ? x.ta : x.en]);
    if (BRIDE_GROOM.includes(c.slug)) items.unshift([`/muslim-brides-${c.slug}`, L ? `${c.ta} மணமகள்கள்` : `Brides in ${c.en}`], [`/muslim-grooms-${c.slug}`, L ? `${c.ta} மணமகன்கள்` : `Grooms in ${c.en}`]);
    if (!R.cityHub) items.push([R.path, L ? R.ta : R.en]);
    return { h: L ? 'அருகிலுள்ள பகுதிகள்' : 'Nearby areas', html: `<p>${esc(L ? `${c.ta} அருகில்: ${list(c.near.map(x => x.ta), 'ta')}.` : `Near ${c.en}: ${list(c.near.map(x => x.en), 'en')}.`)}</p>${links(lang, items)}` };
  };
  const en = {
    short: c.en,
    title: `Muslim Matrimony ${c.en}: Verified Brides & Grooms | ENikah`,
    desc: `Muslim matrimony in ${c.en}${nearE.length ? ` and nearby ${list(nearE, 'en')}` : ''}. ID-verified brides and grooms, ${c.en} matches shown first, contacts shared only when both families accept. First 3 months free.`,
    h1: `Muslim matrimony in ${c.en}`,
    lede: abroad
      ? `Working or living in ${c.en}? Many Indian Muslim families there look for a match from the same city or from their home town in India. ENikah lets you do both, and every profile is verified.`
      : `Searching for a nikah proposal in ${c.en}? Families from ${c.en}${nearE.length ? ` and nearby ${list(nearE, 'en')}` : ''} register on ENikah free, get verified, and see matching profiles from ${c.en} first.`,
    body: [
      abroad ? ['Your city or your home town', `Matches from your own city come first. Enter ${c.en} as your city to meet families who also live there, or enter your home town in India to see families from home first. You can change it any time from your profile.`]
        : [`${c.en} matches first`, `Enter ${c.en} as your city and verified matches from ${c.en} are shown before others. When there are not enough, you also see verified families from other towns, so a good proposal is not missed.`],
      ['Only verified, active families', `Every bride, groom and broker uploads an ID and a photo, and our admin checks them by hand. Profiles whose plan is not renewed are hidden, so you only see families who are actively searching.`],
      abroad ? ['Video call with the wali present', `Contacts are shared only when both sides accept. For families in different countries, a video call with parents or the wali present is a good first step before anyone travels.`]
        : [`Privacy for ${c.en} families`, `Other members see age, city, education, profession and marital status. Name, phone number and photo are shared only when both sides accept an interest.`],
      [`How to register from ${c.en}`, `Register with your mobile number (yours or a family member's). Add age, city, education, profession and the partner age you want, then upload an ID and a photo. Once approved, you receive up to {monthly} matches a month.`],
      ['Price', `Registration and the first 3 months are free. After that it is {person} per 30 days for brides and grooms, and {broker} per 30 days for marriage brokers with up to {cap} candidates.`],
      nearbyBlock('en'),
    ],
    faq: [
      [`Is there a verified Muslim matrimony service in ${c.en}?`, `Yes. Families from ${c.en} can register on ENikah. Every profile is checked with an ID and photo before it is shown, and ${c.en} matches are shown first.`],
      [`How many matches will I get in ${c.en}?`, `Up to {monthly} verified profiles a month that fit your age choice and whose choice fits you. How many of them are from ${c.en} itself depends on how many families from ${c.en} have registered.`],
      [`Can parents in ${c.en} register for a son or daughter?`, `Yes. Most profiles are registered by a parent or relative, with the consent of the bride or groom.`],
      ...(nearE.length ? [[`Can families from ${list(nearE, 'en')} register?`, `Yes. Enter your own town as the city. Matches from your town are shown first, then verified families from other towns.`]] : []),
    ],
  };
  const ta = {
    short: c.ta,
    title: `${c.ta} முஸ்லிம் மேட்ரிமோனி: சரிபார்க்கப்பட்ட மணமகள், மணமகன் | ENikah`,
    desc: `${c.ta} பகுதி முஸ்லிம் குடும்பங்களுக்கான மேட்ரிமோனி. அடையாளம் சரிபார்க்கப்பட்ட மணமகள், மணமகன்; ${c.ta} வரன்கள் முதலில்; இரு குடும்பமும் ஏற்ற பின்பே தொடர்பு விவரங்கள். முதல் 3 மாதங்கள் இலவசம்.`,
    h1: `${c.ta} முஸ்லிம் மேட்ரிமோனி`,
    lede: abroad
      ? `${c.ta} நகரில் வேலை செய்கிறீர்களா, வசிக்கிறீர்களா? அங்குள்ள பல இந்திய முஸ்லிம் குடும்பங்கள் அதே நகரிலோ சொந்த ஊரிலோ வரன் தேடுகிறார்கள். ENikah-வில் இரண்டும் முடியும்; ஒவ்வொரு சுயவிவரமும் சரிபார்க்கப்படுகிறது.`
      : `${c.ta} பகுதியில் நிக்காஹ் வரன் தேடுகிறீர்களா? ${c.ta}${nearT.length ? `, ${list(nearT, 'ta')}` : ''} பகுதி குடும்பங்கள் ENikah-வில் இலவசமாகப் பதிவு செய்து, சரிபார்க்கப்பட்டு, ${c.ta} வரன்களை முதலில் காண்கிறார்கள்.`,
    body: [
      abroad ? ['நீங்கள் வசிக்கும் நகரமா, சொந்த ஊரா?', `உங்கள் ஊர் வரன்கள் முதலில் வரும். அதே நகரில் வசிக்கும் குடும்பங்களைக் காண ஊராக ${c.ta} என்று பதிவு செய்யுங்கள்; சொந்த ஊர்க் குடும்பங்களை முதலில் காண இந்தியாவில் உள்ள உங்கள் ஊரைப் பதிவு செய்யுங்கள். சுயவிவரத்தில் எப்போது வேண்டுமானாலும் மாற்றலாம்.`]
        : [`${c.ta} வரன்கள் முதலில்`, `உங்கள் ஊராக ${c.ta} என்று பதிவு செய்தால், ${c.ta} பகுதியின் சரிபார்க்கப்பட்ட வரன்கள் முதலில் காட்டப்படும். போதுமான வரன்கள் இல்லாதபோது மற்ற ஊர்களின் சரிபார்க்கப்பட்ட குடும்பங்களும் காட்டப்படும்; நல்ல வரன் தவறாது.`],
      ['சரிபார்க்கப்பட்ட, செயலில் உள்ள குடும்பங்கள் மட்டும்', 'ஒவ்வொரு மணமகள், மணமகன், தரகரும் அடையாள ஆவணமும் புகைப்படமும் பதிவேற்றுகிறார்கள்; எங்கள் நிர்வாகி நேரடியாகச் சரிபார்க்கிறார். திட்டம் புதுப்பிக்கப்படாத சுயவிவரங்கள் மறைக்கப்படும்; தீவிரமாகத் தேடும் குடும்பங்களை மட்டுமே காண்பீர்கள்.'],
      abroad ? ['வலீ உடனிருக்கும் வீடியோ அழைப்பு', 'இரு தரப்பும் ஏற்ற பின்பே தொடர்பு விவரங்கள் பகிரப்படும். வெவ்வேறு நாடுகளில் உள்ள குடும்பங்களுக்கு, பயணத்துக்கு முன் பெற்றோர் அல்லது வலீ உடனிருக்கும் வீடியோ அழைப்பு நல்ல முதல் படி.']
        : ['குடும்பத் தனியுரிமை', 'மற்ற உறுப்பினர்கள் வயது, ஊர், கல்வி, தொழில், திருமண நிலை ஆகியவற்றை மட்டுமே காண்பார்கள். பெயர், தொலைபேசி எண், புகைப்படம் இரு தரப்பும் விருப்பத்தை ஏற்ற பின்பே பகிரப்படும்.'],
      [`${c.ta} பகுதியிலிருந்து பதிவு செய்வது எப்படி`, 'உங்கள் அல்லது குடும்பத்தினரின் கைபேசி எண்ணுடன் பதிவு செய்யுங்கள். வயது, ஊர், கல்வி, தொழில், விரும்பும் துணையின் வயது ஆகியவற்றைச் சேர்த்து, அடையாள ஆவணமும் புகைப்படமும் பதிவேற்றுங்கள். அங்கீகரிக்கப்பட்டதும் மாதம் {monthly} வரை வரன்கள் கிடைக்கும்.'],
      ['கட்டணம்', 'பதிவும் முதல் 3 மாதங்களும் இலவசம். அதன் பின் மணமகள், மணமகனுக்கு 30 நாட்களுக்கு {person}; திருமணத் தரகர்களுக்கு {cap} வரன்கள் வரை 30 நாட்களுக்கு {broker}.'],
      nearbyBlock('ta'),
    ],
    faq: [
      [`${c.ta} பகுதியில் சரிபார்க்கப்பட்ட முஸ்லிம் திருமண சேவை உள்ளதா?`, `ஆம். ${c.ta} பகுதி குடும்பங்கள் ENikah-வில் பதிவு செய்யலாம். ஒவ்வொரு சுயவிவரமும் காட்டப்படும் முன் அடையாள ஆவணம், புகைப்படத்துடன் சரிபார்க்கப்படுகிறது; ${c.ta} வரன்கள் முதலில் காட்டப்படும்.`],
      [`${c.ta} பகுதியில் எத்தனை வரன்கள் கிடைக்கும்?`, `உங்கள் வயது விருப்பத்துக்குப் பொருந்தும், அவர்களின் விருப்பத்துக்கு நீங்களும் பொருந்தும் மாதம் {monthly} வரை சரிபார்க்கப்பட்ட வரன்கள். அவற்றில் ${c.ta} வரன்கள் எத்தனை என்பது அங்கிருந்து பதிவு செய்த குடும்பங்களின் எண்ணிக்கையைப் பொறுத்தது.`],
      [`${c.ta} பகுதிப் பெற்றோர் மகன் அல்லது மகளுக்காகப் பதிவு செய்யலாமா?`, 'ஆம். பெரும்பாலான சுயவிவரங்கள் மணமகள் அல்லது மணமகனின் சம்மதத்துடன் பெற்றோர் அல்லது உறவினர்களால் பதிவு செய்யப்படுகின்றன.'],
      ...(nearT.length ? [[`${list(nearT, 'ta')} பகுதி குடும்பங்கள் பதிவு செய்யலாமா?`, 'ஆம். உங்கள் சொந்த ஊரையே ஊராகப் பதிவு செய்யுங்கள். உங்கள் ஊர் வரன்கள் முதலில், பின் மற்ற ஊர்களின் சரிபார்க்கப்பட்ட குடும்பங்கள் காட்டப்படும்.']] : []),
    ],
  };
  return { path: cityPath(c.slug), parent: parentPath, kind: 'city', updated: GEN_UPDATED, en, ta };
}

// ---------- brides / grooms in a city ----------
function sidePage(c, side) {
  const bride = side === 'bride';
  const p = `/muslim-${bride ? 'brides' : 'grooms'}-${c.slug}`;
  const other = `/muslim-${bride ? 'grooms' : 'brides'}-${c.slug}`;
  const rel = lang => ({ h: lang === 'ta' ? 'மேலும் பாருங்கள்' : 'See also', html: links(lang, [[cityPath(c.slug), lang === 'ta' ? `${c.ta} முஸ்லிம் மேட்ரிமோனி` : `Muslim matrimony in ${c.en}`], [other, lang === 'ta' ? `${c.ta} ${bride ? 'மணமகன்கள்' : 'மணமகள்கள்'}` : `${bride ? 'Grooms' : 'Brides'} in ${c.en}`], [bride ? '/muslim-brides' : '/muslim-grooms', lang === 'ta' ? (bride ? 'எல்லா ஊர் மணமகள்கள்' : 'எல்லா ஊர் மணமகன்கள்') : (bride ? 'Brides in all cities' : 'Grooms in all cities')]]) });
  const en = bride ? {
    short: `Brides in ${c.en}`,
    title: `Muslim Brides in ${c.en}: Verified Bride Profiles | ENikah`,
    desc: `Looking for a Muslim bride from ${c.en}? See ID-verified bride profiles with ${c.en} shown first. Name, number and photo are shared only when both families accept. Register free.`,
    h1: `Muslim brides from ${c.en}`,
    lede: `For grooms and their families looking for a bride from ${c.en}: register the groom's profile free, get verified, and receive matching bride profiles from ${c.en} first.`,
    body: [
      ['What you see on a bride profile', `Age, city, education, profession and marital status, with a verified mark. A bride's name, phone number and photo are shared only when her side accepts your interest. That privacy is why families of brides in ${c.en} feel safe registering.`],
      ['Matched both ways', `You see a bride only if her age fits the range you chose and the groom's age fits the range her family chose. Brides from ${c.en} come first.`],
      ['Who can register', `Grooms aged 21 and above, or a parent or relative on the groom's behalf with his consent. Every groom is verified with an ID and photo before he can see anyone.`],
      ['Price', 'Registration and the first 3 months are free, then {person} per 30 days. Up to {monthly} verified matches a month.'],
      rel('en'),
    ],
    faq: [
      [`How do I find a Muslim bride in ${c.en}?`, `Register the groom's profile on ENikah with ${c.en} as the city, upload an ID and photo, and once verified you receive up to {monthly} matching bride profiles a month, ${c.en} first.`],
      ['Can I see the bride\'s photo?', 'The photo, name and phone number are shared when the bride\'s side accepts your interest. Until then only age, city, education, profession and marital status are shown.'],
    ],
  } : {
    short: `Grooms in ${c.en}`,
    title: `Muslim Grooms in ${c.en}: Verified Groom Profiles | ENikah`,
    desc: `Looking for a Muslim groom from ${c.en}? See ID-verified groom profiles with ${c.en} shown first. Contacts are shared only when both families accept. Register free, first 3 months free.`,
    h1: `Muslim grooms from ${c.en}`,
    lede: `For brides and their families looking for a groom from ${c.en}: register the bride's profile free, get verified, and receive matching groom profiles from ${c.en} first, with her details kept private.`,
    body: [
      ['What you see on a groom profile', 'Age, city, education, profession and marital status, with a verified mark. Name, phone number and photo are shared only when both sides accept an interest.'],
      ['The bride stays private', `Her name, number and photo are never shown to anyone until her family accepts. Only verified members can see her profile card at all.`],
      ['Who can register', `Brides aged 18 and above, or a parent, brother or other relative on her behalf with her consent. We encourage the wali to be part of every conversation.`],
      ['Price', 'Registration and the first 3 months are free, then {person} per 30 days. Up to {monthly} verified matches a month.'],
      rel('en'),
    ],
    faq: [
      [`How do I find a Muslim groom in ${c.en}?`, `Register the bride's profile on ENikah with ${c.en} as the city, upload an ID and photo, and once verified you receive up to {monthly} matching groom profiles a month, ${c.en} first.`],
      ['Will my daughter\'s photo be public?', 'No. Her photo, name and number are shared only with a family whose interest you accept.'],
    ],
  };
  const ta = bride ? {
    short: `${c.ta} மணமகள்கள்`,
    title: `${c.ta} முஸ்லிம் மணமகள்: சரிபார்க்கப்பட்ட சுயவிவரங்கள் | ENikah`,
    desc: `${c.ta} பகுதி முஸ்லிம் மணமகள் தேடுகிறீர்களா? அடையாளம் சரிபார்க்கப்பட்ட மணமகள் சுயவிவரங்கள், ${c.ta} முதலில். இரு குடும்பமும் ஏற்ற பின்பே பெயர், எண், புகைப்படம். இலவசப் பதிவு.`,
    h1: `${c.ta} முஸ்லிம் மணமகள்கள்`,
    lede: `${c.ta} பகுதியில் மணமகள் தேடும் மணமகன்களுக்கும் அவர்களின் குடும்பங்களுக்கும்: மணமகனின் சுயவிவரத்தை இலவசமாகப் பதிவு செய்து, சரிபார்க்கப்பட்டதும் ${c.ta} மணமகள் வரன்களை முதலில் பெறுங்கள்.`,
    body: [
      ['மணமகள் சுயவிவரத்தில் என்ன தெரியும்', `வயது, ஊர், கல்வி, தொழில், திருமண நிலை, சரிபார்ப்புக் குறி. மணமகள் தரப்பு உங்கள் விருப்பத்தை ஏற்ற பின்பே பெயர், எண், புகைப்படம் பகிரப்படும். இந்தத் தனியுரிமையால்தான் ${c.ta} மணமகள் குடும்பங்கள் நம்பிக்கையுடன் பதிவு செய்கிறார்கள்.`],
      ['இரு தரப்புப் பொருத்தம்', `நீங்கள் தேர்வு செய்த வயது வரம்புக்கு மணமகளும், அவர்கள் தேர்வு செய்த வரம்புக்கு மணமகனும் பொருந்தினால் மட்டுமே காட்டப்படும். ${c.ta} மணமகள்கள் முதலில்.`],
      ['யார் பதிவு செய்யலாம்', '21 வயதுக்கு மேற்பட்ட மணமகன்கள், அல்லது அவரின் சம்மதத்துடன் பெற்றோர், உறவினர். ஒவ்வொரு மணமகனும் யாரையும் காணும் முன் அடையாள ஆவணம், புகைப்படத்துடன் சரிபார்க்கப்படுவார்.'],
      ['கட்டணம்', 'பதிவும் முதல் 3 மாதங்களும் இலவசம்; பின் 30 நாட்களுக்கு {person}. மாதம் {monthly} வரை சரிபார்க்கப்பட்ட வரன்கள்.'],
      rel('ta'),
    ],
    faq: [
      [`${c.ta} பகுதியில் முஸ்லிம் மணமகளை எப்படிக் கண்டறிவது?`, `ஊராக ${c.ta} என்று மணமகனின் சுயவிவரத்தை ENikah-வில் பதிவு செய்து, அடையாள ஆவணம், புகைப்படம் பதிவேற்றுங்கள். சரிபார்க்கப்பட்டதும் மாதம் {monthly} வரை பொருத்தமான மணமகள் வரன்கள் கிடைக்கும்; ${c.ta} முதலில்.`],
      ['மணமகளின் புகைப்படத்தைப் பார்க்க முடியுமா?', 'மணமகள் தரப்பு உங்கள் விருப்பத்தை ஏற்றதும் புகைப்படம், பெயர், எண் பகிரப்படும். அதுவரை வயது, ஊர், கல்வி, தொழில், திருமண நிலை மட்டுமே தெரியும்.'],
    ],
  } : {
    short: `${c.ta} மணமகன்கள்`,
    title: `${c.ta} முஸ்லிம் மணமகன்: சரிபார்க்கப்பட்ட சுயவிவரங்கள் | ENikah`,
    desc: `${c.ta} பகுதி முஸ்லிம் மணமகன் தேடுகிறீர்களா? அடையாளம் சரிபார்க்கப்பட்ட மணமகன் சுயவிவரங்கள், ${c.ta} முதலில். இரு குடும்பமும் ஏற்ற பின்பே தொடர்பு விவரங்கள். முதல் 3 மாதங்கள் இலவசம்.`,
    h1: `${c.ta} முஸ்லிம் மணமகன்கள்`,
    lede: `${c.ta} பகுதியில் மணமகன் தேடும் மணமகள்களுக்கும் குடும்பங்களுக்கும்: மணமகளின் சுயவிவரத்தை இலவசமாகப் பதிவு செய்யுங்கள்; அவரின் விவரங்கள் மறைவாகவே இருக்கும்; சரிபார்க்கப்பட்டதும் ${c.ta} மணமகன் வரன்கள் முதலில் கிடைக்கும்.`,
    body: [
      ['மணமகன் சுயவிவரத்தில் என்ன தெரியும்', 'வயது, ஊர், கல்வி, தொழில், திருமண நிலை, சரிபார்ப்புக் குறி. இரு தரப்பும் ஏற்ற பின்பே பெயர், எண், புகைப்படம் பகிரப்படும்.'],
      ['மணமகளின் தனியுரிமை', 'அவரின் குடும்பம் ஏற்கும் வரை அவரின் பெயர், எண், புகைப்படம் யாருக்கும் காட்டப்படாது. சரிபார்க்கப்பட்ட உறுப்பினர்கள் மட்டுமே அவரின் சுயவிவர அட்டையைக் காண முடியும்.'],
      ['யார் பதிவு செய்யலாம்', '18 வயதுக்கு மேற்பட்ட மணமகள்கள், அல்லது அவரின் சம்மதத்துடன் பெற்றோர், சகோதரர், உறவினர். ஒவ்வொரு உரையாடலிலும் வலீ உடனிருக்க ஊக்குவிக்கிறோம்.'],
      ['கட்டணம்', 'பதிவும் முதல் 3 மாதங்களும் இலவசம்; பின் 30 நாட்களுக்கு {person}. மாதம் {monthly} வரை சரிபார்க்கப்பட்ட வரன்கள்.'],
      rel('ta'),
    ],
    faq: [
      [`${c.ta} பகுதியில் முஸ்லிம் மணமகனை எப்படிக் கண்டறிவது?`, `ஊராக ${c.ta} என்று மணமகளின் சுயவிவரத்தை ENikah-வில் பதிவு செய்து, அடையாள ஆவணம், புகைப்படம் பதிவேற்றுங்கள். சரிபார்க்கப்பட்டதும் மாதம் {monthly} வரை பொருத்தமான மணமகன் வரன்கள் கிடைக்கும்; ${c.ta} முதலில்.`],
      ['என் மகளின் புகைப்படம் எல்லோருக்கும் தெரியுமா?', 'இல்லை. நீங்கள் ஏற்கும் குடும்பத்துடன் மட்டுமே அவரின் புகைப்படம், பெயர், எண் பகிரப்படும்.'],
    ],
  };
  return { path: p, parent: cityPath(c.slug), kind: 'side', updated: GEN_UPDATED, en, ta };
}

// ---------- region hubs ----------
function regionPage(key) {
  const R = REGIONS[key];
  if (key === 'tn' || R.cityHub) return null; // TN hub is a hand-written page; Mumbai is a city page
  const kids = key === 'india'
    ? Object.entries(REGIONS).filter(([k, r]) => r.parent === 'india').map(([k, r]) => ({ path: r.cityHub ? cityPath('mumbai') : r.path, en: r.en, ta: r.ta }))
    : CITIES.filter(c => c.region === key).map(c => ({ path: cityPath(c.slug), en: c.en, ta: c.ta }));
  const block = lang => ({ h: lang === 'ta' ? (key === 'india' ? 'மாநிலங்கள்' : 'நகரங்கள்') : (key === 'india' ? 'States' : 'Cities'), html: links(lang, kids.map(k => [k.path, lang === 'ta' ? k.ta : k.en])) });
  const abroad = key === 'abroad', india = key === 'india';
  const en = {
    short: abroad ? 'NRI & Gulf' : R.en,
    title: abroad ? 'NRI Muslim Matrimony: Gulf, Singapore, Malaysia & UK | ENikah'
      : india ? 'Muslim Matrimony India: Verified Brides & Grooms | ENikah'
      : `Muslim Matrimony ${R.en}: Verified Brides & Grooms | ENikah`,
    desc: abroad ? 'Muslim matrimony for NRI families in Dubai, Abu Dhabi, Riyadh, Jeddah, Doha, Kuwait, Muscat, Bahrain, Singapore, Malaysia and the UK. Verified profiles, home-town matches, first 3 months free.'
      : `Verified Muslim matrimony for families across ${R.en}. ID-checked brides and grooms, same-city matches first, contacts shared only when both families accept. First 3 months free.`,
    h1: abroad ? 'NRI Muslim matrimony for Gulf and overseas families' : `Muslim matrimony in ${R.en}`,
    lede: abroad ? 'Many Indian Muslim families live in the Gulf, Singapore, Malaysia and the UK while the family home is in India. ENikah helps you find a verified match where you live or in your home town.'
      : india ? 'ENikah started with Tamil-speaking Muslim families and is open to families from every Indian state. Every profile is verified by hand, and matches from your own city are shown first.'
      : `Families from ${R.en} register on ENikah free, get verified, and see matches from their own city first. The site is in English and Tamil.`,
    body: [
      ['How matching works', 'Enter your city. Verified matches from the same city are shown first, then from other towns, and you see a profile only if each side fits the other\'s age choice. Up to {monthly} new matches a month.'],
      ['Verified and private', 'Every member uploads an ID and a photo that our admin checks. Names, phone numbers and photos are shared only when both sides accept an interest.'],
      ...(abroad ? [['Visas and documents', 'If the bride or groom works abroad, plan the marriage registration and certificate attestation early, as Gulf family visas usually ask for an attested marriage certificate. See our marriage registration guide.']] : []),
      ['Price', 'Registration and the first 3 months are free, then {person} per 30 days for brides and grooms and {broker} for brokers.'],
      block('en'),
    ],
    faq: [
      [abroad ? 'Can NRIs in the Gulf register on ENikah?' : `Can families from ${R.en} register on ENikah?`, abroad ? 'Yes. Register with an Indian or overseas mobile number reachable on WhatsApp, enter your city, and upload an ID and photo for verification.' : `Yes. Families from anywhere in ${R.en} can register. Matches from your own city are shown first.`],
      ['Is ENikah free?', 'Registration and the first 3 months are free. After that a plan is {person} per 30 days.'],
    ],
  };
  const ta = {
    short: abroad ? 'வெளிநாடு வாழ் இந்தியர்' : R.ta,
    title: abroad ? 'வெளிநாடு வாழ் முஸ்லிம் மேட்ரிமோனி: வளைகுடா, சிங்கப்பூர், மலேசியா | ENikah'
      : `${R.ta} முஸ்லிம் மேட்ரிமோனி: சரிபார்க்கப்பட்ட மணமகள், மணமகன் | ENikah`,
    desc: abroad ? 'துபாய், அபுதாபி, ரியாத், ஜித்தா, தோஹா, குவைத், மஸ்கட், பஹ்ரைன், சிங்கப்பூர், மலேசியா, இங்கிலாந்தில் வாழும் முஸ்லிம் குடும்பங்களுக்கான மேட்ரிமோனி. சரிபார்க்கப்பட்ட சுயவிவரங்கள், முதல் 3 மாதங்கள் இலவசம்.'
      : `${R.ta} முழுவதும் உள்ள முஸ்லிம் குடும்பங்களுக்கான சரிபார்க்கப்பட்ட மேட்ரிமோனி. அதே ஊர் வரன்கள் முதலில்; இரு குடும்பமும் ஏற்ற பின்பே தொடர்பு விவரங்கள். முதல் 3 மாதங்கள் இலவசம்.`,
    h1: abroad ? 'வளைகுடா, வெளிநாடு வாழ் குடும்பங்களுக்கான முஸ்லிம் மேட்ரிமோனி' : `${R.ta} முஸ்லிம் மேட்ரிமோனி`,
    lede: abroad ? 'பல இந்திய முஸ்லிம் குடும்பங்கள் வளைகுடா, சிங்கப்பூர், மலேசியா, இங்கிலாந்தில் வசிக்கின்றன; குடும்ப வீடு இந்தியாவில். நீங்கள் வசிக்கும் இடத்திலோ சொந்த ஊரிலோ சரிபார்க்கப்பட்ட வரனைக் கண்டறிய ENikah உதவுகிறது.'
      : india ? 'ENikah தமிழ் பேசும் முஸ்லிம் குடும்பங்களுடன் தொடங்கியது; இந்தியாவின் எல்லா மாநிலக் குடும்பங்களும் பதிவு செய்யலாம். ஒவ்வொரு சுயவிவரமும் நேரடியாகச் சரிபார்க்கப்படுகிறது; உங்கள் ஊர் வரன்கள் முதலில்.'
      : `${R.ta} குடும்பங்கள் ENikah-வில் இலவசமாகப் பதிவு செய்து, சரிபார்க்கப்பட்டு, தங்கள் ஊர் வரன்களை முதலில் காண்கிறார்கள். இணையதளம் ஆங்கிலத்திலும் தமிழிலும்.`,
    body: [
      ['பொருத்தம் எப்படி', 'உங்கள் ஊரைப் பதிவு செய்யுங்கள். அதே ஊரின் சரிபார்க்கப்பட்ட வரன்கள் முதலில், பின் மற்ற ஊர்கள்; இரு தரப்பின் வயது விருப்பமும் பொருந்தினால் மட்டுமே காட்டப்படும். மாதம் {monthly} வரை புதிய வரன்கள்.'],
      ['சரிபார்ப்பும் தனியுரிமையும்', 'ஒவ்வொரு உறுப்பினரும் அடையாள ஆவணமும் புகைப்படமும் பதிவேற்றுகிறார்கள்; நிர்வாகி சரிபார்க்கிறார். இரு தரப்பும் ஏற்ற பின்பே பெயர், எண், புகைப்படம் பகிரப்படும்.'],
      ...(abroad ? [['விசா, ஆவணங்கள்', 'மணமகள் அல்லது மணமகன் வெளிநாட்டில் வேலை செய்தால், திருமணப் பதிவையும் சான்றிதழ் அட்டெஸ்டேஷனையும் முன்கூட்டியே திட்டமிடுங்கள்; வளைகுடா குடும்ப விசாவுக்குப் பொதுவாக அட்டெஸ்ட் செய்யப்பட்ட திருமணச் சான்றிதழ் கேட்கப்படும். எங்கள் திருமணப் பதிவு வழிகாட்டியைப் பாருங்கள்.']] : []),
      ['கட்டணம்', 'பதிவும் முதல் 3 மாதங்களும் இலவசம்; பின் மணமகள், மணமகனுக்கு 30 நாட்களுக்கு {person}, தரகர்களுக்கு {broker}.'],
      block('ta'),
    ],
    faq: [
      [abroad ? 'வளைகுடாவில் வாழும் இந்தியர்கள் ENikah-வில் பதிவு செய்யலாமா?' : `${R.ta} குடும்பங்கள் ENikah-வில் பதிவு செய்யலாமா?`, abroad ? 'ஆம். WhatsApp-இல் தொடர்பு கொள்ளக்கூடிய இந்திய அல்லது வெளிநாட்டு கைபேசி எண்ணுடன் பதிவு செய்து, உங்கள் ஊரைச் சேர்த்து, சரிபார்ப்புக்கு அடையாள ஆவணம், புகைப்படம் பதிவேற்றுங்கள்.' : `ஆம். ${R.ta} எங்கிருந்தும் பதிவு செய்யலாம். உங்கள் ஊர் வரன்கள் முதலில் காட்டப்படும்.`],
      ['ENikah இலவசமா?', 'பதிவும் முதல் 3 மாதங்களும் இலவசம். அதன் பின் 30 நாட்களுக்கு {person}.'],
    ],
  };
  return { path: R.path, parent: R.parent ? REGIONS[R.parent].path : null, kind: 'region', updated: GEN_UPDATED, en, ta };
}

// ---------- professions ----------
const P = (slug, en, plural, ta, whyEn, whyTa) => ({ slug, en, plural, ta, whyEn, whyTa });
const PROFESSIONS = [
  P('doctor', 'Doctor', 'doctors', 'மருத்துவர்', 'Doctors and their families often look for a partner who understands long duty hours, night shifts and years of study. Education and profession are shown on every card, so you can see this before sending an interest.', 'மருத்துவர்களும் அவர்களின் குடும்பங்களும் நீண்ட பணி நேரம், இரவுப் பணி, பல ஆண்டுப் படிப்பைப் புரிந்துகொள்ளும் துணையைத் தேடுகிறார்கள். ஒவ்வொரு அட்டையிலும் கல்வியும் தொழிலும் தெரியும்; விருப்பம் அனுப்பும் முன்பே பார்க்கலாம்.'),
  P('engineer', 'Engineer', 'engineers', 'பொறியாளர்', 'Engineering graduates are one of the largest groups among young Muslim professionals in South India. Many work away from home in Chennai, Bengaluru, Hyderabad or the Gulf, so city choice matters as much as the degree.', 'தென்னிந்திய இளம் முஸ்லிம் தொழில்முறையாளர்களில் பொறியியல் பட்டதாரிகள் பெரிய பிரிவு. பலர் சென்னை, பெங்களூரு, ஹைதராபாத் அல்லது வளைகுடாவில் வேலை செய்கிறார்கள்; பட்டத்தைப் போலவே ஊரும் முக்கியம்.'),
  P('software', 'Software / IT', 'software and IT professionals', 'மென்பொருள் / ஐடி', 'IT professionals often work hybrid or remote and may move between cities. Put the city you live in now so matches near you come first, and mention your work in the profession field.', 'ஐடி துறையினர் பலர் வீட்டிலிருந்தோ கலப்பு முறையிலோ வேலை செய்கிறார்கள்; நகரம் மாறலாம். தற்போது வசிக்கும் ஊரைப் பதிவு செய்தால் அருகிலுள்ள வரன்கள் முதலில் வரும்; தொழில் பகுதியில் உங்கள் வேலையைக் குறிப்பிடுங்கள்.'),
  P('teacher', 'Teacher', 'teachers', 'ஆசிரியர்', 'Teachers, lecturers and professors are valued by many families for their regular hours and their role in the community. Your profession is shown on your card so families looking for a teacher can find you.', 'சீரான பணி நேரத்துக்காகவும் சமூகத்தில் உள்ள பங்குக்காகவும் ஆசிரியர்கள், விரிவுரையாளர்கள், பேராசிரியர்களை பல குடும்பங்கள் மதிக்கின்றன. உங்கள் தொழில் அட்டையில் தெரியும்; ஆசிரியரைத் தேடும் குடும்பங்கள் உங்களைக் காண்பார்கள்.'),
  P('government-employee', 'Government Employee', 'government employees', 'அரசுப் பணியாளர்', 'A government job brings stability, and transfers can move a family between districts. Mention your department in the profession field and keep your current posting as your city.', 'அரசுப் பணி நிலைத்தன்மை தரும்; பணிமாற்றம் மாவட்டங்களுக்கு இடையே குடும்பத்தை நகர்த்தலாம். தொழில் பகுதியில் துறையைக் குறிப்பிட்டு, தற்போதைய பணியிடத்தை ஊராகப் பதிவு செய்யுங்கள்.'),
  P('business', 'Business', 'business families', 'தொழில், வியாபாரம்', 'Many Tamil Muslim families run shops, trading, leather, textile or export businesses. Families in business often prefer a match who understands family enterprise and shared responsibilities.', 'பல தமிழ் முஸ்லிம் குடும்பங்கள் கடை, வணிகம், தோல், ஜவுளி, ஏற்றுமதித் தொழில்களை நடத்துகின்றன. தொழில் குடும்பங்கள் குடும்பத் தொழிலையும் பகிர்ந்த பொறுப்புகளையும் புரிந்துகொள்ளும் வரனை விரும்புகின்றன.'),
  P('nurse', 'Nurse', 'nurses', 'செவிலியர்', 'Nurses in India and the Gulf work shifts and are often in demand abroad. Families can see profession and city on each card, and the nurse\'s privacy is protected until both sides accept.', 'இந்தியாவிலும் வளைகுடாவிலும் செவிலியர்கள் ஷிஃப்ட் முறையில் பணிபுரிகிறார்கள்; வெளிநாட்டில் தேவை அதிகம். ஒவ்வொரு அட்டையிலும் தொழிலும் ஊரும் தெரியும்; இரு தரப்பும் ஏற்கும் வரை தனியுரிமை காக்கப்படும்.'),
  P('alim-alima-hafiz', 'Alim, Alima & Hafiz', 'Alims, Alimas and Hafiz', 'ஆலிம், ஆலிமா, ஹாஃபிழ்', 'Many families give first preference to a partner with religious education: an Alim or Alima from a madrasa, or a Hafiz or Hafiza of the Qur\'an. Enter it in the education field (for example "Alima" or "B.Com, Hafiz") so families looking for it can see it.', 'பல குடும்பங்கள் மார்க்கக் கல்வி பெற்ற துணைக்கு முன்னுரிமை தருகின்றன: மதரஸாவில் பயின்ற ஆலிம், ஆலிமா, அல்லது குர்ஆனை மனனம் செய்த ஹாஃபிழ், ஹாஃபிழா. கல்விப் பகுதியில் (எ.கா. "ஆலிமா" அல்லது "B.Com, ஹாஃபிழ்") குறிப்பிடுங்கள்; தேடும் குடும்பங்கள் காண்பார்கள்.'),
];
function professionPage(p) {
  const path = `/muslim-${p.slug}-matrimony`;
  return {
    path, parent: null, kind: 'profession', updated: GEN_UPDATED,
    en: {
      short: `${p.en} matrimony`,
      title: `Muslim ${p.en} Matrimony: Verified ${p.en} Brides & Grooms | ENikah`,
      desc: `Muslim matrimony for ${p.plural} and families looking for one. ID-verified profiles with education and profession shown, two-way age matching, same city first. First 3 months free.`,
      h1: `Muslim matrimony for ${p.plural}`,
      lede: `Looking for a ${p.en.toLowerCase()} bride or groom, or are you one yourself? On ENikah every verified profile shows education and profession, so the right families can find each other.`,
      body: [
        [`Why ${p.plural} choose ENikah`, p.whyEn],
        ['Profession shown on every card', 'Matching is on age, both ways, with your city first. Education and profession are shown on each card, so you decide whom to send an interest to. Name, number and photo are shared only when both sides accept.'],
        ['Verified by hand', 'Every member uploads an ID and a photo that our admin checks before the profile is shown. The ID is deleted after checking.'],
        ['Price', 'Registration and the first 3 months are free, then {person} per 30 days. Up to {monthly} verified matches a month.'],
      ],
      faq: [
        [`Is there a matrimony site for Muslim ${p.plural}?`, `ENikah is a verified Muslim matrimony site where profession and education are shown on every profile, so ${p.plural} and families looking for one can find each other.`],
        [`Can I see only ${p.plural}?`, 'Matches are chosen by age, both ways, with your city first. Profession is shown on each card so you can choose whom to send an interest to.'],
      ],
    },
    ta: {
      short: `${p.ta} மேட்ரிமோனி`,
      title: `முஸ்லிம் ${p.ta} மேட்ரிமோனி: சரிபார்க்கப்பட்ட மணமகள், மணமகன் | ENikah`,
      desc: `${p.ta} மணமகள், மணமகன்களுக்கும் அவர்களைத் தேடும் குடும்பங்களுக்குமான முஸ்லிம் மேட்ரிமோனி. கல்வி, தொழில் தெரியும் சரிபார்க்கப்பட்ட சுயவிவரங்கள்; அதே ஊர் முதலில். முதல் 3 மாதங்கள் இலவசம்.`,
      h1: `${p.ta} முஸ்லிம் மேட்ரிமோனி`,
      lede: `${p.ta} மணமகள் அல்லது மணமகன் தேடுகிறீர்களா, அல்லது நீங்களே ${p.ta} துறையினரா? ENikah-வில் ஒவ்வொரு சரிபார்க்கப்பட்ட சுயவிவரத்திலும் கல்வியும் தொழிலும் தெரியும்; சரியான குடும்பங்கள் ஒருவரையொருவர் கண்டறியலாம்.`,
      body: [
        [`${p.ta} துறையினர் ENikah-வைத் தேர்வு செய்வது ஏன்`, p.whyTa],
        ['ஒவ்வொரு அட்டையிலும் தொழில்', 'பொருத்தம் வயது அடிப்படையில், இரு தரப்புக்கும்; உங்கள் ஊர் முதலில். ஒவ்வொரு அட்டையிலும் கல்வியும் தொழிலும் தெரியும்; யாருக்கு விருப்பம் அனுப்புவது என்று நீங்களே முடிவு செய்யுங்கள். இரு தரப்பும் ஏற்ற பின்பே பெயர், எண், புகைப்படம் பகிரப்படும்.'],
        ['நேரடிச் சரிபார்ப்பு', 'ஒவ்வொரு உறுப்பினரும் அடையாள ஆவணமும் புகைப்படமும் பதிவேற்றுகிறார்கள்; சுயவிவரம் காட்டப்படும் முன் நிர்வாகி சரிபார்க்கிறார். சரிபார்த்த பின் ஆவணம் நீக்கப்படும்.'],
        ['கட்டணம்', 'பதிவும் முதல் 3 மாதங்களும் இலவசம்; பின் 30 நாட்களுக்கு {person}. மாதம் {monthly} வரை சரிபார்க்கப்பட்ட வரன்கள்.'],
      ],
      faq: [
        [`முஸ்லிம் ${p.ta} துறையினருக்கான மேட்ரிமோனி உள்ளதா?`, `ENikah சரிபார்க்கப்பட்ட முஸ்லிம் மேட்ரிமோனி; ஒவ்வொரு சுயவிவரத்திலும் தொழிலும் கல்வியும் தெரியும். எனவே ${p.ta} துறையினரும் அவர்களைத் தேடும் குடும்பங்களும் ஒருவரையொருவர் கண்டறியலாம்.`],
        [`${p.ta} வரன்களை மட்டும் பார்க்க முடியுமா?`, 'வரன்கள் வயது அடிப்படையில், இரு தரப்புக்கும், உங்கள் ஊர் முதலில் தேர்வு செய்யப்படுகின்றன. ஒவ்வொரு அட்டையிலும் தொழில் தெரியும்; யாருக்கு விருப்பம் அனுப்புவது என்று நீங்களே தேர்வு செய்யலாம்.'],
      ],
    },
  };
}

// ---------- brides / grooms hubs ----------
function sideHub(side) {
  const bride = side === 'bride', path = bride ? '/muslim-brides' : '/muslim-grooms';
  const cities = CITIES.filter(c => BRIDE_GROOM.includes(c.slug));
  const block = lang => ({ h: lang === 'ta' ? 'ஊர் வாரியாக' : 'By city', html: links(lang, cities.map(c => [`/muslim-${bride ? 'brides' : 'grooms'}-${c.slug}`, lang === 'ta' ? `${c.ta} ${bride ? 'மணமகள்கள்' : 'மணமகன்கள்'}` : `${bride ? 'Brides' : 'Grooms'} in ${c.en}`]).concat([['/muslim-matrimony-locations', lang === 'ta' ? 'எல்லா ஊர்களும்' : 'All locations']])) });
  return {
    path, parent: null, kind: 'side-hub', updated: GEN_UPDATED,
    en: {
      short: bride ? 'Muslim brides' : 'Muslim grooms',
      title: bride ? 'Muslim Brides: Verified Bride Profiles in Tamil Nadu & Beyond | ENikah' : 'Muslim Grooms: Verified Groom Profiles in Tamil Nadu & Beyond | ENikah',
      desc: bride ? 'Find a verified Muslim bride. ID-checked bride profiles with age, city, education and profession; photo and contact shared only when her family accepts. Register the groom free.'
        : 'Find a verified Muslim groom. ID-checked groom profiles with age, city, education and profession; contacts shared only when both families accept. Register the bride free.',
      h1: bride ? 'Verified Muslim brides' : 'Verified Muslim grooms',
      lede: bride ? 'Every bride on ENikah is verified with an ID and a photo, and her privacy is protected until her family accepts. Register the groom free to see matching brides.'
        : 'Every groom on ENikah is verified with an ID and a photo before he can see anyone. Register the bride free; her details stay hidden until her family accepts.',
      body: [
        ['How it works', 'Register for yourself or a family member, upload an ID and photo, and once approved receive up to {monthly} matching profiles a month, matched both ways on age, your city first.'],
        ['Ages', 'Brides can register from 18 and grooms from 21, in line with Indian law.'],
        block('en'),
      ],
      faq: [[bride ? 'Where can I find verified Muslim bride profiles?' : 'Where can I find verified Muslim groom profiles?', `On ENikah every ${bride ? 'bride' : 'groom'} is checked with an ID and photo before the profile is shown. Registration and the first 3 months are free.`]],
    },
    ta: {
      short: bride ? 'முஸ்லிம் மணமகள்கள்' : 'முஸ்லிம் மணமகன்கள்',
      title: bride ? 'முஸ்லிம் மணமகள்: சரிபார்க்கப்பட்ட மணமகள் சுயவிவரங்கள் | ENikah' : 'முஸ்லிம் மணமகன்: சரிபார்க்கப்பட்ட மணமகன் சுயவிவரங்கள் | ENikah',
      desc: bride ? 'சரிபார்க்கப்பட்ட முஸ்லிம் மணமகளைக் கண்டறியுங்கள். வயது, ஊர், கல்வி, தொழில் தெரியும்; அவரின் குடும்பம் ஏற்ற பின்பே புகைப்படம், தொடர்பு. மணமகனை இலவசமாகப் பதிவு செய்யுங்கள்.'
        : 'சரிபார்க்கப்பட்ட முஸ்லிம் மணமகனைக் கண்டறியுங்கள். வயது, ஊர், கல்வி, தொழில் தெரியும்; இரு குடும்பமும் ஏற்ற பின்பே தொடர்பு. மணமகளை இலவசமாகப் பதிவு செய்யுங்கள்.',
      h1: bride ? 'சரிபார்க்கப்பட்ட முஸ்லிம் மணமகள்கள்' : 'சரிபார்க்கப்பட்ட முஸ்லிம் மணமகன்கள்',
      lede: bride ? 'ENikah-வில் ஒவ்வொரு மணமகளும் அடையாள ஆவணம், புகைப்படத்துடன் சரிபார்க்கப்படுகிறார்; அவரின் குடும்பம் ஏற்கும் வரை தனியுரிமை காக்கப்படும். பொருத்தமான மணமகள்களைக் காண மணமகனை இலவசமாகப் பதிவு செய்யுங்கள்.'
        : 'ENikah-வில் ஒவ்வொரு மணமகனும் யாரையும் காணும் முன் அடையாள ஆவணம், புகைப்படத்துடன் சரிபார்க்கப்படுகிறார். மணமகளை இலவசமாகப் பதிவு செய்யுங்கள்; அவரின் குடும்பம் ஏற்கும் வரை விவரங்கள் மறைவாக இருக்கும்.',
      body: [
        ['எப்படி இயங்குகிறது', 'உங்களுக்காகவோ குடும்பத்தினருக்காகவோ பதிவு செய்து, அடையாள ஆவணம், புகைப்படம் பதிவேற்றுங்கள். அங்கீகரிக்கப்பட்டதும் மாதம் {monthly} வரை பொருத்தமான வரன்கள்; வயது இரு தரப்புக்கும் பொருந்தும்; உங்கள் ஊர் முதலில்.'],
        ['வயது', 'இந்தியச் சட்டப்படி மணமகள் 18 வயதிலிருந்தும் மணமகன் 21 வயதிலிருந்தும் பதிவு செய்யலாம்.'],
        block('ta'),
      ],
      faq: [[bride ? 'சரிபார்க்கப்பட்ட முஸ்லிம் மணமகள் சுயவிவரங்கள் எங்கே கிடைக்கும்?' : 'சரிபார்க்கப்பட்ட முஸ்லிம் மணமகன் சுயவிவரங்கள் எங்கே கிடைக்கும்?', `ENikah-வில் ஒவ்வொரு ${bride ? 'மணமகளும்' : 'மணமகனும்'} சுயவிவரம் காட்டப்படும் முன் அடையாள ஆவணம், புகைப்படத்துடன் சரிபார்க்கப்படுகிறார். பதிவும் முதல் 3 மாதங்களும் இலவசம்.`]],
    },
  };
}

// ---------- all locations hub ----------
function locationsHub() {
  const groups = lang => {
    const L = lang === 'ta';
    const sec = (h, items) => `<h3>${esc(h)}</h3>${links(lang, items)}`;
    const tnD = CITIES.filter(c => c.region === 'tn' && !c.parent), tnT = CITIES.filter(c => c.region === 'tn' && c.parent);
    const oth = CITIES.filter(c => !['tn', 'abroad'].includes(c.region)), ab = CITIES.filter(c => c.region === 'abroad');
    const m = c => [cityPath(c.slug), L ? c.ta : c.en];
    return sec(L ? 'தமிழ்நாடு, புதுச்சேரி: மாவட்டங்கள், நகரங்கள்' : 'Tamil Nadu & Puducherry: districts and cities', tnD.map(m))
      + sec(L ? 'தமிழ்நாடு: ஊர்கள்' : 'Tamil Nadu: towns', tnT.map(m))
      + sec(L ? 'மற்ற மாநிலங்கள்' : 'Other states', Object.values(REGIONS).filter(r => r.parent === 'india' && r.path !== '/tamil-muslim-matrimony' && !r.cityHub).map(r => [r.path, L ? r.ta : r.en]).concat(oth.map(m)))
      + sec(L ? 'வளைகுடா, வெளிநாடு' : 'Gulf & abroad', [[REGIONS.abroad.path, L ? 'எல்லா வெளிநாடுகளும்' : 'All NRI pages']].concat(ab.map(m)));
  };
  return {
    path: '/muslim-matrimony-locations', parent: null, kind: 'hub', updated: GEN_UPDATED, featured: true,
    en: { short: 'All locations', title: 'Muslim Matrimony by City: Tamil Nadu, South India & Gulf | ENikah',
      desc: 'Find verified Muslim brides and grooms by city: every Tamil Nadu district and Muslim town, Bengaluru, Hyderabad, Kerala, Mumbai, and NRI families in the Gulf, Singapore, Malaysia and the UK.',
      h1: 'Muslim matrimony by city', lede: 'Pick your city or town. On ENikah, verified matches from your own city are always shown first.',
      body: [{ h: '', html: groups('en') }], faq: [] },
    ta: { short: 'எல்லா ஊர்களும்', title: 'ஊர் வாரியாக முஸ்லிம் மேட்ரிமோனி: தமிழ்நாடு, தென்னிந்தியா, வளைகுடா | ENikah',
      desc: 'ஊர் வாரியாகச் சரிபார்க்கப்பட்ட முஸ்லிம் மணமகள், மணமகன்: தமிழ்நாட்டின் எல்லா மாவட்டங்களும் முஸ்லிம் ஊர்களும், பெங்களூரு, ஹைதராபாத், கேரளா, மும்பை, வளைகுடா வாழ் குடும்பங்கள்.',
      h1: 'ஊர் வாரியாக முஸ்லிம் மேட்ரிமோனி', lede: 'உங்கள் ஊரைத் தேர்வு செய்யுங்கள். ENikah-வில் உங்கள் ஊரின் சரிபார்க்கப்பட்ட வரன்கள் எப்போதும் முதலில் காட்டப்படும்.',
      body: [{ h: '', html: groups('ta') }], faq: [] },
  };
}

// Extra block appended to the hand-written Tamil Nadu page (it is the TN hub).
export function tnDistrictsBlock(lang) {
  const L = lang === 'ta';
  return `<h2>${esc(L ? 'மாவட்டம், ஊர் வாரியாக' : 'By district and town')}</h2>${links(lang, CITIES.filter(c => c.region === 'tn').map(c => [cityPath(c.slug), L ? c.ta : c.en]))}`;
}

export function placePages() {
  return [
    locationsHub(),
    ...Object.keys(REGIONS).map(regionPage).filter(Boolean),
    ...CITIES.map(cityPage),
    sideHub('bride'), sideHub('groom'),
    ...CITIES.filter(c => BRIDE_GROOM.includes(c.slug)).flatMap(c => [sidePage(c, 'bride'), sidePage(c, 'groom')]),
    ...PROFESSIONS.map(professionPage),
  ];
}
export const PROFESSION_LINKS = PROFESSIONS.map(p => ({ path: `/muslim-${p.slug}-matrimony`, en: p.en, ta: p.ta }));
