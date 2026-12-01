const enterButton = document.getElementById("enterButton");
const welcomeSection = document.getElementById("welcome");
const letterNext = document.getElementById("letterNext");

const hugButton = document.getElementById("hugButton");
const characters = document.getElementById("characters");
const hugMessage = document.getElementById("hugMessage");
const hugHearts = document.getElementById("hugHearts");

const messageClouds = document.querySelectorAll(".message-cloud");
const messageDisplay = document.getElementById("messageDisplay");
const messageText = document.getElementById("messageText");

const promiseButton = document.getElementById("promiseButton");
const promiseReveal = document.getElementById("promiseReveal");
const finalLove = document.getElementById("finalLove");

const musicToggle = document.getElementById("musicToggle");
const musicIcon = document.getElementById("musicIcon");
const musicLabel = document.getElementById("musicLabel");
const backgroundMusic = document.getElementById("backgroundMusic");

const progressBar = document.getElementById("progressBar");
const toast = document.getElementById("toast");

let isHugging = false;
let isMusicPlaying = false;
let isPromiseVisible = false;
let isEntered = false;
let toastTimeout;
let currentLanguage = localStorage.getItem("wadiLanguage") || "en";

/* TRANSLATIONS */

const translations = {
  en: {
    welcomeEyebrow: "A LITTLE WORLD MADE WITH LOVE",
    welcomeTitle: "Hi, Baby Wadi ♡",
    welcomeDescription:
      "I made something special just for you. It's a little world where you can visit whenever you miss me.",
    enterButton: "Touch the clouds to enter ♡",
    enteredButton: "Welcome to our little world ♡",
    scrollHint: "Made with love by John John",

    letterLabel: "A MESSAGE FROM MY HEART",
    letterTitle: "A letter for you 💌",
    letterSubtitle: "There are some things I want you to know.",
    letterGreeting: "To my Baby Wadi,",
    letterNext: "Continue our little journey →",

    letter: [
      "Hi, my Baby Wadi. ☁️❤️",

      "If you're reading this, I hope you're smiling a little right now. I made this little world just for you, because even though we're far away from each other, I still want to give you something that makes you feel close to me.",

      "When we don't get to talk for weeks, or even months, because your phone gets taken away, I can't message you, hear your voice, or know how your day is going. I miss you during those times, more than I can explain.",

      "But Wadi, please remember that my feelings for you are real, and they don't disappear just because we don't talk. They don't become smaller because of the distance, the silence, or the time we spend apart.",

      "I can wait for you. Even when the days feel long, even when I miss you badly, and even when I have nothing but memories of our conversations to make me smile. I still want to be here when you come back.",

      "If I could teleport, I would come to Thailand just to hug you. I would hold you for a long time, tell you how much I missed you, and probably annoy you until you told me to stop. But I would still ask for one more hug.",

      "Sometimes I look at the sky and wonder if you're looking at the same clouds as me. Maybe we're under different skies, in different countries, but I like imagining that we're looking at the same moon.",

      "I wish I could send my hugs through those clouds, so whenever you feel lonely, one could find you and remind you that somewhere in Myanmar, there's someone who loves you and is thinking about you.",

      "You don't have to reply to this letter. You don't have to feel guilty about the times we can't talk. I just want you to know what is in my heart.",

      "I love you, Wadi. I miss you, I will wait for you, and my feelings are still here, no matter how much time passes.",

      "Whenever you come back, you will still find me here, loving you. ❤️",

      "Forever your John John.",
    ],

    hugLabel: "A HUG THROUGH THE SCREEN",
    hugTitle: "Come a little closer 🫂",
    hugSubtitle: "If I were there, this is what I would do.",
    hugMessageTitle: "Sending you the biggest hug! ❤️",
    hugMessageSubtitle: "Imagine I'm holding you right now.",
    hugButton: "Give me a hug 🫂",
    anotherHug: "Another hug! ❤️",

    distanceLabel: "TWO COUNTRIES, ONE HEART",
    distanceTitle: "Under the same sky 🌏",
    distanceSubtitle: "Different places, but you're always close to my heart.",
    distanceApprox: "Approximate straight-line distance",
    distanceCaption: "One heart connecting two places",
    distanceQuote:
      "No matter how far apart we are, my heart will always find you. ❤️",

    messagesLabel: "LITTLE NOTES FROM ME",
    messagesTitle: "Find a message in the clouds ☁️",
    messagesSubtitle:
      "Touch a cloud. Maybe there's a little message waiting for you.",
    touchCloud: "Touch me",
    messagePlaceholder: "Your little message will appear here.",

    messages: [
      "I miss you, my Baby.",
      "You're my favourite person.",
      "Even when we're far apart, you're always in my heart.",
      "I wish I could steal one hug from you right now.",
      "Don't forget that someone is thinking about you. ❤️",
      "I wish I could meet you in real life. ❤️",
    ],

    promiseLabel: "A PROMISE UNDER THE MOON",
    promiseTitle: "One day, we'll be under the same sky. ❤️",
    promiseIntro:
      "Before you leave this little world, there's one more thing I want you to remember.",

    promise: [
      "Even when we can't talk, I promise to keep loving you. I promise to be patient and wait for the days when we can talk again. I hope that one day, I can finally hold you in my arms instead of sending hugs through a screen.",

      "I don't know exactly what the future will look like, but I know my feelings for you are real. I want to keep trying, keep loving you, and hopefully build a beautiful future together.",

      "No matter how many clouds are between us, I hope one day we won't have to look at the same moon from different countries anymore.",

      "Until that day comes, remember that you have someone in Myanmar who loves you, misses you, and is looking forward to the day he can finally hug you.",

      "My love for you is real, Wadi. And that's the promise I want you to remember. ❤️",
    ],

    promiseButton: "My promise to you 🌙",
    promiseButtonOpen: "Keep this promise close to your heart ❤️",
    finalLove: "I love you, Baby Wadi. ♡",

    footer: "Made with love, from John John to Nan Shwe Wadi Nway.",
    footer2: "Across the distance, under one sky. ☁️",

    musicOn: "Music on",
    musicOff: "Music off",

    toastHug: "Sending a warm hug from John John ❤️",
    toastMessage: "You found a little message from John John ♡",
    toastPromise: "A promise from my heart to yours ❤️",
    toastMusicError: "Add your music file to assets/music.mp3 first.",
  },

  mm: {
    welcomeEyebrow: "ဝတီ့အတွက် အချစ်နဲ့ ဖန်တီးထားတဲ့ ကမ္ဘာလေး",
    welcomeTitle: "ဟိုင်း ချစ်ရတဲ့ Baby Wadi လေးရေ ♡",
    welcomeDescription:
      "ဝတီ့အတွက် အထူးအရာလေးတစ်ခု ဖန်တီးပေးထားတယ် ဂျွန့်ကိုလွမ်းတဲ့အခါ လာလည်လို့ရတဲ့ ကမ္ဘာလေးပေါ့နော်",
    enterButton: "တိမ်လေးတွေကို ထိပြီး ဝင်လာခဲ့နော် ♡",
    enteredButton: "တို့ရဲ့ ကမ္ဘာလေးထဲက ကြိုဆိုပါတယ် ♡",
    scrollHint: "John John က အချစ်တွေနဲ့ ဖန်တီးပေးထားတာ",

    letterLabel: "ဂျွန့်နှလုံးသားထဲက စာလေး",
    letterTitle: "ဝတီ့အတွက် စာလေး 💌",
    letterSubtitle: "ဝတီ့ကို သိစေချင်တဲ့ အရာလေးတွေ ရှိတယ်။",
    letterGreeting: "ချစ်ရတဲ့ Baby Wadi ရေ၊",
    letterNext: "တို့ရဲ့ ခရီးလေးကို ဆက်သွားကြမယ် →",

    letter: [
      "ဟိုင်းး ချစ်ရတဲ့ Baby Wadi ရေ။ ☁️❤️",

      "ဒီစာလေးကို ဖတ်နေတဲ့အချိန်မှာ ဝတီပြုံးနေမယ်လို့ သိနေတယ်။ ဝတီ့နဲ့ဂျွန့် ဝေးနေကြပေမယ့် ဂျွန့်အနားမှာ ရှိနေသလို ခံစားရစေမယ့် အရာလေးတစ်ခု ပေးချင်လို့ ဝတီ့အတွက် ဒီကမ္ဘာလေးကို ဖန်တီးထားတာပါ။",

      "ဝတီ့ဖုန်း သိမ်းခံရလို့ တစ်ပတ်ရော၊ တစ်ခါတလေ လတွေကြာအောင် စကားမပြောရလည်း ဝတီ့နဲ့ စာမပို့ဖြစ်ဘူး ဝတီ့အသံကို မကြားရဘူး ဝတီ့တစ်နေ့တာ ဘယ်လိုဖြတ်သန်းနေလဲ မသိရဘူး ဒါပင်မဲ့ အဲ့ဒီအချိန်တွေမှာ ဝတီ့ကို ဘယ်လောက်လွမ်းလဲဆိုတာကို စကားနဲ့တောင် ရှင်းပြလို့မရဘူး။",

      "ဒါပေမယ့် Wadi လေးရေ ဂျွန့်ရဲ့ခံစားချက်တွေက တကယ်ဖြစ်တယ်ဆိုတာ သတိရပေးပါနော်။ စကားမပြောဖြစ်တဲ့အတွက် ဂျွန့်အချစ်တွေ ပျောက်ကွယ်သွားမှာ မဟုတ်ပါဘူး။ အကွာအဝေးတွေ၊ တိတ်ဆိတ်နေတဲ့အချိန်တွေ၊ ခွဲနေရတဲ့နေ့ရက်တွေကြောင့်လည်း ဂျွန့်အချစ်တွေ လျော့နည်းသွားမှာ မဟုတ်ဘူး။",

      "ဂျွန် ဝတီ့ကို စောင့်နိုင်ပါတယ်။ နေ့ရက်တွေ ရှည်လျားနေတဲ့အခါ၊ ဝတီ့ကို အရမ်းလွမ်းနေတဲ့အခါ၊ ဂျွန်တို့စကားပြောခဲ့တဲ့ အမှတ်တရလေးတွေကိုပဲ ပြန်တွေးပြီး ပြုံးနေရတဲ့အခါတောင် ဝတီ့ပြန်လာမယ့်နေ့ကို စောင့်နေချင်တယ်။",

      "Teleport လုပ်လို့ရရင် ဝတီ့ကို ဖက်ဖို့ ထိုင်းနိုင်ငံကို ချက်ချင်းလာချင်တယ်ရယ်။ ဝတီ့ကို အကြာကြီးဖက်ထားပြီး ဘယ်လောက်လွမ်းခဲ့လဲဆိုတာ ပြောပြမယ်။ ပြီးတော့ ဝတီ့က ရပ်တော့လို့ပြောတဲ့အထိ အရမ်းပြောနေလောက်မှာလည်း သေချာနေတယ်။ ဒါပေမယ့် နောက်ထပ်တစ်ခါ ဖက်ခွင့်တော့ ခွင့်တောင်းဦးမှာပဲ။",

      "တစ်ခါတလေ ကောင်းကင်ကို ကြည့်ပြီး ဝတီ့လည်း ဂျွန်ကြည့်နေတဲ့ တိမ်လေးတွေကို ကြည့်နေမလားလို့ တွေးမိတယ်။ ဂျွန်တို့က နိုင်ငံမတူပင်မဲ့ ကောင်းကင်တစ်ခုအောက်မှာ ရှိနေပေမယ့် တူညီတဲ့ လ ကို ဝတီ့နဲ့ ကြည့်နေကြတယ်လို့ စိတ်ကူးရတာ သဘောကျတယ်။",

      "ဂျွန့်ရဲ့ဖက်ထားမှုလေးတွေကို တိမ်တွေနဲ့အတူ ဝတီ့ဆီပို့ပေးနိုင်ရင် ကောင်းမှာပဲ။ ဝတီ့အထီးကျန်နေတဲ့အချိန်တိုင်း တိမ်လေးတစ်ခုက ဝတီ့ဆီရောက်လာပြီး မြန်မာနိုင်ငံမှာ ဝတီ့ကိုချစ်ပြီး သတိရနေတဲ့သူတစ်ယောက်ရှိတယ်ဆိုတာ သတိပေးနိုင်ရင် သိပ်ကောင်းမှာပဲနော်",

      "ဒီစာလေးကို ဝတီပြန်ရေးပေးဖို့ မလိုပါဘူးနော်။ ဂျွန်က ဝတီအတွက် ချစ်စိတ်နဲ့လုပ်ပေးထားတာမို့လို့ရယ် စကားမပြောနိုင်တဲ့အချိန်တွေကြောင့်လည်း အားနာနေစရာ မလိုပါဘူး။ ဂျွန့်နှလုံးသားကို ဝတီ့သိစေချင်တာပါ။",

      "ချစ်တယ် Wadi လေးရေ။ ဝတီ့ကိုလွမ်းတယ်၊ ဝတီ့ကိုစောင့်နေမယ်၊ ဘယ်လောက်အချိန်ပဲ ကြာကြာ ဂျွန့်ရဲ့ခံစားချက်တွေက ဒီအတိုင်းပဲ ရှိနေမှာပါနော်။",

      "ဝတီ့ပြန်လာတဲ့အခါတိုင်း ဝတီ့ကိုချစ်နေတဲ့ ဂျွန့်ကို ဒီနေရာမှာပဲ တွေ့ရမှာပါ။ ❤️",

      "အမြဲတမ်း ဝတီရဲ့ ဂျွန့်ဂျွန် ",
    ],

    hugLabel: "ဖန်သားပြင်ကနေ ပေးတဲ့ ဖက်ထားမှုလေး",
    hugTitle: "နည်းနည်းလေး ပိုနီးလာခဲ့နော် 🫂",
    hugSubtitle: "ဂျွန်သာ ဝတီ့အနားမှာ ရှိနေရင် ဒီလိုလေး လုပ်ပေးမှာ။",
    hugMessageTitle: "အကြီးဆုံး ဖက်ထားမှုလေး ပို့ပေးလိုက်တယ် ❤️",
    hugMessageSubtitle: "ဂျွန် ဝတီ့ကို ဖက်ထားတယ်လို့ စိတ်ကူးကြည့်နော်။",
    hugButton: "ဖက်ပေးပါနော် 🫂",
    anotherHug: "နောက်တစ်ခါ ထပ်ဖက်မယ် ❤️",

    distanceLabel: "နိုင်ငံနှစ်ခု၊ နှလုံးသားတစ်ခု",
    distanceTitle: "တူညီတဲ့ ကောင်းကင်အောက်မှာ 🌏",
    distanceSubtitle:
      "နေရာတွေ မတူပေမယ့် ဝတီ့က ဂျွန့်နှလုံးသားနဲ့ အမြဲနီးနေတယ်။",
    distanceApprox: "ခန့်မှန်း ဖြောင့်တန်းအကွာအဝေး",
    distanceCaption: "နေရာနှစ်ခုကို ဆက်သွယ်ထားတဲ့ နှလုံးသားတစ်ခု",
    distanceQuote:
      "ဘယ်လောက်ပဲ ဝေးနေပါစေ ဂျွန့်နှလုံးသားက ဝတီ့ဆီကို အမြဲရောက်နေမှာပါ။ ❤️",

    messagesLabel: "ဂျွန့်ဆီက စာတိုလေးတွေ",
    messagesTitle: "တိမ်လေးတွေထဲက စာလေးတွေ ရှာကြည့်နော် ☁️",
    messagesSubtitle:
      "တိမ်လေးတစ်ခုကို ထိကြည့်ပါ။ ဝတီ့အတွက် စာလေးတစ်ခု ရှိနေနိုင်တယ်။",
    touchCloud: "ထိကြည့်ပါ",
    messagePlaceholder: "ဝတီ့အတွက် စာလေးတွေ ဒီမှာ ပေါ်လာမှာပါ။",

    messages: [
      "ချစ်ရတဲ့ Baby ဝတီလေးကို အရမ်းလွမ်းလိုက်တာ။",
      "ဝတီ့က ဂျွန့်အတွက် အချစ်ဆုံးလေးပါ။",
      "ဝေးနေကြပေမယ့် ဝတီ့က ဂျွန့်နှလုံးသားထဲမှာ အမြဲရှိနေတယ်နော်။",
      "အခုချိန်မှာ ဝတီ့ကို ဖက်ထားချင်လိုက်တာ။",
      "ဝတီ့ကို အမြဲလွမ်းနေတဲ့သူ တစ်ယောက်ရှိတယ်ဆိုတာ မမေ့နဲ့နော်။ ❤️",
      "ဝတီ့နဲ့ လက်တွေ့ဘဝမှာ တွေ့ချင်လိုက်တာ။ ❤️",
    ],

    promiseLabel: "လအောက်က ကတိလေး",
    promiseTitle: "တစ်နေ့နေ့မှာ တူညီတဲ့ နိုင်ငံမှာ အတူရှိကြမယ်။ ❤️",
    promiseIntro:
      "ဒီကမ္ဘာလေးကနေ မထွက်ခင် ဝတီ့သတိရစေချင်တဲ့ အရာတစ်ခု ရှိသေးတယ်။",

    promise: [
      "စကားမပြောနိုင်တဲ့အချိန်တွေမှာတောင် ဝတီ့ကို ဆက်ချစ်နေမယ်လို့ ကတိပေးတယ်နော်။ နောက်တစ်ခါ စကားပြောနိုင်မယ့်နေ့တွေကို စိတ်ရှည်ရှည်နဲ့ စောင့်နေမယ်နော်။ တစ်နေ့နေ့မှာ ဖုန်းမျက်နှာပြင်ကနေ ဖက်ပေးရတာမဟုတ်ဘဲ ဝတီ့ကို ဂျွန့်လက်ထဲမှာ တကယ်ဖက်ထားနိုင်ဖို့ စောင့်မျှော်နေတယ်။",

      "အနာဂတ်မှာ ဘာတွေဖြစ်လာမလဲဆိုတာ အတိအကျ မသိပေမယ့် ဝတီ့အပေါ်ထားတဲ့ ဂျွန့်ခံစားချက်တွေက တကယ်ဖြစ်တယ်ဆိုတာ သိစေချင်တယ်။ ဆက်ကြိုးစားချင်တယ်၊ ဆက်ချစ်ချင်တယ်၊ တစ်နေ့နေ့မှာ လှပတဲ့အနာဂတ်လေးကို အတူတည်ဆောက်နိုင်ဖို့ မျှော်လင့်တယ်။",

      "ဂျွန်တို့ကြားမှာ တိမ်တွေ ဘယ်လောက်ပဲ ရှိနေပါစေ တစ်နေ့နေ့မှာ နိုင်ငံမတူတဲ့နေရာတွေကနေ လကို ကြည့်နေစရာ မလိုတော့တဲ့နေ့ ရောက်လာဖို့ မျှော်လင့်တယ်။",

      "အဲဒီနေ့ မရောက်သေးခင်အထိ မြန်မာနိုင်ငံကနေပဲ ဝတီ့ကိုချစ်နေမယ်၊ လွမ်းနေမယ်၊ ဝတီ့ကို တကယ်ဖက်နိုင်မယ့်နေ့ကို မျှော်လင့်နေတဲ့သူတစ်ယောက် ရှိတယ်ဆိုတာ သတိရပေးပါနော်။",

      "Wadi ရေ၊ ဂျွန့်အချစ်က တကယ်ပါ။ အဲဒါကို ဝတီ့အမြဲသတိရနေစေချင်တယ်။ ❤️",
    ],

    promiseButton: "ဝတီ့အတွက် ဂျွန့်ကတိ 🌙",
    promiseButtonOpen: "ဒီကတိလေးကို နှလုံးသားထဲမှာ သိမ်းထားနော် ❤️",
    finalLove: "ချစ်တယ် Baby Wadiလေးရေ. ♡",

    footer:
      "John John က Nan Shwe Wadi Nway အတွက် အချစ်လေးနဲ့ ဖန်တီးပေးထားတာပါနော်",
    footer2: "အကွာအဝေးတွေကြားမှာ တူညီတဲ့ ကောင်းကင်အောက်မှာ။ ☁️",

    musicOn: "သီချင်း ဖွင့်ထားတယ်",
    musicOff: "သီချင်း ပိတ်ထားတယ်",

    toastHug: "John John ဆီက နွေးထွေးတဲ့ ဖက်ထားမှုလေး ပို့ပေးလိုက်တယ် ❤️",
    toastMessage: "John John ဆီက စာလေးတစ်ခု ရှာတွေ့သွားပြီ ♡",
    toastPromise: "ဂျွန့်နှလုံးသားထဲက ဝတီ့အတွက် ကတိလေး ❤️",
    toastMusicError: "assets/music.mp3 ထဲမှာ သီချင်းဖိုင် ထည့်ပေးပါနော်။",
  },

  th: {
    welcomeEyebrow: "โลกเล็ก ๆ ที่สร้างขึ้นด้วยความรัก",
    welcomeTitle: "สวัสดีนะ Baby Wadi ♡",
    welcomeDescription:
      "ฉันทำสิ่งพิเศษนี้ให้เธอ เป็นโลกเล็ก ๆ ที่เธอสามารถเข้ามาได้ทุกครั้งที่คิดถึงฉัน",
    enterButton: "แตะก้อนเมฆเพื่อเข้ามานะ ♡",
    enteredButton: "ยินดีต้อนรับสู่โลกเล็ก ๆ ของเรา ♡",
    scrollHint: "สร้างด้วยความรักจาก John John",

    letterLabel: "ข้อความจากหัวใจของฉัน",
    letterTitle: "จดหมายถึงเธอ 💌",
    letterSubtitle: "มีบางสิ่งที่ฉันอยากให้เธอรู้",
    letterGreeting: "ถึง Baby Wadi ที่รัก",
    letterNext: "ไปต่อในโลกเล็ก ๆ ของเรากัน →",

    letter: [
      "สวัสดีนะ Baby Wadi ที่รัก ☁️❤️",

      "ถ้าเธอกำลังอ่านข้อความนี้อยู่ ฉันหวังว่าเธอจะยิ้มอยู่สักนิดนะ ฉันสร้างโลกเล็ก ๆ นี้ขึ้นมาเพื่อเธอ เพราะถึงแม้เราจะอยู่ไกลกัน ฉันก็ยังอยากมอบสิ่งที่ทำให้เธอรู้สึกเหมือนฉันอยู่ใกล้ ๆ",

      "เวลาที่เราไม่ได้คุยกันเป็นหลายสัปดาห์ หรือบางครั้งเป็นหลายเดือน เพราะโทรศัพท์ของเธอถูกเก็บไว้ ฉันไม่สามารถส่งข้อความหาเธอ ฟังเสียงเธอ หรือรู้ว่าแต่ละวันของเธอเป็นอย่างไร ฉันคิดถึงเธอมากในช่วงเวลาเหล่านั้น มากเกินกว่าจะอธิบายได้",

      "แต่ Wadi อยากให้เธอจำไว้นะว่าความรู้สึกของฉันเป็นเรื่องจริง และมันไม่ได้หายไปเพียงเพราะเราไม่ได้คุยกัน ความรักของฉันไม่ได้ลดลงเพราะระยะทาง ความเงียบ หรือเวลาที่เราไม่ได้อยู่ด้วยกัน",

      "ฉันรอเธอได้ แม้วันที่ยาวนาน แม้จะคิดถึงเธอมาก และแม้จะมีเพียงความทรงจำจากบทสนทนาของเราที่ทำให้ฉันยิ้ม ฉันก็ยังอยากอยู่ตรงนี้ในวันที่เธอกลับมา",

      "ถ้าฉันสามารถเทเลพอร์ตได้ ฉันจะไปประเทศไทยเพื่อกอดเธอเลย ฉันจะกอดเธอนาน ๆ บอกว่าเราคิดถึงเธอแค่ไหน และอาจจะแกล้งเธอจนเธอบอกให้หยุด แต่ฉันก็ยังจะขอกอดอีกครั้งอยู่ดี",

      "บางครั้งฉันมองท้องฟ้าและสงสัยว่าเธอกำลังมองก้อนเมฆเดียวกันกับฉันหรือเปล่า เราอาจอยู่ใต้ท้องฟ้าคนละแห่ง คนละประเทศ แต่ฉันชอบจินตนาการว่าเรากำลังมองพระจันทร์ดวงเดียวกัน",

      "ฉันอยากส่งกอดของฉันไปกับก้อนเมฆเหล่านั้น เพื่อให้เมื่อเธอรู้สึกเหงา ก้อนเมฆสักก้อนจะไปหาเธอและเตือนว่า ที่ไหนสักแห่งในเมียนมา มีคนที่รักเธอและกำลังคิดถึงเธออยู่",

      "เธอไม่จำเป็นต้องตอบจดหมายฉบับนี้นะ และไม่ต้องรู้สึกผิดในช่วงเวลาที่เราไม่ได้คุยกัน ฉันแค่อยากให้เธอรู้ว่ามีอะไรอยู่ในหัวใจของฉัน",

      "ฉันรักเธอนะ Wadi ฉันคิดถึงเธอ ฉันจะรอเธอ และความรู้สึกของฉันยังคงอยู่ ไม่ว่าเวลาจะผ่านไปนานแค่ไหน",

      "เมื่อเธอกลับมา เธอจะยังพบฉันอยู่ตรงนี้ คนที่ยังรักเธอ ❤️",

      "John John ของเธอ ตลอดไป",
    ],

    hugLabel: "กอดผ่านหน้าจอ",
    hugTitle: "เข้ามาใกล้ ๆ อีกหน่อยนะ 🫂",
    hugSubtitle: "ถ้าฉันอยู่ตรงนั้น ฉันจะทำแบบนี้ให้เธอ",
    hugMessageTitle: "ส่งกอดที่อบอุ่นที่สุดให้เธอ ❤️",
    hugMessageSubtitle: "ลองจินตนาการว่าฉันกำลังกอดเธออยู่ตอนนี้นะ",
    hugButton: "ขอกอดหน่อยนะ 🫂",
    anotherHug: "ขอกอดอีกครั้งนะ ❤️",

    distanceLabel: "สองประเทศ หนึ่งหัวใจ",
    distanceTitle: "ใต้ท้องฟ้าเดียวกัน 🌏",
    distanceSubtitle: "เราอยู่คนละที่ แต่เธออยู่ใกล้หัวใจฉันเสมอ",
    distanceApprox: "ระยะทางเส้นตรงโดยประมาณ",
    distanceCaption: "หัวใจหนึ่งดวงเชื่อมโยงสองสถานที่",
    distanceQuote:
      "ไม่ว่าเราจะอยู่ไกลกันแค่ไหน หัวใจของฉันก็จะหาทางไปหาเธอเสมอ ❤️",

    messagesLabel: "ข้อความเล็ก ๆ จากฉัน",
    messagesTitle: "ค้นหาข้อความในก้อนเมฆ ☁️",
    messagesSubtitle: "ลองแตะก้อนเมฆดูนะ อาจมีข้อความเล็ก ๆ รอเธออยู่",
    touchCloud: "แตะฉันดู",
    messagePlaceholder: "ข้อความเล็ก ๆ ของเธอจะปรากฏตรงนี้",

    messages: [
      "ฉันคิดถึงเธอนะที่รัก",
      "เธอคือคนโปรดของฉัน",
      "แม้เราจะอยู่ไกลกัน แต่เธออยู่ในหัวใจฉันเสมอ",
      "ตอนนี้ฉันอยากกอดเธอมากเลย",
      "อย่าลืมนะว่ามีคนกำลังคิดถึงเธออยู่ ❤️",
      "ฉันอยากเจอเธอในชีวิตจริงมากเลย ❤️",
    ],

    promiseLabel: "คำสัญญาใต้แสงจันทร์",
    promiseTitle: "สักวันเราจะอยู่ใต้ท้องฟ้าเดียวกัน ❤️",
    promiseIntro:
      "ก่อนที่เธอจะออกจากโลกเล็ก ๆ นี้ ฉันมีอีกสิ่งหนึ่งที่อยากให้เธอจำไว้",

    promise: [
      "แม้ในวันที่เราไม่ได้คุยกัน ฉันสัญญาว่าจะยังรักเธอ ฉันจะอดทนรอวันที่เราจะได้คุยกันอีกครั้ง ฉันหวังว่าสักวันหนึ่งจะได้กอดเธอไว้ในอ้อมแขนจริง ๆ แทนการส่งกอดผ่านหน้าจอ",

      "ฉันไม่รู้ว่าอนาคตจะเป็นอย่างไร แต่ฉันรู้ว่าความรู้สึกที่มีต่อเธอเป็นเรื่องจริง ฉันอยากพยายามต่อไป อยากรักเธอต่อไป และหวังว่าเราจะสร้างอนาคตที่สวยงามด้วยกันได้",

      "ไม่ว่าจะมีก้อนเมฆกี่ก้อนกั้นระหว่างเรา ฉันหวังว่าสักวันเราจะไม่ต้องมองพระจันทร์ดวงเดียวกันจากคนละประเทศอีกต่อไป",

      "จนกว่าจะถึงวันนั้น อย่าลืมว่ายังมีคนในเมียนมาที่รักเธอ คิดถึงเธอ และรอวันที่จะได้กอดเธอจริง ๆ",

      "ความรักของฉันที่มีต่อเธอเป็นเรื่องจริงนะ Wadi และนี่คือคำสัญญาที่ฉันอยากให้เธอจำไว้ ❤️",
    ],

    promiseButton: "คำสัญญาของฉัน 🌙",
    promiseButtonOpen: "เก็บคำสัญญานี้ไว้ใกล้หัวใจนะ ❤️",
    finalLove: "ฉันรักเธอนะ Baby Wadi ♡",

    footer: "สร้างด้วยความรัก จาก John John ถึง Nan Shwe Wadi Nway",
    footer2: "แม้จะอยู่ไกลกัน แต่ใต้ท้องฟ้าเดียวกัน ☁️",

    musicOn: "เปิดเพลง",
    musicOff: "ปิดเพลง",

    toastHug: "ส่งกอดอุ่น ๆ จาก John John ให้เธอ ❤️",
    toastMessage: "เธอพบข้อความเล็ก ๆ จาก John John แล้ว ♡",
    toastPromise: "คำสัญญาจากหัวใจของฉันถึงเธอ ❤️",
    toastMusicError: "กรุณาใส่ไฟล์เพลงไว้ใน assets/music.mp3 ก่อนนะ",
  },
};

