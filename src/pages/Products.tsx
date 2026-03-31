import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, ShoppingCart } from "lucide-react"; 
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const images = import.meta.glob('@/assets/products/*.{jpeg,png,jpg}', {
  eager: true,
  as: 'url'
});


const productsData = [
  {
    id: 1,
    name: "فلوتشي حامض حلو",
    brand: "فلوتشي (Flowchy)",
    category: "تسالي وسناكس",
    description: "منتفخات ذرة مقرمشة بنكهة الحامض والحلو المميزة، غنية بالبروتين (12 جم)",
    image_url: images['/src/assets/products/product_1.jpeg'],
  },
  {
    id: 2,
    name: "شيبس فيركو حار نار",
    brand: "فيركو (Fairco)",
    category: "تسالي وسناكس",
    description: "شرائح بطاطس طبيعية مقرمشة بنكهة الفلفل الحار والليمون (حار نار).",
    image_url: images['/src/assets/products/product_2.jpeg'],
  },
  {
    id: 3,
    name: "ويسي رقائق تورتيلا إكستريم حار نار",
    brand: "ويسي (WeSee)",
    category: "تسالي وسناكس",
    description: "رقائق تورتيلا مقرمشة بنكهة الفلفل الحار الشديد، تحتوي على 9.1 جم بروتين و11 جم ألياف.",
    image_url: images['/src/assets/products/product_3.jpeg'],
  },
  {
    id: 4,
    name: "عصير تارو كوكتيل مانجو وعنب",
    brand: "تارو (Taro)",
    category: "مشروبات وعصائر",
    description: "كوكتيل منعش يجمع بين نكهتي المانجو والعنب، يتوفر عادةً بحجم 180 مل أو 250 مل، ويُعرف بكونه من مشروبات 'الزمن الجميل'.",
    image_url: images['/src/assets/products/product_4.jpeg'],
  },
  {
    id: 5,
    name: "فلوتشي منتفخات ذرة بالنكهة الكورية",
    brand: "فلوتشي (Flowchy)",
    category: "تسالي وسناكس",
    description: "منتفخات ذرة طبيعية 100% بنكهة كورية حارة ومميزة، تتميز بقوام هش ومقرمش.",
    image_url: images['/src/assets/products/product_5.jpeg'],
  },
  {
    id: 6,
    name: "شيبس فيركو بملح الهيمالايا",
    brand: "فيركو (Fairco)",
    category: "تسالي وسناكس",
    description: "شرائح بطاطس طبيعية مقرمشة مملحة بملح الهيمالايا الوردي، وجبة خفيفة ولذيذة.",
    image_url: images['/src/assets/products/product_6.jpeg'],
  },
  {
    id: 7,
    name: "كوكتيل مانجو وعنب",
    brand: "ذوقها (Dugaha)",
    category: "مشروبات وعصائر",
    description: "مشروب كوكتيل يجمع بين نكهة المانجو الغنية وحلاوة العنب، يأتي في عبوة معدنية بحجم 250 مل.",
    image_url: images['/src/assets/products/product_7.jpeg'],
  },
  {
    id: 8,
    name: "ويسي بسكويت بالتمر",
    brand: "ويسي (WeSee)",
    category: "بسكويت وحلويات",
    description: "بسكويت طري وهش محشو بعجينة التمر الفاخرة، وجبة خفيفة ومغذية للأطفال والكبار.",
    image_url: images['/src/assets/products/product_8.jpeg'],
  },
  {
    id: 9,
    name: "ويسي بف الذرة بنكهة الجبنة",
    brand: "ويسي (WeSee)",
    category: "تسالي وسناكس",
    description: "منتفخات ذرة هشة ومقرمشة مخبوزة بنكهة الجبنة الغنية، وجبة خفيفة ومثالية للمشاركة.",
    image_url: images['/src/assets/products/product_9.jpeg'],
  },
  {
    id: 10,
    name: "ويسي عيدان البطاطس بنكهة الكيجن",
    brand: "ويسي (WeSee)",
    category: "تسالي وسناكس",
    description: "شرائح عيدان بطاطس مقرمشة متبلة بنكهة الكيجن الحارة والمميزة، تأتي في عبوة أسطوانية للحفاظ على القرمشة.",
    image_url: images['/src/assets/products/product_10.jpeg'],
  },
  {
    id: 11,
    name: "عيدان البطاطا هوت ستيكس نكهة فلفل حار",
    brand: "فيركو (Fairco)",
    category: "تسالي وسناكس",
    description: "عيدان بطاطس طبيعية مقرمشة متبلة بنكهة الفلفل الحار، تأتي في عبوة معدنية أسطوانية.",
    image_url: images['/src/assets/products/product_11.jpeg'],
  },
  {
    id: 12,
    name: "ستربس دجاج زنجز (حار ومقرمش)",
    brand: "أمريكانا (Americana)",
    category: "أغذية مجمدة",
    description: "قطع صدر دجاج كاملة ومتبلة بخلطة زنجز الحارة والمقرمشة، جاهزة للطهي السريع.",
    image_url: images['/src/assets/products/product_12.jpeg'],
  },
];

