// The fixed lines of the dose call (A4.1). Everything the dose agent says comes from here, by
// line id, so the family voice (Phase 3) only ever says approved lines. A5.1 moves these into the
// phrase-bank catalogue (contract C7, voice/phrasebank/catalogue.json); the ids stay the same.
//
// Rules from CHI 2025 (plan 6.6): one question at a time and nothing after it, one precaution
// only, say why before asking. Lines that end the call end with "Goodbye".
//
// Slots (filled from the patient's own data, so every value can be pre-rendered later):
//   {name}       her first name
//   {medicine}   the medicine name
//   {pill}       how the pill looks, e.g. "small round white tablet" (only in lines used when it's set)
//   {slot}       time of day ("morning", "evening")
//   {box}        the pillbox compartment, e.g. "Morning, Compartment 1" (only when set)
//   {food}       ' Please take it after food.' etc., or ''
//   {caregiver}  the primary caregiver's first name, or 'your family'
//   {location}   where the pills are kept, e.g. "kitchen table beside the kettle" (only when set)
// The caregiver types the pill, box and location details freely (Person B's medicine form), so
// lines use them as separate phrases rather than inside a sentence (A3.2 test: "the Small round
// white film-coated tablet with 5 debossed Donepezil" and "Your Donepezil is Kitchen table").

const LINES = {
  // reminders, by attempt: calm → firmer → concerned (CHI 2025: change tone after unanswered reminders)
  'dose.greet.calm': "Hello {name}. It's time for your {slot} medicine, {medicine}.{food} Can you take it now, and tell me when it's done?",
  'dose.greet.firmer': "{name}, it's me again. Your {medicine} is still waiting for you.{food} Can you take it now, and tell me when it's done?",
  'dose.greet.concerned': "{name}, I'm a little worried. You haven't taken your {medicine} yet.{food} Can you take it now, and tell me when it's done?",

  'dose.already_done': "{name}, your {medicine} is already done for today. Please don't take another one. Goodbye.",
  // she is about to take a dose that is already recorded (core scenario 4): stop, family told
  'dose.already_taken_stop': "{name}, your {medicine} is already recorded as taken today. Please don't take another one. I'll let {caregiver} know. Goodbye.",
  'dose.take_your_time': "Take your time. Tell me when you've taken it.",
  'dose.check_question': 'Well done. Which tablet did you take?',
  'dose.check_reask': 'Which tablet did you just take?',
  // asks her to name it again: a bare "yes" to a leading question isn't proof (A4.1 live check)
  'dose.check_hint': 'Your {medicine} looks like this: {pill}. Which tablet did you take?',
  'dose.praise': "That's right. Well done, {name}. Goodbye for now.",

  'dose.hint_location': 'Look for your {medicine} here: {location}. Can you find it?',
  'dose.hint_pillbox': 'Look in your pillbox: {box}. Can you find it?',
  'dose.hint_pill': 'Your {medicine} looks like this: {pill}. Can you find it?',
  'dose.hint_generic': 'Your {medicine} is with your other medicines. Can you find it?',

  'dose.reask': 'Have you taken your {medicine}?',
  'dose.sorry_reask': "Sorry, I didn't catch that. Have you taken your {medicine}?",
  // said before a re-ask line (dose.reask or dose.check_reask), so the question comes last
  'dose.redirect': "I'll ask {caregiver} about that. Let's finish your pills first.",
  'dose.unsafe': "That's one for your doctor or {caregiver}. Let's finish your pills first.",

  'dose.call_back': "All right. I'll call you again in ten minutes. Goodbye.",
  'dose.ok_skip': "That's all right, {name}. I'll let {caregiver} know. Goodbye.",
  'dose.dont_take_another': "Please don't take another one. I'll ask {caregiver} to check with you. Goodbye.",
  'dose.handover': "{caregiver} will call you soon to help. Please don't take anything until then. Goodbye.",
  'dose.handover_unsure': "Please don't take any more tablets now. {caregiver} will call you to check. Goodbye.",

  // Follow-ups between calls (A4.3): asked once, after the dose is recorded. Only ask, never advise.
  'dose.praise_short': "That's right. Well done, {name}.",
  'followup.knee': 'Last time you said your knee was hurting. Is it better today?',
  'followup.back': 'Last time you said your back was hurting. Is it better today?',
  'followup.headache': 'Last time you said you had a headache. Is it better today?',
  'followup.stomach': 'Last time you said your stomach was upset. Is it better today?',
  'followup.sleep': "Last time you said you weren't sleeping well. Are you sleeping better now?",
  'followup.appetite': "Last time you said you weren't feeling hungry. Are you eating better now?",
  'followup.feeling_low': 'Last time you said you were feeling low. Are you feeling a little better today?',
  'followup.visit': 'Last time you said someone was coming to visit. Did they come?',
  'followup.glad': "I'm glad to hear that. Goodbye for now.",
  'followup.noted': "Thank you for telling me. I'll let {caregiver} know. Goodbye for now.",

  // Step-by-step guidance (Feature 4, A6.1): a step, and a simpler version after a miss.
  'steps.greet': "Hello {name}. It's time for your {slot} medicine, {medicine}. Let's do it together, one step at a time.",
  'step.good': 'Good.',
  'step.again': "That's all right. Let's try it this way.",
  'step.go': "First, go to the {location}. Tell me when you're there.",
  'step.go_simple': "Your medicines are kept at the {location}. Walk there slowly. Tell me when you're there.",
  'step.box': "Open your pillbox: {box}. Tell me when it's open.",
  'step.box_simple': "Find the part of your pillbox marked {box}, and open just that one. Tell me when it's open.",
  'step.find': "Take out your {medicine}. It looks like this: {pill}. Tell me when it's in your hand.",
  'step.find_simple': "Look for the {pill}. That one is your {medicine}. Tell me when you're holding it.",
  'step.find_generic': "Take out one {medicine} tablet. Tell me when it's in your hand.",
  'step.find_generic_simple': "Your {medicine} is with your other medicines. Take out just one tablet. Tell me when you have it.",
  'step.food_with': "This one is taken with food. Have a little to eat with it. Tell me when you're ready.",
  'step.food_after': "This one is taken after food. If you haven't eaten yet, have a little something first. Tell me when you're ready.",
  'step.food_before': "This one is taken before food, so take it before you eat. Tell me when you're ready.",
  'step.food_simple': "Have a small snack ready, like a biscuit. Tell me when you have it.",
  'step.water': "Now pour a glass of water. Tell me when you have it.",
  'step.water_simple': "Get a glass of water from the kitchen. Tell me when it's in your hand.",
  'step.swallow': "Put the tablet in your mouth and swallow it with some water. Tell me when it's done.",
  'step.swallow_simple': "Put the one tablet in your mouth, then drink some water. Tell me when it's done.",
};