/* LANGUAGE SWITCHER */

function setLanguage(lang) {
  if (!translations[lang]) return;

  currentLanguage = lang;
  localStorage.setItem("wadiLanguage", lang);

  const t = translations[lang];

  document.documentElement.lang = lang;

  document.querySelectorAll(".language-switcher button").forEach((button) => {
    button.classList.toggle("active", button.dataset.lang === lang);
  });

  document.querySelector(".eyebrow").textContent = t.welcomeEyebrow;
  document.querySelector(".welcome-content h1").innerHTML =
    `<span class="title-text">${t.welcomeTitle.replace(" ♡", "")}</span> <span>♡</span>`;

  document.querySelector(".welcome-description").textContent =
    t.welcomeDescription;
  enterButton.textContent = isEntered ? t.enteredButton : t.enterButton;

  document.querySelector(".scroll-hint span").textContent = t.scrollHint;

  document.querySelector("#letter .section-label").textContent = t.letterLabel;
  document.querySelector("#letter h2").textContent = t.letterTitle;
  document.querySelector("#letter .section-heading p").textContent =
    t.letterSubtitle;
  document.querySelector(".letter-paper h3").textContent = t.letterGreeting;

  const letterParagraphs = document.querySelectorAll(".letter-text p");

  t.letter.forEach((text, index) => {
    if (letterParagraphs[index]) {
      letterParagraphs[index].textContent = text;
    }
  });

  letterNext.textContent = t.letterNext;

  document.querySelector("#hug .section-label").textContent = t.hugLabel;
  document.querySelector("#hug h2").textContent = t.hugTitle;
  document.querySelector("#hug .section-heading p").textContent = t.hugSubtitle;

  document.querySelector("#hugMessage h3").textContent = t.hugMessageTitle;
  document.querySelector("#hugMessage p").textContent = t.hugMessageSubtitle;

  hugButton.textContent = isHugging ? t.anotherHug : t.hugButton;

  document.querySelector("#distance .section-label").textContent =
    t.distanceLabel;
  document.querySelector("#distance h2").textContent = t.distanceTitle;
  document.querySelector("#distance .section-heading p").textContent =
    t.distanceSubtitle;

  document.querySelector(".distance-middle p").textContent = t.distanceApprox;
  document.querySelector(".distance-caption").textContent = t.distanceCaption;
  document.querySelector(".distance-quote").textContent = t.distanceQuote;

  document.querySelector("#messages .section-label").textContent =
    t.messagesLabel;
  document.querySelector("#messages h2").textContent = t.messagesTitle;
  document.querySelector("#messages .section-heading p").textContent =
    t.messagesSubtitle;

  messageClouds.forEach((cloud, index) => {
    cloud.dataset.message = t.messages[index];
    cloud.querySelector("small").textContent = t.touchCloud;
  });

  messageText.textContent = t.messagePlaceholder;

  document.querySelector("#promise .section-label").textContent =
    t.promiseLabel;
  document.querySelector("#promise h2").textContent = t.promiseTitle;
  document.querySelector(".promise-intro").textContent = t.promiseIntro;

  const promiseParagraphs = promiseReveal.querySelectorAll("p");

  t.promise.forEach((text, index) => {
    if (promiseParagraphs[index]) {
      if (index === t.promise.length - 1) {
        promiseParagraphs[index].innerHTML = `<strong>${text}</strong>`;
      } else {
        promiseParagraphs[index].textContent = text;
      }
    }
  });

  promiseButton.textContent = isPromiseVisible
    ? t.promiseButtonOpen
    : t.promiseButton;

  finalLove.textContent = t.finalLove;

  document.querySelector("footer p").textContent = t.footer;
  document.querySelector("footer span").textContent = t.footer2;

  musicLabel.textContent = isMusicPlaying ? t.musicOn : t.musicOff;
}

