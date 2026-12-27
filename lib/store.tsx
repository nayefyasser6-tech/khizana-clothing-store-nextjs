"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { FREE_SHIPPING, Lang, Product, productById } from "./data";

export const dict = {
  en: {
    brand: "Khizana", topbar: `Free shipping on orders over $150.00 · 30-day returns · The winter collection has arrived`,
    home: "Home", shop: "Shop", women: "Women", men: "Men", shoes: "Shoes", accessories: "Accessories", suits: "Suits & Sets", sale: "Sale", newIn: "New In",
    login: "Login", logout: "Log out", account: "Account", loginTitle: "Welcome back", loginText: "Sign in to see your bag and wishlist on this device. Demo login — any email and a 4+ character password works, or continue as a guest at checkout.", password: "Password", signIn: "Sign In", guestCheckout: "Continue as Guest", loggedInAs: "Signed in as {name}", loginSuccess: "Welcome back, {name}", loginError: "Enter a valid email and a password of 4+ characters", guestNote: "Checking out as a guest — or sign in first.", signedInNote: "Signed in as {name} — your details are prefilled.", shoesSub: "Step in comfort", suitsSub: "Complete outfits",
    search: "Search", wishlist: "Wishlist", cart: "Shopping Bag", menu: "Menu", close: "Close",
    heroEyebrow: "Winter 2026 Collection · Olive & Beige", heroTitle1: "Quiet elegance", heroTitle2: "that suits your presence",
    heroText: "Considered pieces in natural fabrics and earthy tones, made to live with you season after season — not to chase a passing trend.",
    explore: "Explore the Collection", shopSale: "Shop the Sale",
    statCustomers: "happy customers", statRating: "store rating", statReturns: "free returns", days30: "30 days",
    collectionsEyebrow: "Our Collections", collectionsTitle: "Start where it suits you", viewAll: "View all pieces",
    womenSub: "Softness & presence", menSub: "Confident cuts", accessoriesSub: "The finishing touch",
    featuredEyebrow: "Featured", featuredTitle: "Loved this season", shopNow: "Shop now",
    storyEyebrow: "Our Story", storyTitle1: "From my grandmother's wardrobe", storyTitle2: "to yours",
    storyText: "We began with a question: why do good pieces fade quickly while our grandmothers' pieces live for decades? The answer was fabric, cut and patience. At Khizana we design slowly: earthy colours that never shout, clean stitching, and pieces that get repaired — not thrown away.",
    readStory: "Read our full story",
    featShipT: "Fast, free shipping", featShipX: "Free over $150.00, delivered in 2–5 business days.",
    featReturnT: "No-questions returns", featReturnX: "30 days to return or exchange in original condition.",
    featFabricT: "Natural fabrics", featFabricX: "Cotton, linen and wool chosen carefully to last seasons.",
    featPayT: "Secure payment", featPayX: "Encrypted payment gateways and full data protection.",
    learnMore: "Learn more",
    reviewsEyebrow: "Customer Reviews", reviewsTitle: "What Khizana customers say",
    newsletterTitle: "Join the Khizana Club", newsletterText: "10% off your first order, and early access to limited collections before they sell out.",
    emailPlaceholder: "Your email address", subscribe: "Subscribe",
    subscribed: "Welcome to the Khizana Club — you're subscribed", invalidEmail: "Please enter a valid email to subscribe",
    footerText: "Quiet fashion in earthy tones, natural fabrics and pieces that live with you for a long time.",
    footerShop: "Shop", footerHelp: "Customer Care", footerCompany: "Company",
    trackOrder: "Track your order", shipping: "Shipping & Delivery", returns: "Returns & Exchanges",
    sizeGuide: "Size Guide", faq: "FAQ", about: "Our Story", contact: "Contact Us",
    privacy: "Privacy Policy", terms: "Terms of Use",
    rights: "© 2026 Khizana — All rights reserved",
    credit: "Crafted with passion by Al-Mu'tasim | Mister Code",
    all: "All", pieces: "pieces", of: "of",
    searchPlaceholder: "Search pieces… poncho, jacket, watch", clearSearch: "Clear search",
    filters: "Filters", category: "Category", size: "Size", color: "Color", maxPrice: "Up to",
    allSizes: "All sizes", allColors: "All colors", sort: "Sort by",
    sortFeatured: "Featured", sortNewest: "Newest", sortPriceAsc: "Price: Low to High",
    sortPriceDesc: "Price: High to Low", sortRating: "Top Rated", clearFilters: "Clear filters",
    noResults: "No pieces match your search", noResultsText: "Try easing the filters or another search word — the collection is full of pieces that suit you.",
    viewAllPieces: "View all pieces", quickAdd: "Quick Add +", quickView: "Quick View",
    addToBag: "Add to Bag", details: "Details", reviewsWord: "reviews",
    onlyLeft: "Only {n} left", inStock: "In stock", readyToShip: "In stock and ready to ship",
    hurry: "Only {n} pieces left — order soon",
    addedToBag: "Added “{name}” to your bag", addedToFav: "Added “{name}” to your wishlist",
    removedFromFav: "Removed “{name}” from your wishlist",
    oneSize: "One Size", chooseSizeFirst: "Please choose a size first",
    sizeWarning: "Please choose a size before adding to the bag",
    quantity: "Quantity", description: "Description", fabricCare: "Fabric & Care", shippingReturns: "Shipping & Returns",
    fabric: "Fabric", care: "Care",
    shippingTabText: "Free shipping over $150.00, otherwise $12.00. Delivery in 2–5 business days, with free returns within 30 days in original condition.",
    youMayLike: "You may also like", backToShop: "Back to shop", productNotFound: "Product not found",
    productNotFoundText: "This piece may have sold out or moved. Browse the collection instead.",
    bagTitle: "Shopping Bag", bagEmpty: "Your bag is empty", bagEmptyText: "Start with a piece that suits you from the new collection.",
    browseNew: "Browse new arrivals", freeShipWon: "Congratulations! You've unlocked free shipping",
    freeShipAway: "Add {amount} more to unlock free shipping",
    remove: "Remove", subtotal: "Subtotal", savings: "You saved on sale", shippingCost: "Shipping",
    free: "Free", tax: "Tax (8%)", total: "Total", checkout: "Checkout", continueShopping: "Continue shopping",
    wishlistEmpty: "No favourites yet", wishlistEmptyText: "Tap the heart on any piece you like and find it here.",
    browsePieces: "Browse pieces", chooseSize: "Choose size",
    checkoutTitle: "Checkout", stepDelivery: "Delivery", stepPayment: "Payment", stepReview: "Review",
    fullName: "Full name", email: "Email", phone: "Phone", city: "City", address: "Delivery address",
    notes: "Order notes (optional)", continue: "Continue", back: "Back",
    card: "Card", cashOnDelivery: "Cash on Delivery",
    cardNumber: "Card number", expiry: "Expiry (MM/YY)", cvv: "CVV", nameOnCard: "Name on card",
    demoCardHint: "Demo checkout — use any 16-digit number, e.g. 4242 4242 4242 4242. No real payment is taken.",
    reviewDelivery: "Delivery details", reviewPayment: "Payment method", placeOrder: "Place Order",
    orderConfirmed: "Order confirmed", orderThanks: "Thank you! Your order is being prepared with care.",
    orderNumber: "Order number", itemsCount: "Items", amountPaid: "Total",
    errName: "Please enter your full name", errEmail: "Please enter a valid email",
    errPhone: "Please enter a valid phone number", errCity: "Please enter your city",
    errAddress: "Please enter a clear delivery address", errCard: "The demo card number must be 16 digits",
    errExpiry: "Expiry must be MM/YY", errCvv: "CVV is 3 digits", errPayName: "Please enter the name on the card",
    removedFromBag: "Removed from your bag",
    contactTitle: "Contact Us", contactText: "We'd love to hear from you, Saturday to Thursday, 9am to 6pm.",
    yourName: "Your name", yourMessage: "Your message", send: "Send Message",
    messageSent: "Thank you — your message has been sent", errMessage: "Please write a message of at least 10 characters",
    emailLabel: "Email", phoneLabel: "Phone", addressLabel: "Address",
    addressValue: "Istiklal Street, Istanbul",
    sizeGuideTitle: "Size Guide",
    sizeGuideText: "Measure your chest and waist with a flexible tape and compare with the table. Between sizes? Choose the larger for relaxed cuts and the smaller for fitted ones.",
    colSize: "Size", colChest: "Chest (cm)", colWaist: "Waist (cm)", colHip: "Hip (cm)",
    faqTitle: "Frequently Asked Questions",
    shippingTitle: "Shipping & Delivery", returnsTitle: "Returns & Exchanges",
    privacyTitle: "Privacy Policy", termsTitle: "Terms & Conditions", aboutTitle: "Our Story",
    trackTitle: "Track Your Order", trackText: "Enter your order number to see its demo status instantly.",
    trackPlaceholder: "e.g. KHZ-123456", trackBtn: "Track",
    trackResult: "Your order {no} is being prepared in our warehouse and will arrive within 2–5 business days. (Demo status)",
    trackEmpty: "Please enter your order number first",
    valuesTitle: "What we stand for",
    langLabel: "العربية",
  },
  ar: {
    brand: "خِزانة", topbar: "شحن مجاني للطلبات فوق $150.00 · إرجاع خلال 30 يوماً · تشكيلة الشتاء وصلت",
    home: "الرئيسية", shop: "المتجر", women: "نسائي", men: "رجالي", shoes: "أحذية", accessories: "إكسسوارات", suits: "طقوم وبدلات", sale: "تخفيضات", newIn: "وصل حديثاً",
    login: "تسجيل الدخول", logout: "تسجيل الخروج", account: "الحساب", loginTitle: "أهلاً بعودتك", loginText: "سجّل دخولك لترى حقيبتك ومفضلتك على هذا الجهاز. دخول تجريبي — أي بريد وكلمة سر من 4 أحرف فأكثر، أو تابع كضيف عند الدفع.", password: "كلمة السر", signIn: "دخول", guestCheckout: "المتابعة كضيف", loggedInAs: "مسجل دخولك باسم {name}", loginSuccess: "أهلاً بعودتك يا {name}", loginError: "أدخل بريداً صحيحاً وكلمة سر من 4 أحرف فأكثر", guestNote: "تتمم الشراء كضيف — أو سجّل دخولك أولاً.", signedInNote: "مسجل دخولك باسم {name} — بياناتك معبأة مسبقاً.", shoesSub: "خطوة مريحة", suitsSub: "إطلالات كاملة",
    search: "البحث", wishlist: "المفضلة", cart: "حقيبة التسوق", menu: "القائمة", close: "إغلاق",
    heroEyebrow: "تشكيلة شتاء 2026 · زيتوني وبيج", heroTitle1: "أناقة هادئة", heroTitle2: "تليق بحضورك",
    heroText: "قطع مدروسة بخامات طبيعية وألوان الأرض، صُنعت لتعيش معك موسماً بعد موسم — لا لتلحق صرعة عابرة.",
    explore: "استكشف التشكيلة", shopSale: "تسوّق التخفيضات",
    statCustomers: "عميل سعيد", statRating: "تقييم المتجر", statReturns: "إرجاع مجاني", days30: "30 يوماً",
    collectionsEyebrow: "تشكيلاتنا", collectionsTitle: "ابدأ من حيث يليق بك", viewAll: "عرض كل القطع",
    womenSub: "نعومة وحضور", menSub: "قصّات واثقة", accessoriesSub: "اللمسة الأخيرة",
    featuredEyebrow: "مختاراتنا", featuredTitle: "الأحب هذا الموسم", shopNow: "تسوّق الآن",
    storyEyebrow: "قصة العلامة", storyTitle1: "من خزانة جدّتي", storyTitle2: "إلى خزانتك",
    storyText: "بدأنا بسؤال: لماذا تبهت القطع الجيدة سريعاً بينما تعيش قطع الجدّات عقوداً؟ الجواب كان الخامة والقصّة والصبر. في «خِزانة» نصمم ببطء: ألوان أرضية لا تصرخ، خياطة نظيفة، وقطع تُصلَح ولا تُرمى.",
    readStory: "اقرأ قصتنا كاملة",
    featShipT: "شحن سريع ومجاني", featShipX: "مجاني فوق $150.00 ويصلك خلال 2–5 أيام عمل.",
    featReturnT: "إرجاع بلا أسئلة", featReturnX: "30 يوماً للإرجاع أو الاستبدال بحالتها الأصلية.",
    featFabricT: "خامات طبيعية", featFabricX: "قطن وكتان وصوف مختارة بعناية لتدوم مواسم.",
    featPayT: "دفع آمن", featPayX: "بوابات دفع مشفرة وحماية كاملة لبياناتك.",
    learnMore: "اعرف أكثر",
    reviewsEyebrow: "آراء عملائنا", reviewsTitle: "ماذا يقول من جرّب خِزانة؟",
    newsletterTitle: "انضم إلى نادي خِزانة", newsletterText: "خصم 10% على طلبك الأول، ووصول مبكر للتشكيلات المحدودة قبل نفادها.",
    emailPlaceholder: "بريدك الإلكتروني", subscribe: "اشترك الآن",
    subscribed: "أهلاً بك في نادي خِزانة — تم الاشتراك بنجاح", invalidEmail: "يرجى إدخال بريد إلكتروني صحيح للاشتراك",
    footerText: "أزياء هادئة بألوان الأرض، خامات طبيعية وقطع تعيش معك طويلاً.",
    footerShop: "تسوّق", footerHelp: "خدمة العملاء", footerCompany: "الشركة",
    trackOrder: "تتبع الطلب", shipping: "الشحن والتوصيل", returns: "الإرجاع والاستبدال",
    sizeGuide: "دليل المقاسات", faq: "الأسئلة الشائعة", about: "قصتنا", contact: "تواصل معنا",
    privacy: "سياسة الخصوصية", terms: "الشروط والأحكام",
    rights: "© 2026 خِزانة — جميع الحقوق محفوظة",
    credit: "صُنع بشغف بواسطة المعتصم بالله | Mister Code",
    all: "الكل", pieces: "قطعة", of: "من",
    searchPlaceholder: "ابحث عن قطعة… بونشو، جاكيت، ساعة", clearSearch: "مسح البحث",
    filters: "الفلاتر", category: "الفئة", size: "المقاس", color: "اللون", maxPrice: "حتى",
    allSizes: "كل المقاسات", allColors: "كل الألوان", sort: "الترتيب",
    sortFeatured: "المميزة", sortNewest: "الأحدث", sortPriceAsc: "السعر: من الأقل",
    sortPriceDesc: "السعر: من الأعلى", sortRating: "الأعلى تقييماً", clearFilters: "مسح الفلاتر",
    noResults: "لا قطع تطابق بحثك", noResultsText: "جرّب تخفيف الفلاتر أو كلمة بحث أخرى، فالتشكيلة مليئة بما يليق بك.",
    viewAllPieces: "عرض كل القطع", quickAdd: "إضافة سريعة +", quickView: "معاينة فورية",
    addToBag: "أضف للحقيبة", details: "التفاصيل", reviewsWord: "تقييم",
    onlyLeft: "بقي {n} فقط", inStock: "متوفر", readyToShip: "متوفر وجاهز للشحن",
    hurry: "بقي {n} قطع فقط — اطلب قريباً",
    addedToBag: "أُضيف «{name}» إلى الحقيبة", addedToFav: "أُضيف «{name}» إلى المفضلة",
    removedFromFav: "أُزيل «{name}» من المفضلة",
    oneSize: "مقاس موحّد", chooseSizeFirst: "يرجى اختيار المقاس أولاً",
    sizeWarning: "يرجى اختيار المقاس قبل الإضافة إلى الحقيبة",
    quantity: "الكمية", description: "الوصف", fabricCare: "الخامة والعناية", shippingReturns: "الشحن والإرجاع",
    fabric: "الخامة", care: "العناية",
    shippingTabText: "شحن مجاني فوق $150.00 وإلا $12.00، توصيل خلال 2–5 أيام عمل، وإرجاع مجاني خلال 30 يوماً بحالتها الأصلية.",
    youMayLike: "قد يعجبك أيضاً", backToShop: "عودة إلى المتجر", productNotFound: "المنتج غير موجود",
    productNotFoundText: "ربما نفدت هذه القطعة أو نُقلت. تصفح التشكيلة بدلاً من ذلك.",
    bagTitle: "حقيبة التسوق", bagEmpty: "حقيبتك فارغة", bagEmptyText: "ابدأ بقطعة تليق بك من التشكيلة الجديدة.",
    browseNew: "تصفح الجديد", freeShipWon: "مبروك! حصلت على الشحن المجاني",
    freeShipAway: "أضف {amount} لتحصل على الشحن المجاني",
    remove: "حذف", subtotal: "المجموع الفرعي", savings: "وفّرت من التخفيضات", shippingCost: "الشحن",
    free: "مجاني", tax: "الضريبة (8%)", total: "الإجمالي", checkout: "إتمام الشراء", continueShopping: "متابعة التسوق",
    wishlistEmpty: "لا مفضلة بعد", wishlistEmptyText: "اضغط قلب أي قطعة تعجبك لتجدها هنا.",
    browsePieces: "تصفح القطع", chooseSize: "اختيار المقاس",
    checkoutTitle: "إتمام الشراء", stepDelivery: "التوصيل", stepPayment: "الدفع", stepReview: "المراجعة",
    fullName: "الاسم الكامل", email: "البريد الإلكتروني", phone: "الهاتف", city: "المدينة", address: "عنوان التوصيل",
    notes: "ملاحظات الطلب (اختياري)", continue: "متابعة", back: "رجوع",
    card: "بطاقة", cashOnDelivery: "الدفع عند الاستلام",
    cardNumber: "رقم البطاقة", expiry: "الانتهاء (MM/YY)", cvv: "CVV", nameOnCard: "الاسم على البطاقة",
    demoCardHint: "دفع تجريبي — استخدم أي رقم من 16 خانة مثل 4242 4242 4242 4242. لا يتم أي دفع حقيقي.",
    reviewDelivery: "بيانات التوصيل", reviewPayment: "طريقة الدفع", placeOrder: "تأكيد الطلب",
    orderConfirmed: "تم تأكيد طلبك", orderThanks: "شكراً لك! طلبك يُجهَّز بعناية.",
    orderNumber: "رقم الطلب", itemsCount: "عدد القطع", amountPaid: "الإجمالي",
    errName: "يرجى إدخال الاسم الكامل", errEmail: "يرجى إدخال بريد إلكتروني صحيح",
    errPhone: "يرجى إدخال رقم هاتف صحيح", errCity: "يرجى إدخال المدينة",
    errAddress: "يرجى إدخال عنوان توصيل واضح", errCard: "رقم البطاقة التجريبي يجب أن يكون 16 رقماً",
    errExpiry: "تاريخ الانتهاء بصيغة MM/YY", errCvv: "رمز CVV من 3 أرقام", errPayName: "يرجى إدخال الاسم على البطاقة",
    removedFromBag: "حُذفت القطعة من الحقيبة",
    contactTitle: "تواصل معنا", contactText: "يسعدنا سماعك من السبت إلى الخميس، 9 صباحاً حتى 6 مساءً.",
    yourName: "اسمك", yourMessage: "رسالتك", send: "إرسال الرسالة",
    messageSent: "شكراً لك — وصلتنا رسالتك", errMessage: "يرجى كتابة رسالة من 10 أحرف على الأقل",
    emailLabel: "البريد", phoneLabel: "الهاتف", addressLabel: "العنوان",
    addressValue: "شارع الاستقلال، إسطنبول",
    sizeGuideTitle: "دليل المقاسات",
    sizeGuideText: "قِس صدرك وخصرك بشريط قياس مرن وقارنهما بالجدول التالي. إذا وقعت بين مقاسين، اختر الأكبر للقصّات المريحة والأصغر للقصّات الضيقة.",
    colSize: "المقاس", colChest: "الصدر (سم)", colWaist: "الخصر (سم)", colHip: "الورك (سم)",
    faqTitle: "الأسئلة الشائعة",
    shippingTitle: "الشحن والتوصيل", returnsTitle: "الإرجاع والاستبدال",
    privacyTitle: "سياسة الخصوصية", termsTitle: "الشروط والأحكام", aboutTitle: "قصتنا",
    trackTitle: "تتبع الطلب", trackText: "أدخل رقم طلبك وسيظهر لك وضعه التجريبي فوراً.",
    trackPlaceholder: "مثال: KHZ-123456", trackBtn: "تتبع",
    trackResult: "طلبك {no} قيد التجهيز في مستودعنا، وسيصلك خلال 2–5 أيام عمل. (حالة استعراضية)",
    trackEmpty: "يرجى إدخال رقم الطلب أولاً",
    valuesTitle: "قيمنا",
    langLabel: "EN",
  },
} as const;

