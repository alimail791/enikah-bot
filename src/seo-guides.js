// Nikah guides (informational pages that answer what families search for and ask AI assistants),
// direct-answer pages, life-stage pages and the free biodata maker. English + Tamil.
// Religious points stay mainstream and point families to their Jamath alim where schools differ.
import { esc } from './config.js';
import { GEN_UPDATED } from './seo-places.js';

const tl = (lang, p) => lang === 'ta' ? (p === '/' ? '/ta' : '/ta' + p) : p;
const ul = items => `<ul>${items.map(x => `<li>${esc(x)}</li>`).join('')}</ul>`;
const links = (lang, items) => `<ul class="glinks">${items.map(([p, label]) => `<li><a href="${tl(lang, p)}">${esc(label)}</a></li>`).join('')}</ul>`;

// [path, en short, ta short] for cross-links
export const GUIDE_LIST = [
  ['/guides/nikah-checklist', 'Nikah checklist', 'நிக்காஹ் சரிபார்ப்புப் பட்டியல்'],
  ['/guides/muslim-marriage-registration-tamil-nadu', 'Marriage registration in Tamil Nadu', 'தமிழ்நாட்டில் திருமணப் பதிவு'],
  ['/guides/mahr-in-islam', 'Mahr explained', 'மஹர் விளக்கம்'],
  ['/guides/questions-to-ask-before-nikah', 'Questions to ask before nikah', 'நிக்காஹுக்கு முன் கேட்க வேண்டியவை'],
  ['/guides/istikhara-for-marriage', 'Istikhara for marriage', 'திருமணத்துக்கான இஸ்திகாரா'],
  ['/guides/role-of-wali', 'Role of the wali', 'வலீயின் பங்கு'],
  ['/guides/first-meeting-with-a-proposal', 'First meeting with a proposal', 'வரனுடன் முதல் சந்திப்பு'],
  ['/guides/spot-fake-matrimony-profiles', 'Spot fake matrimony profiles', 'போலிச் சுயவிவரங்களைக் கண்டறிதல்'],
  ['/guides/muslim-marriage-biodata-format', 'Muslim marriage biodata format', 'முஸ்லிம் திருமண பயோடேட்டா வடிவம்'],
  ['/guides/walima', 'Walima after nikah', 'நிக்காஹுக்குப் பின் வலீமா'],
];
const relGuides = (lang, self) => ({ h: lang === 'ta' ? 'மேலும் வழிகாட்டிகள்' : 'More guides', html: links(lang, GUIDE_LIST.filter(g => g[0] !== self).slice(0, 6).map(g => [g[0], lang === 'ta' ? g[2] : g[1]]).concat([['/nikah-guides', lang === 'ta' ? 'எல்லா வழிகாட்டிகளும்' : 'All guides']])) });
const guide = (path, en, ta) => ({ path, parent: '/nikah-guides', kind: 'guide', updated: GEN_UPDATED,
  en: { ...en, body: [...en.body, relGuides('en', path)] }, ta: { ...ta, body: [...ta.body, relGuides('ta', path)] } });

