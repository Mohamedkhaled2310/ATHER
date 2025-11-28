import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { ArrowRight, Users, Award, Clock, Shield, Sparkles, Zap, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import PageTransition from '@/components/PageTransition';
import { Link } from 'react-router-dom';

const Home = () => {
  const { t } = useTranslation();

  const features = [
    {
      icon: Sparkles,
      title: t('home.features.feature1.title'),
      description: t('home.features.feature1.description'),
      color: "text-blue-500",
      bg: "bg-blue-500/10"
    },
    {
      icon: Zap,
      title: t('home.features.feature2.title'),
      description: t('home.features.feature2.description'),
      color: "text-purple-500",
      bg: "bg-purple-500/10"
    },
    {
      icon: Shield,
      title: t('home.features.feature3.title'),
      description: t('home.features.feature3.description'),
      color: "text-green-500",
      bg: "bg-green-500/10"
    },
    {
      icon: Star,
      title: t('home.features.feature4.title'),
      description: t('home.features.feature4.description'),
      color: "text-orange-500",
      bg: "bg-orange-500/10"
    },
  ];

  const stats = [
    { value: '250+', label: t('home.stats.projects'), icon: Zap },
    { value: '150+', label: t('home.stats.clients'), icon: Users },
    { value: '10+', label: t('home.stats.experience'), icon: Clock },
    { value: '25+', label: t('home.stats.awards'), icon: Award },
  ];

  return (
    <PageTransition>
      <div className="relative  overflow-hidden">
        {/* Background Blobs */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
          <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-primary/20 rounded-full blur-[100px] animate-blob" />
          <div className="absolute top-[20%] right-[-10%] w-[400px] h-[400px] bg-secondary/20 rounded-full blur-[100px] animate-blob animation-delay-2000" />
          <div className="absolute bottom-[-10%] left-[20%] w-[600px] h-[600px] bg-purple-500/20 rounded-full blur-[100px] animate-blob animation-delay-4000" />
        </div>

        {/* Hero Section */}
        <section className="relative min-h-screen flex items-center  justify-center pt-20">
          <div className="container mx-auto px-4 relative z-10">
            <div className="text-center max-w-5xl mx-auto">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full px-4 py-1.5 mb-8"
              >
                <Sparkles className="h-4 w-4 text-yellow-400" />
                <span className="text-sm font-medium text-foreground/80">Premium Digital Solutions</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="text-5xl md:text-7xl lg:text-8xl font-bold mb-8 leading-tight tracking-tight"
              >
                <span className="block">{t('home.hero.title').split(' ')[0]}</span>
                <span className="text-gradient">
                  {t('home.hero.title').split(' ').slice(1).join(' ')}
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="text-xl md:text-2xl text-muted-foreground mb-10 max-w-3xl mx-auto leading-relaxed"
              >
                {t('home.hero.subtitle')}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="flex flex-wrap gap-4 justify-center"
              >
                <Link to="/contact">
                  <Button size="lg" className="h-14 px-8 text-lg rounded-full shadow-custom-primary hover:scale-105 transition-transform duration-300">
                    {t('home.hero.cta')}
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Link to="/about">
                  <Button size="lg" variant="outline" className="h-14 px-8 text-lg rounded-full hover:bg-secondary/10 hover:text-secondary hover:border-secondary transition-all duration-300">
                    {t('home.hero.learn_more')}
                  </Button>
                </Link>
              </motion.div>
            </div>
          </div>

          {/* Scroll Indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 1 }}
            className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce"
          >
            <div className="w-6 h-10 border-2 border-muted-foreground/30 rounded-full flex justify-center p-1">
              <div className="w-1 h-2 bg-muted-foreground/50 rounded-full" />
            </div>
          </motion.div>
        </section>

        {/* Features Section */}
        <section className="py-32 relative">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-20"
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                <span className="text-gradient">{t('home.features.title')}</span>
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                {t('home.features.subtitle')}
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="p-8 h-full glass-card hover:shadow-glow transition-all duration-500 hover:-translate-y-2 group border-none">
                    <div className="flex flex-col   ">
                      <div className={`w-14 h-14 rounded-2xl ${feature.bg} flex items-center  justify-center mb-6 group-hover:scale-110 transition-transform duration-500`}>
                        <feature.icon className={`h-7 w-7 ${feature.color}`} />
                      </div>
                      <h3 className="text-2xl font-bold mb-3">{feature.title}</h3>
                      <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-20 bg-primary/5 relative overflow-hidden">
          <div className="absolute inset-0 bg-grid-pattern opacity-30" />
          <div className="container mx-auto px-4 relative z-10">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 justify-items-center">
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.5 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, type: "spring", stiffness: 100 }}
                  className="text-center p-6 rounded-3xl hover:bg-white/5 transition-colors"
                >
                  <div className="flex justify-center mb-4">
                    <div className="p-3 bg-background rounded-full shadow-sm">
                      <stat.icon className="h-6 w-6 text-primary" />
                    </div>
                  </div>
                  <div className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-br from-primary to-secondary mb-2">
                    {stat.value}
                  </div>
                  <div className="text-lg font-medium text-muted-foreground">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-32 relative overflow-hidden">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative rounded-[2.5rem] overflow-hidden"
            >
              {/* Deep, soothing gradient background */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#0f172a] via-[#1e1b4b] to-[#0f172a]" />
              <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-5" />

              <div className="relative z-10 py-24 px-6 text-center text-white">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  className="absolute top-10 right-10 opacity-5"
                >
                  <Star className="w-32 h-32" />
                </motion.div>

                <h2 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight">{t('home.cta.title')}</h2>
                <p className="text-xl md:text-2xl text-slate-300 mb-10 max-w-2xl mx-auto font-light leading-relaxed">
                  {t('home.cta.subtitle')}
                </p>
                <Link to="/contact">
                  <Button size="lg" className="h-16 px-10 text-lg rounded-full shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300 bg-white text-[#1e1b4b] hover:bg-slate-100 border-none">
                    {t('home.cta.button')}
                    <ArrowRight className="ml-2 h-6 w-6" />
                  </Button>
                </Link>
              </div>
            </motion.div>
          </div>
        </section>
      </div>
    </PageTransition>
  );
};

export default Home;