document.querySelectorAll(".language-switcher button").forEach((button) => {
  button.addEventListener("click", () => {
    setLanguage(button.dataset.lang);
  });
});

/* WELCOME */

enterButton.addEventListener("click", () => {
  isEntered = true;

  welcomeSection.classList.add("entered");
  enterButton.textContent = translations[currentLanguage].enteredButton;
  enterButton.disabled = true;

  if (!isMusicPlaying) {
    backgroundMusic
      .play()
      .then(() => {
        isMusicPlaying = true;
        musicIcon.textContent = "♫";
        musicLabel.textContent = translations[currentLanguage].musicOn;
        musicToggle.setAttribute("aria-label", "Turn music off");
      })
      .catch(() => {});
  }

  setTimeout(() => {
    document.getElementById("letter").scrollIntoView({
      behavior: "smooth",
    });
  }, 900);
});

/* LETTER NAVIGATION */

letterNext.addEventListener("click", () => {
  document.getElementById("hug").scrollIntoView({
    behavior: "smooth",
  });
});

/* VIRTUAL HUG */
hugButton.addEventListener("click", () => {
  isHugging = !isHugging;

  if (isHugging) {
    characters.classList.add("show");
    hugMessage.classList.add("show");
    hugButton.textContent = "Release hug 💕";

    createHearts();
    showToast(translations[currentLanguage].toastHug);

    if (navigator.vibrate) {
      navigator.vibrate([100, 50, 150]);
    }
  } else {
    characters.classList.remove("show");
    hugMessage.classList.remove("show");
    hugButton.textContent = translations[currentLanguage].hugButton;

    hugHearts.innerHTML = "";
  }
});

