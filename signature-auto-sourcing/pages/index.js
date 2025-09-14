import { motion } from 'framer-motion'

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-gray-900">
      <header className="bg-black text-white p-6 shadow-md">
        <h1 className="text-3xl font-bold">Signature Auto Sourcing</h1>
        <p className="text-sm mt-2">Luxury Vehicle Sourcing Made Effortless</p>
      </header>

      <main className="p-6">
        <section className="text-center mb-12">
          <motion.h2
            className="text-4xl font-bold mb-4"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            Bespoke Vehicle Sourcing
          </motion.h2>
          <p className="max-w-xl mx-auto text-gray-600">
            Whether you're looking for an executive saloon, a performance SUV, or a rare collector's car — we handle the search, verification, and delivery.
          </p>
        </section>

        <section className="grid md:grid-cols-3 gap-6 mb-16">
          {[1, 2, 3].map((id) => (
            <motion.div
              key={id}
              className="rounded-2xl overflow-hidden shadow-md bg-white"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: id * 0.2 }}
            >
              <img
                src={`https://source.unsplash.com/800x600/?car,luxury&sig=${id}`}
                alt="Vehicle"
                className="w-full h-48 object-cover"
              />
              <div className="p-4">
                <h3 className="font-semibold text-lg mb-2">Vehicle Category</h3>
                <p className="text-sm text-gray-600">We find the exact car you’re looking for and negotiate the best possible deal.</p>
              </div>
            </motion.div>
          ))}
        </section>

        <section className="bg-gray-100 p-6 rounded-2xl max-w-2xl mx-auto text-center">
          <h3 className="text-2xl font-semibold mb-2">Why Choose Signature Auto Sourcing?</h3>
          <p className="text-gray-700 mb-4">
            Run by Sully, a trusted name in the sourcing space, we take pride in being transparent, efficient, and fully customer-focused.
          </p>
          <button className="bg-black text-white px-6 py-2 rounded-xl hover:bg-gray-800">Get in Touch</button>
        </section>
      </main>

      <footer className="text-center text-xs text-gray-500 p-4">
        &copy; {new Date().getFullYear()} Signature Auto Sourcing. All rights reserved.
      </footer>
    </div>
  )
}
