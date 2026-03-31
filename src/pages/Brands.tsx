import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import flowchyGroup from "@/assets/flowchy-group.png";
import productFairco from "@/assets/product-fairco.jpeg";
import dugahaJuice from "@/assets/dugaha-juice.png";
import weseeBiscuits from "@/assets/wesee-biscuits.jpeg";

import LOL from "@/assets/LOL.webp";
import Flowchy from "@/assets/Flowchy.webp";
import Fairco from "@/assets/Fairco.jpg";
import wesee from "@/assets/WeSee.png";
import taro from "@/assets/taro.png";
import Zouqha from "@/assets/Zouqha.png";

const brandsList = [
  { name: "Flowchy - فلوتشي", desc: "منتفخات الذرة بنكهات متعددة - وجبات خفيفة محببة", image: Flowchy },
  { name: "Fairco - فيركو", desc: "شرائح البطاطس الطبيعية بنكهات مميزة", image: Fairco },
  { name: "LOL", desc: "منتجات غذائية متنوعة بجودة عالية", image: LOL },
  { name: "Zouqha - ذوقها", desc: "عصائر ومشروبات طبيعية منعشة", image: Zouqha },
  { name: "Taro - تارو", desc: "وجبات خفيفة ومنتجات غذائية", image: taro },
  { name: "Wesi - ويسي", desc: "بسكويت بالتمر - حلويات تقليدية بجودة عصرية", image: wesee },
];

const Brands = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="pt-20">
        <section className="py-24 bg-foreground text-primary-foreground">
          <div className="container mx-auto px-4 text-center">
            <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-4xl md:text-6xl font-heading font-black mb-6">العلامات التجارية</motion.h1>
            <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="text-primary-foreground/60 font-body text-lg max-w-2xl mx-auto">
              نفتخر بتوزيع أفضل العلامات التجارية المحلية والعالمية في قطاع الأغذية
            </motion.p>
          </div>
        </section>

        <section className="py-24 bg-background">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {brandsList.map((b, i) => (
                <motion.div
                  key={b.name}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  className="bg-card border border-border rounded-lg overflow-hidden hover:border-primary/30 hover:shadow-lg transition-all group"
                >
                  <div className="aspect-video bg-muted/30 flex items-center justify-center p-8">
                    {b.image ? (
                      <img src={b.image} alt={b.name} className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-500" />
                    ) : (
                      <span className="text-3xl font-heading font-black text-muted-foreground/30">{b.name}</span>
                    )}
                  </div>
                  <div className="p-6">
                    <h3 className="font-heading font-bold text-foreground text-xl mb-2">{b.name}</h3>
                    <p className="text-muted-foreground font-body text-sm">{b.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="mt-16 bg-foreground rounded-lg p-10 text-center"
            >
              <h3 className="text-2xl md:text-3xl font-heading font-black text-primary-foreground mb-4">
                موزع معتمد للشركة السعودية للمنتجات الغذائية
              </h3>
              <p className="text-primary-foreground/60 font-body text-lg max-w-2xl mx-auto">
                نفتخر بكوننا موزعين معتمدين للشركة السعودية للمنتجات الغذائية، مما يعكس ثقة كبرى الشركات في قدراتنا التوزيعية وجودة خدماتنا
              </p>
            </motion.div>
          </div>
        </section>
      </div>
      <Footer />
    </div>
  );
};

export default Brands;