const GUIDES = [
  guide('/guides/nikah-checklist', {
    short: 'Nikah checklist',
    title: 'Nikah Checklist: Steps and Documents for a Muslim Wedding in India | ENikah',
    desc: 'A step-by-step nikah checklist for Indian Muslim families: consent, istikhara, mahr, booking the Jamath or Qazi, the nikah itself, documents to carry, registration and walima.',
    h1: 'Nikah checklist: steps and documents',
    lede: 'From the first "yes" to the marriage certificate, this is the order most Indian Muslim families follow. Customs differ between Jamaths, so confirm the details with yours.',
    body: [
      ['1. Agree on the basics', 'Before families commit, the bride and groom should agree on deen, education and work, where they will live and how they see family life. In Islam the free consent of both the bride and the groom is required. In India the legal minimum age is 18 for the bride and 21 for the groom.'],
      ['2. Istikhara and enquiries', 'Pray salat al-istikhara and make your own enquiries about the family, work and character. Matrimony sites can verify identity, but only families can check everything else.'],
      ['3. Fix the mahr', 'The mahr is the gift the groom gives the bride. It is her right and her property. Agree the amount, whether it is paid at the nikah or later, and write it in the nikahnama. Dowry from the bride\'s side is not part of nikah and is illegal in India.'],
      ['4. Book the Jamath or Qazi', 'Contact the mahalla Jamath or Qazi who will conduct the nikah. Ask early what they need; many ask for a letter from the other side\'s Jamath as well.'],
      ['5. The nikah', 'The nikah has an offer and acceptance (ijab and qubool) by the groom and the bride or her wali, two adult Muslim witnesses, and the mahr stated. A short khutbah is usually read. Schools differ on some conditions such as the wali, so follow your Jamath alim.'],
      { h: 'Documents to carry', html: ul(['ID and age proof of the bride and the groom (Aadhaar, passport, school certificate)', 'Address proof of both', 'Passport-size photos of both', 'IDs of the two witnesses', 'Letter or no-objection from the Jamath(s), if asked', 'The agreed mahr, if it is paid at the nikah', 'Copies of the nikahnama for both families']) },
      ['6. After the nikah', 'Register the marriage with the government (in Tamil Nadu within 90 days), hold the walima if you can, and update names and addresses on documents if needed.'],
    ],
    faq: [
      ['What documents are needed for nikah?', 'Usually ID and age proof of the bride and groom, address proof, photos, the IDs of two witnesses, and a letter from the Jamath if asked. Requirements differ between Jamaths, so ask yours early.'],
      ['Is nikah enough or do we need to register the marriage?', 'In Tamil Nadu every marriage, including a Muslim nikah, must be registered with the Registrar of Marriages within 90 days. The registered certificate is needed for passports, visas and many legal matters.'],
    ],
  }, {
    short: 'நிக்காஹ் சரிபார்ப்புப் பட்டியல்',
    title: 'நிக்காஹ் சரிபார்ப்புப் பட்டியல்: இந்திய முஸ்லிம் திருமணத்துக்கான படிகள், ஆவணங்கள் | ENikah',
    desc: 'இந்திய முஸ்லிம் குடும்பங்களுக்கான படிப்படியான நிக்காஹ் பட்டியல்: சம்மதம், இஸ்திகாரா, மஹர், ஜமாஅத் அல்லது காஜி, நிக்காஹ், கொண்டு செல்ல வேண்டிய ஆவணங்கள், பதிவு, வலீமா.',
    h1: 'நிக்காஹ் சரிபார்ப்புப் பட்டியல்: படிகளும் ஆவணங்களும்',
    lede: 'முதல் "சம்மதம்" முதல் திருமணச் சான்றிதழ் வரை, பெரும்பாலான இந்திய முஸ்லிம் குடும்பங்கள் பின்பற்றும் வரிசை இது. ஜமாஅத்துக்கு ஜமாஅத் வழக்கங்கள் மாறும்; உங்கள் ஜமாஅத்திடம் உறுதி செய்யுங்கள்.',
    body: [
      ['1. அடிப்படைகளில் ஒப்புதல்', 'குடும்பங்கள் உறுதி செய்யும் முன், மணமகளும் மணமகனும் மார்க்கம், கல்வி, வேலை, எங்கே வசிப்பது, குடும்ப வாழ்க்கை பற்றி ஒத்துப்போக வேண்டும். இஸ்லாத்தில் மணமகள், மணமகன் இருவரின் சுதந்திரமான சம்மதம் அவசியம். இந்தியாவில் சட்டப்படி குறைந்தபட்ச வயது மணமகளுக்கு 18, மணமகனுக்கு 21.'],
      ['2. இஸ்திகாராவும் விசாரணையும்', 'இஸ்திகாரா தொழுகை தொழுது, குடும்பம், வேலை, குணம் பற்றி நீங்களே விசாரியுங்கள். மேட்ரிமோனி தளங்கள் அடையாளத்தைச் சரிபார்க்கலாம்; மற்றவற்றைக் குடும்பங்கள்தான் விசாரிக்க வேண்டும்.'],
      ['3. மஹரை முடிவு செய்யுங்கள்', 'மஹர் என்பது மணமகன் மணமகளுக்குத் தரும் கொடை; அது அவரின் உரிமையும் சொத்தும். தொகை, நிக்காஹின்போதா பின்னரா என்பதை முடிவு செய்து நிக்காஹ்நாமாவில் எழுதுங்கள். மணமகள் வீட்டார் தரும் வரதட்சணை நிக்காஹின் பகுதி அல்ல; இந்தியாவில் சட்டவிரோதம்.'],
      ['4. ஜமாஅத் அல்லது காஜியை அணுகுங்கள்', 'நிக்காஹ் நடத்தும் மஹல்லா ஜமாஅத் அல்லது காஜியை முன்கூட்டியே தொடர்பு கொண்டு என்ன தேவை என்று கேளுங்கள்; பலர் மறு தரப்பு ஜமாஅத்தின் கடிதத்தையும் கேட்பார்கள்.'],
      ['5. நிக்காஹ்', 'மணமகனும், மணமகள் அல்லது அவரின் வலீயும் ஈஜாப், கபூல் (முன்மொழிவு, ஏற்பு) செய்வர்; இரண்டு வயதுவந்த முஸ்லிம் சாட்சிகள் இருப்பர்; மஹர் குறிப்பிடப்படும். பொதுவாகச் சிறு குத்பா ஓதப்படும். வலீ போன்ற சில நிபந்தனைகளில் மத்ஹபுகள் வேறுபடுகின்றன; உங்கள் ஜமாஅத் ஆலிமைப் பின்பற்றுங்கள்.'],
      { h: 'கொண்டு செல்ல வேண்டிய ஆவணங்கள்', html: ul(['மணமகள், மணமகன் இருவரின் அடையாள, வயதுச் சான்று (ஆதார், கடவுச்சீட்டு, பள்ளிச் சான்றிதழ்)', 'இருவரின் முகவரிச் சான்று', 'இருவரின் பாஸ்போர்ட் அளவுப் புகைப்படங்கள்', 'இரண்டு சாட்சிகளின் அடையாள அட்டைகள்', 'கேட்கப்பட்டால் ஜமாஅத் கடிதம் அல்லது தடையின்மைச் சான்று', 'நிக்காஹின்போது தருவதானால் ஒப்புக்கொண்ட மஹர்', 'இரு குடும்பங்களுக்கும் நிக்காஹ்நாமா நகல்கள்']) },
      ['6. நிக்காஹுக்குப் பின்', 'அரசிடம் திருமணத்தைப் பதிவு செய்யுங்கள் (தமிழ்நாட்டில் 90 நாட்களுக்குள்), முடிந்தால் வலீமா நடத்துங்கள், தேவைப்பட்டால் ஆவணங்களில் பெயர், முகவரியைப் புதுப்பியுங்கள்.'],
    ],
    faq: [
      ['நிக்காஹுக்கு என்ன ஆவணங்கள் தேவை?', 'பொதுவாக மணமகள், மணமகனின் அடையாள, வயதுச் சான்று, முகவரிச் சான்று, புகைப்படங்கள், இரண்டு சாட்சிகளின் அடையாள அட்டைகள், கேட்கப்பட்டால் ஜமாஅத் கடிதம். ஜமாஅத்துக்கு ஜமாஅத் மாறும்; முன்கூட்டியே கேளுங்கள்.'],
      ['நிக்காஹ் மட்டும் போதுமா, பதிவும் வேண்டுமா?', 'தமிழ்நாட்டில் முஸ்லிம் நிக்காஹ் உட்பட ஒவ்வொரு திருமணமும் 90 நாட்களுக்குள் திருமணப் பதிவாளரிடம் பதிவு செய்யப்பட வேண்டும். கடவுச்சீட்டு, விசா, பல சட்ட விஷயங்களுக்குப் பதிவுச் சான்றிதழ் தேவை.'],
    ],
  }),

  guide('/guides/muslim-marriage-registration-tamil-nadu', {
    short: 'Marriage registration in Tamil Nadu',
    title: 'Muslim Marriage Registration in Tamil Nadu: Process, Documents, 90-Day Rule | ENikah',
    desc: 'How to register a Muslim nikah in Tamil Nadu under the Tamil Nadu Registration of Marriages Act, 2009: which Sub-Registrar office, the 90-day time limit, forms, documents and witnesses.',
    h1: 'How to register a Muslim marriage in Tamil Nadu',
    lede: 'Registration does not replace the nikah; it records it with the government. In Tamil Nadu it is compulsory for every marriage, including Muslim marriages. Rules and fees change, so confirm with your Sub-Registrar office or tnreginet.gov.in before you go.',
    body: [
      ['Is registration compulsory?', 'Yes. The Tamil Nadu Registration of Marriages Act, 2009 requires every marriage solemnised in Tamil Nadu to be registered, whatever the religion.'],
      ['Where to register', 'Sub-Registrars act as Registrars of Marriages. Register at the Sub-Registrar office that covers the place where the nikah took place.'],
      ['Time limit', 'Submit the memorandum within 90 days of the nikah. Late registration may be allowed with a penalty; ask the office what applies to your case.'],
      ['Forms and process', 'You need a memorandum (Form I) and an application (Form II), which the office gives free, or you can start online on tnreginet.gov.in. The bride, the groom and two witnesses usually appear in person with original documents.'],
      { h: 'Documents usually asked for', html: ul(['Age proof of bride and groom', 'Address proof of bride and groom', 'Recent photos of both', 'Nikahnama or marriage certificate from the Jamath or Qazi', 'Wedding invitation, if printed', 'ID and address proof of the two witnesses']) },
      ['Why it matters', 'A registered marriage certificate is needed for a spouse\'s passport or name change, Gulf and other family visas (usually attested), bank and insurance nominations, and it protects the wife\'s legal rights.'],
    ],
    faq: [
      ['Is it compulsory to register a Muslim marriage in Tamil Nadu?', 'Yes. Under the Tamil Nadu Registration of Marriages Act, 2009, all marriages solemnised in Tamil Nadu, including Muslim marriages, must be registered.'],
      ['Within how many days must a marriage be registered in Tamil Nadu?', 'The memorandum should be filed within 90 days of the marriage. Late registration may be possible with a penalty; check with the Sub-Registrar office.'],
      ['Where do we register a nikah in Tamil Nadu?', 'At the Sub-Registrar office (Registrar of Marriages) with jurisdiction over the place where the nikah was held. You can begin the application online on tnreginet.gov.in.'],
    ],
  }, {
    short: 'தமிழ்நாட்டில் திருமணப் பதிவு',
    title: 'தமிழ்நாட்டில் முஸ்லிம் திருமணப் பதிவு: நடைமுறை, ஆவணங்கள், 90 நாள் விதி | ENikah',
    desc: 'தமிழ்நாடு திருமணப் பதிவுச் சட்டம், 2009-இன் கீழ் முஸ்லிம் நிக்காஹைப் பதிவு செய்வது எப்படி: எந்தச் சார்பதிவாளர் அலுவலகம், 90 நாள் காலவரம்பு, படிவங்கள், ஆவணங்கள், சாட்சிகள்.',
    h1: 'தமிழ்நாட்டில் முஸ்லிம் திருமணத்தைப் பதிவு செய்வது எப்படி',
    lede: 'பதிவு நிக்காஹுக்கு மாற்று அல்ல; அதை அரசிடம் பதிவு செய்கிறது. தமிழ்நாட்டில் முஸ்லிம் திருமணங்கள் உட்பட ஒவ்வொரு திருமணத்துக்கும் பதிவு கட்டாயம். விதிகளும் கட்டணங்களும் மாறலாம்; செல்லும் முன் சார்பதிவாளர் அலுவலகம் அல்லது tnreginet.gov.in-இல் உறுதி செய்யுங்கள்.',
    body: [
      ['பதிவு கட்டாயமா?', 'ஆம். தமிழ்நாடு திருமணப் பதிவுச் சட்டம், 2009-இன்படி தமிழ்நாட்டில் நடக்கும் எந்த மதத் திருமணமும் பதிவு செய்யப்பட வேண்டும்.'],
      ['எங்கே பதிவு செய்வது', 'சார்பதிவாளர்களே திருமணப் பதிவாளர்கள். நிக்காஹ் நடந்த இடத்துக்கான சார்பதிவாளர் அலுவலகத்தில் பதிவு செய்யுங்கள்.'],
      ['காலவரம்பு', 'நிக்காஹ் நடந்து 90 நாட்களுக்குள் குறிப்பாணையைச் சமர்ப்பியுங்கள். தாமதப் பதிவு அபராதத்துடன் அனுமதிக்கப்படலாம்; உங்களுக்கு எது பொருந்தும் என்று அலுவலகத்தில் கேளுங்கள்.'],
      ['படிவங்களும் நடைமுறையும்', 'குறிப்பாணை (படிவம் I), விண்ணப்பம் (படிவம் II) தேவை; அலுவலகம் இலவசமாகத் தரும், அல்லது tnreginet.gov.in-இல் இணையவழியில் தொடங்கலாம். பொதுவாக மணமகள், மணமகன், இரண்டு சாட்சிகள் அசல் ஆவணங்களுடன் நேரில் வர வேண்டும்.'],
      { h: 'பொதுவாகக் கேட்கப்படும் ஆவணங்கள்', html: ul(['மணமகள், மணமகனின் வயதுச் சான்று', 'மணமகள், மணமகனின் முகவரிச் சான்று', 'இருவரின் சமீபத்திய புகைப்படங்கள்', 'ஜமாஅத் அல்லது காஜி வழங்கிய நிக்காஹ்நாமா அல்லது திருமணச் சான்றிதழ்', 'அச்சிட்டிருந்தால் திருமண அழைப்பிதழ்', 'இரண்டு சாட்சிகளின் அடையாள, முகவரிச் சான்று']) },
      ['ஏன் முக்கியம்', 'மனைவியின் கடவுச்சீட்டு அல்லது பெயர் மாற்றம், வளைகுடா உள்ளிட்ட குடும்ப விசாக்கள் (பொதுவாக அட்டெஸ்ட் செய்யப்பட்டது), வங்கி, காப்பீட்டு நாமினி ஆகியவற்றுக்குப் பதிவுச் சான்றிதழ் தேவை; மனைவியின் சட்ட உரிமைகளையும் காக்கிறது.'],
    ],
    faq: [
      ['தமிழ்நாட்டில் முஸ்லிம் திருமணத்தைப் பதிவு செய்வது கட்டாயமா?', 'ஆம். தமிழ்நாடு திருமணப் பதிவுச் சட்டம், 2009-இன்படி முஸ்லிம் திருமணங்கள் உட்பட தமிழ்நாட்டில் நடக்கும் எல்லாத் திருமணங்களும் பதிவு செய்யப்பட வேண்டும்.'],
      ['தமிழ்நாட்டில் எத்தனை நாட்களுக்குள் திருமணத்தைப் பதிவு செய்ய வேண்டும்?', 'திருமணம் நடந்து 90 நாட்களுக்குள் குறிப்பாணை சமர்ப்பிக்க வேண்டும். அபராதத்துடன் தாமதப் பதிவு சாத்தியமாகலாம்; சார்பதிவாளர் அலுவலகத்தில் கேளுங்கள்.'],
      ['தமிழ்நாட்டில் நிக்காஹை எங்கே பதிவு செய்வது?', 'நிக்காஹ் நடந்த இடத்துக்கான சார்பதிவாளர் அலுவலகத்தில் (திருமணப் பதிவாளர்). tnreginet.gov.in-இல் இணையவழியில் விண்ணப்பத்தைத் தொடங்கலாம்.'],
    ],
  }),

  guide('/guides/mahr-in-islam', {
    short: 'Mahr explained',
    title: 'Mahr in Islam: Meaning, How Much, Prompt vs Deferred | ENikah',
    desc: 'What mahr is in an Islamic marriage, who it belongs to, prompt and deferred mahr, how families decide the amount, Mahr Fatimi, and why mahr is not dowry.',
    h1: 'Mahr in Islam, explained simply',
    lede: 'Mahr is one of the conditions families discuss first, and one of the most misunderstood. Here is what it is and how families usually settle it.',
    body: [
      ['What mahr is', 'Mahr is a gift that the groom gives the bride as part of the nikah. The Qur\'an (4:4) tells husbands to give women their mahr willingly, as a gift. It belongs to the bride alone; neither her family nor her husband can take it.'],
      ['Prompt and deferred', 'Mahr can be paid at the nikah (prompt, mu\'ajjal) or owed and paid later (deferred, mu\'akhkhar), or part of each. Whatever is agreed should be written in the nikahnama.'],
      ['How much?', 'Islam sets no fixed amount. Scholars encourage a mahr that is easy for the groom and meaningful for the bride. Some families choose Mahr Fatimi, a traditional amount reckoned in silver; ask your Jamath for the figure they use today. It can also be gold, cash or something of value agreed by both.'],
      ['Mahr is not dowry', 'Dowry (varathatchanai) demanded from the bride\'s family is not part of nikah, places a burden Islam does not, and is illegal in India under the Dowry Prohibition Act, 1961. Mahr flows from the groom to the bride.'],
    ],
    faq: [
      ['Who does the mahr belong to?', 'Only to the bride. It is her property and her right.'],
      ['Is there a minimum or maximum mahr?', 'There is no fixed amount for everyone. Families agree an amount the groom can pay and the bride accepts, and write it in the nikahnama.'],
      ['Is mahr the same as dowry?', 'No. Mahr is given by the groom to the bride. Dowry taken from the bride\'s family is not part of Islamic marriage and is illegal in India.'],
    ],
  }, {
    short: 'மஹர் விளக்கம்',
    title: 'இஸ்லாத்தில் மஹர்: பொருள், எவ்வளவு, உடனடி மற்றும் தவணை மஹர் | ENikah',
    desc: 'இஸ்லாமியத் திருமணத்தில் மஹர் என்றால் என்ன, அது யாருக்குச் சொந்தம், உடனடி, தவணை மஹர், தொகையைக் குடும்பங்கள் எப்படி முடிவு செய்கின்றன, மஹர் ஃபாத்திமி, மஹர் ஏன் வரதட்சணை அல்ல.',
    h1: 'இஸ்லாத்தில் மஹர்: எளிய விளக்கம்',
    lede: 'குடும்பங்கள் முதலில் பேசும் நிபந்தனைகளில் மஹரும் ஒன்று; அதிகம் தவறாகப் புரிந்துகொள்ளப்படுவதும் அதுவே. அது என்ன, குடும்பங்கள் பொதுவாக எப்படி முடிவு செய்கின்றன என்பது இதோ.',
    body: [
      ['மஹர் என்றால் என்ன', 'நிக்காஹின் பகுதியாக மணமகன் மணமகளுக்குத் தரும் கொடையே மஹர். பெண்களுக்கு அவர்களின் மஹரை மனமுவந்து கொடையாகக் கொடுங்கள் என்று குர்ஆன் (4:4) கூறுகிறது. அது மணமகளுக்கு மட்டுமே சொந்தம்; அவரின் குடும்பமோ கணவரோ எடுக்க முடியாது.'],
      ['உடனடியும் தவணையும்', 'மஹரை நிக்காஹின்போதே தரலாம் (முஅஜ்ஜல்), பின்னர் தரும் கடனாக வைக்கலாம் (முஅக்கர்), அல்லது இரண்டும் கலந்து. எது ஒப்புக்கொள்ளப்பட்டாலும் நிக்காஹ்நாமாவில் எழுதுங்கள்.'],
      ['எவ்வளவு?', 'இஸ்லாம் நிலையான தொகையை நிர்ணயிக்கவில்லை. மணமகனுக்கு எளிதான, மணமகளுக்கு அர்த்தமுள்ள மஹரை அறிஞர்கள் ஊக்குவிக்கிறார்கள். சில குடும்பங்கள் வெள்ளியில் கணக்கிடப்படும் பாரம்பரியத் தொகையான மஹர் ஃபாத்திமியைத் தேர்வு செய்கின்றன; இன்றைய தொகையை உங்கள் ஜமாஅத்திடம் கேளுங்கள். தங்கம், பணம் அல்லது இருவரும் ஒப்புக்கொள்ளும் மதிப்புள்ள பொருளாகவும் இருக்கலாம்.'],
      ['மஹர் வரதட்சணை அல்ல', 'மணமகள் வீட்டாரிடம் கேட்கப்படும் வரதட்சணை நிக்காஹின் பகுதி அல்ல; இஸ்லாம் வைக்காத சுமையை வைக்கிறது; வரதட்சணைத் தடைச் சட்டம், 1961-இன்படி இந்தியாவில் சட்டவிரோதம். மஹர் மணமகனிடமிருந்து மணமகளுக்குச் செல்கிறது.'],
    ],
    faq: [
      ['மஹர் யாருக்குச் சொந்தம்?', 'மணமகளுக்கு மட்டுமே. அது அவரின் சொத்தும் உரிமையும்.'],
      ['மஹருக்குக் குறைந்தபட்ச அல்லது அதிகபட்சத் தொகை உண்டா?', 'எல்லோருக்கும் ஒரே தொகை இல்லை. மணமகன் தரக்கூடிய, மணமகள் ஏற்கும் தொகையைக் குடும்பங்கள் ஒப்புக்கொண்டு நிக்காஹ்நாமாவில் எழுதுகின்றன.'],
      ['மஹரும் வரதட்சணையும் ஒன்றா?', 'இல்லை. மஹர் மணமகனால் மணமகளுக்குத் தரப்படுகிறது. மணமகள் வீட்டாரிடம் வாங்கும் வரதட்சணை இஸ்லாமியத் திருமணத்தின் பகுதி அல்ல; இந்தியாவில் சட்டவிரோதம்.'],
    ],
  }),

  guide('/guides/questions-to-ask-before-nikah', {
    short: 'Questions to ask before nikah',
    title: '30 Questions to Ask Before Nikah: A Guide for Muslim Families | ENikah',
    desc: 'Practical questions for a Muslim bride, groom and their families to ask before saying yes: deen, family and living arrangements, work and studies, money, children and expectations.',
    h1: 'Questions to ask before nikah',
    lede: 'A good conversation before the nikah prevents most problems after it. Ask kindly, with the wali or a family elder present, and listen as much as you ask.',
    body: [
      { h: 'Deen and daily life', html: ul(['How do you practise salah, fasting and other obligations?', 'What role do you want Islam to play in our home?', 'Do you prefer a simple or a larger wedding and walima?']) },
      { h: 'Family and where to live', html: ul(['Will we live with your parents, near them or on our own?', 'What do your parents expect from a daughter-in-law or son-in-law?', 'How often will we visit each side of the family?']) },
      { h: 'Work and studies', html: ul(['Do you plan to work or study after marriage? Will I support that?', 'Are you likely to move city or go abroad for work?', 'How do you balance work hours with family time?']) },
      { h: 'Money', html: ul(['Do you have any loans or financial responsibilities for family?', 'How will we manage household expenses and savings?', 'What mahr is being proposed, and is it prompt or deferred?']) },
      { h: 'Children and the future', html: ul(['When would you like to have children, and how many?', 'How do you want to raise and educate children?', 'Is there anything about your health or past the other family should know?']) },
      ['How to ask', 'Ask in person or over a video call with family present. Write down important answers. If something is unclear, ask again rather than assume.'],
    ],
    faq: [['What should I ask a proposal before nikah?', 'Ask about deen, where you will live, work and study plans, money and debts, children, and what each family expects. Ask kindly, with the wali or an elder present.']],
  }, {
    short: 'நிக்காஹுக்கு முன் கேட்க வேண்டியவை',
    title: 'நிக்காஹுக்கு முன் கேட்க வேண்டிய 30 கேள்விகள்: முஸ்லிம் குடும்பங்களுக்கான வழிகாட்டி | ENikah',
    desc: 'சம்மதம் சொல்லும் முன் முஸ்லிம் மணமகள், மணமகன், குடும்பங்கள் கேட்க வேண்டிய நடைமுறைக் கேள்விகள்: மார்க்கம், குடும்பம், வசிக்குமிடம், வேலை, படிப்பு, பணம், குழந்தைகள், எதிர்பார்ப்புகள்.',
    h1: 'நிக்காஹுக்கு முன் கேட்க வேண்டிய கேள்விகள்',
    lede: 'நிக்காஹுக்கு முன் நடக்கும் நல்ல உரையாடல் பின்னர் வரும் பெரும்பாலான பிரச்சினைகளைத் தடுக்கிறது. வலீ அல்லது குடும்பப் பெரியவர் உடனிருக்க அன்புடன் கேளுங்கள்; கேட்பது போலவே கவனியுங்கள்.',
    body: [
      { h: 'மார்க்கமும் அன்றாட வாழ்வும்', html: ul(['தொழுகை, நோன்பு, மற்ற கடமைகளை எப்படிப் பின்பற்றுகிறீர்கள்?', 'நம் வீட்டில் இஸ்லாம் எப்படி இருக்க வேண்டும் என விரும்புகிறீர்கள்?', 'எளிய திருமணமா, பெரிய திருமணமும் வலீமாவுமா?']) },
      { h: 'குடும்பமும் வசிக்குமிடமும்', html: ul(['உங்கள் பெற்றோருடனா, அருகிலா, தனியாகவா வசிப்போம்?', 'மருமகள் அல்லது மருமகனிடம் உங்கள் பெற்றோர் என்ன எதிர்பார்க்கிறார்கள்?', 'இரு குடும்பங்களையும் எவ்வளவு அடிக்கடி சந்திப்போம்?']) },
      { h: 'வேலையும் படிப்பும்', html: ul(['திருமணத்துக்குப் பின் வேலை செய்ய அல்லது படிக்கத் திட்டமா? அதற்கு ஆதரவு உண்டா?', 'வேலைக்காக ஊர் மாற அல்லது வெளிநாடு செல்ல வாய்ப்புண்டா?', 'வேலை நேரத்தையும் குடும்ப நேரத்தையும் எப்படிச் சமன் செய்கிறீர்கள்?']) },
      { h: 'பணம்', html: ul(['ஏதேனும் கடன் அல்லது குடும்பப் பொருளாதாரப் பொறுப்பு உண்டா?', 'வீட்டுச் செலவையும் சேமிப்பையும் எப்படி நிர்வகிப்போம்?', 'முன்மொழியப்படும் மஹர் எவ்வளவு; உடனடியா தவணையா?']) },
      { h: 'குழந்தைகளும் எதிர்காலமும்', html: ul(['குழந்தைகள் எப்போது, எத்தனை?', 'குழந்தைகளை எப்படி வளர்க்க, படிக்க வைக்க விரும்புகிறீர்கள்?', 'உடல்நலம் அல்லது கடந்த காலம் பற்றி மறு குடும்பம் அறிய வேண்டியது ஏதேனும் உண்டா?']) },
      ['எப்படிக் கேட்பது', 'குடும்பத்தினர் உடனிருக்க நேரிலோ வீடியோ அழைப்பிலோ கேளுங்கள். முக்கிய பதில்களை எழுதி வையுங்கள். தெளிவில்லையென்றால் ஊகிக்காமல் மீண்டும் கேளுங்கள்.'],
    ],
    faq: [['நிக்காஹுக்கு முன் வரனிடம் என்ன கேட்க வேண்டும்?', 'மார்க்கம், எங்கே வசிப்பது, வேலை, படிப்புத் திட்டங்கள், பணம், கடன், குழந்தைகள், ஒவ்வொரு குடும்பத்தின் எதிர்பார்ப்பு பற்றிக் கேளுங்கள். வலீ அல்லது பெரியவர் உடனிருக்க அன்புடன் கேளுங்கள்.']],
  }),

  guide('/guides/istikhara-for-marriage', {
    short: 'Istikhara for marriage',
    title: 'Istikhara for Marriage: When and How to Pray It | ENikah',
    desc: 'What salat al-istikhara is, when to pray it for a marriage proposal, how it is prayed, what to expect after it, and why enquiries still matter.',
    h1: 'Istikhara for marriage',
    lede: 'Istikhara means asking Allah for what is good. Muslims pray it before important decisions, and marriage is one of the most important.',
    body: [
      ['When to pray it', 'Pray istikhara once a proposal looks suitable on paper and the families are seriously considering it, not before you know anything about the person. Both the bride and the groom can pray it, and parents can too.'],
      ['How it is prayed', 'Pray two rak\'ahs of voluntary prayer with the intention of istikhara, then recite the du\'a of istikhara taught by the Prophet ﷺ, mentioning the proposal where the du\'a refers to "this matter". Learn the exact words from a trusted book or your Jamath alim.'],
      ['What to expect', 'Istikhara does not always bring a dream or a sign. Many scholars explain that the answer often comes as ease or difficulty in the matter, or a settled heart. It can be repeated.'],
      ['Istikhara and enquiries go together', 'Istikhara is not a replacement for meeting, asking questions and making enquiries. Do both: trust Allah, and take the means.'],
    ],
    faq: [['Does istikhara need a dream?', 'No. Istikhara is a du\'a asking Allah for what is good. The result is often a settled heart or the matter becoming easy or difficult, not necessarily a dream.']],
  }, {
    short: 'திருமணத்துக்கான இஸ்திகாரா',
    title: 'திருமணத்துக்கான இஸ்திகாரா: எப்போது, எப்படித் தொழுவது | ENikah',
    desc: 'இஸ்திகாரா தொழுகை என்றால் என்ன, திருமண வரனுக்காக எப்போது தொழுவது, எப்படித் தொழுவது, அதன் பின் என்ன எதிர்பார்ப்பது, விசாரணை ஏன் இன்னும் முக்கியம்.',
    h1: 'திருமணத்துக்கான இஸ்திகாரா',
    lede: 'இஸ்திகாரா என்றால் அல்லாஹ்விடம் நன்மையைக் கேட்பது. முக்கிய முடிவுகளுக்கு முன் முஸ்லிம்கள் இதைத் தொழுகிறார்கள்; திருமணம் மிக முக்கியமானவற்றில் ஒன்று.',
    body: [
      ['எப்போது தொழுவது', 'வரன் பொருத்தமாகத் தெரிந்து, குடும்பங்கள் தீவிரமாக யோசிக்கும்போது இஸ்திகாரா தொழுங்கள்; அந்த நபரைப் பற்றி எதுவும் தெரியாத முன் அல்ல. மணமகள், மணமகன், பெற்றோர் அனைவரும் தொழலாம்.'],
      ['எப்படித் தொழுவது', 'இஸ்திகாரா எண்ணத்துடன் இரண்டு ரக்அத் நஃபில் தொழுது, நபி ﷺ கற்றுத்தந்த இஸ்திகாரா துஆவை ஓதுங்கள்; "இந்த விஷயம்" என்று வரும் இடத்தில் இந்த வரனை நினையுங்கள். சரியான வாசகத்தை நம்பகமான நூல் அல்லது உங்கள் ஜமாஅத் ஆலிமிடம் கற்றுக்கொள்ளுங்கள்.'],
      ['என்ன எதிர்பார்ப்பது', 'இஸ்திகாரா எப்போதும் கனவோ அடையாளமோ தராது. பெரும்பாலும் விஷயம் எளிதாவதோ கடினமாவதோ, அல்லது மன நிம்மதியோ பதிலாக வரும் என்று பல அறிஞர்கள் விளக்குகிறார்கள். மீண்டும் தொழலாம்.'],
      ['இஸ்திகாராவும் விசாரணையும் சேர்ந்தே', 'சந்திப்பு, கேள்விகள், விசாரணைக்கு இஸ்திகாரா மாற்று அல்ல. இரண்டையும் செய்யுங்கள்: அல்லாஹ்வை நம்புங்கள், வழிவகைகளையும் மேற்கொள்ளுங்கள்.'],
    ],
    faq: [['இஸ்திகாராவுக்குக் கனவு வேண்டுமா?', 'இல்லை. இஸ்திகாரா அல்லாஹ்விடம் நன்மையைக் கேட்கும் துஆ. பெரும்பாலும் மன நிம்மதி அல்லது விஷயம் எளிதாவது, கடினமாவதுதான் பதில்; கனவு அவசியமில்லை.']],
  }),

  guide('/guides/role-of-wali', {
    short: 'Role of the wali',
    title: 'Role of the Wali in a Muslim Marriage | ENikah',
    desc: 'Who the wali is in an Islamic marriage, what the wali does, why the bride\'s consent is always required, and how families involve the wali when searching online.',
    h1: 'The role of the wali in marriage',
    lede: 'The wali is the bride\'s guardian in marriage, usually her father. His role is to protect and guide her, never to force her.',
    body: [
      ['Who is the wali', 'Usually the father. If he is not available, the role passes to other close male relatives such as the paternal grandfather, a brother or an uncle. The exact order differs between schools of fiqh.'],
      ['What the wali does', 'He makes enquiries about the groom and his family, joins the conversations, helps agree the mahr and conditions, and represents the bride at the nikah where the school requires it.'],
      ['Consent is always hers', 'In every school the bride\'s free consent is needed. A wali may advise and protect, but must not marry her to someone she does not accept.'],
      ['Schools differ on details', 'Scholars differ on whether a nikah is valid without the wali in some situations. Follow your Jamath alim on this.'],
      ['The wali and online matrimony', 'On ENikah many brides\' profiles are registered by a father or brother. Contacts are shared only when both sides accept, and we encourage the wali to be part of every call and meeting.'],
    ],
    faq: [['Can a wali force a marriage?', 'No. The bride\'s free consent is required. The wali\'s role is to protect and guide her.']],
  }, {
    short: 'வலீயின் பங்கு',
    title: 'முஸ்லிம் திருமணத்தில் வலீயின் பங்கு | ENikah',
    desc: 'இஸ்லாமியத் திருமணத்தில் வலீ யார், வலீ என்ன செய்கிறார், மணமகளின் சம்மதம் ஏன் எப்போதும் தேவை, ஆன்லைனில் தேடும்போது குடும்பங்கள் வலீயை எப்படி ஈடுபடுத்துகின்றன.',
    h1: 'திருமணத்தில் வலீயின் பங்கு',
    lede: 'வலீ என்பவர் திருமணத்தில் மணமகளின் பாதுகாவலர்; பொதுவாக அவரின் தந்தை. அவரைப் பாதுகாப்பதும் வழிநடத்துவதுமே அவரின் பணி; கட்டாயப்படுத்துவது அல்ல.',
    body: [
      ['வலீ யார்', 'பொதுவாகத் தந்தை. அவர் இல்லையெனில் தந்தைவழித் தாத்தா, சகோதரர், சிற்றப்பா, பெரியப்பா போன்ற நெருங்கிய ஆண் உறவினர்களுக்குப் பொறுப்பு செல்லும். சரியான வரிசை மத்ஹபுக்கு மத்ஹப் மாறும்.'],
      ['வலீ என்ன செய்கிறார்', 'மணமகன், அவரின் குடும்பம் பற்றி விசாரிக்கிறார், உரையாடல்களில் பங்கேற்கிறார், மஹர், நிபந்தனைகளை முடிவு செய்ய உதவுகிறார், மத்ஹப் கோரும் இடத்தில் நிக்காஹில் மணமகளைப் பிரதிநிதித்துவப்படுத்துகிறார்.'],
      ['சம்மதம் எப்போதும் அவருடையதே', 'எல்லா மத்ஹபுகளிலும் மணமகளின் சுதந்திரமான சம்மதம் தேவை. வலீ ஆலோசனை கூறலாம், பாதுகாக்கலாம்; அவர் ஏற்காத ஒருவருக்கு மணமுடித்துக் கொடுக்கக் கூடாது.'],
      ['விவரங்களில் மத்ஹபுகள் வேறுபடுகின்றன', 'சில சூழல்களில் வலீ இல்லாமல் நிக்காஹ் செல்லுமா என்பதில் அறிஞர்கள் வேறுபடுகின்றனர். இதில் உங்கள் ஜமாஅத் ஆலிமைப் பின்பற்றுங்கள்.'],
      ['வலீயும் ஆன்லைன் மேட்ரிமோனியும்', 'ENikah-வில் பல மணமகள் சுயவிவரங்கள் தந்தை அல்லது சகோதரரால் பதிவு செய்யப்படுகின்றன. இரு தரப்பும் ஏற்ற பின்பே தொடர்பு விவரங்கள் பகிரப்படும்; ஒவ்வொரு அழைப்பிலும் சந்திப்பிலும் வலீ உடனிருக்க ஊக்குவிக்கிறோம்.'],
    ],
    faq: [['வலீ திருமணத்தைக் கட்டாயப்படுத்தலாமா?', 'இல்லை. மணமகளின் சுதந்திரமான சம்மதம் தேவை. அவரைப் பாதுகாப்பதும் வழிநடத்துவதுமே வலீயின் பணி.']],
  }),

  guide('/guides/first-meeting-with-a-proposal', {
    short: 'First meeting with a proposal',
    title: 'First Meeting With a Muslim Marriage Proposal: How to Prepare | ENikah',
    desc: 'How Muslim families arrange the first meeting with a proposal (pen paarthal), who should come, what to talk about, etiquette, and what to do after.',
    h1: 'The first meeting with a proposal',
    lede: 'After both sides accept an interest and talk on the phone, the next step is usually a family visit, often called "pen paarthal" in Tamil Nadu. A little preparation makes it easier for everyone.',
    body: [
      ['Before the visit', 'Talk on the phone with parents or the wali present first. Agree a date and how many people will come. Keep the group small so the conversation is comfortable.'],
      ['Who comes', 'Usually the groom with his parents and one or two close relatives. The bride\'s wali and mother are present. If the families are in different cities or countries, a video call with families present works well as a first meeting.'],
      ['What to talk about', 'Keep the first meeting light: work, studies, family, hobbies, and what each person hopes for. Leave detailed conditions (mahr, living arrangements) for the next conversation between elders.'],
      ['Etiquette', 'Meet in the presence of family, not alone. Dress modestly, be on time, and do not ask for gifts. Both the bride and the groom should get a chance to speak and ask questions.'],
      ['After the meeting', 'Give each other a few days. Pray istikhara, make enquiries, and reply clearly either way. A kind "no" is better than silence.'],
    ],
    faq: [['How do Muslim families arrange a first meeting?', 'After a phone conversation with parents present, the groom\'s family visits the bride\'s home, or the families meet over video, with the wali present. The meeting is kept short and light.']],
  }, {
    short: 'வரனுடன் முதல் சந்திப்பு',
    title: 'முஸ்லிம் திருமண வரனுடன் முதல் சந்திப்பு: எப்படித் தயாராவது | ENikah',
    desc: 'முஸ்லிம் குடும்பங்கள் வரனுடன் முதல் சந்திப்பை (பெண் பார்த்தல்) எப்படி ஏற்பாடு செய்கின்றன, யார் வர வேண்டும், என்ன பேசுவது, ஒழுங்குமுறை, பின்னர் என்ன செய்வது.',
    h1: 'வரனுடன் முதல் சந்திப்பு',
    lede: 'இரு தரப்பும் விருப்பத்தை ஏற்று தொலைபேசியில் பேசிய பின், அடுத்த படி பொதுவாகக் குடும்ப வருகை; தமிழ்நாட்டில் "பெண் பார்த்தல்" என்பார்கள். சிறிது தயாரிப்பு எல்லோருக்கும் எளிதாக்கும்.',
    body: [
      ['வருகைக்கு முன்', 'முதலில் பெற்றோர் அல்லது வலீ உடனிருக்கத் தொலைபேசியில் பேசுங்கள். தேதியையும் எத்தனை பேர் வருவார்கள் என்பதையும் முடிவு செய்யுங்கள். உரையாடல் இயல்பாக இருக்கக் குழுவைச் சிறியதாக வையுங்கள்.'],
      ['யார் வருவார்கள்', 'பொதுவாக மணமகன், அவரின் பெற்றோர், ஒன்றிரண்டு நெருங்கிய உறவினர்கள். மணமகளின் வலீயும் தாயும் உடனிருப்பார்கள். குடும்பங்கள் வெவ்வேறு ஊர்களில் அல்லது நாடுகளில் இருந்தால், குடும்பத்தினர் உடனிருக்கும் வீடியோ அழைப்பும் நல்ல முதல் சந்திப்பு.'],
      ['என்ன பேசுவது', 'முதல் சந்திப்பை எளிமையாக வையுங்கள்: வேலை, படிப்பு, குடும்பம், விருப்பங்கள், ஒவ்வொருவரின் எதிர்பார்ப்பு. மஹர், வசிக்குமிடம் போன்ற விரிவான நிபந்தனைகளைப் பெரியவர்களின் அடுத்த உரையாடலுக்கு விடுங்கள்.'],
      ['ஒழுங்குமுறை', 'தனியாக அல்ல, குடும்பத்தினர் முன்னிலையில் சந்தியுங்கள். கண்ணியமாக உடுத்துங்கள், நேரத்துக்கு வாருங்கள், பரிசுகள் கேட்காதீர்கள். மணமகள், மணமகன் இருவருக்கும் பேசவும் கேள்வி கேட்கவும் வாய்ப்புக் கொடுங்கள்.'],
      ['சந்திப்புக்குப் பின்', 'சில நாட்கள் அவகாசம் கொடுங்கள். இஸ்திகாரா தொழுது, விசாரித்து, எதுவாயினும் தெளிவாகப் பதில் சொல்லுங்கள். மௌனத்தை விட அன்பான "இல்லை" மேல்.'],
    ],
    faq: [['முஸ்லிம் குடும்பங்கள் முதல் சந்திப்பை எப்படி ஏற்பாடு செய்கின்றன?', 'பெற்றோர் உடனிருக்கத் தொலைபேசியில் பேசிய பின், மணமகன் குடும்பம் மணமகள் வீட்டுக்குச் செல்லும், அல்லது வலீ உடனிருக்க வீடியோவில் சந்திப்பார்கள். சந்திப்பு சுருக்கமாகவும் எளிமையாகவும் இருக்கும்.']],
  }),

  guide('/guides/spot-fake-matrimony-profiles', {
    short: 'Spot fake matrimony profiles',
    title: 'How to Spot Fake Matrimony Profiles and Marriage Scams | ENikah',
    desc: 'Warning signs of fake matrimony profiles and marriage fraud: requests for money, refusing family or video calls, rushing off the platform, inconsistent stories. Safety tips for Muslim families.',
    h1: 'How to spot fake matrimony profiles',
    lede: 'Matrimony fraud usually follows a pattern. Knowing the warning signs protects your family\'s money, photos and peace of mind.',
    body: [
      { h: 'Warning signs', html: ul(['Asks for money, gifts, a loan or help with a "customs fee" or emergency', 'Avoids video calls or meeting with family present', 'Wants to move the conversation to private chat very quickly', 'Story changes: job, city, family details do not match', 'Claims to be abroad and unable to meet for a long time', 'Photos look like a model or film still', 'Asks for an OTP, bank details or ID copies']) },
      { h: 'Stay safe', html: ul(['Never send money or share an OTP, however good the reason sounds', 'Talk with the wali or parents present, and meet in a family setting', 'Check through your own references and the other family\'s Jamath', 'Do a reverse image search if photos look too perfect', 'Report the profile on ENikah and stop replying']) },
      ['How ENikah helps', 'Every member uploads an ID and a photo that our admin checks before the profile is shown. Phone numbers and photos are shared only when both sides accept. You can report any profile, and the admin can block it for everyone.'],
    ],
    faq: [['How can I tell if a matrimony profile is fake?', 'Be careful if someone asks for money, avoids video or family meetings, rushes you to private chat, or tells a changing story. Never share an OTP or send money, and report the profile.']],
  }, {
    short: 'போலிச் சுயவிவரங்களைக் கண்டறிதல்',
    title: 'போலி மேட்ரிமோனி சுயவிவரங்களையும் திருமண மோசடியையும் கண்டறிவது எப்படி | ENikah',
    desc: 'போலிச் சுயவிவரங்கள், திருமண மோசடியின் எச்சரிக்கை அறிகுறிகள்: பணம் கேட்பது, குடும்ப அல்லது வீடியோ அழைப்பைத் தவிர்ப்பது, அவசரப்படுத்துவது, முரண்படும் கதைகள். முஸ்லிம் குடும்பங்களுக்கான பாதுகாப்புக் குறிப்புகள்.',
    h1: 'போலி மேட்ரிமோனி சுயவிவரங்களைக் கண்டறிவது எப்படி',
    lede: 'திருமண மோசடி பொதுவாக ஒரு முறையைப் பின்பற்றுகிறது. எச்சரிக்கை அறிகுறிகளை அறிவது உங்கள் குடும்பத்தின் பணம், புகைப்படங்கள், நிம்மதியைக் காக்கும்.',
    body: [
      { h: 'எச்சரிக்கை அறிகுறிகள்', html: ul(['பணம், பரிசு, கடன், அல்லது "சுங்கக் கட்டணம்", அவசரத்துக்கு உதவி கேட்பது', 'வீடியோ அழைப்பையோ குடும்பத்தினருடன் சந்திப்பையோ தவிர்ப்பது', 'மிக விரைவில் தனி அரட்டைக்கு மாற்ற விரும்புவது', 'வேலை, ஊர், குடும்ப விவரங்கள் மாறுவது, பொருந்தாதது', 'வெளிநாட்டில் இருப்பதாகவும் நீண்ட காலம் சந்திக்க முடியாது என்றும் சொல்வது', 'மாடல் அல்லது திரைப்படப் புகைப்படம் போலத் தெரிவது', 'OTP, வங்கி விவரங்கள், அடையாள நகல்கள் கேட்பது']) },
      { h: 'பாதுகாப்பாக இருங்கள்', html: ul(['காரணம் எவ்வளவு நல்லதாகத் தெரிந்தாலும் பணம் அனுப்பாதீர்கள், OTP பகிராதீர்கள்', 'வலீ அல்லது பெற்றோர் உடனிருக்கப் பேசுங்கள்; குடும்பச் சூழலில் சந்தியுங்கள்', 'உங்கள் தொடர்புகள் மூலமும் மறு குடும்பத்தின் ஜமாஅத் மூலமும் விசாரியுங்கள்', 'புகைப்படங்கள் மிகச் சரியாகத் தெரிந்தால் ரிவர்ஸ் இமேஜ் தேடல் செய்யுங்கள்', 'ENikah-வில் அந்தச் சுயவிவரம் பற்றிப் புகார் செய்து பதில் அளிப்பதை நிறுத்துங்கள்']) },
      ['ENikah எப்படி உதவுகிறது', 'ஒவ்வொரு உறுப்பினரும் அடையாள ஆவணமும் புகைப்படமும் பதிவேற்றுகிறார்கள்; சுயவிவரம் காட்டப்படும் முன் நிர்வாகி சரிபார்க்கிறார். இரு தரப்பும் ஏற்ற பின்பே எண்ணும் புகைப்படமும் பகிரப்படும். எந்தச் சுயவிவரம் பற்றியும் புகார் செய்யலாம்; நிர்வாகி அனைவருக்கும் தடுக்கலாம்.'],
    ],
    faq: [['மேட்ரிமோனி சுயவிவரம் போலியா என்று எப்படி அறிவது?', 'பணம் கேட்டால், வீடியோ அல்லது குடும்பச் சந்திப்பைத் தவிர்த்தால், தனி அரட்டைக்கு அவசரப்படுத்தினால், கதை மாறினால் கவனமாக இருங்கள். OTP பகிராதீர்கள், பணம் அனுப்பாதீர்கள்; புகார் செய்யுங்கள்.']],
  }),

  guide('/guides/muslim-marriage-biodata-format', {
    short: 'Muslim marriage biodata format',
    title: 'Muslim Marriage Biodata Format (with Free Maker) | ENikah',
    desc: 'What to include in a Muslim marriage biodata: personal details, deen, education, work, family and partner expectations, with a sample layout and a free biodata maker you can print or save as PDF.',
    h1: 'Muslim marriage biodata format',
    lede: 'A clear biodata saves both families time. Keep it to one page, honest and up to date, and share it only with families you trust.',
    body: [
      { h: 'What to include', html: ul(['Name, age or date of birth, height', 'Native place and current city', 'Education and profession', 'Deen: salah, Qur\'an recitation, Alim/Alima or Hafiz if any', 'Father\'s and mother\'s name and occupation', 'Brothers and sisters (married or not)', 'Partner expectations: age range, education, city, deen', 'Contact: a parent\'s or wali\'s number']) },
      { h: 'What to leave out', html: ul(['Aadhaar, PAN or bank numbers', 'Your full home address (share it later with serious families)', 'Salary details in exact figures, unless asked']) },
      { h: 'Make yours in two minutes', html: '<p><a class="btn gold" href="/muslim-marriage-biodata-maker">Open the free biodata maker</a></p><p>The free ENikah biodata maker works in your browser. Nothing is uploaded, and you can print it or save it as a PDF.</p>' },
      ['Biodata or profile?', 'A biodata is for sharing with families you already know. On ENikah your profile does the same job for families you do not know yet, but with the name, number and photo hidden until both sides accept.'],
    ],
    faq: [['What should a Muslim marriage biodata contain?', 'Name, age, height, native place, education, profession, deen, parents\' and siblings\' details, partner expectations and a parent\'s contact number. Leave out ID and bank numbers.']],
  }, {
    short: 'முஸ்லிம் திருமண பயோடேட்டா வடிவம்',
    title: 'முஸ்லிம் திருமண பயோடேட்டா வடிவம் (இலவசத் தயாரிப்புக் கருவியுடன்) | ENikah',
    desc: 'முஸ்லிம் திருமண பயோடேட்டாவில் என்ன இருக்க வேண்டும்: தனிப்பட்ட விவரங்கள், மார்க்கம், கல்வி, வேலை, குடும்பம், துணை எதிர்பார்ப்பு; மாதிரி வடிவம், அச்சிட அல்லது PDF ஆகச் சேமிக்க இலவசக் கருவி.',
    h1: 'முஸ்லிம் திருமண பயோடேட்டா வடிவம்',
    lede: 'தெளிவான பயோடேட்டா இரு குடும்பங்களின் நேரத்தையும் மிச்சப்படுத்தும். ஒரே பக்கத்தில், நேர்மையாக, புதுப்பித்து வையுங்கள்; நம்பும் குடும்பங்களுடன் மட்டும் பகிருங்கள்.',
    body: [
      { h: 'என்ன சேர்க்க வேண்டும்', html: ul(['பெயர், வயது அல்லது பிறந்த தேதி, உயரம்', 'சொந்த ஊர், தற்போதைய ஊர்', 'கல்வி, தொழில்', 'மார்க்கம்: தொழுகை, குர்ஆன் ஓதுதல், ஆலிம்/ஆலிமா அல்லது ஹாஃபிழ் என்றால்', 'தந்தை, தாயின் பெயர், தொழில்', 'சகோதர, சகோதரிகள் (திருமணமானவரா இல்லையா)', 'துணை எதிர்பார்ப்பு: வயது வரம்பு, கல்வி, ஊர், மார்க்கம்', 'தொடர்பு: பெற்றோர் அல்லது வலீயின் எண்']) },
      { h: 'எதைத் தவிர்க்க வேண்டும்', html: ul(['ஆதார், பான், வங்கி எண்கள்', 'முழு வீட்டு முகவரி (தீவிரமான குடும்பங்களுடன் பின்னர் பகிருங்கள்)', 'கேட்கப்படாவிட்டால் சரியான சம்பள விவரம்']) },
      { h: 'இரண்டு நிமிடங்களில் உருவாக்குங்கள்', html: '<p><a class="btn gold" href="/ta/muslim-marriage-biodata-maker">இலவச பயோடேட்டா கருவியைத் திற</a></p><p>ENikah இலவச பயோடேட்டா கருவி உங்கள் உலாவியிலேயே இயங்குகிறது. எதுவும் பதிவேற்றப்படாது; அச்சிடலாம் அல்லது PDF ஆகச் சேமிக்கலாம்.</p>' },
      ['பயோடேட்டாவா, சுயவிவரமா?', 'ஏற்கெனவே தெரிந்த குடும்பங்களுடன் பகிர பயோடேட்டா. இன்னும் தெரியாத குடும்பங்களுக்கு ENikah சுயவிவரம் அதே வேலையைச் செய்கிறது; ஆனால் இரு தரப்பும் ஏற்கும் வரை பெயர், எண், புகைப்படம் மறைவாக இருக்கும்.'],
    ],
    faq: [['முஸ்லிம் திருமண பயோடேட்டாவில் என்ன இருக்க வேண்டும்?', 'பெயர், வயது, உயரம், சொந்த ஊர், கல்வி, தொழில், மார்க்கம், பெற்றோர், உடன்பிறந்தோர் விவரம், துணை எதிர்பார்ப்பு, பெற்றோரின் தொடர்பு எண். அடையாள, வங்கி எண்களைத் தவிருங்கள்.']],
  }),

  guide('/guides/walima', {
    short: 'Walima after nikah',
    title: 'Walima: The Wedding Feast After Nikah, Explained | ENikah',
    desc: 'What the walima is, who hosts it, when it is held, how simple it can be, and how families keep it within their means without debt or extravagance.',
    h1: 'Walima: the wedding feast after nikah',
    lede: 'The walima is the meal the groom hosts to share the happiness of the marriage. It is a sunnah, and it does not need to be expensive.',
    body: [
      ['What it is', 'A meal given by the groom (and his family) after the nikah to announce the marriage and thank Allah. The Prophet ﷺ held walimas and encouraged them, even with something as small as one goat.'],
      ['When', 'Most families hold it on the day of the nikah, after the couple are together, or within the next day or two. Local custom varies; follow what is practical.'],
      ['Who to invite', 'Family, neighbours, friends and the Jamath. Scholars have encouraged inviting poorer people too, not only the well-off.'],
      ['Keep it within your means', 'A blessed walima is one the family can afford. Avoid loans, show and waste. A simple meal with sincere guests fulfils the sunnah.'],
    ],
    faq: [['Who pays for the walima?', 'The walima is hosted by the groom and his family. The bride\'s family is not required to pay for it.']],
  }, {
    short: 'நிக்காஹுக்குப் பின் வலீமா',
    title: 'வலீமா: நிக்காஹுக்குப் பின் திருமண விருந்து, விளக்கம் | ENikah',
    desc: 'வலீமா என்றால் என்ன, யார் நடத்துகிறார்கள், எப்போது, எவ்வளவு எளிமையாக இருக்கலாம், கடனும் ஆடம்பரமும் இல்லாமல் குடும்பங்கள் எப்படி நடத்துகின்றன.',
    h1: 'வலீமா: நிக்காஹுக்குப் பின் திருமண விருந்து',
    lede: 'திருமண மகிழ்ச்சியைப் பகிர மணமகன் வழங்கும் விருந்தே வலீமா. இது சுன்னத்; செலவு மிகுந்ததாக இருக்க வேண்டியதில்லை.',
    body: [
      ['என்ன அது', 'திருமணத்தை அறிவிக்கவும் அல்லாஹ்வுக்கு நன்றி செலுத்தவும் நிக்காஹுக்குப் பின் மணமகன் (குடும்பத்துடன்) வழங்கும் விருந்து. நபி ﷺ வலீமா நடத்தினார்கள்; ஒரு ஆடு அளவு சிறியதாக இருந்தாலும் ஊக்குவித்தார்கள்.'],
      ['எப்போது', 'பெரும்பாலான குடும்பங்கள் நிக்காஹ் நாளிலோ அடுத்த ஒன்றிரண்டு நாட்களிலோ நடத்துகின்றன. ஊருக்கு ஊர் வழக்கம் மாறும்; நடைமுறைக்கு ஏற்றதைச் செய்யுங்கள்.'],
      ['யாரை அழைப்பது', 'குடும்பம், அண்டை வீட்டார், நண்பர்கள், ஜமாஅத். வசதியானவர்களை மட்டுமல்ல, ஏழைகளையும் அழைக்க அறிஞர்கள் ஊக்குவிக்கிறார்கள்.'],
      ['வசதிக்கு ஏற்ப', 'குடும்பம் தாங்கக்கூடியதே பரக்கத்தான வலீமா. கடன், ஆடம்பரம், வீண்விரயம் தவிருங்கள். உண்மையான விருந்தினர்களுடன் எளிய விருந்தே சுன்னத்தை நிறைவேற்றும்.'],
    ],
    faq: [['வலீமாவுக்கு யார் செலவு செய்வது?', 'வலீமாவை மணமகனும் அவரின் குடும்பமும் நடத்துகிறார்கள். மணமகள் வீட்டார் செலவு செய்ய வேண்டியதில்லை.']],
  }),
];