function createHearts() {
  hugHearts.innerHTML = "";

  const heartSymbols = [
    "♡",
    "♥",
    "❤",
    "💕",
    "💗",
    "💖",
    "✨",
    "♡",
    "♥",
    "💓",
    "💞",
    "✦",
  ];

  heartSymbols.forEach((symbol, index) => {
    const heart = document.createElement("span");

    heart.className = "floating-heart";
    heart.textContent = symbol;

    heart.style.left = `${10 + Math.random() * 80}%`;

    heart.style.setProperty("--drift", `${Math.random() * 160 - 80}px`);

    heart.style.animationDelay = `${index * 0.12}s`;

    hugHearts.appendChild(heart);
  });
}

/* HIDDEN CLOUD MESSAGES */

messageClouds.forEach((cloud) => {
  cloud.addEventListener("click", () => {
    messageText.textContent = cloud.dataset.message;

    messageDisplay.classList.remove("show");
    cloud.classList.remove("found");

    void messageDisplay.offsetWidth;

    messageDisplay.classList.add("show");
    cloud.classList.add("found");

    showToast(translations[currentLanguage].toastMessage);
  });
});

/* FINAL PROMISE */

promiseButton.addEventListener("click", () => {
  isPromiseVisible = !isPromiseVisible;

  promiseReveal.classList.toggle("show", isPromiseVisible);

  if (isPromiseVisible) {
    promiseButton.textContent = translations[currentLanguage].promiseButtonOpen;
    finalLove.classList.add("show");

    showToast(translations[currentLanguage].toastPromise);

    promiseReveal.scrollIntoView({
      behavior: "smooth",
      block: "nearest",
    });
  } else {
    promiseButton.textContent = translations[currentLanguage].promiseButton;
    finalLove.classList.remove("show");
  }
});

