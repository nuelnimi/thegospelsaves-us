/*
  ALL the words on the website, in English.
  Edit text here, then run `npm run translate` to update the other languages.

  Formatting: **bold** and a new line (\n) for a line break.
  Names that must never be translated (ministry name, address) live in src/data/site.js.
*/

export default {
  nav: {
    home: 'Home',
    mission: 'Mission',
    donate: 'Donate',
    gallery: 'Gallery',
    contact: 'Contact',
    writtenWord: 'Written Word Translations',
    translate: 'Translate',
    selectLanguage: 'Select Language',
  },

  home: {
    eyebrow: 'Transforming Hearts Across Nigeria',
    subtitle: 'Transforming Hearts Through Powerful Spoken Word and Inspirational Song',
    intro:
      'Experience a simple life-changing spoken word on why to be saved and how to be saved. Content in **Yoruba, Igbo, Hausa and English.** Join Millions who have found hope, healing, and purpose through God’s word.',
    listenNow: 'Listen Now',
    downloadNow: 'Download Now',
    // The two cards under the hero (images and download links are in src/data/site.js)
    // TODO: replace with the final wording
    cards: {
      gospel: {
        title: 'The Gospel',
        text: 'Listen to the life-changing spoken word on why to be saved and how to be saved, in Yoruba, Igbo, Hausa and English.',
      },
      loveSweetLove: {
        title: 'Love Sweet Love',
        text: 'Experience the powerful message of God’s love through this inspiring song featuring talented Nigerian gospel artists.',
      },
    },
    // Red "Pure Gold Gospel Singers" section (the group name and link are in src/data/site.js)
    jango: {
      text: 'Our Gospel message via Pure Gold Gospel Singers reaches Nigeria and international audiences through Jango.com using Radio Airplay Platform, strategically placing God’s Word alongside music streams. This concept was birth in 2016, but the ministry didn’t ask for Donors generous donations until 2024. Your donations directly support our airtime costs, enabling continuous broadcasting to listeners worldwide. As Proverbs 11:30 reminds us, “The fruit of the righteous is a tree of life, and the one who is wise saves lives.”',
      button: 'Visit Jango.com',
      noteLabel: 'Note:',
      note: 'We are not responsible for the other content on this platform.',
    },
    // Scrolling listener cards (the list itself is in src/data/site.js -> listenerPlays)
    listeners: {
      title: 'Examples of Listeners Hearing The Gospel',
      guest: 'A Guest User',
      heard: 'Heard',
      playingWith: 'playing in a station with',
    },
    // "Support Our Mission" with the airplay cost table (the table is a picture: src/data/site.js -> airplayCosts)
    support: {
      title: 'Support Our Mission',
      text: 'Evangelist Jones by way of Pure Gold Gospel Singers is sharing the transformative power of the gospel through compelling spoken word recordings. Your generous donations directly support our airtime costs, enabling continuous broadcasting to seekers worldwide. As Proverbs 11:30 reminds us, “The fruit of the righteous is a tree of life, and the one who is wise saves lives.” By partnering with us through your ‘seed of love’ donation, you become an integral part of our mission to spread hope, faith, and salvation to listeners across the globe. Together, we can ensure God’s message continues to touch hearts and transform lives through this innovative digital ministry reaching people everywhere and every genre.',
      costTitle: 'Cost For Airplays',
    },
    // "Radio Airplay Chart" cards (names, prices and icons are in src/data/site.js -> airplayTiers)
    airplayChart: {
      title: 'Radio Airplay Chart',
      subtitle: 'Choose your support level for spreading the Gospel',
      button: 'Click',
      labels: {
        intro: 'Initial Support',
        gold: 'Extended Impact',
        platinum: 'Major Blessing',
        multiPlatinum: 'Ultimate Support',
      },
    },
    // "Love Gift" donation box (amounts are in src/data/site.js -> loveGift)
    loveGift: {
      title: 'Love Gift For Outreach Ministry',
      customAmount: 'Enter custom amount',
      donate: 'Click Donate',
      chooseAmount: 'Please choose or enter an amount first.',
      comingSoon: 'Online giving will be available very soon. Thank you for your love!',
    },
    // "Meet the Ministers" cards (names, photos, years and track lengths are in src/data/site.js -> ministers)
    ministers: {
      title: 'Meet the Ministers',
      culturalGroup: 'Cultural Group',
      featuredTrack: 'Featured Track',
      biography: 'Biography',
      present: 'Present',
      // Biographies from thegospelsavesus-world.org/ministers and each minister's page there
      people: {
        janet: {
          role: 'Evangelist, Professional Teacher (Retired), Singer/Songwriter',
          location: 'Osun State, Southwestern Nigeria',
          group: 'Yoruba',
          track: 'Eyin rere (Good Fruit)',
          bio: 'Evangelist, retired professional teacher, and singer/songwriter. From Osun State, Nigeria. Passionate about education and worship ministry.',
        },
        susan: {
          role: 'Professional Teacher',
          location: 'Ideato South, Imo State, Eastern Nigeria',
          group: 'Igbo',
          track: 'Ozi oma (Good News)',
          bio: 'Professional teacher from Ideato South in Imo State, Nigeria. Dedicated educator committed to spreading God’s word through teaching.',
        },
        isaac: {
          role: 'Clergyman, Full-time Pastor at Celestial Church of Christ',
          location: 'Born in Northern Nigeria, Originally from Ogun State, Southwestern Nigeria',
          group: 'Hausa-speaking',
          track: 'Labari mai dadi (Sweet Story)',
          bio:
            'Clergyman, a full-time minister at the Celestial Church of Christ. He hails from Ogun State, the southwestern part of Nigeria, but he was born and had his childhood in the northern part of Nigeria, where he learnt to speak the Hausa language fluently.',
        },
        jones: {
          role: 'Founder & Lead Speaker',
          location: 'Atlanta, Georgia',
          group: 'English-speaking',
          track: 'Transformed by Grace',
          bio:
            'Evangelist for the Outreach Ministry, God Will Provide (Atlanta, Georgia). Author of CD “The Gospel” (Spoken Word) heard worldwide via Pure Gold Gospel Singers.',
        },
      },
    },
  },

  footer: {
    about:
      "Reaching souls across Nigeria with God's transforming word through powerful spoken word ministering in Yoruba, Igbo, Hausa & English languages.",
    quickLinks: 'Quick Links',
    contactUs: 'Contact us',
    mailingAddress: 'Mailing Address:',
    rights: 'All rights Reserved',
    developedBy: 'Developed by',
  },

  // Language pages (/yoruba, /hausa, /igbo, /english) and their "Download MP3" pages.
  // {language}, {title} are filled in for each page; keep them as they are when translating.
  languagePage: {
    heroTitle: 'The Gospel in',
    heroText:
      'Experience the transformative message of Christ’s love in your native tongue, bringing hope and salvation to every heart.',
    listenJango: 'Listen Now on Jango',
    artistTitle: '{language} Artist',
    artistSubtitle: 'Experienced voices bringing the Gospel to life in {language}',
    narrating: 'Narrating “{title}” ({language})',
    accessTitle: 'Access The Gospel',
    accessSubtitle: 'Listen, download, or share the Gospel message in {language}',
    downloadTitle: 'Download Gospel MP3 ({language})',
    downloadNow: 'Download Now',
    shopTitle: 'Lift Your Soul with Gospel Sounds',
    shopText: 'To listen to more songs that encourage the soul, or explore other inspiring gospel content,',
    shopButton: 'Visit Our Gospel Shop',
    amazonTitle: 'Download on Amazon',
    amazonText: 'Purchase and share the Gospel for just $0.99',
    amazonButton: 'Download on Amazon Music',
    visitPage: 'Listen & download in {language}',
  },
  downloadPage: {
    title: 'Get Inspired Through Gospel ({language})',
    subtitle: 'Download soul-lifting MP3 for just $1',
    text1:
      'You’re just one step away from receiving a powerful gospel track that will speak peace, hope, and encouragement to your soul. Every dollar you give helps us continue spreading messages that uplift hearts across the world.',
    text2: 'Click the button below to pay securely with PayPal and receive your MP3.',
    price: '$1.00',
    priceNote: 'one-time payment',
    includesTitle: 'What you get',
    includesFile: 'The full MP3 of “{title}”',
    includesNarrator: 'Narrated by {singer}',
    includesInstant: 'Download right after you pay',
    includesSupport: 'Every dollar supports the Gospel outreach',
    narratedBy: 'Narrated by',
    length: 'Length',
    format: 'Format',
    secure: 'Secure payment by PayPal. Use your PayPal account or a debit/credit card.',
    payButton: 'Pay $1.00 with PayPal',
    loadingPaypal: 'Loading secure PayPal checkout…',
    payOnPaypal: 'Trouble with the buttons? Pay on PayPal’s page instead',
    note: 'After payment, PayPal brings you straight back here to download your MP3.',
    back: 'Back',
    maybeLater: 'Maybe Later',
    comingSoon: 'Online payment is being set up and will be available very soon. Thank you for your patience!',
  },
  // Song players: the website plays a 45-second preview (the full MP3 is the $1 download)
  player: {
    preview: '45-second preview',
    previewEnded: 'Enjoyed the preview? Get the full MP3 for $1',
  },
  // The page PayPal sends buyers to after paying (/dlx1045-verified-download/<song>)
  verifiedDownload: {
    title: 'Thank You for Your Support',
    preparing: 'Preparing your download…',
    wait: 'Please wait {seconds} seconds',
    button: 'Download MP3',
    again: 'If the download doesn’t start, tap the button again.',
    expires: 'Your download link works for the next 2 hours.',
    failed: 'Sorry, we couldn’t prepare your download. Please email us with your PayPal receipt and we will send you the MP3:',
    missing: 'This MP3 is being uploaded. Please email us with your PayPal receipt and we will send it to you:',
    home: 'Back to the home page',
  },

  // Contact page (email, phone and address themselves are in src/data/site.js -> contact)
  contact: {
    title: 'Contact Us',
    intro: 'We would love to hear from you. Reach out with a question, a testimony or a prayer request.',
    infoTitle: 'Useful Information',
    infoSubtitle: 'Reach the ministry directly',
    email: 'Email',
    phone: 'Phone',
    mailingAddress: 'Mailing Address',
    formTitle: 'Prayer Requests',
    formSubtitle: 'Send us your prayer request or message and we will get back to you.',
    fullName: 'Full Name',
    emailAddress: 'Email Address',
    subject: 'Subject',
    message: 'Message',
    required: 'required',
    send: 'Send Message',
    sending: 'Sending…',
    sent: 'Thank you! Your message has been sent. We will be praying with you.',
    failed: 'Sorry, your message could not be sent right now. Please try again, or email us directly.',
    bandEyebrow: 'God Will Provide',
    bandTitle: 'Gospel to the World',
    bandText:
      'For God so Love The World That He gave His Only Begotten Son that whosoever believe in Him will not perish but will have eternal life. John 3:16',
    bandButton: 'Donate to support the mission',
  },

  notFound: {
    title: 'Page not found',
    backHome: 'Go back home',
  },

  writtenWord: {
    heroTitle: 'The Gospel',
    title: 'The Gospel',
    subtitle: 'The Written Word',
    paragraphs: [
      '**For God so love the world, that He gave his only begotten Son**\nThat whosoever believeth in him shall not perish, but have everlasting life.',

      '**John chapter 3: verse 16**\n**Why do we need to believe in Jesus?**\n**In John chapter 14: verse 6,** Jesus said, I am the way, the truth and the life. No man cometh unto the Father, but by me.',

      '**In the Book of Genesis Chapter 2: verse 17,** God gave Adam a commandment. And the Lord God Commanded the man saying of every tree of the garden, thou may freely eat. But of the tree of the knowledge of good and evil, thou shall not eat of it. For in the day that thou eat, thereof thou shall surely die.',

      '**In Roman chapter 5 verse 12** says wherefore, as by one man sin entered into the world. And death by sin, and so death pass upon all men, for that all have sin. Sin separated us from God. **In the old Testament Leviticus chapter 4: verse 35,** God require animal sacrifice to provide a temporary covering of sin to bring man back into relationship with Him.',

      'But this was not a perfect blood. The shedding of Jesus Blood the lamb was the perfect sacrifice to satisfy the curse of the law. For in the day that thou eat thereof, thou should surely die. Jesus death set us free from the curse, and this is the gift of God to the world.',

      '**What must you do?** You must receive the gift to be saved from the curse of the Law. Whosoever believeth in Jesus shall not perish. Receive in faith that God offer us Salvation through His Son Jesus. **Roman Chapter 10 verses 9 and 10.** That if thou shall confess with thy mouth the Lord Jesus and shall believe in thine heart that God has raised him from the dead thou shall be saved.',

      'For with the heart man believeth unto righteousness. And with the mouth confession is made unto Salvation. Confess to God that you have sin against Him. And believe thru faith in Jesus, that you have been forgiven. This does not mean that you will never sin again. But you will feel sorry. Acknowledge and confess your sin to God. And ask for forgiveness. Obey the Holy Spirit. Who will give you power to resist sin and wrong doings. True repentance is a change of mind, that result in a change of action. If you are sincere, Jesus will send the Holy Spirit to live in you. The Holy Spirit will fill that void in your life.',

      '**In Luke Chapter 3 verse 16,** John the Baptist told the disciples, He baptize with water, but one mightier than I cometh, the latchet of whose shoes I am not worthy to unloose. He shall baptize you with the Holy Ghost and with Fire. Jesus is the baptizer of the Holy Spirit. This power of God that lives in you, will give you the boldness for your assignment. As a disciple we must share the gospel to the lost, so they may find their way to Jesus for their Salvation.',

      '**Matthew chapter 11 verses 28 and 29,** Jesus says come to me all who are weary and heavy laden, and I will give you rest. Take my yoke upon you and learn from me. For I am gentle and humble in heart. And you will find rest for your soul. The Gospel is the Good News that we who were once enemy of God have been reconciled by the Blood of Christ and adopted into the family of God.',

      '**For God so love the world that He gave his only begotten Son that whosoever believeth in Him shall not perish, but have everlasting life.**\n**John chapter 3 verse 16.** The Gospel',
    ],
  },
}
