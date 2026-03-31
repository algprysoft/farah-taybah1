import { useState } from "react";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Phone, MessageCircle, MapPin, Send } from "lucide-react";

const Contact = () => {
  const [form, setForm] = useState({ name: "", phone: "", message: "", businessType: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `مرحباً، أنا ${form.name}%0Aنوع النشاط: ${form.businessType}%0Aالهاتف: ${form.phone}%0A${form.message}`;
    window.open(`https://wa.me/966533148575?text=${text}`, "_blank");
    setSubmitted(true);
  };

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.12 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
  };

  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="pt-20">
        <section className="py-24 bg-foreground text-primary-foreground">
          <div className="container mx-auto px-4 text-center">
            <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-4xl md:text-6xl font-heading font-black mb-6">تواصل معنا</motion.h1>
            <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="text-primary-foreground/60 font-body text-lg max-w-2xl mx-auto">
              نسعد بتواصلكم واستفساراتكم - فريقنا جاهز لخدمتكم
            </motion.p>
          </div>
        </section>

        <section className="py-24 bg-background">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-16">
              <motion.div
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-80px" }}
              >
                <motion.h2 variants={itemVariants} className="text-3xl font-heading font-black text-foreground mb-8">معلومات التواصل</motion.h2>
                <div className="space-y-6 mb-10">
                  <motion.a variants={itemVariants} href="tel:0533148575" className="flex items-center gap-4 p-5 bg-card border border-border rounded-lg hover:border-primary/30 hover:shadow-md transition-all group">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                      <Phone className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <p className="font-heading font-bold text-foreground">اتصل بنا</p>
                      <p className="font-body text-muted-foreground" dir="ltr">0533148575</p>
                    </div>
                  </motion.a>
                  <motion.a variants={itemVariants} href="https://wa.me/966533148575" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 p-5 bg-card border border-border rounded-lg hover:border-primary/30 hover:shadow-md transition-all group">
                    <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center">
                      <MessageCircle className="w-6 h-6 text-accent" />
                    </div>
                    <div>
                      <p className="font-heading font-bold text-foreground">واتساب</p>
                      <p className="font-body text-muted-foreground">تواصل معنا عبر واتساب</p>
                    </div>
                  </motion.a>
                  <motion.div variants={itemVariants} className="flex items-center gap-4 p-5 bg-card border border-border rounded-lg">
                    <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center">
                      <MapPin className="w-6 h-6 text-secondary" />
                    </div>
                    <div>
                      <p className="font-heading font-bold text-foreground">الموقع</p>
                      <p className="font-body text-muted-foreground">المدينة المنورة - المنطقة الصناعية</p>
                    </div>
                  </motion.div>
                </div>
                <motion.div variants={itemVariants} className="rounded-lg overflow-hidden border border-border">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3631.0!2d39.6!3d24.47!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2z9FHP+2R3+Al+Madinah+Al+Munawwarah!5e0!3m2!1sar!2ssa!4v1"
                    width="100%"
                    height="300"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="موقع الشركة"
                  />
                </motion.div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.6, delay: 0.15 }}
              >
                <h2 className="text-3xl font-heading font-black text-foreground mb-8">أرسل استفسارك</h2>
                {submitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="bg-accent/10 border border-accent/30 rounded-lg p-10 text-center"
                  >
                    <h3 className="font-heading font-bold text-foreground text-xl mb-3">شكراً لتواصلك!</h3>
                    <p className="font-body text-muted-foreground">سيتم الرد على استفسارك في أقرب وقت</p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <label className="block font-body font-bold text-foreground text-sm mb-2">الاسم</label>
                      <input type="text" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full bg-card border border-border rounded-lg px-4 py-3 font-body text-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all" placeholder="أدخل اسمك" />
                    </div>
                    <div>
                      <label className="block font-body font-bold text-foreground text-sm mb-2">رقم الهاتف</label>
                      <input type="tel" required value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="w-full bg-card border border-border rounded-lg px-4 py-3 font-body text-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all" placeholder="05xxxxxxxx" dir="ltr" />
                    </div>
                    <div>
                      <label className="block font-body font-bold text-foreground text-sm mb-2">نوع النشاط التجاري</label>
                      <select required value={form.businessType} onChange={(e) => setForm({ ...form, businessType: e.target.value })} className="w-full bg-card border border-border rounded-lg px-4 py-3 font-body text-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all">
                        <option value="">اختر نوع النشاط</option>
                        <option value="سوبرماركت">سوبرماركت</option>
                        <option value="تموينات">تموينات</option>
                        <option value="بقالة">بقالة</option>
                        <option value="كافيه">كافيه</option>
                        <option value="مقصف">مقصف</option>
                        <option value="تاجر جملة">تاجر جملة</option>
                        <option value="أخرى">أخرى</option>
                      </select>
                    </div>
                    <div>
                      <label className="block font-body font-bold text-foreground text-sm mb-2">الرسالة</label>
                      <textarea required rows={4} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="w-full bg-card border border-border rounded-lg px-4 py-3 font-body text-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all resize-none" placeholder="اكتب رسالتك هنا..." />
                    </div>
                    <button type="submit" className="w-full flex items-center justify-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-lg font-heading font-bold text-lg hover:bg-secondary hover:text-secondary-foreground transition-colors shadow-lg">
                      <Send className="w-5 h-5" />
                      إرسال
                    </button>
                  </form>
                )}
              </motion.div>
            </div>
          </div>
        </section>
      </div>
      <Footer />
    </div>
  );
};

export default Contact;
