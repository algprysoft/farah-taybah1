import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import SectionHeader from "@/components/SectionHeader";

const images = import.meta.glob('@/assets/products/*.{jpeg,png,jpg}', {
  eager: true,
  as: 'url'
});


// 1. البيانات الـ 4 التي حددتها أنت
const LOCAL_PRODUCTS = [
  {
    id: 1,
    name: "شيبسات فيركو بنكهة الفلفل الحار",
    category: "فيركو (Fairco)",
    brand: "تسالي وسناكس",
    description: "رقائق بطاطس مقرمشة بنكهة الفلفل الحار التقليدية في كيس أحمر جذاب.",
    image_url: images['/src/assets/products/img_1.jpeg'],
  },
  {
    id: 2,
    name: "فلوتشي نار وشرار (فلفل وليمون)",
    category: "فلوتشي (Flowchy)",
    brand: "تسالي وسناكس",
    description: "منتفخات ذرة طبيعية بنكهة الفلفل الحار والليمون المنعشة، في كيس بنفسجي مميز.",
    image_url: images['/src/assets/products/img_2.png'],
  },
  {
    id: 3,
    name: "ويسي بف الذرة بنكهة الجبنة",
    category: "ويسي (WeSee)",
    brand: "تسالي وسناكس",
    description: "منتفخات ذرة مقرمشة وهشة مخبوزة بنكهة الجبنة الغنية، وجبة خفيفة ومثالية للأطفال والكبار.",
    image_url: images['/src/assets/products/img_3.png'], 
  },
  {
    id: 4,
    name: "رقائق تارو الأصلية (Taro Chips)",
    category: "جانز (Jans)",
    brand: "تسالي وسناكس",
    description: "رقائق مقرمشة محضرة من نبات التارو الطبيعي (Cocoyam)، خالية من الجلوتين وغير معدلة وراثياً.",
    image_url: images['/src/assets/products/img_4.png'],
  },
];

const FeaturedProducts = () => {
  // نقوم بأخذ أول 4 منتجات فقط من المصفوفة أعلاه
  const displayedProducts = LOCAL_PRODUCTS.slice(0, 4);

  return (
    <section className="bg-card py-[70px]">
      <div className="container mx-auto px-4">
        <SectionHeader
          eyebrow="— تشكيلة مختارة"
          title="بطاقات منتجات الجملة"
          subtitle="تصميم وظيفي منظم: صورة منتج واضحة، اسم المنتج، العلامة التجارية، وزر استفسار مباشر." 
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {displayedProducts.map((p, i) => (
            <motion.article
              key={p.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-70px" }}
              transition={{ delay: i * 0.08 }}
              className="group bg-background border border-border rounded-xl overflow-hidden shadow-sm hover:shadow-lg hover:border-primary/40 transition-all"
            >
              <div className="aspect-square bg-muted/30 flex items-center justify-center p-8 overflow-hidden">
                {p.image_url && (
                  <img
                    src={p.image_url}
                    alt={p.name}
                    className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                )}
              </div>
              
              <div className="p-5">
                {p.category && (
                  <span className="text-xs font-body font-bold text-accent bg-accent/15 px-3 py-1 rounded-md">
                    {p.category}
                  </span>
                )}
                <h3 className="font-heading font-bold text-foreground text-lg mt-3">
                  {p.name || "اسم المنتج"}
                </h3>
                <p className="text-muted-foreground font-body text-sm mb-3">
                  العلامة التجارية: {p.brand || "غير محددة"}
                </p>
                <p className="text-muted-foreground/80 font-body text-xs leading-relaxed mb-4">
                  {p.description || "لا يوجد وصف متوفر لهذا المنتج حالياً."}
                </p>
                
                <Link
                  to="/contact"
                  className="inline-flex w-full items-center justify-center gap-2 bg-primary text-primary-foreground py-2.5 rounded-lg font-heading font-bold hover:bg-secondary hover:text-secondary-foreground transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  استفسار
                </Link>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link
            to="/products"
            className="inline-block bg-foreground text-primary-foreground px-8 py-3 rounded-lg font-heading font-bold hover:bg-primary transition-colors"
          >
            استعرض جميع المنتجات
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;