function guidesHub() {
  const block = lang => links(lang, GUIDE_LIST.map(g => [g[0], lang === 'ta' ? g[2] : g[1]]).concat([['/muslim-marriage-biodata-maker', lang === 'ta' ? 'இலவச பயோடேட்டா கருவி' : 'Free biodata maker']]));
  return { path: '/nikah-guides', parent: null, kind: 'hub', updated: GEN_UPDATED, featured: true,
    en: { short: 'Nikah guides', title: 'Nikah Guides for Muslim Families: Mahr, Wali, Registration & More | ENikah',
      desc: 'Practical, simple guides for Muslim families planning a marriage: nikah checklist, Tamil Nadu marriage registration, mahr, wali, istikhara, questions to ask, first meeting, fake profiles, biodata and walima.',
      h1: 'Nikah guides for families', lede: 'Short, practical guides for every step from the first proposal to the walima. Where scholars differ, we say so and point you to your Jamath alim.',
      body: [{ h: '', html: block('en') }], faq: [] },
    ta: { short: 'நிக்காஹ் வழிகாட்டிகள்', title: 'முஸ்லிம் குடும்பங்களுக்கான நிக்காஹ் வழிகாட்டிகள்: மஹர், வலீ, பதிவு | ENikah',
      desc: 'திருமணத்தைத் திட்டமிடும் முஸ்லிம் குடும்பங்களுக்கான எளிய வழிகாட்டிகள்: நிக்காஹ் பட்டியல், தமிழ்நாட்டில் திருமணப் பதிவு, மஹர், வலீ, இஸ்திகாரா, கேள்விகள், முதல் சந்திப்பு, போலிச் சுயவிவரங்கள், பயோடேட்டா, வலீமா.',
      h1: 'குடும்பங்களுக்கான நிக்காஹ் வழிகாட்டிகள்', lede: 'முதல் வரன் முதல் வலீமா வரை ஒவ்வொரு படிக்கும் சுருக்கமான, நடைமுறை வழிகாட்டிகள். அறிஞர்கள் வேறுபடும் இடங்களில் அதைச் சொல்லி உங்கள் ஜமாஅத் ஆலிமிடம் கேட்கச் சொல்கிறோம்.',
      body: [{ h: '', html: block('ta') }], faq: [] } };
}

