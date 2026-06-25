'use client';

import { motion } from 'framer-motion';
import { useAuthStore } from '@/store';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { PokerFactCarousel } from '@/components/tutorial/PokerFactCarousel';

export default function HomePage() {
  const { currentUser, isAuthenticated } = useAuthStore();

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      {/* Hero Section */}
      <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0a0a14]/50 to-[#050510]" />
        <div className="absolute top-20 left-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-[100px]" />
        <div className="absolute bottom-20 right-1/4 w-96 h-96 bg-yellow-500/10 rounded-full blur-[100px]" />

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 text-center px-4 max-w-4xl mx-auto"
        >
          <motion.div
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            className="mb-6"
          >
            <span className="inline-block px-4 py-1 bg-gradient-to-r from-yellow-500/20 to-orange-500/20 border border-yellow-500/30 rounded-full text-yellow-400 text-sm font-medium">
              Premium Gaming Experience
            </span>
          </motion.div>

          <h1 className="text-5xl md:text-7xl font-black mb-6 bg-gradient-to-r from-yellow-300 via-yellow-400 to-orange-400 bg-clip-text text-transparent">
            POKER ELITE
          </h1>

          <p className="text-xl md:text-2xl text-gray-300 mb-8 font-light">
            Professional Texas Hold&apos;em & Casino Games
          </p>

          <p className="text-gray-400 mb-10 max-w-2xl mx-auto">
            Join thousands of players in high-stakes poker tournaments and casino games.
            Featuring intelligent AI opponents, stunning graphics, and fair gameplay.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            {!isAuthenticated ? (
              <>
                <motion.a
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  href="/auth/signin"
                  className="px-8 py-4 bg-gradient-to-r from-yellow-500 to-orange-500 text-black font-bold rounded-lg shadow-lg shadow-yellow-500/20 hover:shadow-yellow-500/40 transition-all"
                >
                  Sign In to Play
                </motion.a>
                <motion.a
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  href="/auth/signin"
                  className="px-8 py-4 bg-white/5 border border-white/10 text-white font-bold rounded-lg hover:bg-white/10 transition-all"
                >
                  Learn Poker
                </motion.a>
              </>
            ) : (
              <>
                <motion.a
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  href="/poker"
                  className="px-8 py-4 bg-gradient-to-r from-yellow-500 to-orange-500 text-black font-bold rounded-lg shadow-lg shadow-yellow-500/20 hover:shadow-yellow-500/40 transition-all"
                >
                  Play Poker
                </motion.a>
                <motion.a
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  href="/casino"
                  className="px-8 py-4 bg-gradient-to-r from-green-600 to-emerald-600 text-white font-bold rounded-lg shadow-lg shadow-green-500/20 hover:shadow-green-500/40 transition-all"
                >
                  Play Casino Games
                </motion.a>
              </>
            )}
          </div>

          {isAuthenticated && currentUser && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-8 p-4 bg-black/20 border border-white/10 rounded-lg inline-block"
            >
              <p className="text-gray-400 mb-1">Welcome back,</p>
              <p className="text-xl font-bold text-white">{currentUser.name}</p>
              <p className="text-neon-green text-sm font-mono mt-1">
                Balance: ${currentUser.balance.toLocaleString()}
              </p>
            </motion.div>
          )}
        </motion.div>
      </section>

      {/* Poker Facts Carousel */}
      <section className="py-8 bg-black/30 border-t border-white/5 border-b">
        <PokerFactCarousel />
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 bg-gradient-to-b from-[#050510] to-[#0a0a14]">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Why Choose <span className="text-yellow-400">Poker Elite</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              A professional-grade gaming platform with cutting-edge technology and immersive gameplay.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: 'Poker Tables',
                count: '20+',
                desc: 'Tables with stakes ranging from $2 to $50. Play against intelligent AI opponents or live players.',
                icon: '\u2660',
              },
              {
                title: 'Casino Games',
                count: '50+',
                desc: 'Slots, Roulette, Blackjack and more. Experience Vegas-style entertainment.',
                icon: '\u2666',
              },
              {
                title: 'Tournaments',
                count: 'Daily',
                desc: 'Multi-table tournaments with big prizes. Prove your skills against the best.',
                icon: '\u2663',
              },
            ].map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-6 bg-black/40 border border-white/5 rounded-xl hover:border-yellow-500/30 transition-all backdrop-blur-sm"
              >
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-bold mb-2">
                  {feature.count} <span className="text-yellow-400">{feature.title}</span>
                </h3>
                <p className="text-gray-400 text-sm">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Games Grid */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Featured <span className="text-yellow-400">Games</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: 'Texas Hold\'em', link: '/poker', players: '1,245' },
              { name: 'Blackjack', link: '/casino/blackjack', players: '892' },
              { name: 'European Roulette', link: '/casino/roulette', players: '567' },
              { name: 'Lucky Seven Slots', link: '/casino/slots', players: '2,341' },
              { name: 'Bonus Poker', link: '/poker', players: '456' },
              { name: 'High Roller Suite', link: '/poker', players: '234' },
            ].map((game, i) => (
              <motion.a
                key={game.name}
                href={isAuthenticated ? game.link : '/auth/signin'}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05 }}
                transition={{ delay: i * 0.1 }}
                className="group relative overflow-hidden rounded-xl aspect-video bg-gradient-to-br from-black/60 to-black/40 border border-white/10 hover:border-yellow-500/50 transition-all"
              >
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <h3 className="text-lg font-bold group-hover:text-yellow-400 transition-colors">
                    {game.name}
                  </h3>
                  <p className="text-sm text-gray-400 flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                    {game.players} playing
                  </p>
                </div>
                <div className="absolute top-2 right-2 px-2 py-1 bg-yellow-500/20 rounded text-xs text-yellow-400">
                  LIVE
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
