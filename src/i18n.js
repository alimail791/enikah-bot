// English / Tamil. Text is written in English in the code; t() returns the Tamil version when the page is in Tamil.
// {name} placeholders are filled after translation. Messages built with numbers or codes are matched by PATTERNS.
export const LANGS = ['en', 'ta'];

// Labels for stored values (English keys).
const EN = {
  'status:unverified': 'Not verified', 'status:pending': 'Being checked', 'status:verified': 'Verified', 'status:blocked': 'Blocked', 'status:deleted': 'Deleted',
  'interest:sent': 'Interest sent', 'interest:accepted': 'Accepted', 'interest:declined': 'Declined',
};

const TA = {
  // values
  'status:unverified': 'சரிபார்க்கப்படவில்லை', 'status:pending': 'பரிசீலனையில்', 'status:verified': 'சரிபார்க்கப்பட்டது', 'status:blocked': 'தடுக்கப்பட்டது', 'status:deleted': 'நீக்கப்பட்டது',
  'interest:sent': 'விருப்பம் அனுப்பப்பட்டது', 'interest:accepted': 'ஏற்கப்பட்டது', 'interest:declined': 'மறுக்கப்பட்டது',
  'Sunni Hanafi': 'சுன்னி ஹனஃபி', 'Sunni Shafi': 'சுன்னி ஷாஃபிஈ', 'Sunni (other)': 'சுன்னி (மற்றவை)', 'Shia': 'ஷியா', 'Other': 'மற்றவை',
  'Never married': 'திருமணம் ஆகாதவர்', 'Divorced': 'விவாகரத்து ஆனவர்', 'Widowed': 'துணையை இழந்தவர்',
  'Bride': 'மணமகள்', 'Groom': 'மணமகன்',

  // navigation & common
  'Log in': 'உள்நுழை', 'Log out': 'வெளியேறு', 'Register free': 'இலவசமாகப் பதிவு செய்', 'Register': 'பதிவு', 'Admin': 'நிர்வாகம்', 'Account': 'கணக்கு',
  'Candidates': 'வரன்கள்', 'Interests': 'விருப்பங்கள்', 'My profile': 'என் சுயவிவரம்', 'Matches': 'வரன்கள்',
  'Privacy': 'தனியுரிமை', 'Terms': 'விதிமுறைகள்', 'Open': 'திற', 'Save': 'சேமி', 'Edit': 'திருத்து', 'Find': 'தேடு', 'Status': 'நிலை', 'From': 'இருந்து', 'To': 'க்கு',
  'ENikah · Verified profiles only · Contacts shared only when both sides accept': 'ENikah · சரிபார்க்கப்பட்ட சுயவிவரங்கள் மட்டும் · இரு தரப்பும் ஏற்ற பின்பே தொடர்பு விவரங்கள் பகிரப்படும்',
  'ENikah — verified Muslim matrimony for families. Free registration, first month free.': 'ENikah — குடும்பங்களுக்கான சரிபார்க்கப்பட்ட முஸ்லிம் திருமண சேவை. இலவசப் பதிவு, முதல் மாதம் இலவசம்.',
  'Active': 'செயலில்', 'Expired': 'காலாவதி', 'Verified': 'சரிபார்க்கப்பட்டது', 'Via verified broker': 'சரிபார்க்கப்பட்ட தரகர் மூலம்',
  'any': 'எதுவும்', 'any maslak': 'எந்த மஸ்லக்கும்', '{maslak} only': '{maslak} மட்டும்',
  'Age {a} · {m} · {city} first · their choice fits you too': 'வயது {a} · {m} · முதலில் {city} · அவர்களின் விருப்பத்துக்கும் நீங்கள் பொருந்துகிறீர்கள்',
  'Photo shown after both sides accept': 'இரு தரப்பும் ஏற்ற பின் புகைப்படம் காட்டப்படும்',

  // home
  'Verified Muslim matrimony': 'சரிபார்க்கப்பட்ட முஸ்லிம் திருமண சேவை',
  'Verified Muslim matrimony for families': 'குடும்பங்களுக்கான சரிபார்க்கப்பட்ட முஸ்லிம் திருமண சேவை',
  'Register free with your first month free. Every profile is checked with ID and photo. You see only active, verified profiles that fit your choice — and theirs. Contacts are shared only when both sides accept.':
    'இலவசமாகப் பதிவு செய்யுங்கள் — முதல் மாதம் இலவசம். ஒவ்வொரு சுயவிவரமும் அடையாள ஆவணம் மற்றும் புகைப்படத்துடன் சரிபார்க்கப்படுகிறது. உங்கள் விருப்பத்துக்கும் அவர்களின் விருப்பத்துக்கும் பொருந்தும், செயலில் உள்ள சரிபார்க்கப்பட்ட வரன்களை மட்டுமே காண்பீர்கள். இரு தரப்பும் ஏற்ற பின்பே தொடர்பு விவரங்கள் பகிரப்படும்.',
  'Go to my profile': 'என் சுயவிவரத்துக்குச் செல்', 'Arch with crescent': 'பிறையுடன் கூடிய வளைவு', 'How it works': 'எப்படிச் செயல்படுகிறது',
  '<b>Register</b> for yourself or a family member — free, first month free.': 'உங்களுக்காகவோ குடும்ப உறுப்பினருக்காகவோ <b>பதிவு செய்யுங்கள்</b> — இலவசம், முதல் மாதம் இலவசம்.',
  '<b>Get verified:</b> upload an ID and a photo. Our admin checks them; the ID is deleted after checking.': '<b>சரிபார்ப்பு:</b> அடையாள ஆவணம் மற்றும் புகைப்படத்தைப் பதிவேற்றுங்கள். எங்கள் நிர்வாகி சரிபார்ப்பார்; சரிபார்த்த பின் அடையாள ஆவணம் நீக்கப்படும்.',
  '<b>Receive {n} matching profiles a month</b> — matched both ways on age and maslak, same city first.': '<b>மாதம் {n} பொருத்தமான வரன்கள்</b> — வயது மற்றும் மஸ்லக் இரு தரப்புக்கும் பொருந்தும்; முதலில் அதே ஊர்.',
  '<b>Send interest.</b> When both sides accept, contact details are shared. Please involve family / wali.': '<b>விருப்பம் அனுப்புங்கள்.</b> இரு தரப்பும் ஏற்றதும் தொடர்பு விவரங்கள் பகிரப்படும். குடும்பத்தினர் / வலீயை உடன் வைத்துப் பேசுங்கள்.',
  'Simple pricing': 'எளிய கட்டணம்', 'Free': 'இலவசம்', 'Registration + first month': 'பதிவு + முதல் மாதம்',
  'per 30 days for brides and grooms': 'மணமகள் / மணமகனுக்கு 30 நாட்களுக்கு',
  'per 30 days for marriage brokers, up to {n} candidates': 'திருமணத் தரகர்களுக்கு 30 நாட்களுக்கு, அதிகபட்சம் {n} வரன்கள்',
  'Profiles that are not renewed are hidden immediately and come back as soon as the plan is renewed.': 'புதுப்பிக்கப்படாத சுயவிவரங்கள் உடனே மறைக்கப்படும்; திட்டம் புதுப்பிக்கப்பட்டதும் மீண்டும் தெரியும்.',

  // privacy & terms
  'We collect your mobile number, email, and the profile details you enter. ID proof is used only to verify you and is deleted after the admin decision; we keep only a "verified" mark and your profile photo.':
    'உங்கள் மொபைல் எண், மின்னஞ்சல், நீங்கள் உள்ளிடும் சுயவிவர விவரங்களைச் சேகரிக்கிறோம். அடையாள ஆவணம் சரிபார்ப்புக்கு மட்டுமே; நிர்வாகியின் முடிவுக்குப் பின் நீக்கப்படும். "சரிபார்க்கப்பட்டது" என்ற குறியும் சுயவிவரப் புகைப்படமும் மட்டுமே வைக்கப்படும்.',
  'Other members see your profile without your name, phone or photo. These are shared only with a member whose interest you accept (or who accepts yours).':
    'மற்ற உறுப்பினர்கள் உங்கள் பெயர், தொலைபேசி எண், புகைப்படம் இல்லாமலே உங்கள் சுயவிவரத்தைப் பார்ப்பார்கள். நீங்கள் ஏற்ற (அல்லது உங்களை ஏற்ற) உறுப்பினருடன் மட்டுமே இவை பகிரப்படும்.',
  'You can delete your account and all your data at any time from Account → Delete account. Payments are made by UPI or through Razorpay; we do not store card or bank details.':
    'கணக்கு → கணக்கை நீக்கு என்பதில் எப்போது வேண்டுமானாலும் உங்கள் கணக்கையும் எல்லா தரவையும் நீக்கலாம். கட்டணங்கள் UPI அல்லது Razorpay மூலம் செலுத்தப்படுகின்றன; கார்டு அல்லது வங்கி விவரங்களை நாங்கள் சேமிப்பதில்லை.',
  'Contact: {email}': 'தொடர்புக்கு: {email}',
  "ENikah is for adults seeking marriage only (brides 18+, grooms 21+). Profiles must be genuine and entered with the person's consent. Fake, misleading or abusive profiles are blocked without refund.":
    'ENikah திருமணத்தை நாடும் பெரியவர்களுக்கு மட்டுமே (மணமகள் 18+, மணமகன் 21+). சுயவிவரங்கள் உண்மையானவையாகவும் சம்பந்தப்பட்டவரின் ஒப்புதலுடனும் இருக்க வேண்டும். போலியான, தவறான அல்லது தவறாகப் பயன்படுத்தும் சுயவிவரங்கள் பணம் திருப்பித் தரப்படாமல் தடுக்கப்படும்.',
  'Plans run for 30 days and are renewed manually. Profiles without an active plan are hidden. Fees are non-refundable once matches have been shown.':
    'திட்டங்கள் 30 நாட்களுக்கு; நீங்களே புதுப்பிக்க வேண்டும். செயலில் திட்டம் இல்லாத சுயவிவரங்கள் மறைக்கப்படும். வரன்கள் காட்டப்பட்ட பின் கட்டணம் திருப்பித் தரப்படாது.',
  "ENikah verifies identity documents but does not guarantee anyone's statements. Families should make their own enquiries before any commitment.":
    'ENikah அடையாள ஆவணங்களைச் சரிபார்க்கிறது; ஆனால் யாருடைய கூற்றுகளுக்கும் உத்தரவாதம் அளிப்பதில்லை. எந்த முடிவுக்கும் முன் குடும்பத்தினர் தாங்களே விசாரித்துக்கொள்ள வேண்டும்.',

  // accounts
  "First month free. Use your own number or a family member's.": 'முதல் மாதம் இலவசம். உங்கள் எண் அல்லது குடும்ப உறுப்பினரின் எண்ணைப் பயன்படுத்தலாம்.',
  'Mobile number': 'மொபைல் எண்', '10-digit mobile': '10 இலக்க மொபைல் எண்', 'Password': 'கடவுச்சொல்', 'At least 6 characters': 'குறைந்தது 6 எழுத்துகள்',
  'Email': 'மின்னஞ்சல்', 'Optional — for alerts and password reset': 'விருப்பம் — அறிவிப்புகள் மற்றும் கடவுச்சொல் மீட்புக்கு',
  'I am registering as': 'நான் பதிவு செய்வது', 'Bride / groom (myself or family)': 'மணமகள் / மணமகன் (நான் அல்லது குடும்பத்தினர்)', 'Marriage broker': 'திருமணத் தரகர்',
  'Create account': 'கணக்கை உருவாக்கு', 'Already registered?': 'ஏற்கனவே பதிவு செய்துள்ளீர்களா?', 'Forgot password?': 'கடவுச்சொல் மறந்துவிட்டதா?', 'New here?': 'புதியவரா?',
  'Reset password': 'கடவுச்சொல்லை மீட்டமை', 'Send reset link': 'மீட்பு இணைப்பை அனுப்பு',
  'The link goes to the email on your account. No email on your account? Contact {email}.': 'இணைப்பு உங்கள் கணக்கின் மின்னஞ்சலுக்கு அனுப்பப்படும். கணக்கில் மின்னஞ்சல் இல்லையா? {email} ஐத் தொடர்பு கொள்ளவும்.',
  'Link expired': 'இணைப்பு காலாவதியானது', 'This link has expired': 'இந்த இணைப்பு காலாவதியாகிவிட்டது', 'Request a new one': 'புதிய இணைப்பைக் கேளுங்கள்',
  'New password': 'புதிய கடவுச்சொல்', 'Choose a new password': 'புதிய கடவுச்சொல்லைத் தேர்ந்தெடுங்கள்', 'Save password': 'கடவுச்சொல்லைச் சேமி',
  'Contact': 'தொடர்பு', 'Mobile': 'மொபைல்', 'For alerts and password reset': 'அறிவிப்புகள் மற்றும் கடவுச்சொல் மீட்புக்கு', 'Leave empty to keep the current one': 'தற்போதையதை வைத்திருக்கக் காலியாக விடவும்',
  'Delete account': 'கணக்கை நீக்கு', 'Delete everything': 'அனைத்தையும் நீக்கு', 'Type DELETE to confirm': 'உறுதிப்படுத்த DELETE என்று தட்டச்சு செய்யவும்',
  'Removes your account, profile, interests and documents permanently.': 'உங்கள் கணக்கு, சுயவிவரம், விருப்பங்கள், ஆவணங்கள் நிரந்தரமாக நீக்கப்படும்.',
  'Removes your account, all your candidates, interests and documents permanently.': 'உங்கள் கணக்கு, உங்கள் வரன்கள் அனைத்தும், விருப்பங்கள், ஆவணங்கள் நிரந்தரமாக நீக்கப்படும்.',

  // profile form
  'Create profile': 'சுயவிவரத்தை உருவாக்கு', 'Create the profile': 'சுயவிவரத்தை உருவாக்குங்கள்', 'For yourself or a family member. Free, with the first month free.': 'உங்களுக்காகவோ குடும்ப உறுப்பினருக்காகவோ. இலவசம், முதல் மாதம் இலவசம்.',
  'Are you a marriage broker?': 'நீங்கள் திருமணத் தரகரா?', 'Set up a broker account instead': 'அதற்குப் பதிலாகத் தரகர் கணக்கைத் தொடங்குங்கள்',
  'Full name': 'முழுப் பெயர்', 'Shown only after both sides accept an interest': 'இரு தரப்பும் விருப்பத்தை ஏற்ற பின்பே காட்டப்படும்', 'Registering for': 'யாருக்காக', 'Choose…': 'தேர்ந்தெடுக்கவும்…',
  'Age': 'வயது', 'City / town': 'ஊர் / நகரம்', 'Maslak': 'மஸ்லக்', 'Marital status': 'திருமண நிலை', 'Education': 'கல்வி', 'Profession': 'தொழில்',
  'e.g. B.Sc, B.E, Alima': 'உதா. B.Sc, B.E, ஆலிமா', 'e.g. Teacher, Business': 'உதா. ஆசிரியர், வியாபாரம்', 'Partner preference': 'வாழ்க்கைத் துணை விருப்பம்',
  'Partner age from': 'துணையின் வயது முதல்', 'to': 'வரை', 'Partner maslak': 'துணையின் மஸ்லக்', 'Any maslak': 'எந்த மஸ்லக்கும்', 'Same as mine': 'என்னுடையதே',
  'Matches are two-way: you see only profiles that fit your choice and whose choice fits you.': 'பொருத்தம் இரு வழி: உங்கள் விருப்பத்துக்குப் பொருந்தும், அவர்களின் விருப்பத்துக்கு நீங்கள் பொருந்தும் வரன்கள் மட்டுமே காட்டப்படும்.',
  'Save changes': 'மாற்றங்களைச் சேமி', 'Edit profile': 'சுயவிவரத்தைத் திருத்து', 'Edit {code}': '{code} திருத்தம்', "{side} — this can't be changed.": '{side} — இதை மாற்ற முடியாது.',

  // dashboard
  'Salam, {name}': 'ஸலாம், {name}', 'Plan till {date}': '{date} வரை திட்டம்', 'Hidden since {date}': '{date} முதல் மறைக்கப்பட்டுள்ளது',
  'Verification': 'சரிபார்ப்பு', 'Profiles this month': 'இந்த மாத வரன்கள்', 'Upload ID & photo': 'அடையாள ஆவணம் & புகைப்படம் பதிவேற்று', 'Renew {price}': '{price} செலுத்திப் புதுப்பி',
  'Your matches': 'உங்கள் வரன்கள்', 'See my matches': 'என் வரன்களைப் பார்', '({n} new)': '({n} புதியவை)', 'Plan': 'திட்டம்',
  '{price} per 30 days. Renewing adds 30 days to your current end date, so you lose nothing by paying early.': '30 நாட்களுக்கு {price}. புதுப்பித்தால் தற்போதைய முடிவுத் தேதியுடன் 30 நாட்கள் சேர்க்கப்படும் — முன்கூட்டியே செலுத்தினாலும் நாட்கள் வீணாகாது.',
  'Updates': 'அறிவிப்புகள்',

  // verification
  'Verify': 'சரிபார்', 'Verify your broker account': 'உங்கள் தரகர் கணக்கைச் சரிபாருங்கள்', 'Verify {code}': '{code} சரிபார்ப்பு',
  'Only verified members can see profiles and be seen. The ID image is deleted after the admin checks it; we keep only a "verified" mark.': 'சரிபார்க்கப்பட்ட உறுப்பினர்கள் மட்டுமே வரன்களைப் பார்க்கவும் பிறருக்குத் தெரியவும் முடியும். நிர்வாகி சரிபார்த்த பின் அடையாள ஆவணம் நீக்கப்படும்; "சரிபார்க்கப்பட்டது" என்ற குறி மட்டும் வைக்கப்படும்.',
  'Only verified members can see profiles and be seen. The ID image is deleted after the admin checks it; we keep only a "verified" mark and the photo (shown only to people whose interest is accepted).': 'சரிபார்க்கப்பட்ட உறுப்பினர்கள் மட்டுமே வரன்களைப் பார்க்கவும் பிறருக்குத் தெரியவும் முடியும். நிர்வாகி சரிபார்த்த பின் அடையாள ஆவணம் நீக்கப்படும்; "சரிபார்க்கப்பட்டது" என்ற குறியும் புகைப்படமும் மட்டும் வைக்கப்படும் (விருப்பம் ஏற்கப்பட்டவர்களுக்கு மட்டுமே புகைப்படம் தெரியும்).',
  'ID proof': 'அடையாள ஆவணம்', 'Aadhaar, passport, voter ID or licence — photo or PDF, max 6 MB. You may cover the ID number.': 'ஆதார், பாஸ்போர்ட், வாக்காளர் அட்டை அல்லது ஓட்டுநர் உரிமம் — புகைப்படம் அல்லது PDF, அதிகபட்சம் 6 MB. அடையாள எண்ணை மறைத்துக்கொள்ளலாம்.',
  'Recent photo of the bride / groom': 'மணமகள் / மணமகனின் சமீபத்திய புகைப்படம்', 'Submit for verification': 'சரிபார்ப்புக்கு அனுப்பு',

  // matches
  'Matches for {code}': '{code}-க்கான வரன்கள்', 'Upload documents': 'ஆவணங்களைப் பதிவேற்று', 'Renew now': 'இப்போதே புதுப்பி',
  'This month: <b>{used} of {max}</b> profiles (plan till {date}).': 'இந்த மாதம்: <b>{max}-இல் {used}</b> வரன்கள் (திட்டம் {date} வரை).',
  'Show my matches ({n} left this month)': 'என் வரன்களைக் காட்டு (இந்த மாதம் இன்னும் {n})', 'Show more matches ({n} left this month)': 'மேலும் வரன்களைக் காட்டு (இந்த மாதம் இன்னும் {n})',
  'Renew for {n} more': 'மேலும் {n} வரன்களுக்குப் புதுப்பி', "This month's profiles": 'இந்த மாத வரன்கள்', 'No profiles yet this month — tap the button above.': 'இந்த மாதம் இன்னும் வரன்கள் இல்லை — மேலே உள்ள பொத்தானைத் தட்டுங்கள்.',
  'Earlier matches': 'முந்தைய வரன்கள்', 'No longer available': 'இப்போது கிடைக்கவில்லை', 'Send interest': 'விருப்பம் அனுப்பு',
  'Report this profile': 'இந்த சுயவிவரம் பற்றிப் புகார் செய்', 'What is wrong?': 'என்ன பிரச்சனை?', 'Send report': 'புகார் அனுப்பு',

  // interests
  'Received': 'பெற்றவை', 'For {code}': '{code}-க்கு', 'Accept': 'ஏற்றுக்கொள்', 'Decline': 'மறு', 'No new interests.': 'புதிய விருப்பங்கள் இல்லை.',
  'Accepted — contact details': 'ஏற்கப்பட்டவை — தொடர்பு விவரங்கள்', 'Please involve family / wali in every conversation.': 'ஒவ்வொரு உரையாடலிலும் குடும்பத்தினர் / வலீயை உடன் வைத்துக்கொள்ளுங்கள்.',
  'With {code}': '{code} உடன்', 'Message on WhatsApp': 'WhatsApp-இல் செய்தி அனுப்பு', 'None yet.': 'இன்னும் இல்லை.', 'Sent': 'அனுப்பியவை',

  // broker
  'Broker account': 'தரகர் கணக்கு', 'Set up your broker account': 'உங்கள் தரகர் கணக்கைத் தொடங்குங்கள்',
  'Free for {days} days, then {price} per 30 days. Up to {n} candidates. Your candidates are shown only while your plan is active.': '{days} நாட்கள் இலவசம், பின் 30 நாட்களுக்கு {price}. அதிகபட்சம் {n} வரன்கள். உங்கள் திட்டம் செயலில் இருக்கும் வரை மட்டுமே உங்கள் வரன்கள் காட்டப்படும்.',
  'Your name or bureau name': 'உங்கள் பெயர் அல்லது மையத்தின் பெயர்', 'Area / town you work in': 'நீங்கள் பணிபுரியும் பகுதி / ஊர்', 'Create broker account': 'தரகர் கணக்கை உருவாக்கு',
  'Broker': 'தரகர்', 'Broker ID': 'தரகர் அடையாளம்', 'Candidates hidden since {date}': '{date} முதல் வரன்கள் மறைக்கப்பட்டுள்ளன', 'Verify my ID': 'என் அடையாளத்தைச் சரிபார்',
  'Add candidate': 'வரனைச் சேர்', 'Add a candidate': 'ஒரு வரனைச் சேருங்கள்', "Add only with the candidate's and family's consent.": 'வரன் மற்றும் குடும்பத்தின் ஒப்புதலுடன் மட்டுமே சேர்க்கவும்.',
  'Profile': 'சுயவிவரம்', 'Details': 'விவரங்கள்', 'No candidates yet.': 'இன்னும் வரன்கள் இல்லை.',

  // admin
  'Admin login': 'நிர்வாக உள்நுழைவு', 'Username': 'பயனர் பெயர்', 'Admin email or mobile number': 'நிர்வாக மின்னஞ்சல் அல்லது மொபைல் எண்', 'Wrong username or password.': 'பயனர் பெயர் அல்லது கடவுச்சொல் தவறு.',
  'Live & verified profiles': 'செயலில் உள்ள சரிபார்க்கப்பட்ட சுயவிவரங்கள்', 'Hidden (not renewed)': 'மறைக்கப்பட்டவை (புதுப்பிக்கப்படவில்லை)', 'Members · active brokers': 'உறுப்பினர்கள் · செயலில் உள்ள தரகர்கள்',
  'Interests · accepted': 'விருப்பங்கள் · ஏற்கப்பட்டவை', 'Revenue this month (total {total})': 'இந்த மாத வருவாய் (மொத்தம் {total})', 'Pending verification ({n})': 'சரிபார்ப்புக்குக் காத்திருப்பவை ({n})',
  'ID': 'அடையாள ஆவணம்', 'Photo': 'புகைப்படம்', 'No document': 'ஆவணம் இல்லை', 'Open PDF': 'PDF திற', 'Approve': 'அங்கீகரி', 'Reject': 'நிராகரி', 'Nothing pending.': 'காத்திருப்பவை எதுவும் இல்லை.',
  'Find a profile': 'சுயவிவரத்தைத் தேடு', 'Not found.': 'கிடைக்கவில்லை.', 'Block': 'தடு', 'Unblock': 'தடையை நீக்கு', 'Add 30 days (cash payment {price})': '30 நாட்கள் சேர் (ரொக்கக் கட்டணம் {price})',
  "Adding days to a candidate extends the broker's plan.": 'ஒரு வரனுக்கு நாட்கள் சேர்த்தால் தரகரின் திட்டம் நீட்டிக்கப்படும்.', 'Reports': 'புகார்கள்', 'Reason': 'காரணம்', 'No reports.': 'புகார்கள் இல்லை.',
  'Expiring in 7 days': '7 நாட்களில் முடிபவை', 'They get reminders 3 days before and on expiry.': '3 நாட்களுக்கு முன்பும் முடியும் நாளிலும் நினைவூட்டல் அனுப்பப்படும்.', 'Nothing expiring.': 'முடிபவை எதுவும் இல்லை.',

  // matching without maslak
  'Age {a} · {city} first · their choice fits you too': 'வயது {a} · முதலில் {city} · அவர்களின் விருப்பத்துக்கும் நீங்கள் பொருந்துகிறீர்கள்',
  '<b>Receive {n} matching profiles a month</b> — matched both ways on age, same city first.': '<b>மாதம் {n} பொருத்தமான வரன்கள்</b> — வயது இரு தரப்புக்கும் பொருந்தும்; முதலில் அதே ஊர்.',

  // email / phone verification & login
  'We send a code to check it. Used for alerts and password reset.': 'சரிபார்க்க ஒரு குறியீடு அனுப்புவோம். அறிவிப்புகள் மற்றும் கடவுச்சொல் மீட்புக்குப் பயன்படும்.',
  'Mobile number or email': 'மொபைல் எண் அல்லது மின்னஞ்சல்', 'New here? Register free': 'புதியவரா? இலவசமாகப் பதிவு செய்',
  'Wrong mobile number, email or password.': 'மொபைல் எண், மின்னஞ்சல் அல்லது கடவுச்சொல் தவறு.',
  'If that number or email is registered, a reset link has been sent to the email.': 'அந்த எண் அல்லது மின்னஞ்சல் பதிவாகியிருந்தால், மீட்பு இணைப்பு மின்னஞ்சலுக்கு அனுப்பப்பட்டுள்ளது.',
  'We sent a code to your new email.': 'உங்கள் புதிய மின்னஞ்சலுக்குக் குறியீடு அனுப்பியுள்ளோம்.',
  'Verify your email': 'உங்கள் மின்னஞ்சலைச் சரிபாருங்கள்', 'Verify your mobile number': 'உங்கள் மொபைல் எண்ணைச் சரிபாருங்கள்',
  'We sent a 6-digit code to {email}. Check your inbox (and Spam).': '{email} முகவரிக்கு 6 இலக்கக் குறியீடு அனுப்பியுள்ளோம். இன்பாக்ஸையும் (ஸ்பேமையும்) பாருங்கள்.',
  'We sent a 6-digit code to +{phone} on WhatsApp.': '+{phone} எண்ணுக்கு WhatsApp-இல் 6 இலக்கக் குறியீடு அனுப்பியுள்ளோம்.',
  'Code': 'குறியீடு', 'Send a new code': 'புதிய குறியீடு அனுப்பு', 'Wrong email?': 'மின்னஞ்சல் தவறா?', 'Change email and send code': 'மின்னஞ்சலை மாற்றிக் குறியீடு அனுப்பு',
  'Email verified. Thank you!': 'மின்னஞ்சல் சரிபார்க்கப்பட்டது. நன்றி!', 'A new code has been sent.': 'புதிய குறியீடு அனுப்பப்பட்டது.',
  'Mobile number verified. Thank you!': 'மொபைல் எண் சரிபார்க்கப்பட்டது. நன்றி!', 'Please wait a minute before asking for a new code.': 'புதிய குறியீடு கேட்கும் முன் ஒரு நிமிடம் காத்திருங்கள்.',
  'This email is already registered. Please log in.': 'இந்த மின்னஞ்சல் ஏற்கனவே பதிவு செய்யப்பட்டுள்ளது. உள்நுழையவும்.',
  'This code has expired. Please ask for a new code.': 'இந்தக் குறியீடு காலாவதியாகிவிட்டது. புதிய குறியீட்டைக் கேளுங்கள்.',
  'Too many wrong codes. Please ask for a new code.': 'பல முறை தவறான குறியீடு. புதிய குறியீட்டைக் கேளுங்கள்.',
  'Wrong code. Please check the email and try again.': 'குறியீடு தவறு. மின்னஞ்சலைச் சரிபார்த்து மீண்டும் முயலவும்.',
  'Could not send the WhatsApp code. Please try again later.': 'WhatsApp குறியீட்டை அனுப்ப முடியவில்லை. பிறகு முயலவும்.',
  'Wrong code. Please try again.': 'குறியீடு தவறு. மீண்டும் முயலவும்.',

  // paying
  'Renew plan': 'திட்டத்தைப் புதுப்பி', 'Renew for 30 days — {price}': '30 நாட்களுக்குப் புதுப்பி — {price}',
  'Renewing adds 30 days to your current end date, so you lose nothing by paying early.': 'புதுப்பித்தால் தற்போதைய முடிவுத் தேதியுடன் 30 நாட்கள் சேர்க்கப்படும் — முன்கூட்டியே செலுத்தினாலும் நாட்கள் வீணாகாது.',
  'We received your payment details (UTR {utr}). The admin will confirm it soon.': 'உங்கள் கட்டண விவரங்கள் பெறப்பட்டன (UTR {utr}). நிர்வாகி விரைவில் உறுதிப்படுத்துவார்.',
  'Pay by UPI': 'UPI மூலம் செலுத்துங்கள்',
  'Scan this QR with GPay, PhonePe, Paytm or any UPI app, or tap the button on your phone. Amount: {price}.': 'GPay, PhonePe, Paytm அல்லது எந்த UPI செயலியிலும் இந்த QR-ஐ ஸ்கேன் செய்யுங்கள், அல்லது உங்கள் மொபைலில் கீழே உள்ள பொத்தானைத் தட்டுங்கள். தொகை: {price}.',
  'UPI ID': 'UPI ID', 'Open UPI app': 'UPI செயலியைத் திற', 'After paying, enter the UPI transaction ID (UTR)': 'செலுத்திய பின், UPI பரிவர்த்தனை எண்ணை (UTR) உள்ளிடுங்கள்',
  '12-digit number shown in your UPI app after payment': 'செலுத்திய பின் உங்கள் UPI செயலியில் காட்டப்படும் 12 இலக்க எண்', 'Submit payment details': 'கட்டண விவரங்களை அனுப்பு',
  'Or pay online with Razorpay': 'அல்லது Razorpay மூலம் ஆன்லைனில் செலுத்துங்கள்', 'Pay online with Razorpay': 'Razorpay மூலம் ஆன்லைனில் செலுத்துங்கள்',
  'Card, net banking, wallets or UPI. Your plan is extended automatically.': 'கார்டு, நெட் பேங்கிங், வாலட் அல்லது UPI. உங்கள் திட்டம் தானாக நீட்டிக்கப்படும்.',
  'Pay {price} with Razorpay': 'Razorpay மூலம் {price} செலுத்து',
  'More options': 'மேலும் வாய்ப்புகள்', '3 months for {price}': '3 மாதங்களுக்கு {price}', 'or {price} for 3 months': 'அல்லது 3 மாதங்களுக்கு {price}',
  'Featured profile: shown first in matches for 30 days, {price}': 'சிறப்புச் சுயவிவரம்: 30 நாட்களுக்கு வரன்களில் முதலில் காட்டப்படும், {price}',
  'Thank you. The admin will confirm your UPI payment soon and your plan will be extended.': 'நன்றி. நிர்வாகி விரைவில் உங்கள் UPI கட்டணத்தை உறுதிப்படுத்துவார்; உங்கள் திட்டம் நீட்டிக்கப்படும்.',
  'Please enter the UPI transaction ID (UTR) shown in your UPI app after paying.': 'செலுத்திய பின் UPI செயலியில் காட்டப்படும் பரிவர்த்தனை எண்ணை (UTR) உள்ளிடுங்கள்.',
  'This transaction ID was already submitted.': 'இந்தப் பரிவர்த்தனை எண் ஏற்கனவே அனுப்பப்பட்டுள்ளது.',

  // admin additions
  'Pending': 'காத்திருப்பவை', 'Follow up': 'தொடர் நடவடிக்கை', 'Traffic': 'வருகை', 'Registration QR': 'பதிவு QR குறியீடு',
  'Accounts registered': 'பதிவு செய்த கணக்குகள்', 'Need follow-up': 'தொடர வேண்டியவர்கள்',
  'Only members who uploaded an ID and photo appear here. Members who registered but did not upload are under Follow up.': 'அடையாள ஆவணமும் புகைப்படமும் பதிவேற்றியவர்கள் மட்டுமே இங்கே வருவார்கள். பதிவு செய்து பதிவேற்றாதவர்கள் "தொடர் நடவடிக்கை" பகுதியில் உள்ளனர்.',
  'UPI payments to confirm ({n})': 'உறுதிப்படுத்த வேண்டிய UPI கட்டணங்கள் ({n})', 'Member': 'உறுப்பினர்', 'UTR': 'UTR',
  'Check this UTR in your bank or UPI app before confirming.': 'உறுதிப்படுத்தும் முன் இந்த UTR-ஐ உங்கள் வங்கி அல்லது UPI செயலியில் சரிபாருங்கள்.',
  'Confirm payment': 'கட்டணத்தை உறுதிப்படுத்து', 'Not received': 'பெறவில்லை', 'Nothing to confirm.': 'உறுதிப்படுத்த எதுவும் இல்லை.',
  'Follow up ({n})': 'தொடர் நடவடிக்கை ({n})',
  'People who registered but did not finish. They get reminder emails automatically; tap WhatsApp to send a ready message from your phone.': 'பதிவு செய்து முடிக்காதவர்கள். அவர்களுக்குத் தானாக நினைவூட்டல் மின்னஞ்சல்கள் போகும்; உங்கள் மொபைலிலிருந்து தயாரான செய்தியை அனுப்ப WhatsApp-ஐத் தட்டுங்கள்.',
  'Source': 'எங்கிருந்து', 'Call': 'அழை', 'Everyone has finished registering.': 'அனைவரும் பதிவை முடித்துவிட்டனர்.',
  'Download report: not verified, no ID / photo': 'அறிக்கை பதிவிறக்கு: சரிபார்க்கப்படாதவர்கள், அடையாள ஆவணம் / புகைப்படம் இல்லை',
  'Each download has only people not in an earlier download.': 'ஒவ்வொரு பதிவிறக்கத்திலும் முன்பு பதிவிறக்கப்படாதவர்கள் மட்டுமே இருப்பார்கள்.',
  'No new report available.': 'புதிய அறிக்கை எதுவும் இல்லை.',
  'Newly verified — send a welcome message': 'புதிதாகச் சரிபார்க்கப்பட்டவர்கள் — வரவேற்புச் செய்தி அனுப்புங்கள்', 'Done': 'முடிந்தது',
  'Traffic and sign-ups — last 30 days': 'வருகையும் பதிவுகளும் — கடந்த 30 நாட்கள்', 'Visitors': 'பார்வையாளர்கள்', 'Registered': 'பதிவு செய்தவர்கள்', 'Profiles': 'சுயவிவரங்கள்',
  'No visits recorded yet.': 'இன்னும் வருகை பதிவாகவில்லை.',
  'Add ?src= to links you share so each one is counted separately, for example:': 'நீங்கள் பகிரும் இணைப்புகளில் ?src= சேர்த்தால் ஒவ்வொன்றும் தனியாகக் கணக்கிடப்படும், உதாரணம்:',
  'Where will you put it? e.g. poster, masjid, yneet': 'எங்கே வைப்பீர்கள்? உதா. poster, masjid, yneet', 'Make QR code': 'QR குறியீடு உருவாக்கு', 'Show the general QR code': 'பொதுவான QR குறியீட்டைக் காட்டு',
  'Scan to register free': 'ஸ்கேன் செய்து இலவசமாகப் பதிவு செய்யுங்கள்', 'Verified Muslim matrimony · First month free': 'சரிபார்க்கப்பட்ட முஸ்லிம் திருமண சேவை · முதல் மாதம் இலவசம்',
  'Print': 'அச்சிடு', 'Download QR image': 'QR படத்தைப் பதிவிறக்கு', 'Back': 'திரும்பு',
  'Sign-ups from this code are counted under "{src}" in Traffic.': 'இந்தக் குறியீட்டின் மூலம் வரும் பதிவுகள் "வருகை" பகுதியில் "{src}" என்பதன் கீழ் கணக்கிடப்படும்.',
  'Email not verified': 'மின்னஞ்சல் சரிபார்க்கப்படவில்லை', 'No profile yet': 'சுயவிவரம் இன்னும் இல்லை', 'No ID / photo yet': 'அடையாள ஆவணம் / புகைப்படம் இன்னும் இல்லை',
  '{n} h ago': '{n} மணி நேரம் முன்', '{n} days ago': '{n} நாட்கள் முன்',

  'Help on WhatsApp': 'WhatsApp உதவி', 'Need help? WhatsApp us': 'உதவி வேண்டுமா? WhatsApp-இல் தொடர்பு கொள்ளுங்கள்',
  'We could not send a WhatsApp code right now. You can continue; we will check your number later.': 'இப்போது WhatsApp குறியீட்டை அனுப்ப முடியவில்லை. நீங்கள் தொடரலாம்; உங்கள் எண்ணைப் பிறகு சரிபார்ப்போம்.',
  // sharing & partner posters
  '{who} invites you to ENikah — verified Muslim matrimony. Register free, first month free: {url}': '{who} உங்களை ENikah-க்கு அழைக்கிறார் — சரிபார்க்கப்பட்ட முஸ்லிம் திருமண சேவை. இலவசமாகப் பதிவு செய்யுங்கள், முதல் மாதம் இலவசம்: {url}',
  'ENikah — verified Muslim matrimony. Register free, first month free: {url}': 'ENikah — சரிபார்க்கப்பட்ட முஸ்லிம் திருமண சேவை. இலவசமாகப் பதிவு செய்யுங்கள், முதல் மாதம் இலவசம்: {url}',
  'QR code to register on ENikah': 'ENikah-இல் பதிவு செய்ய QR குறியீடு', 'Share on WhatsApp': 'WhatsApp-இல் பகிர்', 'Share QR image': 'QR படத்தைப் பகிர்',
  'Download QR': 'QR பதிவிறக்கு', 'Print poster': 'போஸ்டர் அச்சிடு', 'Share ENikah': 'ENikah-ஐப் பகிருங்கள்', 'Share': 'பகிர்',
  'Run a marriage hall, broker office, party hall, masjid or shop?': 'திருமண மண்டபம், தரகர் அலுவலகம், பார்ட்டி ஹால், பள்ளிவாசல் அல்லது கடை நடத்துகிறீர்களா?',
  'Make a free poster with your own name and QR code. Families who register through it are counted for you.': 'உங்கள் பெயருடனும் QR குறியீட்டுடனும் இலவச போஸ்டர் உருவாக்குங்கள். அதன் மூலம் பதிவு செய்யும் குடும்பங்கள் உங்களுக்காகக் கணக்கிடப்படும்.',
  'Make my poster': 'என் போஸ்டரை உருவாக்கு', 'ENikah poster': 'ENikah போஸ்டர்', 'Tip: choose "Save as PDF" in the print window to keep a copy.': 'குறிப்பு: நகல் வைத்துக்கொள்ள அச்சு சாளரத்தில் "Save as PDF" தேர்ந்தெடுங்கள்.',
  'Make your ENikah poster': 'உங்கள் ENikah போஸ்டரை உருவாக்குங்கள்',
  'Free for marriage brokers, marriage halls, party halls, masjids, shops and anyone who helps families. Your name goes on the poster, and you can see how many families registered through your QR code.': 'திருமணத் தரகர்கள், திருமண மண்டபங்கள், பார்ட்டி ஹால்கள், பள்ளிவாசல்கள், கடைகள் மற்றும் குடும்பங்களுக்கு உதவும் அனைவருக்கும் இலவசம். போஸ்டரில் உங்கள் பெயர் இருக்கும்; உங்கள் QR மூலம் எத்தனை குடும்பங்கள் பதிவு செய்தனர் என்று பார்க்கலாம்.',
  'Name to show on the poster': 'போஸ்டரில் காட்ட வேண்டிய பெயர்', 'e.g. Al-Ameen Marriage Hall': 'உதா. அல்-அமீன் திருமண மண்டபம்', 'Type': 'வகை',
  'Marriage hall': 'திருமண மண்டபம்', 'Party hall': 'பார்ட்டி ஹால்', 'Masjid / Jamath': 'பள்ளிவாசல் / ஜமாஅத்', 'Shop / business': 'கடை / வியாபாரம்',
  'Your mobile number': 'உங்கள் மொபைல் எண்', 'Only the ENikah admin sees this': 'ENikah நிர்வாகி மட்டுமே இதைப் பார்ப்பார்', 'Create my poster': 'என் போஸ்டரை உருவாக்கு',
  'Please fill in the name, type and city.': 'பெயர், வகை, ஊரை நிரப்பவும்.',
  'Your poster is ready. Keep this page link — it shows how many families registered through your QR code.': 'உங்கள் போஸ்டர் தயார். இந்தப் பக்க இணைப்பை வைத்துக்கொள்ளுங்கள் — உங்கள் QR மூலம் எத்தனை குடும்பங்கள் பதிவு செய்தனர் என்று இது காட்டும்.',
  'Your poster with your name and QR code. Print it, save it as PDF, or share the QR on WhatsApp.': 'உங்கள் பெயரும் QR குறியீடும் உள்ள போஸ்டர். அச்சிடுங்கள், PDF ஆகச் சேமியுங்கள், அல்லது QR-ஐ WhatsApp-இல் பகிருங்கள்.',
  'Scans / visits': 'ஸ்கேன் / வருகைகள்', 'Families registered': 'பதிவு செய்த குடும்பங்கள்', 'Verified profiles': 'சரிபார்க்கப்பட்ட சுயவிவரங்கள்',
  'Bookmark this page to check your numbers later. Do not share this page link; share the QR code or the WhatsApp message.': 'பின்னர் எண்ணிக்கையைப் பார்க்க இந்தப் பக்கத்தைச் சேமித்துக்கொள்ளுங்கள். இந்தப் பக்க இணைப்பைப் பகிர வேண்டாம்; QR குறியீட்டையோ WhatsApp செய்தியையோ பகிருங்கள்.',
  'Poster partners ({n})': 'போஸ்டர் கூட்டாளிகள் ({n})', 'Name': 'பெயர்', 'Poster': 'போஸ்டர்', 'Partners': 'கூட்டாளிகள்',
  'No partners yet. Share {link} with marriage halls and brokers.': 'இன்னும் கூட்டாளிகள் இல்லை. {link} இணைப்பைத் திருமண மண்டபங்கள், தரகர்களுடன் பகிருங்கள்.',
  // fixed messages (flash / errors / notifications)
  'Too many attempts. Please try again in 15 minutes.': 'அதிக முயற்சிகள். 15 நிமிடங்கள் கழித்து மீண்டும் முயலவும்.',
  'Wrong mobile number or password.': 'மொபைல் எண் அல்லது கடவுச்சொல் தவறு.',
  'If that number has an email on file, a reset link has been sent.': 'அந்த எண்ணுக்கு மின்னஞ்சல் பதிவாகியிருந்தால், மீட்பு இணைப்பு அனுப்பப்பட்டுள்ளது.',
  'This link has expired.': 'இந்த இணைப்பு காலாவதியாகிவிட்டது.', 'Password changed. Please log in.': 'கடவுச்சொல் மாற்றப்பட்டது. உள்நுழையவும்.',
  'Please enter a valid email.': 'சரியான மின்னஞ்சலை உள்ளிடவும்.', 'Saved.': 'சேமிக்கப்பட்டது.', 'Please type DELETE to confirm.': 'உறுதிப்படுத்த DELETE என்று தட்டச்சு செய்யவும்.',
  'Your account and data have been deleted.': 'உங்கள் கணக்கும் தரவும் நீக்கப்பட்டன.', 'Profile not found.': 'சுயவிவரம் கிடைக்கவில்லை.', 'Profile updated.': 'சுயவிவரம் புதுப்பிக்கப்பட்டது.',
  'Documents already submitted. The admin will check them soon.': 'ஆவணங்கள் ஏற்கனவே அனுப்பப்பட்டுள்ளன. நிர்வாகி விரைவில் சரிபார்ப்பார்.',
  'Already verified.': 'ஏற்கனவே சரிபார்க்கப்பட்டது.', 'This profile is blocked.': 'இந்த சுயவிவரம் தடுக்கப்பட்டுள்ளது.',
  'Please attach the required files (JPG, PNG or PDF under 6 MB).': 'தேவையான கோப்புகளை இணைக்கவும் (6 MB-க்குக் குறைவான JPG, PNG அல்லது PDF).',
  'Documents received. The admin will verify within 24 hours.': 'ஆவணங்கள் பெறப்பட்டன. 24 மணி நேரத்துக்குள் நிர்வாகி சரிபார்ப்பார்.',
  'Thank you. The admin will review this report.': 'நன்றி. நிர்வாகி இந்தப் புகாரைப் பரிசீலிப்பார்.',
  'Broker account created. Next: upload your ID to get verified.': 'தரகர் கணக்கு உருவாக்கப்பட்டது. அடுத்து: சரிபார்ப்புக்கு உங்கள் அடையாள ஆவணத்தைப் பதிவேற்றுங்கள்.',
  'Sorry, the payment page could not be opened. Please try again in a few minutes.': 'மன்னிக்கவும், கட்டணப் பக்கத்தைத் திறக்க முடியவில்லை. சில நிமிடங்கள் கழித்து முயலவும்.',
  'Payment received. JazakAllah khair — your plan is extended.': 'கட்டணம் பெறப்பட்டது. ஜஸாகல்லாஹு கைர் — உங்கள் திட்டம் நீட்டிக்கப்பட்டது.',
  'Payment not completed. You can try again anytime.': 'கட்டணம் முடியவில்லை. எப்போது வேண்டுமானாலும் மீண்டும் முயலலாம்.',
  'Please enter a valid 10-digit Indian mobile number.': 'சரியான 10 இலக்க இந்திய மொபைல் எண்ணை உள்ளிடவும்.',
  'Password must be at least 6 characters.': 'கடவுச்சொல் குறைந்தது 6 எழுத்துகள் இருக்க வேண்டும்.',
  'Please enter a valid email, or leave it empty.': 'சரியான மின்னஞ்சலை உள்ளிடவும், அல்லது காலியாக விடவும்.',
  'This number is already registered. Please log in.': 'இந்த எண் ஏற்கனவே பதிவு செய்யப்பட்டுள்ளது. உள்நுழையவும்.',
  'Please enter the full name.': 'முழுப் பெயரை உள்ளிடவும்.', 'Please choose bride or groom.': 'மணமகள் அல்லது மணமகன் என்பதைத் தேர்ந்தெடுக்கவும்.',
  'Please enter the city or town.': 'ஊர் / நகரத்தை உள்ளிடவும்.', 'Please choose the maslak.': 'மஸ்லக்கைத் தேர்ந்தெடுக்கவும்.', 'Please choose the marital status.': 'திருமண நிலையைத் தேர்ந்தெடுக்கவும்.',
  'Please enter education and profession.': 'கல்வி மற்றும் தொழிலை உள்ளிடவும்.',
  "Please enter both 'from' and 'to' for the partner's age, or leave both empty.": 'துணையின் வயதுக்கு "முதல்", "வரை" இரண்டையும் உள்ளிடவும், அல்லது இரண்டையும் காலியாக விடவும்.',
  "Partner's age range looks wrong (for example 23 to 30).": 'துணையின் வயது வரம்பு சரியில்லை (உதாரணம்: 23 முதல் 30).',
  'Please enter your name / bureau name and area.': 'உங்கள் பெயர் / மையத்தின் பெயர் மற்றும் பகுதியை உள்ளிடவும்.',
  'Only brokers can add candidates.': 'தரகர்கள் மட்டுமே வரன்களைச் சேர்க்க முடியும்.',
  'Already handled.': 'ஏற்கனவே முடிவு செய்யப்பட்டது.',
  'Your broker ID is verified. You can now add and verify candidates.': 'உங்கள் தரகர் அடையாளம் சரிபார்க்கப்பட்டது. இப்போது வரன்களைச் சேர்த்துச் சரிபார்க்கலாம்.',
  'Your broker verification was not approved. Please upload a clear ID again.': 'உங்கள் தரகர் சரிபார்ப்பு ஏற்கப்படவில்லை. தெளிவான அடையாள ஆவணத்தை மீண்டும் பதிவேற்றவும்.',
  'This profile is blocked. Please contact support.': 'இந்த சுயவிவரம் தடுக்கப்பட்டுள்ளது. உதவிக்குத் தொடர்பு கொள்ளவும்.',
  'Your broker plan has expired, so your candidates are hidden and cannot search.': 'உங்கள் தரகர் திட்டம் முடிந்துவிட்டது; அதனால் உங்கள் வரன்கள் மறைக்கப்பட்டுள்ளன, தேடவும் முடியாது.',
  'Please verify your broker ID first.': 'முதலில் உங்கள் தரகர் அடையாளத்தைச் சரிபார்க்கவும்.',
  'Your documents are being checked. You can see matches once the admin approves.': 'உங்கள் ஆவணங்கள் சரிபார்க்கப்படுகின்றன. நிர்வாகி அங்கீகரித்ததும் வரன்களைப் பார்க்கலாம்.',
  'Only verified members can see profiles. Please upload your ID and photo first.': 'சரிபார்க்கப்பட்ட உறுப்பினர்கள் மட்டுமே வரன்களைப் பார்க்க முடியும். முதலில் உங்கள் அடையாள ஆவணம் மற்றும் புகைப்படத்தைப் பதிவேற்றவும்.',
  "No new verified profiles match both sides' choices right now. Please check again in a few days as new members join.": 'இப்போது இரு தரப்பு விருப்பத்துக்கும் பொருந்தும் புதிய சரிபார்க்கப்பட்ட வரன்கள் இல்லை. புதிய உறுப்பினர்கள் சேரும்போது சில நாட்களில் மீண்டும் பாருங்கள்.',
  'Not allowed.': 'அனுமதி இல்லை.', 'Your profile is not active or not verified.': 'உங்கள் சுயவிவரம் செயலில் இல்லை அல்லது சரிபார்க்கப்படவில்லை.',
  'This profile is no longer available (not renewed).': 'இந்த வரன் இப்போது கிடைக்கவில்லை (புதுப்பிக்கப்படவில்லை).', 'Interest already sent.': 'விருப்பம் ஏற்கனவே அனுப்பப்பட்டது.',
  'Interest not found.': 'விருப்பம் கிடைக்கவில்லை.', 'This interest was already answered.': 'இந்த விருப்பத்துக்கு ஏற்கனவே பதில் அளிக்கப்பட்டது.',
  'Cannot accept now: one of the profiles is not active (plan expired or not verified).': 'இப்போது ஏற்க முடியாது: ஒரு சுயவிவரம் செயலில் இல்லை (திட்டம் முடிந்தது அல்லது சரிபார்க்கப்படவில்லை).',
  'Declined. Your details were not shared.': 'மறுக்கப்பட்டது. உங்கள் விவரங்கள் பகிரப்படவில்லை.',
  'Accepted. Contact details are now shown to both sides under Interests.': 'ஏற்கப்பட்டது. தொடர்பு விவரங்கள் இப்போது இரு தரப்புக்கும் "விருப்பங்கள்" பக்கத்தில் காட்டப்படும்.',
};

