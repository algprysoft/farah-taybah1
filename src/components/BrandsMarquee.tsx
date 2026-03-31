import { motion } from "framer-motion";
import SectionHeader from "@/components/SectionHeader";

const brands = [
{ name: "Flowchy - فلوتشي" },
{ name: "Fairco - فيركو" },
{ name: "LOL - لول" },
{ name: "Zouqha - ذوقها" },
{ name: "Taro - تارو" },
{ name: "Wesi - ويسي" },
{ name: "الشركة السعودية للمنتجات الغذائية" }];


const BrandsMarquee = () => {
  return (
    <section className="bg-card border-y border-border overflow-hidden py-[40px]">
      <div className="container mx-auto px-4">
        <SectionHeader
          eyebrow="— شركاء النجاح"
          title="العلامات التجارية الشريكة"
          subtitle="موزع معتمد لأبرز العلامات التجارية المحلية والعالمية في قطاع المنتجات الغذائية."
          className="mb-10" />
        
      </div>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.6 }}
        className="relative">
        
        <div className="flex animate-marquee whitespace-nowrap">
          {[...brands, ...brands].map((brand, i) =>
          <div
            key={i}
            className="inline-flex items-center justify-center mx-6 px-10 py-6 bg-background rounded-lg border border-border hover:border-primary/30 hover:shadow-md transition-all duration-300 cursor-pointer group min-w-[220px]">
            
              <span className="text-xl font-heading font-bold text-muted-foreground group-hover:text-primary transition-colors">{brand.name}</span>
            </div>
          )}
        </div>
      </motion.div>
    </section>);

};

export default BrandsMarquee;