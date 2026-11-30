/* MaataBooks — Multilingual Voice-First Khata Client */
(function () {
  'use strict';

  const TRANSLATIONS = {
    en: {
      appName: 'MaataBooks',
      tagline: 'Voice Business Khata',
      themeLight: 'Light',
      themeBlack: 'Black',
      themeEmerald: 'Emerald',
      themeMidnight: 'Midnight',
      settings: {
        btn: 'Settings',
        sideBtn: 'Settings & Themes',
        title: 'Settings & Themes',
        myShop: 'My Shop',
        shopName: 'Shop Name',
        chooseTheme: 'Choose Theme',
        textSize: 'Text Size (Desktop & Mobile)',
        normal: 'Normal',
        large: 'Large',
        tts: 'Speak confirmation & answers aloud',
        autoConfirm: 'Listen for voice "Yes / Cancel" after read-back',
        save: 'Save Settings',
        savedMsg: 'Settings updated!',
      },
      nav: { home: 'Home', voice: 'Speak', credit: 'Credit', history: 'History', summary: 'Summary' },
      types: { sale: 'Sale', expense: 'Expense', credit: 'Credit', payment: 'Payment' },
      home: {
        greeting: 'Namaste, Shopkeeper',
        subGreeting: 'Record today’s business simply by speaking',
        ctaTitle: 'Tap & Speak Transaction',
        ctaHint: 'Speak in Telugu, Hindi or English',
        todaySales: "Today's Sales",
        todayExpenses: "Today's Expenses",
        pendingCredit: 'Pending Credit',
        netCash: "Today's Net",
        customersOwe: 'customers owe',
        quickQuestions: 'Ask Your Khata',
        topCredit: 'Pending Customer Credit',
        recentTx: 'Recent Activity',
        viewAll: 'View all →',
        noPending: 'All customer credits are settled!',
        quickQs: [
          'How much did I sell today?',
          'How much credit is pending from Ravi?',
          'What are my expenses today?',
        ],
      },
      voice: {
        title: 'Voice Assistant',
        subtitle: 'Record sales, expenses, credit, payments or ask a question',
        tapAndSpeak: 'Tap and speak',
        listening: 'Listening… Speak naturally',
        hint: 'Example: "Today I sold goods worth 2,000 rupees"',
        tapToStop: 'Tap to stop',
        typeInstead: 'Type instead (if noisy or no mic)',
        hideKeyboard: 'Hide manual typing',
        manualPlaceholder: 'Type transaction or question, e.g. "Ravi took 500 on credit"',
        analyze: 'Understand & Review',
        trySamples: 'Try a sample voice command:',
        micUnavailTitle: 'Microphone unavailable on this browser/device',
        micUnavailDesc: 'No problem! Use manual typing below or try sample buttons.',
        micDeniedDesc: 'Microphone permission was blocked. Please allow mic access or type below.',
        unclearTitle: 'Sorry, could not understand clearly',
        unclearDesc: 'There may be background noise or missing details. Please repeat clearly or type below.',
        tryAgain: 'Tap to Repeat',
        confirmTitle: 'Please Confirm Before Saving',
        confirmSubtitle: 'We never save anything until you confirm',
        sayYesHint: 'Say "Yes" or tap Confirm below',
        listeningConfirm: 'Listening for "Yes" or "Cancel"…',
        confirmSave: 'Confirm & Save',
        confirmAll: 'Confirm & Save All',
        saveAnyway: 'Save Anyway',
        edit: 'Edit',
        cancel: 'Cancel',
        dupTitle: 'Possible Duplicate Detected',
        dupDesc: 'A very similar transaction was already saved today. Save only if this is a new one.',
        clarifyTitle: 'Please check missing or uncertain details',
        missingAmount: 'Please enter the exact rupee amount before saving.',
        missingCustomer: 'Please enter the customer name for this credit/payment.',
        savedToast: 'Saved to MaataBooks!',
        ttsOn: 'Voice Reply On',
        ttsOff: 'Voice Reply Muted',
        replay: 'Read Aloud',
        answerKicker: 'Khata Answer',
        fields: { type: 'Type', amount: 'Amount (₹)', customer: 'Customer Name', date: 'Date', note: 'Details / Note' },
      },
      credit: {
        title: 'Customer Credit (Udhar)',
        addCustomer: 'Add Customer',
        totalPending: 'Total Pending Credit',
        activeCustomers: 'Customers with balance',
        searchPlaceholder: 'Search customer name…',
        payBtn: 'Got Payment',
        creditBtn: 'Give Credit',
        ledgerBtn: 'History',
        settled: 'Settled',
        pending: 'Pending',
        last: 'Last:',
        noCustomers: 'No matching customers found.',
        custName: 'Customer Name',
        phoneOpt: 'Phone (optional)',
        saveCust: 'Save Customer',
        enterAmt: 'Enter amount in ₹',
      },
      history: {
        title: 'Transaction History',
        searchPlaceholder: 'Search by customer, note or amount…',
        all: 'All',
        today: 'Today',
        week: 'This Week',
        allTime: 'All Time',
        noTx: 'No transactions match your filter.',
        editTitle: 'Edit Transaction',
        saveChanges: 'Save Changes',
        delTitle: 'Delete Transaction?',
        delDesc: 'This will remove the record and update customer credit and totals.',
        delBtn: 'Delete',
      },
      summary: {
        title: 'Business Summary',
        readAloud: 'Read Summary Aloud',
        daily: 'Daily (Today)',
        weekly: 'Weekly (7 Days)',
        sales: 'Total Sales',
        expenses: 'Total Expenses',
        creditGiven: 'Credit Given',
        creditCollected: 'Credit Collected',
        net: 'Net Cash Flow',
        trend: '7-Day Sales vs Expenses',
        pilotTitle: 'Voice Assistant Reliability',
        pilotDesc: 'Tracks voice confirmations and duplicate prevention on this device',
        voiceRate: 'Voice Confirmed',
        dupCaught: 'Duplicates Caught',
        exportCsv: 'Download CSV Backup',
        resetDemo: 'Reset Sample Data',
        resetConfirm: 'Restore original sample bookstore data?',
      },
      samples: [
        { label: 'Sale + Credit', text: 'Today I sold books worth 2,000 rupees, and Ravi purchased textbooks worth 500 rupees on credit' },
        { label: 'Customer Payment', text: 'Lakshmi paid 400 rupees for her pending credit' },
        { label: 'Store Expense', text: 'Spent 650 rupees on notebooks and pens stock' },
        { label: 'Ask Sales', text: 'How much did I sell today?' },
        { label: 'Ask Ravi Credit', text: 'How much credit is pending from Ravi?' },
      ],
    },
    hi: {
      appName: 'माताबुक्स',
      tagline: 'आवाज़ से व्यापार खाता',
      themeLight: 'लाइट',
      themeBlack: 'ब्लैक',
      themeEmerald: 'हरा (एमराल्ड)',
      themeMidnight: 'मिडनाइट',
      settings: {
        btn: 'सेटिंग्स',
        sideBtn: 'सेटिंग्स और थीम',
        title: 'सेटिंग्स और थीम',
        myShop: 'मेरी दुकान',
        shopName: 'दुकान का नाम',
        chooseTheme: 'थीम चुनें',
        textSize: 'अक्षर का आकार (डेस्कटॉप व मोबाइल)',
        normal: 'सामान्य',
        large: 'बड़ा',
        tts: 'जवाब और पुष्टि बोलकर सुनाएं',
        autoConfirm: 'सुनने के बाद आवाज़ से "हाँ / नहीं" सुनें',
        save: 'सेटिंग्स सेव करें',
        savedMsg: 'सेटिंग्स सेव हो गईं!',
      },
      nav: { home: 'होम', voice: 'बोलें', credit: 'उधार', history: 'इतिहास', summary: 'सारांश' },
      types: { sale: 'बिक्री', expense: 'खर्च', credit: 'उधार', payment: 'जमा / भुगतान' },
      home: {
        greeting: 'नमस्ते, दुकानदार जी',
        subGreeting: 'बोलकर अपने रोज़ के हिसाब-किताब को दर्ज करें',
        ctaTitle: 'टैप करें और बोलें',
        ctaHint: 'तेलुगु, हिंदी या अंग्रेज़ी में बोलें',
        todaySales: 'आज की बिक्री',
        todayExpenses: 'आज का खर्च',
        pendingCredit: 'बाकी उधार',
        netCash: 'आज की शुद्ध बचत',
        customersOwe: 'ग्राहकों पर बाकी',
        quickQuestions: 'अपने खाते से पूछें',
        topCredit: 'ग्राहकों का बाकी उधार',
        recentTx: 'हाल के लेन-देन',
        viewAll: 'सभी देखें →',
        noPending: 'सभी ग्राहकों का उधार चुकता हो गया है!',
        quickQs: ['आज कितनी बिक्री हुई?', 'रवि का कितना उधार बाकी है?', 'आज कितना खर्च हुआ?'],
      },
      voice: {
        title: 'आवाज़ सहायक',
        subtitle: 'बिक्री, खर्च, उधार, भुगतान दर्ज करें या सवाल पूछें',
        tapAndSpeak: 'टैप करें और बोलें',
        listening: 'सुन रहा हूँ… आराम से बोलें',
        hint: 'उदाहरण: "आज मैंने 2,000 रुपये का सामान बेचा"',
        tapToStop: 'रोकने के लिए टैप करें',
        typeInstead: 'लिखकर दर्ज करें (शोर होने पर)',
        hideKeyboard: 'कीबोर्ड छुपाएं',
        manualPlaceholder: 'यहाँ लिखें, जैसे: "रवि ने 500 रुपये का उधार लिया"',
        analyze: 'जांचें और आगे बढ़ें',
        trySamples: 'उदाहरण बोलकर या टैप करके आज़माएं:',
        micUnavailTitle: 'इस डिवाइस पर माइक्रोफ़ोन उपलब्ध नहीं है',
        micUnavailDesc: 'कोई बात नहीं! नीचे लिखकर दर्ज करें या उदाहरण बटन दबाएं।',
        micDeniedDesc: 'माइक्रोफ़ोन की अनुमति नहीं मिली। कृपया अनुमति दें या नीचे लिखें।',
        unclearTitle: 'माफ़ करें, साफ़ समझ नहीं आया',
        unclearDesc: 'शायद पीछे शोर था या पूरी जानकारी नहीं मिली। कृपया दोबारा बोलें या लिखें।',
        tryAgain: 'दोबारा बोलें',
        confirmTitle: 'सेव करने से पहले पुष्टि करें',
        confirmSubtitle: 'आपकी पुष्टि के बिना कुछ भी सेव नहीं होगा',
        sayYesHint: '"हाँ" बोलें या नीचे पुष्टि करें दबाएं',
        listeningConfirm: '"हाँ" या "नहीं" सुन रहा हूँ…',
        confirmSave: 'पुष्टि करें और सेव करें',
        confirmAll: 'सभी सेव करें',
        saveAnyway: 'फिर भी सेव करें',
        edit: 'सुधारें',
        cancel: 'रद्द करें',
        dupTitle: 'डुप्लिकेट लेन-देन की संभावना',
        dupDesc: 'ऐसा ही एक लेन-देन आज पहले से सेव है। नया हो तभी सेव करें।',
        clarifyTitle: 'कृपया अधूरी जानकारी जांचें',
        missingAmount: 'सेव करने से पहले सही राशि (₹) दर्ज करें।',
        missingCustomer: 'उधार या भुगतान के लिए ग्राहक का नाम लिखें।',
        savedToast: 'माताबुक्स में सेव हो गया!',
        ttsOn: 'आवाज़ जवाब चालू',
        ttsOff: 'आवाज़ बंद',
        replay: 'फिर से सुनें',
        answerKicker: 'खाता जवाब',
        fields: { type: 'प्रकार', amount: 'राशि (₹)', customer: 'ग्राहक का नाम', date: 'तारीख', note: 'विवरण / नोट' },
      },
      credit: {
        title: 'ग्राहक उधार खाता',
        addCustomer: 'नया ग्राहक',
        totalPending: 'कुल बाकी उधार',
        activeCustomers: 'बाकी वाले ग्राहक',
        searchPlaceholder: 'ग्राहक का नाम खोजें…',
        payBtn: 'पैसा मिला',
        creditBtn: 'उधार दें',
        ledgerBtn: 'इतिहास',
        settled: 'चुकता',
        pending: 'बाकी',
        last: 'आखिरी:',
        noCustomers: 'कोई ग्राहक नहीं मिला।',
        custName: 'ग्राहक का नाम',
        phoneOpt: 'फ़ोन नंबर (वैकल्पिक)',
        saveCust: 'ग्राहक सेव करें',
        enterAmt: 'राशि (₹) लिखें',
      },
      history: {
        title: 'लेन-देन का इतिहास',
        searchPlaceholder: 'नाम, नोट या राशि से खोजें…',
        all: 'सभी',
        today: 'आज',
        week: 'इस सप्ताह',
        allTime: 'सभी समय',
        noTx: 'कोई लेन-देन नहीं मिला।',
        editTitle: 'लेन-देन सुधारें',
        saveChanges: 'बदलाव सेव करें',
        delTitle: 'लेन-देन हटाएं?',
        delDesc: 'इससे रिकॉर्ड हट जाएगा और ग्राहक का उधार व कुल हिसाब बदल जाएगा।',
        delBtn: 'हटाएं',
      },
      summary: {
        title: 'व्यापार सारांश',
        readAloud: 'सारांश सुनें',
        daily: 'दैनिक (आज)',
        weekly: 'साप्ताहिक (7 दिन)',
        sales: 'कुल बिक्री',
        expenses: 'कुल खर्च',
        creditGiven: 'दिया गया उधार',
        creditCollected: 'वसूला गया उधार',
        net: 'शुद्ध नकद',
        trend: '7 दिन की बिक्री और खर्च',
        pilotTitle: 'आवाज़ सहायक प्रदर्शन',
        pilotDesc: 'इस डिवाइस पर सही पुष्टि और डुप्लिकेट रोकथाम का रिकॉर्ड',
        voiceRate: 'आवाज़ से सेव',
        dupCaught: 'डुप्लिकेट रोके गए',
        exportCsv: 'CSV बैकअप डाउनलोड करें',
        resetDemo: 'नमूना डेटा रीसेट करें',
        resetConfirm: 'क्या आप असली नमूना बुक स्टोर डेटा वापस लाना चाहते हैं?',
      },
      samples: [
        { label: 'बिक्री + उधार', text: 'आज 2000 रुपये की किताबें बेची और रवि ने 500 रुपये की किताबें उधार ली' },
        { label: 'ग्राहक भुगतान', text: 'लक्ष्मी ने 400 रुपये उधार वापस दिया' },
        { label: 'दुकान खर्च', text: 'कॉपी और पेन के स्टॉक पर 650 रुपये खर्च किए' },
        { label: 'बिक्री पूछें', text: 'आज कितनी बिक्री हुई?' },
        { label: 'रवि का उधार पूछें', text: 'रवि का कितना उधार बाकी है?' },
      ],
    },
    te: {
      appName: 'మాటాబుక్స్',
      tagline: 'మాటలతో వ్యాపార ఖాతా',
      themeLight: 'లైట్',
      themeBlack: 'బ్లాక్',
      themeEmerald: 'ఎమరాల్డ్',
      themeMidnight: 'మిడ్‌నైట్',
      settings: {
        btn: 'సెట్టింగ్స్',
        sideBtn: 'సెట్టింగ్స్ & థీమ్స్',
        title: 'సెట్టింగ్స్ & థీమ్స్',
        myShop: 'నా దుకాణం',
        shopName: 'దుకాణం పేరు',
        chooseTheme: 'థీమ్ ఎంచుకోండి',
        textSize: 'అక్షర పరిమాణం (డెస్క్‌టాప్ & మొబైల్)',
        normal: 'సాధారణం',
        large: 'పెద్దది',
        tts: 'సమాధానాలు మరియు నిర్ధారణ బిగ్గరగా చదువు',
        autoConfirm: 'తర్వాత "అవును / వద్దు" కోసం వినండి',
        save: 'సెట్టింగ్స్ సేవ్ చేయండి',
        savedMsg: 'సెట్టింగ్స్ సేవ్ అయ్యాయి!',
      },
      nav: { home: 'హోమ్', voice: 'మాట్లాడు', credit: 'అప్పు', history: 'చరిత్ర', summary: 'సారాంశం' },
      types: { sale: 'అమ్మకం', expense: 'ఖర్చు', credit: 'అప్పు', payment: 'చెల్లింపు' },
      home: {
        greeting: 'నమస్కారం, వ్యాపారి గారు',
        subGreeting: 'టైప్ చేయకుండా మాటలతో రోజువారీ లెక్కలు రాయండి',
        ctaTitle: 'నొక్కి మాట్లాడండి',
        ctaHint: 'తెలుగు, హిందీ లేదా ఇంగ్లీష్‌లో మాట్లాడండి',
        todaySales: 'ఈ రోజు అమ్మకాలు',
        todayExpenses: 'ఈ రోజు ఖర్చులు',
        pendingCredit: 'రావాల్సిన అప్పు',
        netCash: 'ఈ రోజు నికర ఆదాయం',
        customersOwe: 'మంది బాకీ ఉన్నారు',
        quickQuestions: 'మీ ఖాతాను అడగండి',
        topCredit: 'కస్టమర్ల బాకీ వివరాలు',
        recentTx: 'ఇటీవలి లావాదేవీలు',
        viewAll: 'అన్నీ చూడండి →',
        noPending: 'కస్టమర్ల అప్పులన్నీ తీరిపోయాయి!',
        quickQs: ['ఈ రోజు ఎంత అమ్మకం జరిగింది?', 'రవి ఎంత అప్పు బాకీ ఉన్నాడు?', 'ఈ రోజు ఖర్చులు ఎంత?'],
      },
      voice: {
        title: 'వాయిస్ సహాయకుడు',
        subtitle: 'అమ్మకాలు, ఖర్చులు, అప్పులు, చెల్లింపులు చెప్పండి లేదా ప్రశ్న అడగండి',
        tapAndSpeak: 'నొక్కి మాట్లాడండి',
        listening: 'వింటున్నాను… సహజంగా మాట్లాడండి',
        hint: 'ఉదాహరణ: "ఈ రోజు 2,000 రూపాయల సరుకులు అమ్మాను"',
        tapToStop: 'ఆపడానికి నొక్కండి',
        typeInstead: 'టైప్ చేయండి (శబ్దం ఎక్కువగా ఉంటే)',
        hideKeyboard: 'టైపింగ్ దాచు',
        manualPlaceholder: 'ఇక్కడ టైప్ చేయండి, ఉదా: "రవి 500 రూపాయలు అప్పు తీసుకున్నాడు"',
        analyze: 'పరిశీలించి నిర్ధారించండి',
        trySamples: 'నమూనా వాయిస్ ఆదేశాన్ని ప్రయత్నించండి:',
        micUnavailTitle: 'ఈ బ్రౌజర్‌లో మైక్రోఫోన్ అందుబాటులో లేదు',
        micUnavailDesc: 'పర్వాలేదు! కింద టైప్ చేయండి లేదా నమూనా బటన్లను నొక్కండి.',
        micDeniedDesc: 'మైక్రోఫోన్ అనుమతి నిరాకరించబడింది. అనుమతి ఇవ్వండి లేదా కింద టైప్ చేయండి.',
        unclearTitle: 'క్షమించండి, స్పష్టంగా అర్థం కాలేదు',
        unclearDesc: 'బయట శబ్దం ఉండవచ్చు లేదా వివరాలు తక్కువగా ఉన్నాయి. దయచేసి మళ్ళీ చెప్పండి.',
        tryAgain: 'మళ్ళీ మాట్లాడండి',
        confirmTitle: 'సేవ్ చేసే ముందు నిర్ధారించండి',
        confirmSubtitle: 'మీరు నిర్ధారించే వరకు ఏదీ సేవ్ చేయబడదు',
        sayYesHint: '"అవును" అనండి లేదా కింద నిర్ధారించు నొక్కండి',
        listeningConfirm: '"అవును" లేదా "వద్దు" కోసం వింటున్నాను…',
        confirmSave: 'నిర్ధారించి సేవ్ చేయండి',
        confirmAll: 'అన్నీ సేవ్ చేయండి',
        saveAnyway: 'అయినా సేవ్ చేయండి',
        edit: 'మార్చు',
        cancel: 'రద్దు చేయండి',
        dupTitle: 'ఒకే లావాదేవీ మళ్ళీ వచ్చినట్లు ఉంది',
        dupDesc: 'ఇదే విధమైన లావాదేవీ ఈ రోజు ఇప్పటికే సేవ్ అయింది. కొత్తది అయితేనే సేవ్ చేయండి.',
        clarifyTitle: 'దయచేసి వివరాలను తనిఖీ చేయండి',
        missingAmount: 'సేవ్ చేసే ముందు సరైన మొత్తం (₹) నమోదు చేయండి.',
        missingCustomer: 'అప్పు లేదా చెల్లింపు కోసం కస్టమర్ పేరు నమోదు చేయండి.',
        savedToast: 'మాటాబుక్స్‌లో సేవ్ అయింది!',
        ttsOn: 'వాయిస్ సమాధానం ఆన్',
        ttsOff: 'వాయిస్ మ్యూట్',
        replay: 'మళ్ళీ వినండి',
        answerKicker: 'ఖాతా సమాధానం',
        fields: { type: 'రకం', amount: 'మొత్తం (₹)', customer: 'కస్టమర్ పేరు', date: 'తేదీ', note: 'వివరాలు / నోట్' },
      },
      credit: {
        title: 'కస్టమర్ల అప్పు ఖాతా',
        addCustomer: 'కొత్త కస్టమర్',
        totalPending: 'మొత్తం రావాల్సిన అప్పు',
        activeCustomers: 'బాకీ ఉన్న కస్టమర్లు',
        searchPlaceholder: 'కస్టమర్ పేరు వెతకండి…',
        payBtn: 'డబ్బు వచ్చింది',
        creditBtn: 'అప్పు ఇవ్వు',
        ledgerBtn: 'చరిత్ర',
        settled: 'తీరింది',
        pending: 'బాకీ',
        last: 'చివరిది:',
        noCustomers: 'కస్టమర్లు కనుగొనబడలేదు.',
        custName: 'కస్టమర్ పేరు',
        phoneOpt: 'ఫోన్ నంబర్ (ఐచ్ఛికం)',
        saveCust: 'కస్టమర్ సేవ్ చేయండి',
        enterAmt: 'మొత్తం (₹) నమోదు చేయండి',
      },
      history: {
        title: 'లావాదేవీల చరిత్ర',
        searchPlaceholder: 'పేరు, నోట్ లేదా మొత్తంతో వెతకండి…',
        all: 'అన్నీ',
        today: 'ఈ రోజు',
        week: 'ఈ వారం',
        allTime: 'అన్ని రోజులు',
        noTx: 'లావాదేవీలు ఏవీ లేవు.',
        editTitle: 'లావాదేవీ మార్చండి',
        saveChanges: 'మార్పులు సేవ్ చేయండి',
        delTitle: 'లావాదేవీ తొలగించాలా?',
        delDesc: 'ఇది రికార్డును తొలగిస్తుంది మరియు కస్టమర్ బాకీని అప్‌డేట్ చేస్తుంది.',
        delBtn: 'తొలగించు',
      },
      summary: {
        title: 'వ్యాపార సారాంశం',
        readAloud: 'సారాంశం వినండి',
        daily: 'రోజువారీ (ఈ రోజు)',
        weekly: 'వారపు (7 రోజులు)',
        sales: 'మొత్తం అమ్మకాలు',
        expenses: 'మొత్తం ఖర్చులు',
        creditGiven: 'ఇచ్చిన అప్పు',
        creditCollected: 'వసూలైన అప్పు',
        net: 'నికర నగదు',
        trend: '7 రోజుల అమ్మకాలు vs ఖర్చులు',
        pilotTitle: 'వాయిస్ సహాయక పనితీరు',
        pilotDesc: 'ఈ డివైజ్‌లో వాయిస్ నిర్ధారణలు మరియు డూప్లికేట్ నివారణ వివరాలు',
        voiceRate: 'వాయిస్ సేవ్ అయినవి',
        dupCaught: 'ఆపిన డూప్లికేట్లు',
        exportCsv: 'CSV బ్యాకప్ డౌన్‌లోడ్',
        resetDemo: 'నమూనా డేటా రీసెట్',
        resetConfirm: 'అసలు నమూనా బుక్ స్టోర్ డేటాను తిరిగి తీసుకురావాలా?',
      },
      samples: [
        { label: 'అమ్మకం + అప్పు', text: 'ఈ రోజు 2000 రూపాయల పుస్తకాలు అమ్మాను, రవి 500 రూపాయల పుస్తకాలు అప్పు తీసుకున్నాడు' },
        { label: 'కస్టమర్ చెల్లింపు', text: 'లక్ష్మి 400 రూపాయలు అప్పు చెల్లించింది' },
        { label: 'షాప్ ఖర్చు', text: 'నోట్‌బుక్స్ మరియు పెన్నుల స్టాక్ కోసం 650 రూపాయలు ఖర్చు పెట్టాను' },
        { label: 'అమ్మకం అడగండి', text: 'ఈ రోజు ఎంత అమ్మకం జరిగింది?' },
        { label: 'రవి బాకీ అడగండి', text: 'రవి ఎంత అప్పు బాకీ ఉన్నాడు?' },
      ],
    },
  };

  const THEMES = ['light', 'black', 'emerald', 'midnight'];

  const state = {
    lang: localStorage.getItem('maatabooks_lang') || 'en',
    theme: localStorage.getItem('maatabooks_theme') || 'light',
    textSize: localStorage.getItem('maatabooks_textsize') || 'normal',
    shopName: localStorage.getItem('maatabooks_shopname') || 'MaataBooks Book Store',
    screen: 'home',
    summaryPeriod: 'daily',
    historyType: 'all',
    historyDate: 'all',
    historySearch: '',
    creditSearch: '',
    ttsEnabled: localStorage.getItem('maatabooks_tts') !== 'false',
    autoConfirmVoice: localStorage.getItem('maatabooks_autoconfirm') !== 'false',
    transactions: [],
    customers: [],
    pilotMetrics: { voiceAttempted: 0, voiceSaved: 0, manualSaved: 0, duplicatesBlocked: 0, editsCount: 0 },
    drafts: null,
    lastInputMethod: 'voice',
    forceDupMode: false,
    lastAnswerSpoken: '',
    quickAction: null,
    editingTxId: null,
    deletingTxId: null,
    recognition: null,
    isListening: false,
    chatLog: [],
  };

  const SpeechRecognitionCtor = window.SpeechRecognition || window.webkitSpeechRecognition || null;

  function todayStr(offsetDays = 0) {
    const d = new Date();
    d.setDate(d.getDate() + offsetDays);
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function fmtINR(amount) {
    return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(Math.round(amount || 0));
  }

  function fmtDateLabel(dateStr) {
    if (dateStr === todayStr(0)) return state.lang === 'te' ? 'ఈ రోజు' : state.lang === 'hi' ? 'आज' : 'Today';
    if (dateStr === todayStr(-1)) return state.lang === 'te' ? 'నిన్న' : state.lang === 'hi' ? 'कल' : 'Yesterday';
    const [y, m, d] = dateStr.split('-').map(Number);
    const loc = state.lang === 'te' ? 'te-IN' : state.lang === 'hi' ? 'hi-IN' : 'en-IN';
    return new Date(y, m - 1, d).toLocaleDateString(loc, { day: 'numeric', month: 'short' });
  }

  function bcp47(lang) {
    return lang === 'te' ? 'te-IN' : lang === 'hi' ? 'hi-IN' : 'en-IN';
  }

  function speak(text, onEnd) {
    if (!state.ttsEnabled || !('speechSynthesis' in window) || !text) {
      if (onEnd) onEnd();
      return;
    }
    let finished = false;
    const done = () => {
      if (finished) return;
      finished = true;
      if (onEnd) onEnd();
    };
    try {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      const code = bcp47(state.lang);
      u.lang = code;
      u.rate = 0.96;
      const voices = window.speechSynthesis.getVoices();
      const match = voices.find((v) => v.lang.toLowerCase() === code.toLowerCase()) ||
        voices.find((v) => v.lang.toLowerCase().startsWith(code.split('-')[0]));
      if (match) u.voice = match;
      u.onend = done;
      u.onerror = done;
      window.speechSynthesis.speak(u);
      // Safety fallback in case browser speechSynthesis drops onend
      const estMs = Math.min(8000, Math.max(2200, text.length * 75));
      setTimeout(done, estMs);
    } catch {
      done();
    }
  }

  function showToast(msg) {
    const el = document.getElementById('global-toast');
    el.textContent = msg;
    el.classList.remove('hidden');
    setTimeout(() => el.classList.add('hidden'), 3000);
  }

  function setLoading(flag) {
    document.getElementById('loading-bar').classList.toggle('hidden', !flag);
  }

  // --- Multilingual Voice NLP ---
  const UNIT_WORDS = {
    zero: 0, one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10,
    eleven: 11, twelve: 12, thirteen: 13, fourteen: 14, fifteen: 15, sixteen: 16, seventeen: 17, eighteen: 18, nineteen: 19,
    twenty: 20, thirty: 30, forty: 40, fifty: 50, sixty: 60, seventy: 70, eighty: 80, ninety: 90,
    ek: 1, एक: 1, do: 2, दो: 2, teen: 3, तीन: 3, chaar: 4, चार: 4, paanch: 5, पांच: 5, पाँच: 5,
    chhah: 6, छह: 6, saat: 7, सात: 7, aath: 8, आठ: 8, nau: 9, नौ: 9,
    das: 10, दस: 10, bees: 20, बीस: 20, tees: 30, तीस: 30, chalis: 40, चालीस: 40,
    pachas: 50, पचास: 50, saath: 60, साठ: 60, sattar: 70, सत्तर: 70, assi: 80, अस्सी: 80, nabbe: 90, नब्बे: 90,
    okati: 1, oka: 1, ఒకటి: 1, ఒక: 1, rendu: 2, రెండు: 2, moodu: 3, మూడు: 3, naalugu: 4, నాలుగు: 4,
    aidu: 5, ఐదు: 5, aaru: 6, ఆరు: 6, edu: 7, ఏడు: 7, enimidi: 8, ఎనిమిది: 8, tommidi: 9, తొమ్మిది: 9,
    padi: 10, పది: 10, iravai: 20, ఇరవై: 20, muppai: 30, ముప్పై: 30, nalabhai: 40, నలభై: 40, yaabhai: 50, యాభై: 50,
  };
  const MULT_WORDS = {
    hundred: 100, sau: 100, सौ: 100, vanda: 100, vandalu: 100, వంద: 100, వందల: 100,
    thousand: 1000, hazaar: 1000, hazar: 1000, हजार: 1000, हज़ार: 1000, veyi: 1000, vela: 1000, వెయ్యి: 1000, వేల: 1000,
    lakh: 100000, lac: 100000, लाख: 100000, laksha: 100000, లక్ష: 100000,
  };
  const FRACTIONAL_THOUSANDS = { dedh: 1.5, डेढ़: 1.5, dhai: 2.5, ढाई: 2.5 };
  const STOP_WORDS = new Set([
    'today', 'yesterday', 'sold', 'sell', 'sale', 'sales', 'books', 'book', 'notebooks', 'textbooks', 'pens',
    'rupees', 'rupee', 'rs', 'credit', 'udhar', 'paid', 'payment', 'expense', 'spent', 'spend', 'worth',
    'purchased', 'bought', 'items', 'from', 'to', 'for', 'and', 'the', 'how', 'much', 'pending', 'aaj', 'kal',
    'rupaye', 'becha', 'liya', 'diya', 'kharch', 'ee', 'roju', 'appu', 'ammanu', 'entha',
  ]);
  const SCRIPT_NAMES = {
    रवि: 'Ravi', రవి: 'Ravi', लक्ष्मी: 'Lakshmi', లక్ష్మి: 'Lakshmi',
    सुरेश: 'Suresh', సురేష్: 'Suresh', अनीता: 'Anitha', అనిత: 'Anitha',
    रमेश: 'Ramesh', రమేష్: 'Ramesh', राजू: 'Raju', రాజు: 'Raju',
  };
  const COMMON_NAMES = ['ravi', 'lakshmi', 'suresh', 'anitha', 'anita', 'ramesh', 'raju', 'kiran', 'prakash', 'mahesh'];

  function normalizeDigits(str) {
    const dev = '०१२३४५६७८९';
    const tel = '౦౧౨౩౪౫౬౭౮౯';
    return str
      .replace(/[०-९]/g, (c) => String(dev.indexOf(c)))
      .replace(/[౦-౯]/g, (c) => String(tel.indexOf(c)));
  }

  function extractAmount(raw) {
    const text = normalizeDigits(raw).toLowerCase();
    const kMatch = text.match(/\b(\d+(?:\.\d+)?)\s*k\b/);
    if (kMatch) return Math.round(parseFloat(kMatch[1]) * 1000);
    const numMatches = [...text.matchAll(/(\d{1,3}(?:,\d{2,3})+|\d+(?:\.\d+)?)/g)];
    const nums = numMatches
      .map((m) => parseFloat(m[1].replace(/,/g, '')))
      .filter((n) => !Number.isNaN(n) && n > 0);
    if (nums.length > 0) {
      const first = numMatches[0];
      const afterWord = text.slice((first.index || 0) + first[0].length).trim().split(/\s+/)[0]?.replace(/[.,?!]/g, '');
      if (afterWord && MULT_WORDS[afterWord]) return Math.round(nums[0] * MULT_WORDS[afterWord]);
      return Math.round(nums[0]);
    }

    const tokens = text.replace(/[.,?!₹]/g, ' ').split(/\s+/).filter(Boolean);
    let total = 0; let current = 0; let found = false;
    for (let i = 0; i < tokens.length; i++) {
      const tok = tokens[i];
      if (FRACTIONAL_THOUSANDS[tok] !== undefined) {
        const next = tokens[i + 1];
        if (next && MULT_WORDS[next]) { total += FRACTIONAL_THOUSANDS[tok] * MULT_WORDS[next]; i++; }
        else current += FRACTIONAL_THOUSANDS[tok] * 1000;
        found = true;
      } else if (UNIT_WORDS[tok] !== undefined) { current += UNIT_WORDS[tok]; found = true; }
      else if (MULT_WORDS[tok] !== undefined) {
        const mult = MULT_WORDS[tok];
        if (current === 0) current = 1;
        if (mult >= 1000) { total += current * mult; current = 0; } else { current *= mult; }
        found = true;
      } else if (found && current > 0) break;
    }
    return found && (total + current) > 0 ? Math.round(total + current) : null;
  }

  function extractCustomer(raw) {
    const lower = raw.toLowerCase();
    for (const c of state.customers) {
      if (c.name && lower.includes(c.name.toLowerCase())) return c.name;
    }
    for (const [k, v] of Object.entries(SCRIPT_NAMES)) {
      if (raw.includes(k)) return v;
    }
    for (const n of COMMON_NAMES) {
      if (new RegExp(`(?:^|\\s)${n}(?:$|\\s|[.,?!])`, 'i').test(lower)) {
        return n[0].toUpperCase() + n.slice(1);
      }
    }
    const patterns = [
      /(?:from|to|by|for)\s+([A-Z][a-z]{2,18})/,
      /([A-Z][a-z]{2,18})\s+(?:purchased|bought|took|paid|gave|returned|owes)/,
      /([a-zA-Z]{3,18})\s+(?:ne|ko|ka|ki|garu)\s+/i,
    ];
    for (const pat of patterns) {
      const m = raw.match(pat);
      if (m && m[1] && !STOP_WORDS.has(m[1].toLowerCase())) {
        return m[1][0].toUpperCase() + m[1].slice(1).toLowerCase();
      }
    }
    return '';
  }

  function extractDate(raw) {
    const lower = raw.toLowerCase();
    if (/\byesterday\b|\bninna\b/.test(lower) || lower.includes('నిన్న') || (/\bkal\b/.test(lower) && !lower.includes('aaj'))) {
      return todayStr(-1);
    }
    return todayStr(0);
  }

  function detectType(seg, hasCustomer) {
    const l = seg.toLowerCase();
    const isCredit = /\b(credit|udhar|udhari|udhaar|baaki|baki|appu|teesukunnadu|teesukundi)\b/.test(l) || l.includes('उधार') || l.includes('बाकी') || l.includes('అప్పు') || l.includes('బాకీ');
    const isPay = /\b(paid|payment|received|returned|settled|vasool|vasooli|jama|wapas|ichadu|ichindi|chellinchadu|chellinchindi)\b/.test(l) || l.includes('वापस') || l.includes('जमा') || l.includes('చెల్లించ') || l.includes('ఇచ్చా') || l.includes('ఇచ్చి');
    const isExp = /\b(expense|expenses|spent|spend|rent|stock|paper|ink|printing|distributor|bill|kharch|kharcha|kharida|kharchu|konnanu|aindi)\b/.test(l) || l.includes('खर्च') || l.includes('खर्चा') || l.includes('खरीदा') || l.includes('ఖర్చు') || l.includes('కొన్నా');
    const isSale = /\b(sold|sell|sale|sales|bikri|becha|bechi|ammanu|ammina|ammakam)\b/.test(l) || l.includes('बिक्री') || l.includes('बेचा') || l.includes('అమ్మా') || l.includes('అమ్మకం');

    if (isPay && !l.includes('on credit') && !l.includes('అప్పు తీసుకు') && !l.includes('teesuk')) return isExp && !hasCustomer ? 'expense' : 'payment';
    if (isCredit) return 'credit';
    if (isExp) return 'expense';
    if (isSale) return 'sale';
    return hasCustomer ? 'credit' : 'sale';
  }

  function parseVoice(raw, recognitionConfidence = 0.92) {
    const text = (raw || '').trim();
    if (!text || text.length < 2 || /^(um+|uh+|ah+|hmm+|test)$/i.test(text)) return { kind: 'unclear' };

    const l = text.toLowerCase();
    // Voice undo / delete last entry (always asks confirmation via modal)
    if (/\b(undo last|delete last|remove last)\b/.test(l)) {
      return { kind: 'undo_last' };
    }
    // Voice read summary command
    if (/^(read|speak|tell)\s+(today'?s?\s+)?summary\b/.test(l)) {
      return { kind: 'query', intent: 'today_summary' };
    }
    // Voice navigation shortcuts
    if (/^(open|show|go to)\s+(home|credit|history|summary)\b/.test(l)) {
      const target = l.match(/\b(home|credit|history|summary)\b/)[1];
      return { kind: 'nav', target };
    }
    const isQ = l.includes('?') || /\b(how much|what|tell me|weekly|kitna|kitni|entha|balance)\b/.test(l) || l.includes('कितना') || l.includes('कितनी') || l.includes('ఎంత');
    if (isQ) {
      const cust = extractCustomer(text);
      const asksCredit = /\b(credit|udhar|baaki|baki|pending|balance|appu)\b/.test(l) || l.includes('उधार') || l.includes('बाकी') || l.includes('అప్పు') || l.includes('బాకీ');
      if (asksCredit && cust) return { kind: 'query', intent: 'customer_credit', customerName: cust };
      if (asksCredit) return { kind: 'query', intent: 'total_pending' };
      if (/\b(week|weekly|7 days|saptah|varam)\b/.test(l) || l.includes('सप्ताह') || l.includes('వారం')) return { kind: 'query', intent: 'weekly_summary' };
      if (/\b(expense|expenses|spent|kharch|kharchu)\b/.test(l) || l.includes('खर्च') || l.includes('ఖర్చు')) return { kind: 'query', intent: 'today_expenses' };
      if (/\b(sold|sell|sale|sales|bikri|becha|ammanu|ammakam)\b/.test(l) || l.includes('बिक्री') || l.includes('అమ్మకం')) return { kind: 'query', intent: 'today_sales' };
      return { kind: 'query', intent: 'today_summary' };
    }

    const parts = text.split(/(?:,\s*and\s+|\s+and\s+|\s+aur\s+|\s+और\s+|\s+మరియు\s+|;\s*)/i).map((s) => s.trim()).filter(Boolean);
    const segments = parts.length > 1 && parts.filter((p) => extractAmount(p) > 0).length >= 2 ? parts : [text];

    const drafts = segments.map((seg, idx) => {
      const amount = extractAmount(seg);
      const customerName = extractCustomer(seg);
      const type = detectType(seg, Boolean(customerName));
      const lowConf = recognitionConfidence > 0 && recognitionConfidence < 0.55;
      const needsClarification = !amount || amount <= 0 || ((type === 'credit' || type === 'payment') && !customerName) || lowConf;
      return {
        tempId: `d-${Date.now()}-${idx}`,
        type,
        amount,
        customerName,
        date: extractDate(seg),
        note: seg.slice(0, 60),
        rawTranscript: seg,
        confidence: recognitionConfidence,
        needsClarification,
        clarificationReason: !amount ? 'missingAmount' : (type === 'credit' || type === 'payment') && !customerName ? 'missingCustomer' : lowConf ? 'lowConfidence' : null,
      };
    });

    if (drafts.every((d) => !d.amount && !d.customerName && d.type === 'sale')) return { kind: 'unclear' };
    return { kind: 'transactions', drafts };
  }

  function readbackSentence(d) {
    const amt = d.amount ? Math.round(d.amount) : 0;
    if (state.lang === 'te') {
      if (!amt) return 'మొత్తం స్పష్టంగా లేదు. దయచేసి వివరాలు నమోదు చేయండి.';
      const c = d.customerName ? `${d.customerName} పేరు మీద ` : '';
      return `${c}${amt} రూపాయల ${TRANSLATIONS.te.types[d.type]} అని అర్థం చేసుకున్నాను. సేవ్ చేయాలా?`;
    }
    if (state.lang === 'hi') {
      if (!amt) return 'राशि साफ़ नहीं है। कृपया सही जानकारी भरें।';
      const c = d.customerName ? `${d.customerName} के नाम पर ` : '';
      return `मैंने ${c}${amt} रुपये का ${TRANSLATIONS.hi.types[d.type]} समझा है। क्या सेव कर दूँ?`;
    }
    if (!amt) return 'Amount is unclear. Please enter the amount before saving.';
    const custText = d.customerName ? ` (${d.customerName})` : '';
    return `I understood a ${d.type} of ${fmtINR(amt)}${custText}. Should I save it?`;
  }

  function isDuplicate(draft) {
    if (!draft.amount) return false;
    const c = (draft.customerName || '').trim().toLowerCase();
    return state.transactions.some((tx) =>
      tx.type === draft.type &&
      Math.round(tx.amount) === Math.round(draft.amount) &&
      tx.date === draft.date &&
      (tx.customerName || '').trim().toLowerCase() === c
    );
  }

  function answerQuery(q) {
    const today = todayStr(0);
    const todayTx = state.transactions.filter((t) => t.date === today);
    const sum = (tp) => todayTx.filter((t) => t.type === tp).reduce((a, b) => a + b.amount, 0);
    const sales = sum('sale');
    const exp = sum('expense');
    const pendingTotal = state.customers.reduce((a, c) => a + Math.max(0, c.pendingBalance), 0);

    if (q.intent === 'customer_credit') {
      const match = state.customers.find((c) => c.name.toLowerCase() === q.customerName.toLowerCase());
      const bal = match ? Math.max(0, match.pendingBalance) : 0;
      const name = match ? match.name : q.customerName;
      return {
        headline: state.lang === 'te' ? `${name} బాకీ` : state.lang === 'hi' ? `${name} का बाकी उधार` : `${name}'s Pending Credit`,
        value: fmtINR(bal),
        spoken: state.lang === 'te'
          ? `${name} దగ్గర నుండి ${bal} రూపాయల అప్పు రావాల్సి ఉంది.`
          : state.lang === 'hi'
          ? `${name} पर ${bal} रुपये का उधार बाकी है।`
          : `${name} has ${bal} rupees of credit pending.`,
        detail: match ? `${fmtINR(match.totalCredit)} credit • ${fmtINR(match.totalPayments)} paid` : '',
      };
    }
    if (q.intent === 'today_expenses') {
      return {
        headline: TRANSLATIONS[state.lang].home.todayExpenses,
        value: fmtINR(exp),
        spoken: state.lang === 'te'
          ? `ఈ రోజు మొత్తం ఖర్చులు ${exp} రూపాయలు.`
          : state.lang === 'hi'
          ? `आज कुल खर्च ${exp} रुपये हुआ है।`
          : `Your total expenses today are ${exp} rupees.`,
        detail: '',
      };
    }
    if (q.intent === 'total_pending') {
      return {
        headline: TRANSLATIONS[state.lang].credit.totalPending,
        value: fmtINR(pendingTotal),
        spoken: state.lang === 'te'
          ? `మొత్తం రావాల్సిన అప్పు ${pendingTotal} రూపాయలు.`
          : state.lang === 'hi'
          ? `कुल बाकी उधार ${pendingTotal} रुपये है।`
          : `Total pending credit is ${pendingTotal} rupees.`,
        detail: '',
      };
    }
    if (q.intent === 'weekly_summary') {
      const wkDays = new Set(Array.from({ length: 7 }, (_, i) => todayStr(i - 6)));
      const wkTx = state.transactions.filter((t) => wkDays.has(t.date));
      const wkSales = wkTx.filter((t) => t.type === 'sale').reduce((a, b) => a + b.amount, 0);
      const wkExp = wkTx.filter((t) => t.type === 'expense').reduce((a, b) => a + b.amount, 0);
      return {
        headline: TRANSLATIONS[state.lang].summary.weekly,
        value: fmtINR(wkSales),
        spoken: state.lang === 'te'
          ? `ఈ వారం మొత్తం అమ్మకాలు ${wkSales} రూపాయలు, ఖర్చులు ${wkExp} రూపాయలు.`
          : state.lang === 'hi'
          ? `इस सप्ताह कुल बिक्री ${wkSales} रुपये और खर्च ${wkExp} रुपये रहा।`
          : `In the last 7 days, total sales are ${wkSales} rupees and expenses are ${wkExp} rupees.`,
        detail: `${TRANSLATIONS[state.lang].summary.expenses}: ${fmtINR(wkExp)} • ${TRANSLATIONS[state.lang].summary.net}: ${fmtINR(wkSales - wkExp)}`,
      };
    }
    return {
      headline: TRANSLATIONS[state.lang].home.todaySales,
      value: fmtINR(sales),
      spoken: state.lang === 'te'
        ? `ఈ రోజు మీరు ${sales} రూపాయల అమ్మకాలు చేశారు.`
        : state.lang === 'hi'
        ? `आज आपकी कुल बिक्री ${sales} रुपये हुई है।`
        : `You sold goods worth ${sales} rupees today.`,
      detail: `${TRANSLATIONS[state.lang].home.todayExpenses}: ${fmtINR(exp)}`,
    };
  }

  // --- API Sync ---
  async function loadState() {
    setLoading(true);
    try {
      const res = await fetch('/api/state');
      if (res.status === 401) { window.location.href = '/login'; return; }
      if (!res.ok) throw new Error('API failed');
      const data = await res.json();
      state.transactions = data.transactions || [];
      state.customers = data.customers || [];
      state.pilotMetrics = data.pilotMetrics || state.pilotMetrics;
      if (data.user && data.user.shopName && !localStorage.getItem('maatabooks_shopname')) {
        state.shopName = data.user.shopName;
      }
    } catch {
      showToast('Could not connect to server');
    } finally {
      setLoading(false);
      renderAll();
    }
  }

  async function saveItems(items, force = false) {
    setLoading(true);
    try {
      const res = await fetch('/api/transactions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ items, force }),
      });
      if (res.status === 401) { window.location.href = '/login'; return false; }
      if (res.status === 409) {
        state.forceDupMode = true;
        renderVoiceDrafts();
        loadState();
        return false;
      }
      if (!res.ok) throw new Error('Save failed');
      const data = await res.json();
      state.transactions = data.transactions;
      state.customers = data.customers;
      state.pilotMetrics = data.pilotMetrics;
      return true;
    } finally {
      setLoading(false);
    }
  }

  // --- Rendering ---
  function applyThemeAndLang() {
    if (!THEMES.includes(state.theme)) state.theme = 'light';
    document.documentElement.setAttribute('data-theme', state.theme);
    document.documentElement.setAttribute('data-textsize', state.textSize);
    localStorage.setItem('maatabooks_theme', state.theme);
    localStorage.setItem('maatabooks_textsize', state.textSize);
    localStorage.setItem('maatabooks_shopname', state.shopName);
    localStorage.setItem('maatabooks_tts', String(state.ttsEnabled));
    localStorage.setItem('maatabooks_autoconfirm', String(state.autoConfirmVoice));
    localStorage.setItem('maatabooks_lang', state.lang);

    const t = TRANSLATIONS[state.lang];
    const themeLabels = {
      light: t.themeLight,
      black: t.themeBlack,
      emerald: t.themeEmerald,
      midnight: t.themeMidnight,
    };
    document.getElementById('app-title').textContent = t.appName;
    document.getElementById('app-tagline').textContent = state.shopName || t.tagline;
    document.getElementById('theme-toggle-label').textContent = themeLabels[state.theme] || t.themeLight;

    // Settings & Desktop Sidebar labels
    document.getElementById('lbl-settings-btn').textContent = t.settings.btn;
    document.getElementById('lbl-side-settings').textContent = t.settings.sideBtn;
    document.getElementById('sidebar-shop-kicker').textContent = t.settings.myShop;
    document.getElementById('sidebar-shop-name').textContent = state.shopName || t.appName;
    document.getElementById('modal-settings-title').textContent = t.settings.title;
    document.getElementById('lbl-setting-shop').textContent = t.settings.shopName;
    document.getElementById('lbl-setting-theme').textContent = t.settings.chooseTheme;
    document.getElementById('swatch-light').textContent = t.themeLight;
    document.getElementById('swatch-black').textContent = t.themeBlack;
    document.getElementById('swatch-emerald').textContent = t.themeEmerald;
    document.getElementById('swatch-midnight').textContent = t.themeMidnight;
    document.getElementById('lbl-setting-textsize').textContent = t.settings.textSize;
    document.getElementById('textsize-normal-btn').textContent = t.settings.normal;
    document.getElementById('textsize-large-btn').textContent = t.settings.large;
    document.getElementById('lbl-setting-tts').textContent = t.settings.tts;
    document.getElementById('lbl-setting-autoconfirm').textContent = t.settings.autoConfirm;
    document.getElementById('btn-save-settings').textContent = t.settings.save;

    document.querySelectorAll('.theme-swatch').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.themeChoice === state.theme);
    });
    document.getElementById('textsize-normal-btn').classList.toggle('active', state.textSize === 'normal');
    document.getElementById('textsize-large-btn').classList.toggle('active', state.textSize === 'large');

    document.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.lang === state.lang);
    });

    // Nav labels (Mobile + Desktop Sidebar)
    document.getElementById('nav-home').textContent = t.nav.home;
    document.getElementById('nav-credit').textContent = t.nav.credit;
    document.getElementById('nav-voice').textContent = t.nav.voice;
    document.getElementById('nav-history').textContent = t.nav.history;
    document.getElementById('nav-summary').textContent = t.nav.summary;
    document.getElementById('side-nav-home').textContent = t.nav.home;
    document.getElementById('side-nav-credit').textContent = t.nav.credit;
    document.getElementById('side-nav-voice').textContent = t.nav.voice;
    document.getElementById('side-nav-history').textContent = t.nav.history;
    document.getElementById('side-nav-summary').textContent = t.nav.summary;

    // Home labels
    document.getElementById('home-greeting').textContent = t.home.greeting;
    document.getElementById('home-subgreeting').textContent = t.home.subGreeting;
    document.getElementById('home-cta-title').textContent = t.home.ctaTitle;
    document.getElementById('home-cta-hint').textContent = t.home.ctaHint;
    document.getElementById('lbl-today-sales').textContent = t.home.todaySales;
    document.getElementById('lbl-today-expenses').textContent = t.home.todayExpenses;
    document.getElementById('lbl-pending-credit').textContent = t.home.pendingCredit;
    document.getElementById('lbl-net-cash').textContent = t.home.netCash;
    document.getElementById('lbl-quick-questions').textContent = t.home.quickQuestions;
    document.getElementById('lbl-top-credit').textContent = t.home.topCredit;
    document.getElementById('lbl-recent-tx').textContent = t.home.recentTx;
    document.getElementById('home-view-credit').textContent = t.home.viewAll;
    document.getElementById('home-view-history').textContent = t.home.viewAll;

    // Voice labels
    document.getElementById('voice-title').textContent = t.voice.title;
    document.getElementById('voice-subtitle').textContent = t.voice.subtitle;
    document.getElementById('tts-label').textContent = state.ttsEnabled ? t.voice.ttsOn : t.voice.ttsOff;
    document.getElementById('mic-unavail-title').textContent = t.voice.micUnavailTitle;
    document.getElementById('mic-unavail-desc').textContent = t.voice.micUnavailDesc;
    document.getElementById('mic-status-title').textContent = state.isListening ? t.voice.listening : t.voice.tapAndSpeak;
    document.getElementById('mic-status-hint').textContent = state.isListening ? t.voice.tapToStop : t.voice.hint;
    document.getElementById('manual-input').placeholder = t.voice.manualPlaceholder;
    document.getElementById('manual-submit-btn').textContent = t.voice.analyze;
    document.getElementById('unclear-title').textContent = t.voice.unclearTitle;
    document.getElementById('unclear-desc').textContent = t.voice.unclearDesc;
    document.getElementById('unclear-retry-btn').textContent = t.voice.tryAgain;
    document.getElementById('unclear-type-btn').textContent = t.voice.typeInstead;
    document.getElementById('answer-kicker').textContent = t.voice.answerKicker;
    document.getElementById('replay-answer-label').textContent = t.voice.replay;
    document.getElementById('confirm-title').textContent = t.voice.confirmTitle;
    document.getElementById('confirm-subtitle').textContent = t.voice.confirmSubtitle;
    document.getElementById('voice-confirm-listening-text').textContent = t.voice.listeningConfirm;
    document.getElementById('say-yes-hint').textContent = t.voice.sayYesHint;
    document.getElementById('confirm-cancel-btn').textContent = t.voice.cancel;
    document.getElementById('lbl-try-samples').textContent = t.voice.trySamples;

    // Credit, History, Summary labels
    document.getElementById('credit-title').textContent = t.credit.title;
    document.getElementById('lbl-add-customer').textContent = t.credit.addCustomer;
    document.getElementById('lbl-credit-total-pending').textContent = t.credit.totalPending;
    document.getElementById('lbl-credit-active').textContent = t.credit.activeCustomers;
    document.getElementById('credit-search-input').placeholder = t.credit.searchPlaceholder;
    document.getElementById('history-title').textContent = t.history.title;
    document.getElementById('history-search-input').placeholder = t.history.searchPlaceholder;
    document.getElementById('summary-title').textContent = t.summary.title;
    document.getElementById('lbl-read-summary').textContent = t.summary.readAloud;
    document.getElementById('period-daily-btn').textContent = t.summary.daily;
    document.getElementById('period-weekly-btn').textContent = t.summary.weekly;
    document.getElementById('lbl-sum-sales').textContent = t.summary.sales;
    document.getElementById('lbl-sum-expenses').textContent = t.summary.expenses;
    document.getElementById('lbl-sum-credit-given').textContent = t.summary.creditGiven;
    document.getElementById('lbl-sum-credit-collected').textContent = t.summary.creditCollected;
    document.getElementById('lbl-sum-net').textContent = t.summary.net;
    document.getElementById('lbl-seven-day-trend').textContent = t.summary.trend;
    document.getElementById('legend-sale').textContent = t.types.sale;
    document.getElementById('legend-expense').textContent = t.types.expense;
    document.getElementById('lbl-pilot-title').textContent = t.summary.pilotTitle;
    document.getElementById('lbl-pilot-desc').textContent = t.summary.pilotDesc;
    document.getElementById('lbl-voice-rate').textContent = t.summary.voiceRate;
    document.getElementById('lbl-dup-blocked').textContent = t.summary.dupCaught;
    document.getElementById('lbl-export-csv').textContent = t.summary.exportCsv;
    document.getElementById('lbl-reset-demo').textContent = t.summary.resetDemo;

    if (!SpeechRecognitionCtor) {
      document.getElementById('mic-unavailable-box').classList.remove('hidden');
      document.getElementById('manual-form').classList.remove('hidden');
    }
  }

  function renderHome() {
    const t = TRANSLATIONS[state.lang];
    const today = todayStr(0);
    const todayTx = state.transactions.filter((tx) => tx.date === today);
    const sales = todayTx.filter((x) => x.type === 'sale').reduce((a, b) => a + b.amount, 0);
    const exp = todayTx.filter((x) => x.type === 'expense').reduce((a, b) => a + b.amount, 0);
    const coll = todayTx.filter((x) => x.type === 'payment').reduce((a, b) => a + b.amount, 0);
    const pendingTotal = state.customers.reduce((a, c) => a + Math.max(0, c.pendingBalance), 0);
    const owingCount = state.customers.filter((c) => c.pendingBalance > 0).length;

    document.getElementById('val-today-sales').textContent = fmtINR(sales);
    document.getElementById('val-today-expenses').textContent = fmtINR(exp);
    document.getElementById('val-pending-credit').textContent = fmtINR(pendingTotal);
    document.getElementById('val-owing-count').textContent = `${owingCount} ${t.home.customersOwe}`;
    document.getElementById('val-net-cash').textContent = fmtINR(sales + coll - exp);

    const qWrap = document.getElementById('quick-questions-list');
    qWrap.innerHTML = '';
    t.home.quickQs.forEach((q) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'chip-btn';
      btn.textContent = `“${q}”`;
      btn.onclick = () => {
        switchScreen('voice');
        handleUtterance(q, 'manual');
      };
      qWrap.appendChild(btn);
    });

    const cWrap = document.getElementById('home-credit-list');
    const pendingList = state.customers.filter((c) => c.pendingBalance > 0).slice(0, 4);
    cWrap.innerHTML = pendingList.length
      ? pendingList.map((c) => `
        <div class="row-item">
          <div>
            <strong>${c.name}</strong>
            <div class="page-subtitle">${c.lastActivityDate ? `${t.credit.last} ${fmtDateLabel(c.lastActivityDate)}` : ''}</div>
          </div>
          <span class="badge badge-inverse">${fmtINR(c.pendingBalance)}</span>
        </div>`).join('')
      : `<p class="page-subtitle">${t.home.noPending}</p>`;

    const rWrap = document.getElementById('home-recent-list');
    rWrap.innerHTML = state.transactions.length
      ? state.transactions.slice(0, 4).map((tx) => `
      <div class="row-item">
        <div>
          <span class="badge">${t.types[tx.type]}</span>
          ${tx.customerName ? `<strong> ${tx.customerName}</strong>` : ''}
          <div class="page-subtitle">${tx.note}</div>
        </div>
        <div class="right-align">
          <strong>${fmtINR(tx.amount)}</strong>
          <div class="page-subtitle">${fmtDateLabel(tx.date)}</div>
        </div>
      </div>`).join('')
      : `<p class="page-subtitle">${t.history.noTx}</p>`;
  }

  function renderVoiceSamples() {
    const t = TRANSLATIONS[state.lang];
    const sWrap = document.getElementById('voice-samples-list');
    sWrap.innerHTML = '';
    t.samples.forEach((s) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'chip-btn';
      btn.textContent = s.label;
      btn.onclick = () => handleUtterance(s.text, 'voice');
      sWrap.appendChild(btn);
    });
  }

  function renderVoiceDrafts() {
    const t = TRANSLATIONS[state.lang];
    const panel = document.getElementById('confirm-panel');
    const container = document.getElementById('drafts-container');
    if (!state.drafts || state.drafts.length === 0) {
      panel.classList.add('hidden');
      return;
    }
    panel.classList.remove('hidden');
    container.innerHTML = '';

    let anyDup = state.forceDupMode;
    state.drafts.forEach((d, idx) => {
      const dup = isDuplicate(d);
      if (dup) anyDup = true;
      const card = document.createElement('div');
      card.className = 'draft-card';
      card.innerHTML = `
        <div class="card-header">
          <strong>${readbackSentence(d)}</strong>
          <button type="button" class="icon-btn toggle-edit-btn">${t.voice.edit}</button>
        </div>
        <div>
          <span class="badge badge-inverse">${t.types[d.type]}</span>
          <strong style="font-size:20px; margin-left:8px;">${d.amount ? fmtINR(d.amount) : '₹ ?'}</strong>
          ${d.customerName ? `<span class="badge" style="margin-left:6px;">${d.customerName}</span>` : ''}
        </div>
        ${(d.type === 'credit' || d.type === 'payment') && state.customers.length ? `
          <div class="customer-chip-row">
            ${state.customers.slice(0, 6).map((c) => `
              <button type="button" class="customer-pick-chip ${d.customerName && d.customerName.toLowerCase() === c.name.toLowerCase() ? 'active' : ''}" data-pick-cust="${c.name}">
                ${c.name}
              </button>
            `).join('')}
          </div>` : ''}
        ${d.needsClarification ? `<div class="alert-box"><strong>${t.voice.clarifyTitle}</strong><div>${d.clarificationReason === 'missingCustomer' ? t.voice.missingCustomer : t.voice.missingAmount}</div></div>` : ''}
        ${dup ? `<div class="dup-box"><strong>${t.voice.dupTitle}</strong><div>${t.voice.dupDesc}</div></div>` : ''}
        <div class="draft-edit-grid ${d.needsClarification ? '' : 'hidden'}">
          <div>
            <label>${t.voice.fields.type}</label>
            <select data-field="type">
              <option value="sale" ${d.type === 'sale' ? 'selected' : ''}>${t.types.sale}</option>
              <option value="expense" ${d.type === 'expense' ? 'selected' : ''}>${t.types.expense}</option>
              <option value="credit" ${d.type === 'credit' ? 'selected' : ''}>${t.types.credit}</option>
              <option value="payment" ${d.type === 'payment' ? 'selected' : ''}>${t.types.payment}</option>
            </select>
          </div>
          <div>
            <label>${t.voice.fields.amount}</label>
            <input type="number" min="1" data-field="amount" value="${d.amount || ''}" />
          </div>
          <div>
            <label>${t.voice.fields.customer}</label>
            <input type="text" data-field="customerName" value="${d.customerName || ''}" />
          </div>
          <div>
            <label>${t.voice.fields.date}</label>
            <input type="date" data-field="date" value="${d.date}" />
          </div>
          <div class="full-span">
            <label>${t.voice.fields.note}</label>
            <input type="text" data-field="note" value="${d.note}" />
          </div>
        </div>
      `;

      const editGrid = card.querySelector('.draft-edit-grid');
      card.querySelector('.toggle-edit-btn').onclick = () => editGrid.classList.toggle('hidden');
      card.querySelectorAll('[data-pick-cust]').forEach((chip) => {
        chip.onclick = () => {
          state.drafts[idx].customerName = chip.dataset.pickCust;
          state.drafts[idx].needsClarification = !state.drafts[idx].amount || state.drafts[idx].amount <= 0;
          state.drafts[idx].clarificationReason = state.drafts[idx].needsClarification ? 'missingAmount' : null;
          renderVoiceDrafts();
        };
      });
      editGrid.querySelectorAll('input, select').forEach((inp) => {
        inp.addEventListener('input', (e) => {
          const f = e.target.dataset.field;
          const val = f === 'amount' ? (e.target.value ? Number(e.target.value) : null) : e.target.value;
          state.drafts[idx][f] = val;
          state.drafts[idx].needsClarification = !state.drafts[idx].amount ||
            ((state.drafts[idx].type === 'credit' || state.drafts[idx].type === 'payment') && !state.drafts[idx].customerName.trim());
        });
      });
      container.appendChild(card);
    });

    const saveBtn = document.getElementById('confirm-save-btn');
    saveBtn.textContent = anyDup ? t.voice.saveAnyway : (state.drafts.length > 1 ? t.voice.confirmAll : t.voice.confirmSave);
    saveBtn.className = anyDup ? 'danger-btn' : 'primary-btn';
    state.forceDupMode = anyDup;
  }

  function renderCredit() {
    const t = TRANSLATIONS[state.lang];
    const total = state.customers.reduce((a, c) => a + Math.max(0, c.pendingBalance), 0);
    const owing = state.customers.filter((c) => c.pendingBalance > 0).length;
    document.getElementById('val-credit-total-pending').textContent = fmtINR(total);
    document.getElementById('val-credit-active-count').textContent = String(owing);

    const q = state.creditSearch.trim().toLowerCase();
    const list = state.customers.filter((c) => !q || c.name.toLowerCase().includes(q));
    const wrap = document.getElementById('credit-customers-list');
    wrap.innerHTML = '';

    if (!list.length) {
      wrap.innerHTML = `<div class="card"><p class="page-subtitle">${t.credit.noCustomers}</p></div>`;
      return;
    }

    list.forEach((c) => {
      const settled = c.pendingBalance <= 0;
      const el = document.createElement('div');
      el.className = 'customer-card';
      el.innerHTML = `
        <div class="tx-row">
          <div>
            <strong>${c.name}</strong>
            <div class="page-subtitle">${c.phone ? `${c.phone} • ` : ''}${c.lastActivityDate ? `${t.credit.last} ${fmtDateLabel(c.lastActivityDate)}` : ''}</div>
          </div>
          <div class="right-align">
            <span class="badge ${settled ? '' : 'badge-inverse'}">${settled ? t.credit.settled : fmtINR(c.pendingBalance)}</span>
            ${settled ? '' : `<div class="page-subtitle">${t.credit.pending}</div>`}
          </div>
        </div>
        <div class="customer-actions">
          <button type="button" class="pay-btn">${t.credit.payBtn}</button>
          <button type="button" class="cred-btn">${t.credit.creditBtn}</button>
          <button type="button" class="hist-btn">${t.credit.ledgerBtn}</button>
        </div>
      `;
      el.querySelector('.pay-btn').onclick = () => openQuickCreditModal(c, 'payment');
      el.querySelector('.cred-btn').onclick = () => openQuickCreditModal(c, 'credit');
      el.querySelector('.hist-btn').onclick = () => {
        state.historySearch = c.name;
        document.getElementById('history-search-input').value = c.name;
        switchScreen('history');
      };
      wrap.appendChild(el);
    });
  }

  function renderHistory() {
    const t = TRANSLATIONS[state.lang];
    const typeWrap = document.getElementById('history-type-filters');
    typeWrap.innerHTML = '';
    ['all', 'sale', 'expense', 'credit', 'payment'].forEach((tp) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = `filter-pill ${state.historyType === tp ? 'active' : ''}`;
      b.textContent = tp === 'all' ? t.history.all : t.types[tp];
      b.onclick = () => { state.historyType = tp; renderHistory(); };
      typeWrap.appendChild(b);
    });

    const dateWrap = document.getElementById('history-date-filters');
    dateWrap.innerHTML = '';
    [['today', t.history.today], ['week', t.history.week], ['all', t.history.allTime]].forEach(([id, lbl]) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = `filter-pill ${state.historyDate === id ? 'active' : ''}`;
      b.textContent = lbl;
      b.onclick = () => { state.historyDate = id; renderHistory(); };
      dateWrap.appendChild(b);
    });

    const today = todayStr(0);
    const weekStart = todayStr(-6);
    const q = state.historySearch.trim().toLowerCase();
    const list = state.transactions.filter((tx) => {
      if (state.historyType !== 'all' && tx.type !== state.historyType) return false;
      if (state.historyDate === 'today' && tx.date !== today) return false;
      if (state.historyDate === 'week' && (tx.date < weekStart || tx.date > today)) return false;
      if (q && !`${tx.customerName || ''} ${tx.note} ${tx.amount}`.toLowerCase().includes(q)) return false;
      return true;
    });

    const wrap = document.getElementById('history-list');
    wrap.innerHTML = '';
    if (!list.length) {
      wrap.innerHTML = `<div class="card"><p class="page-subtitle">${t.history.noTx}</p></div>`;
      return;
    }

    list.forEach((tx) => {
      const card = document.createElement('div');
      card.className = 'tx-card';
      card.innerHTML = `
        <div class="tx-row">
          <div>
            <span class="badge">${t.types[tx.type]}</span>
            ${tx.customerName ? `<strong> ${tx.customerName}</strong>` : ''}
            <div style="margin-top:4px;">${tx.note}</div>
            <div class="page-subtitle">${fmtDateLabel(tx.date)} (${tx.date})</div>
          </div>
          <div class="right-align">
            <strong style="font-size:17px;">${fmtINR(tx.amount)}</strong>
            <div class="tx-actions">
              <button type="button" class="icon-btn edit-tx-btn">✏️</button>
              <button type="button" class="icon-btn del-tx-btn">🗑️</button>
            </div>
          </div>
        </div>
      `;
      card.querySelector('.edit-tx-btn').onclick = () => openEditModal(tx);
      card.querySelector('.del-tx-btn').onclick = () => openDeleteModal(tx);
      wrap.appendChild(card);
    });
  }

  function renderSummary() {
    const today = todayStr(0);
    const days = Array.from({ length: 7 }, (_, i) => todayStr(i - 6));
    const daySet = new Set(days);

    const activeList = state.summaryPeriod === 'daily'
      ? state.transactions.filter((t) => t.date === today)
      : state.transactions.filter((t) => daySet.has(t.date));

    const sum = (tp) => activeList.filter((t) => t.type === tp).reduce((a, b) => a + b.amount, 0);
    const sales = sum('sale');
    const exp = sum('expense');
    const cred = sum('credit');
    const pay = sum('payment');

    document.getElementById('val-sum-sales').textContent = fmtINR(sales);
    document.getElementById('val-sum-expenses').textContent = fmtINR(exp);
    document.getElementById('val-sum-credit-given').textContent = fmtINR(cred);
    document.getElementById('val-sum-credit-collected').textContent = fmtINR(pay);
    document.getElementById('val-sum-net').textContent = fmtINR(sales + pay - exp);

    document.getElementById('period-daily-btn').classList.toggle('active', state.summaryPeriod === 'daily');
    document.getElementById('period-weekly-btn').classList.toggle('active', state.summaryPeriod === 'weekly');

    const byDay = days.map((d) => {
      const list = state.transactions.filter((t) => t.date === d);
      const [y, m, day] = d.split('-').map(Number);
      const dt = new Date(y, m - 1, day);
      // JS getDay(): 0=Sun..6=Sat -> convert to Monday=0..Sunday=6 order
      const mondayOrder = (dt.getDay() + 6) % 7;
      return {
        date: d,
        dt,
        dayNum: day,
        mondayOrder,
        isToday: d === today,
        sales: list.filter((t) => t.type === 'sale').reduce((a, b) => a + b.amount, 0),
        exp: list.filter((t) => t.type === 'expense').reduce((a, b) => a + b.amount, 0),
      };
    }).sort((a, b) => a.mondayOrder - b.mondayOrder);

    const maxVal = Math.max(500, ...byDay.map((d) => Math.max(d.sales, d.exp)));
    const loc = state.lang === 'te' ? 'te-IN' : state.lang === 'hi' ? 'hi-IN' : 'en-IN';
    const chart = document.getElementById('weekly-chart');
    chart.innerHTML = byDay.map((d) => {
      const sPct = Math.max(4, Math.round((d.sales / maxVal) * 100));
      const ePct = Math.max(4, Math.round((d.exp / maxVal) * 100));
      const lbl = d.dt.toLocaleDateString(loc, { weekday: 'short' });
      return `
        <div class="bar-col">
          <div class="bar-pair">
            <div class="bar bar-sale" style="height:${d.sales > 0 ? sPct : 3}%" title="${lbl} ${d.dayNum}: ${fmtINR(d.sales)}"></div>
            <div class="bar bar-exp" style="height:${d.exp > 0 ? ePct : 3}%" title="${lbl} ${d.dayNum}: ${fmtINR(d.exp)}"></div>
          </div>
          <span class="bar-day ${d.isToday ? 'is-today' : ''}">${lbl}<br><small>${d.dayNum}</small></span>
        </div>`;
    }).join('');

    const t = TRANSLATIONS[state.lang];
    const tableEl = document.getElementById('weekly-day-table');
    if (tableEl) {
      const dayHdr = state.lang === 'te' ? 'రోజు' : state.lang === 'hi' ? 'दिन' : 'Day';
      const todayBadge = state.lang === 'te' ? 'ఈ రోజు' : state.lang === 'hi' ? 'आज' : 'Today';
      tableEl.innerHTML = `
        <div class="day-breakdown-row day-breakdown-head">
          <span>${dayHdr}</span>
          <span>${t.types.sale}</span>
          <span>${t.types.expense}</span>
          <span class="right-align">${t.summary.net}</span>
        </div>
        ${byDay.map((d) => {
          const dayName = d.dt.toLocaleDateString(loc, { weekday: 'short', day: 'numeric' });
          const net = d.sales - d.exp;
          return `
            <div class="day-breakdown-row ${d.isToday ? 'is-today' : ''}">
              <span>${dayName}${d.isToday ? ` (${todayBadge})` : ''}</span>
              <span>${fmtINR(d.sales)}</span>
              <span>${fmtINR(d.exp)}</span>
              <strong class="right-align">${fmtINR(net)}</strong>
            </div>`;
        }).join('')}
      `;
    }

    const pm = state.pilotMetrics;
    const rate = pm.voiceAttempted > 0 ? Math.min(100, Math.round((pm.voiceSaved / pm.voiceAttempted) * 100)) : 100;
    document.getElementById('val-voice-rate').textContent = `${rate}%`;
    document.getElementById('val-dup-blocked').textContent = String(pm.duplicatesBlocked);
  }

  function renderAll() {
    applyThemeAndLang();
    renderHome();
    renderVoiceSamples();
    renderVoiceDrafts();
    renderCredit();
    renderHistory();
    renderSummary();
  }

  function switchScreen(id) {
    state.screen = id;
    document.querySelectorAll('.screen').forEach((s) => s.classList.toggle('active', s.id === `screen-${id}`));
    document.querySelectorAll('.nav-btn, .side-nav-btn').forEach((b) => b.classList.toggle('active', b.dataset.nav === id));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function resetVoicePanels() {
    document.getElementById('unclear-box').classList.add('hidden');
    document.getElementById('query-answer-box').classList.add('hidden');
    document.getElementById('confirm-panel').classList.add('hidden');
    document.getElementById('voice-confirm-listening').classList.add('hidden');
    state.drafts = null;
    state.forceDupMode = false;
  }

  function appendChat(role, text) {
    if (!text) return;
    state.chatLog.push({ role, text });
    if (state.chatLog.length > 12) state.chatLog.shift();
    const card = document.getElementById('voice-chat-card');
    const logEl = document.getElementById('voice-chat-log');
    if (!card || !logEl) return;
    card.classList.remove('hidden');
    logEl.innerHTML = state.chatLog
      .map((m) => `<div class="chat-bubble ${m.role}">${m.text}</div>`)
      .join('');
    logEl.scrollTop = logEl.scrollHeight;
  }

  function handleUtterance(text, source, confidence = 0.94) {
    if (source === 'voice') {
      fetch('/api/metrics/voice-attempt', { method: 'POST' }).catch(() => {});
    }
    resetVoicePanels();
    state.lastInputMethod = source;
    document.getElementById('transcript-box').classList.remove('hidden');
    document.getElementById('transcript-text').textContent = `“${text}”`;
    appendChat('user', text);

    const res = parseVoice(text, confidence);
    if (res.kind === 'undo_last') {
      if (state.transactions.length > 0) {
        appendChat('bot', 'Opening delete confirmation for your latest record.');
        openDeleteModal(state.transactions[0]);
      } else {
        appendChat('bot', 'No transactions found to delete.');
      }
      return;
    }
    if (res.kind === 'nav') {
      appendChat('bot', `Opening ${res.target}…`);
      switchScreen(res.target);
      return;
    }
    if (res.kind === 'unclear') {
      document.getElementById('unclear-box').classList.remove('hidden');
      appendChat('bot', TRANSLATIONS[state.lang].voice.unclearTitle);
      speak(TRANSLATIONS[state.lang].voice.unclearTitle);
      return;
    }
    if (res.kind === 'query') {
      const ans = answerQuery(res);
      state.lastAnswerSpoken = ans.spoken;
      document.getElementById('answer-headline').textContent = ans.headline;
      document.getElementById('answer-value').textContent = ans.value;
      document.getElementById('answer-spoken').textContent = ans.spoken;
      document.getElementById('answer-detail').textContent = ans.detail;
      document.getElementById('query-answer-box').classList.remove('hidden');
      appendChat('bot', `${ans.headline}: ${ans.value} — ${ans.spoken}`);
      speak(ans.spoken);
      return;
    }

    state.drafts = res.drafts;
    renderVoiceDrafts();
    const readback = res.drafts.map(readbackSentence).join(' ');
    appendChat('bot', readback);
    speak(readback, () => {
      if (state.autoConfirmVoice && source === 'voice' && SpeechRecognitionCtor && res.drafts.every((d) => !d.needsClarification) && !state.forceDupMode) {
        listenForConfirmation();
      }
    });
  }

  function listenForConfirmation() {
    if (!SpeechRecognitionCtor || !state.drafts) return;
    const rec = new SpeechRecognitionCtor();
    rec.lang = bcp47(state.lang);
    rec.interimResults = false;
    document.getElementById('voice-confirm-listening').classList.remove('hidden');
    rec.onresult = (ev) => {
      const txt = (ev.results[0]?.[0]?.transcript || '').toLowerCase();
      document.getElementById('voice-confirm-listening').classList.add('hidden');
      if (/\b(yes|confirm|save|ok|haan|ha|avunu|sare)\b/.test(txt) || txt.includes('हाँ') || txt.includes('అవును')) {
        commitDrafts();
      } else if (/\b(no|cancel|nahi|vaddu)\b/.test(txt) || txt.includes('नहीं') || txt.includes('వద్దు')) {
        resetVoicePanels();
      }
    };
    rec.onerror = () => document.getElementById('voice-confirm-listening').classList.add('hidden');
    rec.onend = () => document.getElementById('voice-confirm-listening').classList.add('hidden');
    try { rec.start(); } catch { document.getElementById('voice-confirm-listening').classList.add('hidden'); }
  }

  async function commitDrafts() {
    if (!state.drafts) return;
    const invalid = state.drafts.some((d) => !d.amount || d.amount <= 0 || ((d.type === 'credit' || d.type === 'payment') && !d.customerName.trim()));
    if (invalid) {
      renderVoiceDrafts();
      return;
    }
    const items = state.drafts.map((d) => ({
      type: d.type,
      amount: Math.round(d.amount),
      customerName: d.customerName.trim(),
      date: d.date,
      note: d.note.trim() || TRANSLATIONS[state.lang].types[d.type],
      rawTranscript: d.rawTranscript,
      language: state.lang,
      inputMethod: state.lastInputMethod,
    }));
    const ok = await saveItems(items, state.forceDupMode);
    if (ok) {
      resetVoicePanels();
      document.getElementById('manual-input').value = '';
      appendChat('bot', TRANSLATIONS[state.lang].voice.savedToast);
      showToast(TRANSLATIONS[state.lang].voice.savedToast);
      speak(TRANSLATIONS[state.lang].voice.savedToast);
      renderAll();
    }
  }

  function startMic() {
    if (!SpeechRecognitionCtor) {
      document.getElementById('mic-unavailable-box').classList.remove('hidden');
      document.getElementById('manual-form').classList.remove('hidden');
      return;
    }
    if (state.isListening && state.recognition) {
      state.recognition.stop();
      return;
    }
    resetVoicePanels();
    const rec = new SpeechRecognitionCtor();
    rec.lang = bcp47(state.lang);
    rec.interimResults = true;
    state.recognition = rec;
    let finalTxt = '';
    let finalConfidence = 0.9;

    rec.onstart = () => {
      state.isListening = true;
      document.getElementById('main-mic-btn').classList.add('listening');
      document.getElementById('voice-wave').classList.remove('hidden');
      applyThemeAndLang();
    };
    rec.onresult = (ev) => {
      let interim = '';
      for (let i = ev.resultIndex; i < ev.results.length; i++) {
        if (ev.results[i].isFinal) {
          finalTxt += ' ' + ev.results[i][0].transcript;
          if (ev.results[i][0].confidence > 0) finalConfidence = ev.results[i][0].confidence;
        } else {
          interim += ev.results[i][0].transcript;
        }
      }
      document.getElementById('transcript-box').classList.remove('hidden');
      document.getElementById('transcript-text').textContent = `“${(finalTxt + ' ' + interim).trim()}”`;
    };
    rec.onerror = (ev) => {
      state.isListening = false;
      document.getElementById('main-mic-btn').classList.remove('listening');
      document.getElementById('voice-wave').classList.add('hidden');
      if (ev.error === 'not-allowed') {
        document.getElementById('mic-unavailable-box').classList.remove('hidden');
        document.getElementById('mic-unavail-desc').textContent = TRANSLATIONS[state.lang].voice.micDeniedDesc;
        document.getElementById('manual-form').classList.remove('hidden');
      }
      applyThemeAndLang();
    };
    rec.onend = () => {
      state.isListening = false;
      document.getElementById('main-mic-btn').classList.remove('listening');
      document.getElementById('voice-wave').classList.add('hidden');
      applyThemeAndLang();
      if (finalTxt.trim()) handleUtterance(finalTxt.trim(), 'voice', finalConfidence);
      else document.getElementById('unclear-box').classList.remove('hidden');
    };
    try { rec.start(); } catch { document.getElementById('manual-form').classList.remove('hidden'); }
  }

  // --- Modals ---
  function openQuickCreditModal(cust, type) {
    state.quickAction = { cust, type };
    document.getElementById('quick-cust-name').textContent = cust.name;
    document.getElementById('quick-cust-sub').textContent = TRANSLATIONS[state.lang].types[type];
    document.getElementById('quick-amount').value = type === 'payment' && cust.pendingBalance > 0 ? String(cust.pendingBalance) : '';
    document.getElementById('quick-note').value = '';
    document.getElementById('modal-quick-credit').classList.remove('hidden');
  }

  function openEditModal(tx) {
    state.editingTxId = tx.id;
    document.getElementById('edit-type').value = tx.type;
    document.getElementById('edit-amount').value = String(tx.amount);
    document.getElementById('edit-customer').value = tx.customerName || '';
    document.getElementById('edit-date').value = tx.date;
    document.getElementById('edit-note').value = tx.note || '';
    document.getElementById('modal-edit-tx').classList.remove('hidden');
  }

  function openDeleteModal(tx) {
    state.deletingTxId = tx.id;
    document.getElementById('modal-del-preview').textContent = `${TRANSLATIONS[state.lang].types[tx.type]} • ${fmtINR(tx.amount)}${tx.customerName ? ` • ${tx.customerName}` : ''}`;
    document.getElementById('modal-delete-tx').classList.remove('hidden');
  }

  function openSettingsModal() {
    document.getElementById('setting-shop-name').value = state.shopName;
    document.getElementById('setting-tts-check').checked = state.ttsEnabled;
    document.getElementById('setting-autoconfirm-check').checked = state.autoConfirmVoice;
    applyThemeAndLang();
    document.getElementById('modal-settings').classList.remove('hidden');
  }

  // --- Event Listeners ---
  document.getElementById('theme-toggle-btn').onclick = () => {
    const idx = THEMES.indexOf(state.theme);
    state.theme = THEMES[(idx + 1) % THEMES.length];
    applyThemeAndLang();
  };

  document.getElementById('open-settings-btn').onclick = openSettingsModal;
  document.getElementById('sidebar-settings-btn').onclick = openSettingsModal;

  document.querySelectorAll('.theme-swatch').forEach((btn) => {
    btn.onclick = () => {
      state.theme = btn.dataset.themeChoice;
      applyThemeAndLang();
    };
  });

  document.querySelectorAll('[data-textsize]').forEach((btn) => {
    btn.onclick = () => {
      state.textSize = btn.dataset.textsize;
      applyThemeAndLang();
    };
  });

  document.getElementById('btn-save-settings').onclick = () => {
    const name = document.getElementById('setting-shop-name').value.trim();
    if (name) state.shopName = name;
    state.ttsEnabled = document.getElementById('setting-tts-check').checked;
    state.autoConfirmVoice = document.getElementById('setting-autoconfirm-check').checked;
    applyThemeAndLang();
    document.getElementById('modal-settings').classList.add('hidden');
    showToast(TRANSLATIONS[state.lang].settings.savedMsg);
  };

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.onclick = () => {
      state.lang = btn.dataset.lang;
      renderAll();
    };
  });

  document.querySelectorAll('[data-nav]').forEach((el) => {
    el.onclick = () => switchScreen(el.dataset.nav);
  });

  document.querySelectorAll('[data-close-modal]').forEach((btn) => {
    btn.onclick = () => document.getElementById(btn.dataset.closeModal).classList.add('hidden');
  });

  document.getElementById('main-mic-btn').onclick = startMic;
  document.getElementById('unclear-retry-btn').onclick = startMic;
  document.getElementById('unclear-type-btn').onclick = () => {
    document.getElementById('unclear-box').classList.add('hidden');
    document.getElementById('manual-form').classList.remove('hidden');
  };
  document.getElementById('toggle-manual-btn').onclick = () => {
    document.getElementById('manual-form').classList.toggle('hidden');
  };
  document.getElementById('manual-form').onsubmit = (e) => {
    e.preventDefault();
    const val = document.getElementById('manual-input').value.trim();
    if (val) handleUtterance(val, 'manual');
  };
  document.getElementById('toggle-tts-btn').onclick = () => {
    state.ttsEnabled = !state.ttsEnabled;
    if (!state.ttsEnabled && 'speechSynthesis' in window) window.speechSynthesis.cancel();
    applyThemeAndLang();
  };
  document.getElementById('replay-answer-btn').onclick = () => speak(state.lastAnswerSpoken);
  document.getElementById('confirm-save-btn').onclick = commitDrafts;
  document.getElementById('confirm-cancel-btn').onclick = resetVoicePanels;
  document.getElementById('confirm-close-btn').onclick = resetVoicePanels;
  document.getElementById('clear-chat-btn').onclick = () => {
    state.chatLog = [];
    document.getElementById('voice-chat-log').innerHTML = '';
    document.getElementById('voice-chat-card').classList.add('hidden');
  };

  document.getElementById('credit-search-input').oninput = (e) => {
    state.creditSearch = e.target.value;
    renderCredit();
  };
  document.getElementById('history-search-input').oninput = (e) => {
    state.historySearch = e.target.value;
    renderHistory();
  };
  document.getElementById('open-add-customer-btn').onclick = () => {
    document.getElementById('modal-add-customer').classList.remove('hidden');
  };
  document.getElementById('form-add-customer').onsubmit = async (e) => {
    e.preventDefault();
    const name = document.getElementById('new-cust-name').value.trim();
    const phone = document.getElementById('new-cust-phone').value.trim();
    if (!name) return;
    await fetch('/api/customers', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, phone }),
    });
    document.getElementById('new-cust-name').value = '';
    document.getElementById('new-cust-phone').value = '';
    document.getElementById('modal-add-customer').classList.add('hidden');
    loadState();
  };
  document.getElementById('form-quick-credit').onsubmit = async (e) => {
    e.preventDefault();
    if (!state.quickAction) return;
    const amt = Number(document.getElementById('quick-amount').value);
    const note = document.getElementById('quick-note').value.trim();
    if (!amt || amt <= 0) return;
    await saveItems([{
      type: state.quickAction.type,
      amount: amt,
      customerName: state.quickAction.cust.name,
      date: todayStr(0),
      note: note || `${TRANSLATIONS[state.lang].types[state.quickAction.type]} — ${state.quickAction.cust.name}`,
      language: state.lang,
      inputMethod: 'manual',
    }], true);
    document.getElementById('modal-quick-credit').classList.add('hidden');
    renderAll();
  };
  document.getElementById('form-edit-tx').onsubmit = async (e) => {
    e.preventDefault();
    if (!state.editingTxId) return;
    await fetch(`/api/transactions/${state.editingTxId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        type: document.getElementById('edit-type').value,
        amount: Number(document.getElementById('edit-amount').value),
        customerName: document.getElementById('edit-customer').value.trim(),
        date: document.getElementById('edit-date').value,
        note: document.getElementById('edit-note').value.trim(),
      }),
    });
    document.getElementById('modal-edit-tx').classList.add('hidden');
    loadState();
  };
  document.getElementById('btn-confirm-delete').onclick = async () => {
    if (!state.deletingTxId) return;
    await fetch(`/api/transactions/${state.deletingTxId}`, { method: 'DELETE' });
    document.getElementById('modal-delete-tx').classList.add('hidden');
    loadState();
  };

  document.getElementById('period-daily-btn').onclick = () => { state.summaryPeriod = 'daily'; renderSummary(); };
  document.getElementById('period-weekly-btn').onclick = () => { state.summaryPeriod = 'weekly'; renderSummary(); };
  document.getElementById('read-summary-btn').onclick = () => {
    const s = document.getElementById('val-sum-sales').textContent;
    const e = document.getElementById('val-sum-expenses').textContent;
    const n = document.getElementById('val-sum-net').textContent;
    if (state.lang === 'te') {
      speak(`అమ్మకాలు ${s}. ఖర్చులు ${e}. నికర నగదు ${n}.`);
    } else if (state.lang === 'hi') {
      speak(`कुल बिक्री ${s}. कुल खर्च ${e}. शुद्ध बचत ${n}.`);
    } else {
      speak(`Sales ${s}. Expenses ${e}. Net cash flow ${n}.`);
    }
  };
  document.getElementById('clear-all-btn').onclick = async () => {
    const msg = state.lang === 'te'
      ? 'మొత్తం పాత వివరాలను తొలగించి కొత్తగా ప్రారంభించాలా?'
      : state.lang === 'hi'
      ? 'क्या सभी पुराने रिकॉर्ड हटाकर बिल्कुल नया खाता शुरू करना चाहते हैं?'
      : 'Delete all transactions and customers so you can add fresh records?';
    if (window.confirm(msg)) {
      await fetch('/api/clear', { method: 'POST' });
      loadState();
    }
  };
  document.getElementById('reset-demo-btn').onclick = async () => {
    if (window.confirm(TRANSLATIONS[state.lang].summary.resetConfirm)) {
      await fetch('/api/reset', { method: 'POST' });
      loadState();
    }
  };

  loadState();
})();
