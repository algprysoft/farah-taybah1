import { motion } from "framer-motion";
import { Boxes, Truck, Store, Handshake, ShieldCheck } from "lucide-react";
import SectionHeader from "@/components/SectionHeader";

const items = [
{
  icon: Boxes,
  title: "تنوع غذائي متكامل",
  desc: "بطاقات منتجات واضحة تشمل المقرمشات، العصائر، والحلويات لتلبية احتياجات تجارة الجملة."
},
{
  icon: Truck,
  title: "توزيع ولوجستيات سريعة",
  desc: "أسطول توزيع منظم وجدولة يومية لضمان وصول الطلبات في الوقت المناسب."
},
{
  icon: Store,
  title: "تغطية واسعة لنقاط البيع",
  desc: "خدمة مخصصة للسوبرماركت، التموينات، البقالات، المقاصف، والكافيهات."
},
{
  icon: Handshake,
  title: "شراكات طويلة الأمد",
  desc: "نبني علاقات موثوقة مع العملاء والعلامات التجارية عبر عقود توريد مستقرة."
}];


const LogisticsHighlights = () => {
  return (
    <section className="bg-background py-[26px]">
      <div className="container mx-auto px-4">
        <SectionHeader
          eyebrow="— لماذا فرح طيبة؟"
          title="أسلوب عمل احترافي لشركات الأغذية بالجملة"
          subtitle="منظومة توريد مصممة لخدمة نشاط الجملة بكفاءة تشغيلية، وضوح في المتابعة، وسرعة في الاستجابة." />
        

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map((item, index) =>
          <motion.article
            key={item.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ delay: index * 0.1 }}
            className="group bg-card rounded-xl border border-border p-6 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all">
            
              <div className="w-12 h-12 rounded-lg bg-primary/10 text-primary flex items-center justify-center mb-4 group-hover:bg-secondary/20 group-hover:text-secondary-foreground transition-colors">
                <item.icon className="w-6 h-6" />
              </div>
              <h3 className="font-heading font-bold text-xl mb-2">{item.title}</h3>
              <p className="font-body text-muted-foreground leading-relaxed text-sm">{item.desc}</p>
            </motion.article>
          )}
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="mt-10 bg-fresh-green/10 border border-fresh-green/30 rounded-2xl p-5 flex items-center gap-3">
          
          <ShieldCheck className="w-6 h-6 text-fresh-green" />
          <p className="font-body text-foreground text-center">نلتزم بمعايير تخزين وتوزيع تضمن سلامة المنتج الغذائي وجودته حتى وصوله للعميل.</p>
        </motion.div>
      </div>
    </section>);

};

export default LogisticsHighlights;