// ---------- direct-answer and life-stage pages ----------
const simple = (path, en, ta, extra = {}) => ({ path, parent: null, kind: 'answer', updated: GEN_UPDATED, ...extra, en, ta });
const ANSWERS = [
  simple('/best-muslim-matrimony-tamil-nadu', {
    short: 'Choosing a matrimony site',
    title: 'Best Muslim Matrimony Site in Tamil Nadu? 7 Things to Check | ENikah',
    desc: 'How to choose a Muslim matrimony site in Tamil Nadu: ID verification, privacy, active profiles only, Tamil language, clear pricing, family involvement and report/block. See how ENikah compares.',
    h1: 'How to choose the best Muslim matrimony site in Tamil Nadu',
    lede: 'The best site for your family is the one where profiles are genuine, your daughter\'s or son\'s privacy is protected, and you are not paying to scroll through people who stopped searching long ago. Check these seven things.',
    body: [
      { h: 'What to check, and how ENikah does it', html: `<table class="stack"><thead><tr><th>What to check</th><th>On ENikah</th></tr></thead><tbody>${[
        ['Are profiles verified by a person?', 'Yes. ID and photo checked by our admin before a profile is shown; the ID is deleted after checking.'],
        ['Are name, number and photo hidden?', 'Yes, until both sides accept an interest.'],
        ['Are inactive profiles removed?', 'Yes. Profiles without an active plan are hidden at once.'],
        ['Is it in Tamil?', 'Yes. The whole site, messages and reminders are in Tamil and English.'],
        ['Is the price clear?', 'Free registration and first 3 months, then {person} per 30 days. No hidden packages.'],
        ['Is matching two-way?', 'Yes. You see a profile only if each side fits the other\'s age choice.'],
        ['Can you report and block?', 'Yes. Any profile can be reported; the admin can block it for everyone.'],
      ].map(([a, b]) => `<tr><td>${esc(a)}</td><td>${esc(b)}</td></tr>`).join('')}</tbody></table>` },
      ['A fair note', 'ENikah is a newer service, so the number of profiles in smaller towns is still growing. Matches come from your own city first and then from other towns, and each new family that registers makes it better for everyone nearby.'],
    ],
    faq: [
      ['Which is the best Muslim matrimony site in Tamil Nadu?', 'Look for hand-verified profiles, hidden contacts until both accept, only active profiles, Tamil language, clear pricing and two-way matching. ENikah offers all of these, with registration and the first 3 months free.'],
      ['Is there a Tamil Muslim matrimony site with verified profiles?', 'Yes. ENikah checks every bride, groom and broker with an ID and photo before the profile is shown, and the site works fully in Tamil.'],
    ],
  }, {
    short: 'மேட்ரிமோனி தளத்தைத் தேர்வு செய்தல்',
    title: 'தமிழ்நாட்டின் சிறந்த முஸ்லிம் மேட்ரிமோனி தளம் எது? கவனிக்க வேண்டிய 7 | ENikah',
    desc: 'தமிழ்நாட்டில் முஸ்லிம் மேட்ரிமோனி தளத்தைத் தேர்வு செய்வது எப்படி: அடையாளச் சரிபார்ப்பு, தனியுரிமை, செயலில் உள்ள சுயவிவரங்கள், தமிழ், தெளிவான கட்டணம், குடும்ப ஈடுபாடு, புகார், தடை. ENikah எப்படி என்று பாருங்கள்.',
    h1: 'தமிழ்நாட்டின் சிறந்த முஸ்லிம் மேட்ரிமோனி தளத்தைத் தேர்வு செய்வது எப்படி',
    lede: 'சுயவிவரங்கள் உண்மையானவை, உங்கள் மகன் அல்லது மகளின் தனியுரிமை காக்கப்படுகிறது, தேடுவதை நிறுத்திவிட்டவர்களைப் பார்க்கப் பணம் செலுத்த வேண்டியதில்லை என்பதே உங்கள் குடும்பத்துக்குச் சிறந்த தளம். இந்த ஏழையும் கவனியுங்கள்.',
    body: [
      { h: 'கவனிக்க வேண்டியவை, ENikah-வில் எப்படி', html: `<table class="stack"><thead><tr><th>கவனிக்க வேண்டியது</th><th>ENikah-வில்</th></tr></thead><tbody>${[
        ['சுயவிவரங்களை ஒருவர் நேரடியாகச் சரிபார்க்கிறாரா?', 'ஆம். சுயவிவரம் காட்டப்படும் முன் நிர்வாகி அடையாள ஆவணம், புகைப்படத்தைச் சரிபார்க்கிறார்; பின் ஆவணம் நீக்கப்படும்.'],
        ['பெயர், எண், புகைப்படம் மறைவாக உள்ளதா?', 'ஆம், இரு தரப்பும் விருப்பத்தை ஏற்கும் வரை.'],
        ['செயலில் இல்லாத சுயவிவரங்கள் நீக்கப்படுகின்றனவா?', 'ஆம். செயலில் உள்ள திட்டம் இல்லாத சுயவிவரங்கள் உடனே மறைக்கப்படும்.'],
        ['தமிழில் உள்ளதா?', 'ஆம். முழு இணையதளமும், செய்திகளும், நினைவூட்டல்களும் தமிழிலும் ஆங்கிலத்திலும்.'],
        ['கட்டணம் தெளிவாக உள்ளதா?', 'இலவசப் பதிவு, முதல் 3 மாதங்கள் இலவசம்; பின் 30 நாட்களுக்கு {person}. மறைமுகத் தொகுப்புகள் இல்லை.'],
        ['பொருத்தம் இரு தரப்புக்குமா?', 'ஆம். இரு தரப்பின் வயது விருப்பமும் பொருந்தினால் மட்டுமே சுயவிவரம் காட்டப்படும்.'],
        ['புகார் செய்து தடுக்க முடியுமா?', 'ஆம். எந்தச் சுயவிவரம் பற்றியும் புகார் செய்யலாம்; நிர்வாகி அனைவருக்கும் தடுக்கலாம்.'],
      ].map(([a, b]) => `<tr><td>${esc(a)}</td><td>${esc(b)}</td></tr>`).join('')}</tbody></table>` },
      ['ஒரு நேர்மையான குறிப்பு', 'ENikah புதிய சேவை; சிறிய ஊர்களில் சுயவிவர எண்ணிக்கை இன்னும் வளர்ந்து வருகிறது. வரன்கள் முதலில் உங்கள் ஊரிலிருந்தும் பின் மற்ற ஊர்களிலிருந்தும் வரும்; பதிவு செய்யும் ஒவ்வொரு புதிய குடும்பமும் அருகிலுள்ள அனைவருக்கும் பயனளிக்கிறது.'],
    ],
    faq: [
      ['தமிழ்நாட்டின் சிறந்த முஸ்லிம் மேட்ரிமோனி தளம் எது?', 'நேரடியாகச் சரிபார்க்கப்பட்ட சுயவிவரங்கள், இருவரும் ஏற்கும் வரை மறைவான தொடர்பு, செயலில் உள்ள சுயவிவரங்கள் மட்டும், தமிழ், தெளிவான கட்டணம், இரு தரப்புப் பொருத்தம் ஆகியவற்றைப் பாருங்கள். ENikah இவை அனைத்தையும் தருகிறது; பதிவும் முதல் 3 மாதங்களும் இலவசம்.'],
      ['சரிபார்க்கப்பட்ட சுயவிவரங்கள் கொண்ட தமிழ் முஸ்லிம் மேட்ரிமோனி உள்ளதா?', 'ஆம். ENikah ஒவ்வொரு மணமகள், மணமகன், தரகரையும் சுயவிவரம் காட்டப்படும் முன் அடையாள ஆவணம், புகைப்படத்துடன் சரிபார்க்கிறது; இணையதளம் முழுமையாகத் தமிழில் இயங்குகிறது.'],
    ],
  }, { featured: true }),

  simple('/free-muslim-matrimony', {
    short: 'Free Muslim matrimony',
    title: 'Free Muslim Matrimony Registration: First 3 Months Free | ENikah',
    desc: 'Register free on ENikah, a verified Muslim matrimony site. All features free for the first 3 months: verification, up to 5 matches a month, interests and contact sharing. Then {person} per 30 days.',
    h1: 'Free Muslim matrimony registration',
    lede: 'Registration on ENikah is free, and so are the first 3 months with every feature switched on. No card or payment is needed to start.',
    body: [
      { h: 'Free for your first 3 months', html: ul(['Create a profile for yourself or a family member', 'ID and photo verification by our admin', 'Up to {monthly} verified matches every month', 'Send and accept interests', 'See name, phone and photo when both sides accept']) },
      ['After 3 months', 'Continue for {person} per 30 days (brides and grooms) or {broker} per 30 days (brokers). If you do not renew, your profile is simply hidden; nothing is charged automatically.'],
      ['Why not free forever?', 'Hand-checking every ID costs time, and a small fee keeps the site full of families who are actively searching instead of old, forgotten profiles.'],
    ],
    faq: [['Is there a completely free Muslim matrimony site?', 'ENikah is free to register and free for the first 3 months with all features. After that it is {person} per 30 days, and nothing renews automatically.']],
  }, {
    short: 'இலவச முஸ்லிம் மேட்ரிமோனி',
    title: 'இலவச முஸ்லிம் மேட்ரிமோனி பதிவு: முதல் 3 மாதங்கள் இலவசம் | ENikah',
    desc: 'சரிபார்க்கப்பட்ட முஸ்லிம் மேட்ரிமோனியான ENikah-வில் இலவசமாகப் பதிவு செய்யுங்கள். முதல் 3 மாதங்கள் எல்லா வசதிகளும் இலவசம்: சரிபார்ப்பு, மாதம் 5 வரை வரன்கள், விருப்பங்கள், தொடர்பு பகிர்வு. பின் 30 நாட்களுக்கு {person}.',
    h1: 'இலவச முஸ்லிம் மேட்ரிமோனி பதிவு',
    lede: 'ENikah-வில் பதிவு இலவசம்; எல்லா வசதிகளுடன் முதல் 3 மாதங்களும் இலவசம். தொடங்க அட்டையோ பணமோ தேவையில்லை.',
    body: [
      { h: 'முதல் 3 மாதங்கள் இலவசம்', html: ul(['உங்களுக்கோ குடும்பத்தினருக்கோ சுயவிவரம் உருவாக்குங்கள்', 'நிர்வாகியின் அடையாள ஆவணம், புகைப்படச் சரிபார்ப்பு', 'ஒவ்வொரு மாதமும் {monthly} வரை சரிபார்க்கப்பட்ட வரன்கள்', 'விருப்பம் அனுப்புதல், ஏற்றல்', 'இரு தரப்பும் ஏற்றதும் பெயர், எண், புகைப்படம்']) },
      ['3 மாதங்களுக்குப் பின்', 'மணமகள், மணமகனுக்கு 30 நாட்களுக்கு {person}, தரகர்களுக்கு {broker} செலுத்தித் தொடரலாம். புதுப்பிக்காவிட்டால் சுயவிவரம் மறைக்கப்படும்; தானாக எந்தக் கட்டணமும் எடுக்கப்படாது.'],
      ['ஏன் எப்போதும் இலவசம் இல்லை?', 'ஒவ்வொரு அடையாள ஆவணத்தையும் நேரடியாகச் சரிபார்க்க நேரம் ஆகிறது; சிறிய கட்டணம் பழைய, மறக்கப்பட்ட சுயவிவரங்களுக்குப் பதிலாகத் தீவிரமாகத் தேடும் குடும்பங்களை வைத்திருக்கிறது.'],
    ],
    faq: [['முழுமையாக இலவசமான முஸ்லிம் மேட்ரிமோனி உள்ளதா?', 'ENikah-வில் பதிவு இலவசம்; எல்லா வசதிகளுடன் முதல் 3 மாதங்களும் இலவசம். பின் 30 நாட்களுக்கு {person}; தானாகப் புதுப்பிக்கப்படாது.']],
  }, { featured: true }),

  simple('/muslim-matrimony-for-parents', {
    short: 'Register for your son or daughter',
    title: 'Muslim Matrimony for Parents: Register Your Son or Daughter | ENikah',
    desc: 'Parents and family members can register a son, daughter, brother or sister on ENikah with their consent. Verified matches, privacy for daughters, Tamil language, first 3 months free.',
    h1: 'Register your son or daughter',
    lede: 'Most ENikah profiles are created by a parent, brother or other relative. The site is built so elders can manage everything themselves, in Tamil or English.',
    body: [
      ['With their consent', 'Please register a son or daughter only with their agreement. In Islam the free consent of the bride and groom is required for nikah.'],
      ['Your number, your control', 'Register with your own mobile number. Matches, interests and reminders come to you, and you decide whom to share contacts with.'],
      ['Privacy for daughters', 'Your daughter\'s name, number and photo are shared only with a family whose interest you accept. Only verified members can see her profile card.'],
      ['Several children?', 'Each profile needs its own registration. Marriage brokers can manage up to {cap} candidates on one broker plan.'],
    ],
    faq: [['Can parents create a matrimony profile for their son or daughter?', 'Yes, with the son\'s or daughter\'s consent. Register with your own number and manage matches and interests yourself.']],
  }, {
    short: 'மகன், மகளுக்காகப் பதிவு',
    title: 'பெற்றோருக்கான முஸ்லிம் மேட்ரிமோனி: மகன் அல்லது மகளைப் பதிவு செய்யுங்கள் | ENikah',
    desc: 'பெற்றோரும் குடும்பத்தினரும் மகன், மகள், சகோதரர், சகோதரியை அவர்களின் சம்மதத்துடன் ENikah-வில் பதிவு செய்யலாம். சரிபார்க்கப்பட்ட வரன்கள், மகள்களுக்குத் தனியுரிமை, தமிழ், முதல் 3 மாதங்கள் இலவசம்.',
    h1: 'உங்கள் மகன் அல்லது மகளைப் பதிவு செய்யுங்கள்',
    lede: 'பெரும்பாலான ENikah சுயவிவரங்கள் பெற்றோர், சகோதரர் அல்லது உறவினர்களால் உருவாக்கப்படுகின்றன. பெரியவர்களே தமிழிலோ ஆங்கிலத்திலோ எல்லாவற்றையும் நிர்வகிக்கும்படி இணையதளம் அமைக்கப்பட்டுள்ளது.',
    body: [
      ['அவர்களின் சம்மதத்துடன்', 'மகன் அல்லது மகளை அவர்களின் ஒப்புதலுடன் மட்டுமே பதிவு செய்யுங்கள். இஸ்லாத்தில் நிக்காஹுக்கு மணமகள், மணமகனின் சுதந்திரமான சம்மதம் தேவை.'],
      ['உங்கள் எண், உங்கள் கட்டுப்பாடு', 'உங்கள் கைபேசி எண்ணுடன் பதிவு செய்யுங்கள். வரன்கள், விருப்பங்கள், நினைவூட்டல்கள் உங்களுக்கே வரும்; யாருடன் தொடர்பு பகிர்வது என்று நீங்களே முடிவு செய்யுங்கள்.'],
      ['மகள்களுக்குத் தனியுரிமை', 'நீங்கள் ஏற்கும் குடும்பத்துடன் மட்டுமே உங்கள் மகளின் பெயர், எண், புகைப்படம் பகிரப்படும். சரிபார்க்கப்பட்ட உறுப்பினர்கள் மட்டுமே அவரின் சுயவிவர அட்டையைக் காண முடியும்.'],
      ['பல பிள்ளைகளா?', 'ஒவ்வொரு சுயவிவரத்துக்கும் தனிப் பதிவு தேவை. திருமணத் தரகர்கள் ஒரு திட்டத்தில் {cap} வரன்கள் வரை நிர்வகிக்கலாம்.'],
    ],
    faq: [['பெற்றோர் மகன் அல்லது மகளுக்கு மேட்ரிமோனி சுயவிவரம் உருவாக்கலாமா?', 'ஆம், மகன் அல்லது மகளின் சம்மதத்துடன். உங்கள் எண்ணுடன் பதிவு செய்து வரன்களையும் விருப்பங்களையும் நீங்களே நிர்வகியுங்கள்.']],
  }, { featured: true }),

  simple('/muslim-matrimony-above-30', {
    short: 'Matrimony above 30',
    title: 'Muslim Matrimony Above 30: Verified Brides & Grooms 30+ | ENikah',
    desc: 'Muslim matrimony for brides and grooms aged 30 and above. Set your own partner age range, see only profiles whose choice fits you too, verified and private. First 3 months free.',
    h1: 'Muslim matrimony for 30 and above',
    lede: 'Many brides and grooms marry after 30 because of studies, careers or family responsibilities. On ENikah you meet people who are looking for someone your age, not people who will scroll past you.',
    body: [
      ['Two-way age matching', 'Set the partner age range you want. You see a profile only if their age fits your range and your age fits theirs, so every match is someone who is open to you.'],
      ['Verified and serious', 'Every profile is checked with an ID and photo, and only profiles with an active plan are shown, so you meet families who are actively searching.'],
      ['Second marriages welcome', 'Divorced and widowed members state their status openly. See our second marriage page.'],
    ],
    faq: [['Is there a Muslim matrimony site for people over 30?', 'ENikah is open to all ages from 18 (brides) and 21 (grooms). With two-way age matching, people over 30 see only profiles that are looking for their age.']],
  }, {
    short: '30 வயதுக்கு மேல்',
    title: '30 வயதுக்கு மேற்பட்டோருக்கான முஸ்லிம் மேட்ரிமோனி | ENikah',
    desc: '30 வயதுக்கு மேற்பட்ட மணமகள், மணமகன்களுக்கான முஸ்லிம் மேட்ரிமோனி. துணையின் வயது வரம்பை நீங்களே தேர்வு செய்யுங்கள்; அவர்களின் விருப்பத்துக்கும் நீங்கள் பொருந்தும் சுயவிவரங்கள் மட்டும். முதல் 3 மாதங்கள் இலவசம்.',
    h1: '30 வயதுக்கு மேற்பட்டோருக்கான முஸ்லிம் மேட்ரிமோனி',
    lede: 'படிப்பு, வேலை, குடும்பப் பொறுப்புகளால் பலர் 30-க்குப் பின் திருமணம் செய்கிறார்கள். ENikah-வில் உங்கள் வயதுக்கு ஏற்ற ஒருவரைத் தேடுபவர்களையே சந்திப்பீர்கள்.',
    body: [
      ['இரு தரப்பு வயதுப் பொருத்தம்', 'விரும்பும் துணையின் வயது வரம்பைத் தேர்வு செய்யுங்கள். அவர்களின் வயது உங்கள் வரம்பிலும், உங்கள் வயது அவர்களின் வரம்பிலும் இருந்தால் மட்டுமே காட்டப்படும்; ஒவ்வொரு வரனும் உங்களை ஏற்கத் தயாரானவர்.'],
      ['சரிபார்க்கப்பட்ட, தீவிரமான குடும்பங்கள்', 'ஒவ்வொரு சுயவிவரமும் அடையாள ஆவணம், புகைப்படத்துடன் சரிபார்க்கப்படுகிறது; செயலில் உள்ள திட்டம் கொண்டவை மட்டுமே காட்டப்படும்.'],
      ['மறுமணம் வரவேற்கப்படுகிறது', 'விவாகரத்து ஆனவர்களும் துணையை இழந்தவர்களும் தங்கள் நிலையை வெளிப்படையாகக் குறிப்பிடுகிறார்கள். எங்கள் மறுமணப் பக்கத்தைப் பாருங்கள்.'],
    ],
    faq: [['30 வயதுக்கு மேற்பட்டோருக்கு முஸ்லிம் மேட்ரிமோனி உள்ளதா?', 'ENikah-வில் மணமகள் 18, மணமகன் 21 வயதிலிருந்து எந்த வயதினரும் பதிவு செய்யலாம். இரு தரப்பு வயதுப் பொருத்தத்தால், 30-க்கு மேற்பட்டோர் தங்கள் வயதைத் தேடும் சுயவிவரங்களை மட்டுமே காண்பார்கள்.']],
  }),

  simple('/muslim-matrimony-above-40', {
    short: 'Matrimony above 40',
    title: 'Muslim Matrimony Above 40: Remarriage & Late Marriage | ENikah',
    desc: 'Muslim matrimony for brides and grooms aged 40 and above, including divorced and widowed. Verified profiles, two-way age matching, privacy until both accept. First 3 months free.',
    h1: 'Muslim matrimony for 40 and above',
    lede: 'Companionship and a halal family life matter at every age. ENikah helps people over 40, including the divorced and widowed, find a verified match with dignity.',
    body: [
      ['Matches who want your age', 'Two-way age matching means you see only people whose preferred age range includes yours.'],
      ['Children from a previous marriage', 'Mention it early in your conversation so both families can plan honestly. Your marital status is shown on your card.'],
      ['Family support', 'Adult children or siblings can help register and manage the profile, with your consent.'],
    ],
    faq: [['Can people over 40 find a match on a Muslim matrimony site?', 'Yes. On ENikah you set a partner age range and see only profiles that are also looking for your age. Divorced and widowed members are welcome.']],
  }, {
    short: '40 வயதுக்கு மேல்',
    title: '40 வயதுக்கு மேற்பட்டோருக்கான முஸ்லிம் மேட்ரிமோனி: மறுமணம் | ENikah',
    desc: 'விவாகரத்து ஆனவர்கள், துணையை இழந்தவர்கள் உட்பட 40 வயதுக்கு மேற்பட்ட மணமகள், மணமகன்களுக்கான முஸ்லிம் மேட்ரிமோனி. சரிபார்க்கப்பட்ட சுயவிவரங்கள், இரு தரப்பு வயதுப் பொருத்தம். முதல் 3 மாதங்கள் இலவசம்.',
    h1: '40 வயதுக்கு மேற்பட்டோருக்கான முஸ்லிம் மேட்ரிமோனி',
    lede: 'எந்த வயதிலும் துணையும் ஹலாலான குடும்ப வாழ்வும் முக்கியம். விவாகரத்து ஆனவர்கள், துணையை இழந்தவர்கள் உட்பட 40 வயதுக்கு மேற்பட்டோர் கண்ணியத்துடன் சரிபார்க்கப்பட்ட வரனைக் கண்டறிய ENikah உதவுகிறது.',
    body: [
      ['உங்கள் வயதை விரும்பும் வரன்கள்', 'இரு தரப்பு வயதுப் பொருத்தத்தால், உங்கள் வயதைத் தங்கள் வரம்பில் கொண்டவர்களை மட்டுமே காண்பீர்கள்.'],
      ['முந்தைய திருமணத்தின் குழந்தைகள்', 'இரு குடும்பங்களும் நேர்மையாகத் திட்டமிட உரையாடலின் தொடக்கத்திலேயே குறிப்பிடுங்கள். உங்கள் திருமண நிலை அட்டையில் தெரியும்.'],
      ['குடும்ப உதவி', 'உங்கள் சம்மதத்துடன் வளர்ந்த பிள்ளைகளோ உடன்பிறந்தோரோ பதிவு செய்து நிர்வகிக்க உதவலாம்.'],
    ],
    faq: [['40 வயதுக்கு மேற்பட்டோர் முஸ்லிம் மேட்ரிமோனியில் வரன் கண்டறிய முடியுமா?', 'ஆம். ENikah-வில் துணையின் வயது வரம்பைத் தேர்வு செய்தால், உங்கள் வயதையும் தேடும் சுயவிவரங்கள் மட்டுமே காட்டப்படும். விவாகரத்து ஆனவர்களும் துணையை இழந்தவர்களும் வரவேற்கப்படுகிறார்கள்.']],
  }),
];