/* MUSIC */
musicToggle.addEventListener("click", async () => {
  if (!isMusicPlaying) {
    try {
      await backgroundMusic.play();

      isMusicPlaying = true;
      musicIcon.textContent = "♫";
      musicLabel.textContent = translations[currentLanguage].musicOn;

      musicToggle.setAttribute("aria-label", "Turn music off");
    } catch (error) {
      showToast(translations[currentLanguage].toastMusicError);
    }
  } else {
    backgroundMusic.pause();

    isMusicPlaying = false;
    musicIcon.textContent = "♫";
    musicLabel.textContent = translations[currentLanguage].musicOff;

    musicToggle.setAttribute("aria-label", "Turn music on");
  }
});

/* SCROLL PROGRESS */

window.addEventListener("scroll", () => {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;

  const progress = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;

  progressBar.style.width = `${progress}%`;
});

/* TOAST */

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(toastTimeout);

  toastTimeout = setTimeout(() => {
    toast.classList.remove("show");
  }, 2600);
}

/* INITIALIZE */

setLanguage(currentLanguage);

backgroundMusic.volume = 0.4;

document.addEventListener(
  "click",
  function () {
    if (backgroundMusic.paused) {
      backgroundMusic.play().catch(() => {});
    }
  },
  { once: true },
);
