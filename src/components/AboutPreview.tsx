import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Shield, Truck, Award } from "lucide-react";
import warehouseNight from "@/assets/warehouse-night.png";
import SectionHeader from "@/components/SectionHeader";

const features = [
{ icon: Shield, title: "جودة مضمونة", desc: "منتجات مختارة بعناية من أفضل العلامات التجارية" },
{ icon: Truck, title: "توصيل سريع", desc: "أسطول نقل مجهز يغطي المدينة المنورة والمنطقة" },
{ icon: Award, title: "خبرة +10 سنوات", desc: "خبرة طويلة في قطاع التوزيع الغذائي بالجملة" }];


const AboutPreview = () => {
  return (
    <section className="bg-background py-[30px]">
      <div className="container mx-auto px-4">
        <SectionHeader
          eyebrow="— من نحن"
          title="شركة فرح طيبة الرائدة"
          subtitle="شركة متخصصة في توزيع المواد الغذائية بالجملة للمتاجر والسوبرماركت والقطاع التجاري في المدينة المنورة، مع التزام بالسرعة والجودة واستقرار التوريد." />
        

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}>
            
            <p className="text-muted-foreground font-body text-sm sm:text-base leading-relaxed mb-4 text-center lg:text-right">
              نفتخر بكوننا موزعين معتمدين لأهم العلامات التجارية المحلية والعالمية، ونوفر تشكيلة واسعة تشمل البطاطس والمقرمشات والعصائر والشوكولاتة والحلويات والتسالي.
            </p>
            <p className="text-muted-foreground font-body text-sm sm:text-base leading-relaxed mb-8 text-center lg:text-right">
              نركز على بناء شراكات طويلة الأمد مع عملائنا عبر أسعار جملة تنافسية وخدمة متابعة احترافية.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
              {features.map((f, i) =>
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.5 }}
                className="bg-card border border-border rounded-lg p-4 text-center hover:border-primary/30 hover:shadow-md transition-all">
                
                  <f.icon className="w-8 h-8 text-primary mx-auto mb-2" />
                  <h3 className="font-heading font-bold text-foreground text-sm mb-1">{f.title}</h3>
                  <p className="text-muted-foreground font-body text-xs">{f.desc}</p>
                </motion.div>
              )}
            </div>

            <div className="text-center lg:text-right">
              <Link
                to="/about"
                className="inline-block bg-primary text-primary-foreground px-8 py-3 rounded-lg font-heading font-bold hover:bg-primary/90 transition-colors shadow-md">
                
                تعرف علينا أكثر
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative">
            
            <div className="relative rounded-lg overflow-hidden shadow-2xl">
              <img src={warehouseNight} alt="مستودع شركة فرح طيبة الرائدة" className="w-full h-80 lg:h-96 object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/75 via-foreground/30 to-transparent" />
              <div className="absolute bottom-0 right-0 left-0 p-6">
                <p className="text-primary-foreground text-lg font-heading font-bold mb-1">مركز توزيع متكامل</p>
                <p className="text-primary-foreground/70 font-body text-sm">المنطقة الصناعية - المدينة المنورة</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>);

};

export default AboutPreview;