const Products = () => {
  const [filter, setFilter] = useState("الكل");
  const whatsappNumber = "+966533148575"; 

  const brands = ["الكل", ...Array.from(new Set(productsData.map((p) => p.brand)))];
  const filtered = filter === "الكل" ? productsData : productsData.filter((p) => p.brand === filter);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      
      <div className="flex-grow pt-20">
        <section className="py-16 bg-foreground text-primary-foreground">
          <div className="container mx-auto px-4 text-center">
            <motion.h1 
              initial={{ opacity: 0, y: -20 }} 
              animate={{ opacity: 1, y: 0 }} 
              className="text-4xl md:text-5xl font-heading font-black mb-4"
            >
              كتالوج المنتجات
            </motion.h1>
            <p className="text-primary-foreground/60 max-w-xl mx-auto">تصفح تشكيلتنا الواسعة واطلب استفساراً مباشراً عن أي منتج</p>
          </div>
        </section>

        <section className="py-12">
          <div className="container mx-auto px-4">
            
            {/* الفلاتر */}
            <div className="flex flex-wrap gap-2 mb-10 justify-center">
              {brands.map((b) => (
                <button
                  key={b}
                  onClick={() => setFilter(b)}
                  className={`px-5 py-2 rounded-lg text-sm font-bold transition-all ${
                    filter === b ? "bg-primary text-white shadow-lg" : "bg-muted text-muted-foreground hover:bg-muted/80"
                  }`}
                >
                  {b}
                </button>
              ))}
            </div>

            {/* شبكة المنتجات */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              <AnimatePresence mode="popLayout">
                {filtered.map((p) => (
                  <motion.div
                    key={p.id}
                    layout
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col bg-card border border-border rounded-xl overflow-hidden hover:shadow-xl transition-shadow group"
                  >
                    {/* الصورة */}
                    <div className="aspect-square bg-muted/30 flex items-center justify-center p-6 relative">
                       <img src={p.image_url} alt={p.name} className="max-h-full object-contain group-hover:scale-105 transition-transform duration-500" />
                    </div>

                    {/* المحتوى */}
                    <div className="p-5 flex flex-col flex-grow">
                      <span className="text-[10px] font-bold text-primary uppercase">{p.category}</span>
                      <h3 className="font-heading font-bold text-lg mt-2">{p.name}</h3>
                      <p className="text-muted-foreground text-xs mt-1 mb-4 flex-grow line-clamp-2">{p.description}</p>
                      
                      {/* زر استفسر الآن */}
                      <a
                        href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(`السلام عليكم، أرغب في الاستفسار عن منتج: ${p.name}`)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-2 w-full bg-primary/10 text-primary hover:bg-primary hover:text-white py-3 rounded-lg font-bold text-sm transition-all duration-300 border border-primary/20"
                      >
                        <MessageCircle className="w-4 h-4" />
                        استفسر الآن
                      </a>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>
        </section>
      </div>

      <Footer />
    </div>
  );
};

export default Products;