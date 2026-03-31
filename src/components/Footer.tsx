import { Link } from "react-router-dom";
import { Phone, MapPin, Mail } from "lucide-react";
import BrandLogo from "@/components/BrandLogo";

const Footer = () => {
  return (
    <footer className="bg-foreground text-primary-foreground/80 pt-16 pb-8 py-[30px]">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div>
            <BrandLogo context="footer" bg="dark" className="mb-5" />
            <p className="font-body text-sm leading-relaxed text-primary-foreground/65">
              شركة فرح طيبة الرائدة لتوزيع المواد الغذائية بالجملة - المدينة المنورة
            </p>
          </div>

          <div>
            <h3 className="font-heading font-bold text-primary-foreground text-lg mb-4">روابط سريعة</h3>
            <div className="flex flex-col gap-2">
              {[
              { label: "الرئيسية", path: "/" },
              { label: "من نحن", path: "/about" },
              { label: "المنتجات", path: "/products" },
              { label: "خدماتنا", path: "/services" },
              { label: "تواصل معنا", path: "/contact" }].
              map((l) =>
              <Link
                key={l.path}
                to={l.path}
                className="font-body text-sm hover:text-primary transition-colors">
                
                  {l.label}
                </Link>
              )}
            </div>
          </div>

          <div>
            <h3 className="font-heading font-bold text-primary-foreground text-lg mb-4">علاماتنا التجارية</h3>
            <div className="flex flex-col gap-2 font-body text-sm text-primary-foreground/60">
              <span>Flowchy - فلوتشي</span>
              <span>Fairco - فيركو</span>
              <span>LOL</span>
              <span>Zouqha - ذوقها</span>
              <span>Taro - تارو</span>
              <span>Wesi - ويسي</span>
            </div>
          </div>

          <div>
            <h3 className="font-heading font-bold text-primary-foreground text-lg mb-4">تواصل معنا</h3>
            <div className="flex flex-col gap-3 font-body text-sm">
              <a href="tel:0533148575" className="flex items-center gap-2 hover:text-primary transition-colors">
                <Phone className="w-4 h-4 text-secondary" />
                0533148575
              </a>
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-secondary shrink-0 mt-0.5" />
                <span>المدينة المنورة - المنطقة الصناعية</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-secondary" />
                <span>frhtaybah@gmail.com</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/10 pt-6 text-center">
          <p className="font-body text-xs text-primary-foreground/40">
            © {new Date().getFullYear()} شركة فرح طيبة الرائدة. جميع الحقوق محفوظة
          </p>
        </div>
      </div>
    </footer>);

};

export default Footer;