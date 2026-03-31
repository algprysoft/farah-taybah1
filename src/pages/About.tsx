import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Shield, Truck, Award, Users, Target, Handshake } from "lucide-react";
import warehouseImg from "@/assets/warehouse-exterior.png";
import warehouseNight from "@/assets/warehouse-night.png";
import storeDisplay1 from "@/assets/store-display-1.jpeg";
import storeLool from "@/assets/store-lool.jpeg";
import storeLoolDisplay from "@/assets/store-lool-display.jpeg";

const values = [
  { icon: Shield, title: "الجودة والسلامة", desc: "نلتزم بأعلى معايير الجودة والسلامة الغذائية في اختيار وتخزين وتوزيع جميع المنتجات" },
  { icon: Truck, title: "الموثوقية والانتظام", desc: "أسطول نقل مجهز يضمن توصيل المنتجات في المواعيد المحددة بدون تأخير" },
  { icon: Award, title: "خبرة عميقة", desc: "أكثر من 10 سنوات من الخبرة في قطاع التوزيع الغذائي بالمدينة المنورة" },
  { icon: Users, title: "خدمة عملاء متميزة", desc: "فريق متخصص لخدمة العملاء والاستجابة لطلباتهم واستفساراتهم بسرعة" },
  { icon: Target, title: "تغطية شاملة", desc: "شبكة توزيع واسعة تغطي السوبرماركات والتموينات والبقالات والكافيهات والمقاصف" },
  { icon: Handshake, title: "شراكات استراتيجية", desc: "علاقات شراكة طويلة الأمد مع أهم العلامات التجارية المحلية والعالمية" },
];

const About = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="pt-20">
        {/* Hero */}
        <section className="py-24 bg-foreground text-primary-foreground">
          <div className="container mx-auto px-4 text-center">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-4xl md:text-6xl font-heading font-black mb-6"
            >
              شركة فرح طيبة الرائدة
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="text-primary-foreground/60 font-body text-lg max-w-2xl mx-auto leading-relaxed"
            >
              تعرف على قصة نجاحنا في قطاع التوزيع الغذائي بالمدينة المنورة
            </motion.p>
          </div>
        </section>

        {/* Story */}
        <section className="py-24 bg-background">
          <div className="container mx-auto px-4 max-w-5xl">
            <div className="grid lg:grid-cols-2 gap-12 items-start">
              <motion.div
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
              >
                <p className="text-primary font-heading font-bold text-sm tracking-wider mb-3">— قصتنا</p>
                <h2 className="text-3xl md:text-4xl font-heading font-black text-foreground mb-8">
                  رحلة نجاح في التوزيع الغذائي
                </h2>
                <div className="space-y-5 font-body text-base text-muted-foreground leading-relaxed">
                  <p>تأسست شركة فرح طيبة الرائدة في قلب المدينة المنورة لتكون واحدة من أبرز شركات توزيع المواد الغذائية بالجملة. منذ تأسيسنا، وضعنا هدفاً واضحاً: أن نكون الشريك الموثوق لكل سوبرماركت وتموينات وبقالة وكافيه ومقصف.</p>
                  <p>نفتخر بكوننا موزعين معتمدين للعديد من العلامات التجارية المحلية والعالمية، بما في ذلك فلوتشي وفيركو وذوقها وويسي ولول وتارو. كما نعتز بشراكتنا مع الشركة السعودية للمنتجات الغذائية كموزع معتمد.</p>
                  <p>تشمل تشكيلتنا: البطاطس والمقرمشات والتسالي والعصائر والمشروبات والشوكولاتة والحلويات والبسكويت. نضمن لعملائنا أعلى جودة وأفضل الأسعار التنافسية.</p>
                  <p>من مستودعاتنا المجهزة في المنطقة الصناعية بالمدينة المنورة، ندير شبكة توزيع متطورة بأسطول نقل حديث يضمن وصول المنتجات إلى عملائنا بأسرع وقت وبأعلى جودة.</p>
                </div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.2 }}
                className="space-y-4"
              >
                <div className="relative rounded-lg overflow-hidden shadow-xl">
                  <img src={warehouseNight} alt="مستودع شركة فرح طيبة الرائدة" className="w-full rounded-lg object-cover h-56" />
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <img src={storeLool} alt="منتجاتنا في المتاجر" className="w-full rounded-lg object-cover h-40 shadow-lg" />
                  <img src={storeLoolDisplay} alt="عرض المنتجات" className="w-full rounded-lg object-cover h-40 shadow-lg" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <img src={warehouseImg} alt="المستودع" className="w-full rounded-lg object-cover h-40 shadow-lg" />
                  <img src={storeDisplay1} alt="منتجاتنا" className="w-full rounded-lg object-cover h-40 shadow-lg" />
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-24 bg-card">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-14"
            >
              <p className="text-primary font-heading font-bold text-sm tracking-wider mb-3">— مميزاتنا</p>
              <h2 className="text-3xl md:text-4xl font-heading font-black text-foreground">لماذا تختارنا؟</h2>
            </motion.div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
              {values.map((v, i) => (
                <motion.div
                  key={v.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  className="bg-background border border-border rounded-lg p-8 hover:border-primary/30 hover:shadow-lg transition-all group text-center"
                >
                  <v.icon className="w-12 h-12 text-primary mx-auto mb-4 group-hover:text-secondary transition-colors" />
                  <h3 className="font-heading font-bold text-foreground text-xl mb-3">{v.title}</h3>
                  <p className="text-muted-foreground font-body text-sm leading-relaxed">{v.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </div>
      <Footer />
    </div>
  );
};

export default About;