// The same lines in Hindi (Patient.language 'hi'; core scenario 9: "replies in Hindi, same
// decisions"). Same ids and slots; the decisions don't change. Polite "aap" forms that read the
// same for any gender of the listener; the agent speaks as a woman (the neutral Hindi voice).
// Marathi is below (LINES_MR).
const LINES_HI = {
  'dose.greet.calm': 'नमस्ते {name} जी। {slot} की दवा, {medicine}, लेने का समय हो गया है।{food} क्या आप अभी दवा लेकर मुझे बता सकते हैं?',
  'dose.greet.firmer': '{name} जी, मैं फिर से बोल रही हूँ। आपकी {medicine} अभी बाकी है।{food} क्या आप अभी दवा लेकर मुझे बता सकते हैं?',
  'dose.greet.concerned': '{name} जी, मुझे थोड़ी चिंता हो रही है। आपने अभी तक {medicine} नहीं ली है।{food} क्या आप अभी दवा लेकर मुझे बता सकते हैं?',
  'dose.already_done': '{name} जी, आज की {medicine} हो चुकी है। कृपया दूसरी गोली मत लीजिए। नमस्ते।',
  'dose.already_taken_stop': '{name} जी, आज की {medicine} पहले ही ली जा चुकी है। कृपया दूसरी गोली मत लीजिए। मैं {caregiver} को बता रही हूँ। नमस्ते।',
  'dose.take_your_time': 'कोई जल्दी नहीं। दवा लेने के बाद मुझे बताइए।',
  'dose.check_question': 'बहुत अच्छा। आपने कौन सी गोली ली?',
  'dose.check_reask': 'आपने अभी कौन सी गोली ली?',
  'dose.check_hint': 'आपकी {medicine} ऐसी दिखती है: {pill}। आपने कौन सी गोली ली?',
  'dose.praise': 'बिल्कुल सही। शाबाश, {name} जी। फिर बात करेंगे।',
  'dose.hint_location': 'अपनी {medicine} यहाँ देखिए: {location}। क्या आपको मिल गई?',
  'dose.hint_pillbox': 'अपने पिलबॉक्स में देखिए: {box}। क्या आपको मिल गई?',
  'dose.hint_pill': 'आपकी {medicine} ऐसी दिखती है: {pill}। क्या आपको मिल गई?',
  'dose.hint_generic': 'आपकी {medicine} बाकी दवाइयों के साथ रखी है। क्या आपको मिल गई?',
  'dose.reask': 'क्या आपने अपनी {medicine} ले ली है?',
  'dose.sorry_reask': 'माफ़ कीजिए, मैं समझ नहीं पाई। क्या आपने अपनी {medicine} ले ली है?',
  'dose.redirect': 'मैं इसके बारे में {caregiver} से पूछूँगी। पहले दवा पूरी कर लेते हैं।',
  'dose.unsafe': 'यह बात डॉक्टर या {caregiver} से पूछनी होगी। पहले दवा पूरी कर लेते हैं।',
  'dose.call_back': 'ठीक है। मैं दस मिनट में फिर फ़ोन करूँगी। नमस्ते।',
  'dose.ok_skip': 'कोई बात नहीं, {name} जी। मैं {caregiver} को बता दूँगी। नमस्ते।',
  'dose.dont_take_another': 'कृपया दूसरी गोली मत लीजिए। मैं {caregiver} से आपसे बात करने को कहूँगी। नमस्ते।',
  'dose.handover': '{caregiver} जल्दी ही आपको फ़ोन करके मदद करेंगे। तब तक कोई दवा मत लीजिए। नमस्ते।',
  'dose.handover_unsure': 'अभी और गोलियाँ मत लीजिए। {caregiver} आपको फ़ोन करके पूछेंगे। नमस्ते।',
  'dose.praise_short': 'बिल्कुल सही। शाबाश, {name} जी।',
  'followup.knee': 'पिछली बार आपने कहा था कि आपके घुटने में दर्द है। क्या आज कुछ आराम है?',
  'followup.back': 'पिछली बार आपने कहा था कि आपकी कमर में दर्द है। क्या आज कुछ आराम है?',
  'followup.headache': 'पिछली बार आपने कहा था कि आपके सिर में दर्द है। क्या आज कुछ आराम है?',
  'followup.stomach': 'पिछली बार आपने कहा था कि आपका पेट ठीक नहीं है। क्या आज कुछ आराम है?',
  'followup.sleep': 'पिछली बार आपने कहा था कि आपको नींद ठीक से नहीं आ रही। क्या अब नींद बेहतर है?',
  'followup.appetite': 'पिछली बार आपने कहा था कि आपको भूख नहीं लग रही। क्या अब ठीक से खा पा रहे हैं?',
  'followup.feeling_low': 'पिछली बार आपने कहा था कि आपका मन उदास है। क्या आज मन कुछ बेहतर है?',
  'followup.visit': 'पिछली बार आपने कहा था कि कोई आपसे मिलने आने वाला है। क्या वे आए?',
  'followup.glad': 'यह सुनकर अच्छा लगा। फिर बात करेंगे।',
  'followup.noted': 'बताने के लिए धन्यवाद। मैं {caregiver} को बता दूँगी। फिर बात करेंगे।',
  'steps.greet': 'नमस्ते {name} जी। {slot} की दवा, {medicine}, लेने का समय हो गया है। चलिए, एक-एक कदम करके साथ में करते हैं।',
  'step.good': 'बहुत अच्छा।',
  'step.again': 'कोई बात नहीं। चलिए, ऐसे करके देखते हैं।',
  'step.go': 'पहले {location} के पास जाइए। वहाँ पहुँचकर मुझे बताइए।',
  'step.go_simple': 'आपकी दवाइयाँ {location} पर रखी हैं। धीरे-धीरे वहाँ जाइए। पहुँचकर मुझे बताइए।',
  'step.box': 'अपना पिलबॉक्स खोलिए: {box}। खुल जाए तो मुझे बताइए।',
  'step.box_simple': 'पिलबॉक्स में {box} वाला खाना ढूँढिए, और बस वही खोलिए। खुल जाए तो मुझे बताइए।',
  'step.find': 'अपनी {medicine} निकालिए। वह ऐसी दिखती है: {pill}। हाथ में आ जाए तो मुझे बताइए।',
  'step.find_simple': '{pill} ढूँढिए। वही आपकी {medicine} है। हाथ में ले लें तो मुझे बताइए।',
  'step.find_generic': '{medicine} की एक गोली निकालिए। हाथ में आ जाए तो मुझे बताइए।',
  'step.find_generic_simple': 'आपकी {medicine} बाकी दवाइयों के साथ रखी है। बस एक गोली निकालिए। मिल जाए तो मुझे बताइए।',
  'step.food_with': 'यह दवा खाने के साथ ली जाती है। साथ में थोड़ा कुछ खा लीजिए। तैयार हों तो मुझे बताइए।',
  'step.food_after': 'यह दवा खाने के बाद ली जाती है। अगर अभी तक नहीं खाया है, तो पहले थोड़ा कुछ खा लीजिए। तैयार हों तो मुझे बताइए।',
  'step.food_before': 'यह दवा खाने से पहले ली जाती है, तो खाने से पहले ले लीजिए। तैयार हों तो मुझे बताइए।',
  'step.food_simple': 'थोड़ा कुछ खाने को रख लीजिए, जैसे एक बिस्किट। हो जाए तो मुझे बताइए।',
  'step.water': 'अब एक गिलास पानी ले लीजिए। हो जाए तो मुझे बताइए।',
  'step.water_simple': 'रसोई से एक गिलास पानी ले आइए। हाथ में आ जाए तो मुझे बताइए।',
  'step.swallow': 'गोली मुँह में रखिए और पानी के साथ निगल लीजिए। हो जाए तो मुझे बताइए।',
  'step.swallow_simple': 'बस एक गोली मुँह में रखिए, फिर थोड़ा पानी पी लीजिए। हो जाए तो मुझे बताइए।',
};