// ---------- free biodata maker ----------
const BIO_FIELDS = [
  ['name', 'Full name', 'முழுப் பெயர்'], ['dob', 'Date of birth / age', 'பிறந்த தேதி / வயது'], ['height', 'Height', 'உயரம்'],
  ['native', 'Native place', 'சொந்த ஊர்'], ['city', 'Current city', 'தற்போதைய ஊர்'], ['edu', 'Education', 'கல்வி'], ['job', 'Profession', 'தொழில்'],
  ['deen', 'Deen (salah, Qur\'an, Alim/Hafiz)', 'மார்க்கம் (தொழுகை, குர்ஆன், ஆலிம்/ஹாஃபிழ்)'], ['father', 'Father (name, occupation)', 'தந்தை (பெயர், தொழில்)'],
  ['mother', 'Mother (name, occupation)', 'தாய் (பெயர், தொழில்)'], ['siblings', 'Brothers & sisters', 'உடன்பிறந்தோர்'], ['expect', 'Partner expectations', 'துணை எதிர்பார்ப்பு'],
  ['contact', 'Contact (parent / wali)', 'தொடர்பு (பெற்றோர் / வலீ)'],
];
function biodataTool() {
  const make = lang => {
    const L = lang === 'ta', T = (e, t) => L ? t : e;
    const fields = BIO_FIELDS.map(([k, e, t]) => `<label>${esc(T(e, t))}${['expect', 'siblings', 'deen'].includes(k) ? `<textarea name="${k}" rows="2" maxlength="300"></textarea>` : `<input name="${k}" maxlength="80">`}</label>`).join('');
    return `<form id="bio" class="fl box noprint" onsubmit="return false">
  <label>${T('Biodata for', 'யாருக்கான பயோடேட்டா')}<select name="side"><option value="${T('Bride', 'மணமகள்')}">${T('Bride', 'மணமகள்')}</option><option value="${T('Groom', 'மணமகன்')}">${T('Groom', 'மணமகன்')}</option></select></label>
  ${fields}
  <label>${T('Photo (optional, stays on your phone)', 'புகைப்படம் (விருப்பம்; உங்கள் கைபேசியிலேயே இருக்கும்)')}<input type="file" name="photo" accept="image/*"></label>
  <div class="acts"><button type="button" id="bioPrint" class="gold">${T('Print / Save as PDF', 'அச்சிடு / PDF ஆகச் சேமி')}</button><button type="button" id="bioWa" class="alt">${T('Copy as text for WhatsApp', 'WhatsApp-க்கு உரையாக நகலெடு')}</button></div>
  <p class="note">${T('Nothing you type is uploaded or saved by ENikah.', 'நீங்கள் தட்டச்சு செய்வது எதுவும் ENikah-வால் பதிவேற்றப்படவோ சேமிக்கப்படவோ இல்லை.')}</p></form>
<div id="bioOut" class="bioout"><div class="biohead"><b>بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ</b><h2 id="bioTitle">${T('Marriage Biodata', 'திருமண பயோடேட்டா')}</h2></div><img id="bioImg" alt="" hidden><table id="bioTbl"></table><p class="note biofoot">${T('Made free with ENikah biodata maker', 'ENikah இலவச பயோடேட்டா கருவியால் உருவாக்கப்பட்டது')} · enikah.vasulbook.com</p></div>
<style>.bioout{background:#fff;color:#1d2421;border:2px solid #c9a24a;border-radius:16px;padding:22px;margin:16px 0;max-width:640px}.bioout .biohead{text-align:center;border-bottom:1px solid #e3dccd;margin-bottom:10px}.bioout .biohead b{font-size:20px;color:#0b4d3c}.bioout h2{color:#0b4d3c;margin:6px 0 10px}.bioout td,.bioout th{color:#1d2421;border-color:#eee}.bioout th{width:38%;font-size:14px}.bioout img{float:right;width:120px;height:150px;object-fit:cover;border-radius:10px;margin:0 0 10px 12px}.bioout .biofoot{clear:both;color:#5d6762}
@media print{header.top,footer,.noprint,.crumb,h1,.lede,.acts,.faq,.glinks,main>h2,main>p:not(.biofoot){display:none!important}.bioout{border:0;margin:0;max-width:none}body{background:#fff}}</style>
<script>{const f=document.getElementById('bio'),tb=document.getElementById('bioTbl'),im=document.getElementById('bioImg'),ti=document.getElementById('bioTitle');
const labels=${JSON.stringify(Object.fromEntries(BIO_FIELDS.map(([k, e, t]) => [k, L ? t : e]))).replace(/</g, '\\u003c')};const base=ti.textContent;
const e=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function draw(){ti.textContent=base+' · '+f.elements.side.value;tb.innerHTML=Object.keys(labels).filter(k=>f.elements[k].value.trim()).map(k=>'<tr><th>'+e(labels[k])+'</th><td>'+e(f.elements[k].value.trim()).replace(/\\n/g,'<br>')+'</td></tr>').join('');}
f.addEventListener('input',draw);f.elements.photo.addEventListener('change',()=>{const x=f.elements.photo.files[0];if(!x){im.hidden=true;return;}const r=new FileReader();r.onload=()=>{im.src=r.result;im.hidden=false;};r.readAsDataURL(x);});
document.getElementById('bioPrint').onclick=()=>{draw();window.print();};
document.getElementById('bioWa').onclick=async()=>{draw();const t=ti.textContent+'\\n'+Object.keys(labels).filter(k=>f.elements[k].value.trim()).map(k=>labels[k]+': '+f.elements[k].value.trim()).join('\\n');try{await navigator.clipboard.writeText(t);document.getElementById('bioWa').textContent='✓';}catch{location.href='https://wa.me/?text='+encodeURIComponent(t);}};draw();}</script>`;
  };
  return { path: '/muslim-marriage-biodata-maker', parent: null, kind: 'tool', updated: GEN_UPDATED, featured: true,
    en: { short: 'Free biodata maker', title: 'Free Muslim Marriage Biodata Maker: Print or Save as PDF | ENikah',
      desc: 'Make a Muslim marriage biodata in two minutes: personal details, deen, education, family and partner expectations. Free, works in your browser, nothing uploaded. Print, save as PDF or share on WhatsApp.',
      h1: 'Free Muslim marriage biodata maker', lede: 'Fill in what you want to share, then print it, save it as a PDF or copy it for WhatsApp. Nothing is uploaded or stored.',
      body: [{ h: '', html: make('en') }, ['Want families to find you too?', 'A biodata reaches families you already know. Register free on ENikah to reach verified families you do not know yet, with your name, number and photo hidden until both sides accept.']],
      faq: [['Is this biodata maker free?', 'Yes. It is free, needs no sign-up, and nothing you type is uploaded.'], ['How do I save my biodata as a PDF?', 'Tap "Print / Save as PDF" and choose "Save as PDF" as the printer.']] },
    ta: { short: 'இலவச பயோடேட்டா கருவி', title: 'இலவச முஸ்லிம் திருமண பயோடேட்டா தயாரிப்பு: அச்சிடு அல்லது PDF | ENikah',
      desc: 'இரண்டு நிமிடங்களில் முஸ்லிம் திருமண பயோடேட்டா: தனிப்பட்ட விவரம், மார்க்கம், கல்வி, குடும்பம், துணை எதிர்பார்ப்பு. இலவசம், உலாவியிலேயே இயங்கும், எதுவும் பதிவேற்றப்படாது. அச்சிடலாம், PDF, WhatsApp.',
      h1: 'இலவச முஸ்லிம் திருமண பயோடேட்டா கருவி', lede: 'பகிர விரும்புவதை நிரப்பி அச்சிடுங்கள், PDF ஆகச் சேமியுங்கள் அல்லது WhatsApp-க்கு நகலெடுங்கள். எதுவும் பதிவேற்றப்படவோ சேமிக்கப்படவோ இல்லை.',
      body: [{ h: '', html: make('ta') }, ['குடும்பங்களும் உங்களைக் கண்டறிய வேண்டுமா?', 'பயோடேட்டா தெரிந்த குடும்பங்களை மட்டுமே சென்றடையும். இன்னும் தெரியாத சரிபார்க்கப்பட்ட குடும்பங்களைச் சென்றடைய ENikah-வில் இலவசமாகப் பதிவு செய்யுங்கள்; இரு தரப்பும் ஏற்கும் வரை பெயர், எண், புகைப்படம் மறைவாக இருக்கும்.']],
      faq: [['இந்த பயோடேட்டா கருவி இலவசமா?', 'ஆம். இலவசம், பதிவு தேவையில்லை, நீங்கள் தட்டச்சு செய்வது எதுவும் பதிவேற்றப்படாது.'], ['பயோடேட்டாவை PDF ஆக எப்படிச் சேமிப்பது?', '"அச்சிடு / PDF ஆகச் சேமி" என்பதைத் தட்டி, அச்சுப்பொறியாக "Save as PDF" தேர்வு செய்யுங்கள்.']] } };
}

export function guidePages() {
  return [guidesHub(), ...GUIDES, ...ANSWERS, biodataTool()];
}
