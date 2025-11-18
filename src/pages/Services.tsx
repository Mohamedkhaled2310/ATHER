import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Briefcase, Code, Palette, TrendingUp, HeadphonesIcon, GraduationCap } from 'lucide-react';
import { Card } from '@/components/ui/card';
import PageTransition from '@/components/PageTransition';

const Services = () => {
  const { t } = useTranslation();

  const services = [
    {
      icon: Briefcase,
      title: t('services.service1.title'),
      description: t('services.service1.description'),
    },
    {
      icon: Code,
      title: t('services.service2.title'),
      description: t('services.service2.description'),
    },
    {
      icon: Palette,
      title: t('services.service3.title'),
      description: t('services.service3.description'),
    },
    {
      icon: TrendingUp,
      title: t('services.service4.title'),
      description: t('services.service4.description'),
    },
    {
      icon: HeadphonesIcon,
      title: t('services.service5.title'),
      description: t('services.service5.description'),
    },
    {
      icon: GraduationCap,
      title: t('services.service6.title'),
      description: t('services.service6.description'),
    },
  ];

  return (
    <PageTransition>
      {/* Hero Section */}
      <section className="pt-32 pb-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              {t('services.hero')}
            </h1>
            <p className="text-xl text-muted-foreground">
              {t('services.subtitle')}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="p-8 h-full hover:shadow-custom-lg transition-all duration-300 hover:-translate-y-2">
                  <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
                    <service.icon className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-2xl font-semibold mb-4">{service.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {service.description}
                  </p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
};

export default Services;
