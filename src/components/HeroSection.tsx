import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Phone, ArrowLeft, Warehouse, ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import heroImg from "@/assets/hero-warehouse.jpg";
import warehouseNight from "@/assets/warehouse-night.png";
import storeLool from "@/assets/store-lool.jpeg";
import storeShelves from "@/assets/store-shelves.jpeg";

const slides = [
  {
    image: heroImg,
    alt: "مستودع مجهز لتوزيع المواد الغذائية",
    badge: "شركة توزيع مواد غذائية بالجملة",
    title: "شركة رائدة في توزيع المواد الغذائية بالجملة",
    subtitle: "نخدم المتاجر والسوبرماركت بحلول توريد مستمرة ومنتجات موثوقة عبر شبكة توزيع احترافية.",
    ctaPrimary: "اطلب جملة الآن",
    ctaSecondary: "استعرض المنتجات",
  },
  {
    image: warehouseNight,
    alt: "جاهزية لوجستية ومستودعات حديثة",
    badge: "جاهزية لوجستية",
    title: "مستودعات منظمة وتجهيز سريع للطلبات",
    subtitle: "عمليات فرز وتخزين دقيقة تضمن سلامة المنتجات وسرعة تجهيز الطلبيات على مدار اليوم.",
    ctaPrimary: "تواصل معنا",
    ctaSecondary: "تعرف على خدماتنا",
  },
  {
    image: storeShelves,
    alt: "رفوف المنتجات الغذائية في المتاجر",
    badge: "منتجات متنوعة",
    title: "تشكيلة غذائية تلبي احتياجات تجارة الجملة",
    subtitle: "بطاطس ومقرمشات وعصائر وحلويات من علامات تجارية معروفة بجودة ثابتة وأسعار تنافسية.",
    ctaPrimary: "استعرض المنتجات",
    ctaSecondary: "اطلب عرض سعر",
  },
  {
    image: storeLool,
    alt: "شراكات مع متاجر وسلاسل تجزئة",
    badge: "شراكات موثوقة",
    title: "توريد مستقر وشراكات طويلة الأمد",
    subtitle: "نبني علاقات تجارية قوية مع نقاط البيع عبر التزام في التوريد، والمتابعة، وخدمة ما بعد البيع.",
    ctaPrimary: "تواصل معنا",
    ctaSecondary: "تواصل واتساب",
  },
];

const stats = [
  { num: "+10", label: "سنوات خبرة في التوزيع" },
  { num: "+500", label: "عميل من التجار والمتاجر" },
  { num: "+50", label: "علامة تجارية محلية وعالمية" },
  { num: "24/7", label: "تجهيز وشحن الطلبات" },
];

// إعدادات حركة الانزلاق الاحترافية
const slideVariants = {
  enter: (direction) => ({
    x: direction > 0 ? "100%" : "-100%",
    opacity: 1,
  }),
  center: {
    zIndex: 1,
    x: 0,
    opacity: 1,
  },
  exit: (direction) => ({
    zIndex: 0,
    x: direction < 0 ? "100%" : "-100%",
    opacity: 1,
  }),
};

