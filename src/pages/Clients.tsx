import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';
import { Card } from '@/components/ui/card';
import PageTransition from '@/components/PageTransition';

const Clients = () => {
  const { t } = useTranslation();

  const clients = [
    { id: 1, name: 'Tech Corp' },
    { id: 2, name: 'Digital Solutions' },
    { id: 3, name: 'Innovation Hub' },
    { id: 4, name: 'Global Systems' },
    { id: 5, name: 'Smart Business' },
    { id: 6, name: 'Future Tech' },
    { id: 7, name: 'Data Dynamics' },
    { id: 8, name: 'Cloud Services' },
  ];

  const testimonials = [
    {
      id: 1,
      name: 'John Smith',
      position: 'CEO, Tech Corp',
      content: 'Working with Athar has been transformative for our business. Their expertise and dedication are unmatched.',
    },
    {
      id: 2,
      name: 'Sarah Johnson',
      position: 'Director, Digital Solutions',
      content: 'The team delivered beyond our expectations. Professional, creative, and highly skilled.',
    },
    {
      id: 3,
      name: 'Ahmed Al-Said',
      position: 'Manager, Innovation Hub',
      content: 'Exceptional service and outstanding results. We couldn\'t be happier with the outcome.',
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
              {t('clients.hero')}
            </h1>
            <p className="text-xl text-muted-foreground">
              {t('clients.subtitle')}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Clients Grid */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {clients.map((client, index) => (
              <motion.div
                key={client.id}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
              >
                <Card className="p-8 flex items-center justify-center h-32 hover:shadow-custom-md transition-all duration-300">
                  <span className="text-lg font-semibold text-muted-foreground">
                    {client.name}
                  </span>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-4">
              {t('clients.testimonials.title')}
            </h2>
            <p className="text-xl text-muted-foreground">
              {t('clients.testimonials.subtitle')}
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="p-8 h-full hover:shadow-custom-lg transition-all duration-300">
                  <Quote className="h-10 w-10 text-primary mb-4" />
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    {testimonial.content}
                  </p>
                  <div>
                    <div className="font-semibold">{testimonial.name}</div>
                    <div className="text-sm text-muted-foreground">
                      {testimonial.position}
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
};

export default Clients;
