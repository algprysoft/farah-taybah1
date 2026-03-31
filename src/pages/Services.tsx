import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CTASection from "@/components/CTASection";
import { Store, ShoppingBag, Truck, Coffee, UtensilsCrossed, BadgeDollarSign } from "lucide-react";

const services = [
  { icon: Store, title: "تموين السوبرماركت", desc: "نوفر تشكيلة واسعة من المنتجات الغذائية لمحلات السوبرماركت بأسعار الجملة التنافسية، مع دعم في ترتيب الأرفف والعروض الترويجية", details: ["توريد منتظم أسبوعي أو يومي", "بطاطس ومقرمشات وعصائر وشوكولاتة وحلويات", "دعم تسويقي وعروض موسمية"] },
  { icon: ShoppingBag, title: "تزويد البقالات والتموينات", desc: "خدمة توزيع مخصصة لمحلات البقالة والتموينات بكميات مرنة تناسب حجم المتجر واحتياجاته", details: ["كميات مرنة تبدأ من كرتون واحد", "أسعار خاصة للطلبات المتكررة", "خدمة توصيل مجانية داخل المدينة"] },
  { icon: Coffee, title: "تموين الكافيهات", desc: "توريد المنتجات الغذائية والمشروبات والتسالي للكافيهات بجودة عالية تلبي احتياجات العملاء", details: ["عصائر ومشروبات متنوعة", "شوكولاتة وحلويات فاخرة", "جدول توصيل مخصص حسب احتياجك"] },
  { icon: UtensilsCrossed, title: "تموين المقاصف", desc: "خدمة توريد متكاملة لمقاصف المدارس والشركات والمؤسسات بمنتجات غذائية آمنة وعالية الجودة", details: ["تسالي ومقرمشات بأحجام مناسبة", "عصائر ومشروبات صحية", "أسعار خاصة للعقود الطويلة"] },
  { icon: Truck, title: "التوصيل السريع والمنتظم", desc: "شبكة توصيل سريعة وموثوقة بأسطول نقل مجهز يغطي المدينة المنورة والمناطق المحيطة", details: ["توصيل خلال 24 ساعة", "تتبع الطلبات والشحنات", "تغطية شاملة للمدينة المنورة"] },
  { icon: BadgeDollarSign, title: "أسعار تنافسية وعروض خاصة", desc: "أسعار جملة تنافسية مع عروض خاصة ومستمرة للعملاء الدائمين والطلبات الكبيرة", details: ["خصومات على الكميات الكبيرة", "عروض موسمية وحصرية", "برنامج ولاء للعملاء الدائمين"] },
];

const Services = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="pt-20">
        <section className="py-24 bg-foreground text-primary-foreground">
          <div className="container mx-auto px-4 text-center">
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-primary font-heading font-bold text-sm tracking-wider mb-4">— ما نقدمه</motion.p>
            <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="text-4xl md:text-6xl font-heading font-black mb-6">خدماتنا</motion.h1>
            <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="text-primary-foreground/60 font-body text-lg max-w-2xl mx-auto leading-relaxed">
              حلول توزيع غذائية متكاملة للسوبرماركات والتموينات والبقالات والكافيهات والمقاصف
            </motion.p>
          </div>
        </section>

        <section className="py-24 bg-background">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map((s, i) => (
                <motion.div
                  key={s.title}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  className="bg-card border border-border rounded-lg p-8 hover:border-primary/30 hover:shadow-lg transition-all group"
                >
                  <s.icon className="w-12 h-12 text-primary mb-5 group-hover:text-secondary transition-colors" />
                  <h3 className="font-heading font-bold text-foreground text-xl mb-3">{s.title}</h3>
                  <p className="text-muted-foreground font-body leading-relaxed mb-4">{s.desc}</p>
                  <ul className="space-y-2">
                    {s.details.map((d, j) => (
                      <li key={j} className="flex items-start gap-2 text-muted-foreground/80 font-body text-sm">
                        <span className="text-primary mt-1 text-xs">●</span>
                        {d}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <CTASection />
      </div>
      <Footer />
    </div>
  );
};

export default Services;