// Messages that carry numbers, dates or codes.
const PATTERNS = [
  [/^Registered! Profile (ENK\d+) is free for (\d+) days\. Next: upload your ID and photo to get verified\.$/, '$1 பதிவு செய்யப்பட்டது! $2 நாட்கள் இலவசம். அடுத்து: சரிபார்ப்புக்கு உங்கள் அடையாள ஆவணம் மற்றும் புகைப்படத்தைப் பதிவேற்றுங்கள்.'],
  [/^Candidate (ENK\d+) added\. Upload their ID and photo to verify\.$/, 'வரன் $1 சேர்க்கப்பட்டது. சரிபார்க்க அவர்களின் அடையாள ஆவணம் மற்றும் புகைப்படத்தைப் பதிவேற்றுங்கள்.'],
  [/^Age must be (\d+)–70\. Legal marriage age in India is 18 for brides and 21 for grooms\.$/, 'வயது $1–70 ஆக இருக்க வேண்டும். இந்தியாவில் சட்டப்படி திருமண வயது மணமகளுக்கு 18, மணமகனுக்கு 21.'],
  [/^Your broker plan has expired\. Renew (₹[\d,]+) to add candidates\.$/, 'உங்கள் தரகர் திட்டம் முடிந்துவிட்டது. வரன்களைச் சேர்க்க $1 செலுத்திப் புதுப்பிக்கவும்.'],
  [/^You have reached the limit of (\d+) candidates per broker plan\.$/, 'ஒரு தரகர் திட்டத்தில் அதிகபட்சம் $1 வரன்களே சேர்க்க முடியும்.'],
  [/^Your plan ended on (.+?)\. Your profile is hidden from search\. Renew (₹[\d,]+) for 30 days to see matches again\.$/, 'உங்கள் திட்டம் $1 அன்று முடிந்தது. உங்கள் சுயவிவரம் தேடலில் மறைக்கப்பட்டுள்ளது. மீண்டும் வரன்களைப் பார்க்க 30 நாட்களுக்கு $2 செலுத்திப் புதுப்பிக்கவும்.'],
  [/^You have received all (\d+) profiles for this month \(plan till (.+?)\)\. Renew to get (\d+) more\.$/, 'இந்த மாதத்திற்கான $1 வரன்களையும் பெற்றுவிட்டீர்கள் (திட்டம் $2 வரை). மேலும் $3 வரன்களைப் பெறப் புதுப்பிக்கவும்.'],
  [/^(\d+) new verified match(?:es)? added\. This month: (\d+) of (\d+)\.$/, '$1 புதிய சரிபார்க்கப்பட்ட வரன்கள் சேர்க்கப்பட்டன. இந்த மாதம்: $3-இல் $2.'],
  [/^Interest sent to (ENK\d+)\. You will be notified when they reply\.$/, '$1-க்கு விருப்பம் அனுப்பப்பட்டது. அவர்கள் பதில் அளித்ததும் உங்களுக்குத் தெரிவிக்கப்படும்.'],
  [/^New interest for (ENK\d+)( \(.+?\))? from (ENK\d+) \(([\s\S]+)\)\. Accept to share contact details\.$/, (m, a, b, c, d) => `${a}${b || ''}-க்கு ${c}-இடமிருந்து புதிய விருப்பம் (${d}). தொடர்பு விவரங்களைப் பகிர ஏற்றுக்கொள்ளுங்கள்.`],
  [/^(ENK\d+) has declined the interest from (ENK\d+)\. Keep making du'a — more matches will come\.$/, '$2-இன் விருப்பத்தை $1 மறுத்துவிட்டார். துஆ செய்துகொண்டே இருங்கள் — மேலும் வரன்கள் வரும்.'],
  [/^(ENK\d+) accepted the interest from (ENK\d+)! Contact: (.+), (\+\d+)\. Please involve family \/ wali\.$/, '$2-இன் விருப்பத்தை $1 ஏற்றுக்கொண்டார்! தொடர்பு: $3, $4. குடும்பத்தினர் / வலீயை உடன் வைத்துப் பேசுங்கள்.'],
  [/^(ENK\d+) is verified! You can now see verified matching profiles\.$/, '$1 சரிபார்க்கப்பட்டது! இப்போது பொருத்தமான சரிபார்க்கப்பட்ட வரன்களைப் பார்க்கலாம்.'],
  [/^Verification of (ENK\d+) was not approved\. Please upload a clear ID and photo again\.$/, '$1 சரிபார்ப்பு ஏற்கப்படவில்லை. தெளிவான அடையாள ஆவணம் மற்றும் புகைப்படத்தை மீண்டும் பதிவேற்றவும்.'],
  [/^Payment received: (₹[\d,]+)\. Your profile is shown first in matches till (.+?)\.$/, 'கட்டணம் பெறப்பட்டது: $1. உங்கள் சுயவிவரம் $2 வரை வரன்களில் முதலில் காட்டப்படும்.'],
  [/^Payment received: (₹[\d,]+)\. Your plan is active till (.+?)\. All your candidates are visible again\.$/, 'கட்டணம் பெறப்பட்டது: $1. உங்கள் திட்டம் $2 வரை செயலில் உள்ளது. உங்கள் வரன்கள் அனைத்தும் மீண்டும் தெரியும்.'],
  [/^Payment received: (₹[\d,]+)\. Your plan is active till (.+?)\. You get (\d+) new matching profiles this month\.$/, 'கட்டணம் பெறப்பட்டது: $1. உங்கள் திட்டம் $2 வரை செயலில் உள்ளது. இந்த மாதம் $3 புதிய பொருத்தமான வரன்கள் கிடைக்கும்.'],
  [/^Reminder: your ENikah plan ends on (.+?)\. Renew (₹[\d,]+) to stay visible\.$/, 'நினைவூட்டல்: உங்கள் ENikah திட்டம் $1 அன்று முடிகிறது. தொடர்ந்து தெரிய $2 செலுத்திப் புதுப்பிக்கவும்.'],
  [/^Your plan has ended\. Profile (ENK\d+) is now hidden from search\. Renew (₹[\d,]+) to show it again\.$/, 'உங்கள் திட்டம் முடிந்தது. $1 சுயவிவரம் இப்போது தேடலில் மறைக்கப்பட்டுள்ளது. மீண்டும் காட்ட $2 செலுத்திப் புதுப்பிக்கவும்.'],
  [/^Reminder: your broker plan ends on (.+?)\. Renew (₹[\d,]+) to keep your candidates visible\.$/, 'நினைவூட்டல்: உங்கள் தரகர் திட்டம் $1 அன்று முடிகிறது. உங்கள் வரன்கள் தொடர்ந்து தெரிய $2 செலுத்திப் புதுப்பிக்கவும்.'],
  [/^Your broker plan has ended\. All your candidates are hidden\. Renew (₹[\d,]+) to show them again\.$/, 'உங்கள் தரகர் திட்டம் முடிந்தது. உங்கள் வரன்கள் அனைத்தும் மறைக்கப்பட்டுள்ளன. மீண்டும் காட்ட $1 செலுத்திப் புதுப்பிக்கவும்.'],
  [/^New verification request: ([\s\S]+)$/, 'புதிய சரிபார்ப்புக் கோரிக்கை: $1'],
  [/^Report on (ENK\d+) from (\+\d+): ([\s\S]*)$/, '$2 இடமிருந்து $1 பற்றிய புகார்: $3'],
  [/^Payment (₹[\d,]+) received from (.+) \((person|broker)\)\.$/, (m, a, b, c) => `${b} இடமிருந்து ${a} கட்டணம் பெறப்பட்டது (${c === 'broker' ? 'தரகர்' : 'உறுப்பினர்'}).`],
  [/^We could not find your UPI payment with transaction ID (\w+)\. Please check the ID and submit again, or contact us\.$/, 'பரிவர்த்தனை எண் $1 உடைய உங்கள் UPI கட்டணத்தைக் கண்டறிய முடியவில்லை. எண்ணைச் சரிபார்த்து மீண்டும் அனுப்புங்கள், அல்லது எங்களைத் தொடர்பு கொள்ளுங்கள்.'],
  [/^Payment (\w+) confirmed\.$/, 'கட்டணம் $1 உறுதிப்படுத்தப்பட்டது.'], [/^Payment (\w+) rejected\.$/, 'கட்டணம் $1 நிராகரிக்கப்பட்டது.'],
  [/^UPI payment to confirm: (₹[\d,]+) from (.+) \((\+\d+)\), UTR (\w+)$/, '$2 ($3) இடமிருந்து $1 UPI கட்டணம் உறுதிப்படுத்தப்பட வேண்டும், UTR $4'],
  [/^New registration: (\+\d+) as (.+?) · (.+)$/, 'புதிய பதிவு: $1 · $3'],
  [/^New (profile by|candidate added by broker) (\+\d+): ([\s\S]+)$/, 'புதிய சுயவிவரம் ($2): $3'],
  [/^New broker account: ([\s\S]+)$/, 'புதிய தரகர் கணக்கு: $1'],
  [/^New poster partner: ([\s\S]+)$/, 'புதிய போஸ்டர் கூட்டாளி: $1'],
  [/^(ENK\d+) approved\.$/, '$1 அங்கீகரிக்கப்பட்டது.'], [/^(ENK\d+) rejected\.$/, '$1 நிராகரிக்கப்பட்டது.'],
  [/^Broker (\+\d+) approved\.$/, 'தரகர் $1 அங்கீகரிக்கப்பட்டார்.'], [/^Broker (\+\d+) rejected\.$/, 'தரகர் $1 நிராகரிக்கப்பட்டார்.'],
  [/^(ENK\d+) blocked — hidden from everyone\.$/, '$1 தடுக்கப்பட்டது — யாருக்கும் தெரியாது.'], [/^(ENK\d+) unblocked\.$/, '$1 தடை நீக்கப்பட்டது.'],
  [/^Added 30 days for (.+) \(cash (₹[\d,]+)\)\.$/, '$1-க்கு 30 நாட்கள் சேர்க்கப்பட்டன (ரொக்கம் $2).'],
];

// Stored values that appear inside notification text.
const VALS = ['Sunni Hanafi', 'Sunni Shafi', 'Sunni (other)', 'Never married', 'Divorced', 'Widowed', 'Bride', 'Groom', 'Shia'];

const fill = (s, vars) => vars ? s.replace(/\{(\w+)\}/g, (m, k) => k in vars ? String(vars[k]) : m) : s;

export function makeT(lang) {
  return (s, vars) => {
    s = String(s ?? '');
    let out = EN[s] ?? s;
    if (lang === 'ta') {
      if (TA[s] !== undefined) out = TA[s];
      else for (const [re, rep] of PATTERNS) if (re.test(s)) { out = VALS.reduce((o, v) => o.split(v).join(TA[v]), s.replace(re, rep)); break; }
    }
    return fill(out, vars);
  };
}

// For tests: every key the site uses should have a Tamil entry.
export const hasTamil = s => TA[s] !== undefined || PATTERNS.some(([re]) => re.test(s));