const HeroSection = () => {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1); // 1 = يمين إلى يسار, -1 = يسار إلى يمين

  useEffect(() => {
    const timer = setInterval(() => {
      setDirection(1); // اتجاه الحركة التلقائية (يمين إلى يسار)
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const prevSlide = () => {
    setDirection(-1);
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const nextSlide = () => {
    setDirection(1);
    setCurrent((prev) => (prev + 1) % slides.length);
  };

  const goToSlide = (index) => {
    setDirection(index > current ? 1 : -1);
    setCurrent(index);
  };

  return (
    <section className="relative min-h-[50vh] lg:min-h-[80vh] flex items-center overflow-hidden">
      {/* تم إزالة mode="wait" لكي يتم الدهف بشكل متزامن */}
      <AnimatePresence initial={false} custom={direction}>
        <motion.div
          key={current}
          custom={direction}
          variants={slideVariants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{
            x: { type: "tween", duration: 0.8, ease: "easeInOut" },
            opacity: { duration: 0.8 },
          }}
          className="absolute inset-0 w-full h-full"
        >
          <motion.img
            src={slides[current].image}
            alt={slides[current].alt}
            className="w-full h-full object-cover object-center"
            loading="eager"
            decoding="async"
            initial={{ scale: 1 }}
            animate={{ scale: 1.12 }}
            transition={{ duration: 8, ease: "linear" }}
          />
          <div className="absolute inset-0 bg-gradient-to-l from-foreground/90 via-foreground/65 to-primary/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-foreground/65 via-transparent to-foreground/25" />
        </motion.div>
      </AnimatePresence>

      <div className="relative z-10 container mx-auto px-4 pt-40 pb-16">
        <motion.div
          key={`badge-${current}`}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.5 }}
          className="inline-flex items-center gap-2 bg-secondary/25 border border-secondary/45 rounded-full px-5 py-2.5 mb-7"
        >
          <Warehouse className="w-4 h-4 text-secondary" />
          <span className="text-primary-foreground text-sm font-body font-medium">
            {slides[current].badge}
          </span>
        </motion.div>

        <motion.h1
          key={`title-${current}`}
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-heading font-black leading-tight max-w-5xl text-primary-foreground text-center"
        >
          {slides[current].title}
        </motion.h1>

        <motion.p
          key={`subtitle-${current}`}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.5 }}
          className="text-primary-foreground/85 font-body text-base sm:text-lg md:text-xl max-w-3xl mt-6 leading-relaxed text-center mx-auto"
        >
          {slides[current].subtitle}
        </motion.p>

        <motion.div
          key={`cta-${current}`}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.5 }}
          className="flex flex-col sm:flex-row gap-4 mt-9 items-center justify-center"
        >
          <Link
            to="/contact"
            className="flex items-center justify-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-lg font-heading font-bold text-base sm:text-lg hover:bg-secondary hover:text-secondary-foreground transition-colors shadow-lg"
          >
            <Phone className="w-5 h-5" />
            {slides[current].ctaPrimary}
          </Link>
          <Link
            to={current === 1 ? "/services" : "/products"}
            className="flex items-center justify-center gap-2 bg-primary-foreground/10 border border-primary-foreground/40 text-primary-foreground px-8 py-4 rounded-lg font-heading font-bold text-base sm:text-lg hover:bg-primary-foreground/20 transition-colors"
          >
            {slides[current].ctaSecondary}
            <ArrowLeft className="w-5 h-5" />
          </Link>
        </motion.div>

        {/* الإحصائيات (ثابتة لا تتحرك مع السلايدر لتجربة بصرية أفضل) */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-12 bg-primary-foreground/10 border border-primary-foreground/15 backdrop-blur-sm rounded-2xl p-5">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-2xl sm:text-3xl font-heading font-black text-secondary">
                {stat.num}
              </div>
              <div className="text-xs sm:text-sm font-body text-primary-foreground/80 mt-1">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            {slides.map((slide, index) => (
              <button
                key={slide.alt}
                onClick={() => goToSlide(index)}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  current === index
                    ? "w-8 bg-secondary"
                    : "w-2.5 bg-primary-foreground/55 hover:bg-primary-foreground"
                }`}
                aria-label={`الانتقال إلى الشريحة ${index + 1}`}
              />
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={prevSlide}
              className="w-10 h-10 rounded-full border border-primary-foreground/40 text-primary-foreground hover:bg-primary-foreground/20 transition-colors flex items-center justify-center"
              aria-label="الشريحة السابقة"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
            <button
              onClick={nextSlide}
              className="w-10 h-10 rounded-full border border-primary-foreground/40 text-primary-foreground hover:bg-primary-foreground/20 transition-colors flex items-center justify-center"
              aria-label="الشريحة التالية"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;