export type DictKey = keyof typeof dict.en;

export interface CartItem { key: string; productId: number; size: string; colorKey: string; qty: number }

interface Store {
  lang: Lang; setLang: (l: Lang) => void; t: (k: DictKey, vars?: Record<string, string | number>) => string;
  cart: CartItem[]; favorites: number[];
  addToCart: (p: Product, size: string, colorKey: string, qty?: number) => void;
  quickAdd: (p: Product) => void;
  setQty: (key: string, qty: number) => void; removeItem: (key: string) => void; clearCart: () => void;
  toggleFav: (p: Product) => void; isFav: (id: number) => boolean;
  cartCount: number; subtotal: number; savings: number; shipping: number; tax: number; total: number;
  toast: (msg: string) => void;
  user: { name: string; email: string } | null;
  login: (name: string, email: string) => void; logout: () => void;
}

const Ctx = createContext<Store | null>(null);
export const useStore = () => {
  const s = useContext(Ctx);
  if (!s) throw new Error("useStore outside provider");
  return s;
};

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [favorites, setFavorites] = useState<number[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [user, setUser] = useState<{ name: string; email: string } | null>(null);
  const [toastMsg, setToastMsg] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pathname = usePathname();

  const toast = useCallback((msg: string) => {
    setToastMsg(msg);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setToastMsg(""), 3200);
  }, []);

  useEffect(() => {
    try {
      // Language is session-only: every new visit opens in English.
      // Clear any value saved by older versions so it can never restore Arabic.
      localStorage.removeItem("khizana-lang");
      const l = sessionStorage.getItem("khizana-lang");
      if (l === "ar" || l === "en") setLangState(l);
      const c = localStorage.getItem("khizana-cart");
      const f = localStorage.getItem("khizana-favorites");
      const u = localStorage.getItem("khizana-user");
      if (u) setUser(JSON.parse(u));
      if (c) setCart(JSON.parse(c));
      if (f) setFavorites(JSON.parse(f));
    } catch { /* ignore */ }
    setLoaded(true);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    if (loaded) sessionStorage.setItem("khizana-lang", lang);
  }, [lang, loaded]);

  useEffect(() => { if (loaded) localStorage.setItem("khizana-cart", JSON.stringify(cart)); }, [cart, loaded]);
  useEffect(() => { if (loaded) localStorage.setItem("khizana-favorites", JSON.stringify(favorites)); }, [favorites, loaded]);

  // reveal-on-scroll for .reveal sections, re-armed on every page change
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("in")),
      { threshold: 0.1 }
    );
    document.querySelectorAll(".reveal:not(.in)").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);

  const t = useCallback((k: DictKey, vars?: Record<string, string | number>) => {
    let s: string = dict[lang][k] ?? dict.en[k] ?? k;
    if (vars) for (const [key, v] of Object.entries(vars)) s = s.replace(`{${key}}`, String(v));
    return s;
  }, [lang]);

  const addToCart = useCallback((p: Product, size: string, colorKey: string, qty = 1) => {
    const key = `${p.id}-${size}-${colorKey}`;
    setCart((prev) => {
      const found = prev.find((i) => i.key === key);
      if (found) return prev.map((i) => (i.key === key ? { ...i, qty: Math.min(i.qty + qty, p.stock) } : i));
      return [...prev, { key, productId: p.id, size, colorKey, qty }];
    });
    toast(t("addedToBag", { name: p.name[lang] }));
  }, [lang, t, toast]);

  const quickAdd = useCallback((p: Product) => {
    const size = p.sizes.includes("M") ? "M" : p.sizes[Math.floor(p.sizes.length / 2)];
    addToCart(p, size, p.colors[0].key, 1);
  }, [addToCart]);

  const toggleFav = useCallback((p: Product) => {
    setFavorites((prev) => {
      const has = prev.includes(p.id);
      toast(t(has ? "removedFromFav" : "addedToFav", { name: p.name[lang] }));
      return has ? prev.filter((id) => id !== p.id) : [...prev, p.id];
    });
  }, [lang, t, toast]);

  const totals = useMemo(() => {
    const detailed = cart.map((i) => ({ ...i, product: productById(i.productId)! })).filter((i) => i.product);
    const subtotal = detailed.reduce((s, i) => s + i.product.price * i.qty, 0);
    const savings = detailed.reduce((s, i) => s + ((i.product.oldPrice || i.product.price) - i.product.price) * i.qty, 0);
    const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING ? 0 : 12;
    const tax = subtotal * 0.08;
    return {
      cartCount: cart.reduce((s, i) => s + i.qty, 0),
      subtotal, savings, shipping, tax, total: subtotal + shipping + tax,
    };
  }, [cart]);

  const value: Store = {
    lang, setLang: setLangState, t, cart, favorites, addToCart, quickAdd,
    setQty: (key, qty) => setCart((prev) => prev.map((i) => (i.key === key ? { ...i, qty } : i)).filter((i) => i.qty > 0)),
    removeItem: (key) => { setCart((prev) => prev.filter((i) => i.key !== key)); toast(t("removedFromBag")); },
    clearCart: () => setCart([]),
    toggleFav, isFav: (id) => favorites.includes(id),
    ...totals, toast, user,
    login: (name, email) => { const u = { name, email }; setUser(u); localStorage.setItem("khizana-user", JSON.stringify(u)); toast(t("loginSuccess", { name })); },
    logout: () => { setUser(null); localStorage.removeItem("khizana-user"); },
  };

  return (
    <Ctx.Provider value={value}>
      {children}
      {toastMsg && <div className="toast" role="status">{toastMsg}</div>}
    </Ctx.Provider>
  );
}