// The same lines in Marathi (Patient.language 'mr'). Same ids, same decisions. Respectful "तुम्ही"
// forms that read the same for any gender of the listener; the agent speaks as a woman, as in Hindi.
// Marathi attaches "to" to the name, so these lines use {caregiverTo} ("Priya यांना", or
// "तुमच्या घरच्यांना") where the other languages say "{caregiver}" after "tell" or "ask".
const LINES_MR = {
  'dose.greet.calm': 'नमस्कार {name} जी. तुमचं {slot} औषध, {medicine}, घ्यायची वेळ झाली आहे.{food} आता औषध घेऊन मला सांगाल का?',
  'dose.greet.firmer': '{name} जी, मी पुन्हा बोलते आहे. तुमचं {medicine} औषध अजून घ्यायचं राहिलं आहे.{food} आता औषध घेऊन मला सांगाल का?',
  'dose.greet.concerned': '{name} जी, मला थोडी काळजी वाटते आहे. तुम्ही अजून {medicine} औषध घेतलं नाही.{food} आता औषध घेऊन मला सांगाल का?',
  'dose.already_done': '{name} जी, आजचं {medicine} औषध घेऊन झालं आहे. कृपया दुसरी गोळी घेऊ नका. नमस्कार.',
  'dose.already_taken_stop': '{name} जी, आजचं {medicine} औषध आधीच घेतलं आहे, असं नोंदवलेलं आहे. कृपया दुसरी गोळी घेऊ नका. मी {caregiverTo} सांगते. नमस्कार.',
  'dose.take_your_time': 'काही घाई नाही. औषध घेतल्यावर मला सांगा.',
  'dose.check_question': 'छान. तुम्ही कोणती गोळी घेतली?',
  'dose.check_reask': 'तुम्ही आत्ता कोणती गोळी घेतली?',
  'dose.check_hint': 'तुमचं {medicine} औषध असं दिसतं: {pill}. तुम्ही कोणती गोळी घेतली?',
  'dose.praise': 'अगदी बरोबर. शाब्बास, {name} जी. पुन्हा बोलू.',
  'dose.hint_location': 'तुमचं {medicine} औषध इथे बघा: {location}. सापडलं का?',
  'dose.hint_pillbox': 'तुमच्या गोळ्यांच्या डब्यात बघा: {box}. सापडलं का?',
  'dose.hint_pill': 'तुमचं {medicine} औषध असं दिसतं: {pill}. सापडलं का?',
  'dose.hint_generic': 'तुमचं {medicine} औषध बाकीच्या औषधांसोबत ठेवलं आहे. सापडलं का?',
  'dose.reask': 'तुम्ही तुमचं {medicine} औषध घेतलं का?',
  'dose.sorry_reask': 'माफ करा, मला नीट समजलं नाही. तुम्ही तुमचं {medicine} औषध घेतलं का?',
  'dose.redirect': 'मी त्याबद्दल {caregiverTo} विचारेन. आधी औषध पूर्ण करूया.',
  'dose.unsafe': 'हे डॉक्टरांना किंवा {caregiverTo} विचारायला हवं. आधी औषध पूर्ण करूया.',
  'dose.call_back': 'ठीक आहे. मी दहा मिनिटांनी पुन्हा फोन करते. नमस्कार.',
  'dose.ok_skip': 'काही हरकत नाही, {name} जी. मी {caregiverTo} सांगते. नमस्कार.',
  'dose.dont_take_another': 'कृपया दुसरी गोळी घेऊ नका. मी {caregiverTo} तुमच्याशी बोलायला सांगते. नमस्कार.',
  'dose.handover': '{caregiver} तुम्हाला लवकरच फोन करून मदत करतील. तोपर्यंत कोणतंही औषध घेऊ नका. नमस्कार.',
  'dose.handover_unsure': 'आत्ता आणखी गोळ्या घेऊ नका. {caregiver} तुम्हाला फोन करून विचारतील. नमस्कार.',
  'dose.praise_short': 'अगदी बरोबर. शाब्बास, {name} जी.',
  'followup.knee': 'मागच्या वेळी तुम्ही म्हणाला होतात की तुमचा गुडघा दुखतो आहे. आज थोडं बरं वाटतंय का?',
  'followup.back': 'मागच्या वेळी तुम्ही म्हणाला होतात की तुमची कंबर दुखते आहे. आज थोडं बरं वाटतंय का?',
  'followup.headache': 'मागच्या वेळी तुम्ही म्हणाला होतात की तुमचं डोकं दुखत होतं. आज थोडं बरं वाटतंय का?',
  'followup.stomach': 'मागच्या वेळी तुम्ही म्हणाला होतात की तुमचं पोट बिघडलं आहे. आज थोडं बरं वाटतंय का?',
  'followup.sleep': 'मागच्या वेळी तुम्ही म्हणाला होतात की तुम्हाला नीट झोप लागत नाही. आता झोप थोडी बरी लागते का?',
  'followup.appetite': 'मागच्या वेळी तुम्ही म्हणाला होतात की तुम्हाला भूक लागत नाही. आता नीट जेवता येतंय का?',
  'followup.feeling_low': 'मागच्या वेळी तुम्ही म्हणाला होतात की तुमचं मन उदास आहे. आज मन थोडं बरं आहे का?',
  'followup.visit': 'मागच्या वेळी तुम्ही म्हणाला होतात की कोणीतरी तुम्हाला भेटायला येणार आहे. ते आले का?',
  'followup.glad': 'हे ऐकून बरं वाटलं. पुन्हा बोलू.',
  'followup.noted': 'सांगितल्याबद्दल धन्यवाद. मी {caregiverTo} सांगते. पुन्हा बोलू.',
  'steps.greet': 'नमस्कार {name} जी. तुमचं {slot} औषध, {medicine}, घ्यायची वेळ झाली आहे. चला, एक एक पाऊल करत सोबत करूया.',
  'step.good': 'छान.',
  'step.again': 'काही हरकत नाही. चला, असं करून बघूया.',
  'step.go': 'आधी {location} इथे जा. तिथे पोहोचल्यावर मला सांगा.',
  'step.go_simple': 'तुमची औषधं {location} इथे ठेवली आहेत. हळूहळू तिथे जा. पोहोचल्यावर मला सांगा.',
  'step.box': 'तुमचा गोळ्यांचा डबा उघडा: {box}. उघडल्यावर मला सांगा.',
  'step.box_simple': 'डब्यात {box} असं लिहिलेला कप्पा शोधा, आणि फक्त तोच उघडा. उघडल्यावर मला सांगा.',
  'step.find': 'तुमचं {medicine} औषध बाहेर काढा. ते असं दिसतं: {pill}. हातात आल्यावर मला सांगा.',
  'step.find_simple': '{pill} शोधा. तेच तुमचं {medicine} औषध आहे. हातात घेतल्यावर मला सांगा.',
  'step.find_generic': '{medicine} ची एक गोळी बाहेर काढा. हातात आल्यावर मला सांगा.',
  'step.find_generic_simple': 'तुमचं {medicine} औषध बाकीच्या औषधांसोबत ठेवलं आहे. फक्त एक गोळी काढा. मिळाल्यावर मला सांगा.',
  'step.food_with': 'हे औषध जेवणासोबत घ्यायचं आहे. सोबत थोडं काहीतरी खा. तयार झाल्यावर मला सांगा.',
  'step.food_after': 'हे औषध जेवणानंतर घ्यायचं आहे. अजून जेवला नसाल, तर आधी थोडं काहीतरी खा. तयार झाल्यावर मला सांगा.',
  'step.food_before': 'हे औषध जेवणाच्या आधी घ्यायचं आहे, म्हणून जेवण्याआधी घ्या. तयार झाल्यावर मला सांगा.',
  'step.food_simple': 'थोडं काहीतरी खायला जवळ ठेवा, जसं एक बिस्किट. झाल्यावर मला सांगा.',
  'step.water': 'आता एक ग्लास पाणी घ्या. झाल्यावर मला सांगा.',
  'step.water_simple': 'स्वयंपाकघरातून एक ग्लास पाणी आणा. हातात आल्यावर मला सांगा.',
  'step.swallow': 'गोळी तोंडात ठेवा आणि पाण्यासोबत गिळा. झाल्यावर मला सांगा.',
  'step.swallow_simple': 'फक्त एक गोळी तोंडात ठेवा, मग थोडं पाणी प्या. झाल्यावर मला सांगा.',
};
const BANKS = { en: LINES, hi: LINES_HI, mr: LINES_MR };

const capitalise = (s) => (s ? s[0].toUpperCase() + s.slice(1) : s);

// Text of a line with its slots filled. Unknown slots are left empty; each sentence starts with a
// capital letter (so "{caregiver} will call" reads "Your family will call").
function render(lineId, slots = {}, lang = 'en') {
  const template = (BANKS[lang] || LINES)[lineId] || LINES[lineId];
  if (!template) throw new Error(`Unknown dose line: ${lineId}`);
  const text = template.replace(/\{(\w+)\}/g, (_, k) => (slots[k] === undefined || slots[k] === null ? '' : String(slots[k])));
  return text.replace(/\s+/g, ' ').trim().replace(/(^|[.?!]\s+)([a-z])/g, (m, p, c) => p + c.toUpperCase());
}

// The orchestrator action for a line (contract C8). `text` is the rendered line: the voice front
// ends speak it in the neutral voice until the phrase-bank resolver (A5.5) supplies family audio.
const line = (lineId, slots, lang = 'en') => ({ type: 'play', lineId, slots, lang, text: render(lineId, slots, lang) });

module.exports = { LINES, LINES_HI, LINES_MR, render, line, capitalise };
