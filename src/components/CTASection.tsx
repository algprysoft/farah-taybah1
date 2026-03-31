import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Phone, MessageCircle } from "lucide-react";
import SectionHeader from "@/components/SectionHeader";

const CTASection = () => {
  return (
    <section className="bg-foreground text-primary-foreground py-[37px]">
      <div className="container mx-auto px-4 text-center">
        <SectionHeader
          light
          eyebrow="— ابدأ الآن"
          title="جاهز لتكون شريكنا؟"
          subtitle="تواصل معنا اليوم واحصل على أفضل عروض الأسعار لمنتجاتنا المتنوعة، مع خدمة توريد مصممة لقطاع الجملة."
          className="mb-8" />
        

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-primary-foreground/50 font-body text-sm max-w-xl mx-auto mb-10">
          
          سواء كنت صاحب سوبرماركت، تموينات، بقالة، كافيه، أو مقصف — نحن هنا لخدمتك
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="flex flex-col sm:flex-row gap-4 justify-center">
          
          <Link
            to="/contact"
            className="flex items-center justify-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-lg font-heading font-bold text-lg hover:bg-secondary hover:text-secondary-foreground transition-colors shadow-lg">
            
            <Phone className="w-5 h-5" />
            تواصل معنا الآن
          </Link>
          <a
            href="https://wa.me/966533148575"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 border-2 border-primary-foreground/20 text-primary-foreground px-8 py-4 rounded-lg font-heading font-bold text-lg hover:bg-primary-foreground/10 transition-colors">
            
            <MessageCircle className="w-5 h-5" />
            واتساب مباشر
          </a>
        </motion.div>
      </div>
    </section>);

};

export default CTASection;